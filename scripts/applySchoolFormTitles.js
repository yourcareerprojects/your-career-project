#!/usr/bin/env node
/**
 * Set title.en on school forms from scripts/data/school-form-titles-en.tsv.
 *
 * Matches rows to documents by German title. Updates only title.en.
 * Rejects an English title that merely repeats the German name.
 * A note in the third column is a review flag; it is not stored.
 *
 * Usage:
 *   node scripts/applySchoolFormTitles.js
 *   node scripts/applySchoolFormTitles.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-titles-en.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'school-forms.txt');

function parseArgs(argv) {
  const out = { dryRun: false, file: DEFAULT_FILE };
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [k, v] = arg.slice(2).split('=');
    if (k === 'dry-run' || k === 'dry') out.dryRun = true;
    else if (k === 'file') out.file = v ? path.resolve(v) : DEFAULT_FILE;
  }
  return out;
}

function readNames(filePath) {
  return fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseFile(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const header = lines[0].split('\t');
  if (header[0] !== 'name' || header[1] !== 'en' || header[2] !== 'note') {
    throw new Error('Expected header: name, en, note');
  }

  const seen = new Set();
  const rows = [];
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    if (parts.length < 2 || parts.length > 3) {
      throw new Error(`Expected 2 or 3 columns: ${line}`);
    }
    const name = parts[0].trim();
    const en = parts[1].trim();
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (!en) throw new Error(`${name}: English title is empty`);
    if (en.toLowerCase() === name.toLowerCase()) {
      throw new Error(`${name}: English title repeats the German name`);
    }
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    rows.push({ name, en, note });
  }
  return rows;
}

function assertSameNames(rows) {
  const listed = new Set(readNames(NAME_LIST));
  const mapped = new Set(rows.map((row) => row.name));
  const missing = [...listed].filter((name) => !mapped.has(name));
  const extra = [...mapped].filter((name) => !listed.has(name));
  if (missing.length || extra.length) {
    const parts = [];
    if (missing.length) parts.push(`missing from map: ${missing.join('; ')}`);
    if (extra.length) parts.push(`not in name list: ${extra.join('; ')}`);
    throw new Error(parts.join(' | '));
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const rows = parseFile(args.file);
  assertSameNames(rows);

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const documents = await SchoolForm.find({}).select('key title.de title.en').lean();
  const byTitle = new Map();
  for (const doc of documents) {
    const title = typeof doc.title?.de === 'string' ? doc.title.de.trim() : '';
    if (!title) continue;
    if (byTitle.has(title)) throw new Error(`Duplicate German title in database: ${title}`);
    byTitle.set(title, doc);
  }

  const missingInDb = [];
  const matched = [];
  for (const row of rows) {
    const doc = byTitle.get(row.name);
    if (!doc) {
      missingInDb.push(row.name);
      continue;
    }
    matched.push({ row, doc });
    byTitle.delete(row.name);
  }
  const notInFile = [...byTitle.values()].map((doc) => doc.title.de);

  console.log('=== Apply school form English titles ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  for (const { row } of matched) {
    console.log(`  ${row.name} → ${row.en}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no English title row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { 'title.en': row.en } },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillCopied = await SchoolForm.countDocuments({
    $expr: { $eq: ['$title.en', '$title.de'] },
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:      ${result.matchedCount}`);
  console.log(`  modified:     ${result.modifiedCount}`);
  console.log(`  still copied: ${stillCopied}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolFormTitles] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
