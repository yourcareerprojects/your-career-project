#!/usr/bin/env node
/**
 * Set qualifications on school forms from scripts/data/school-form-qualifications.tsv.
 *
 * Matches rows to documents by German title. Updates only qualifications.
 * Qualifications are comma-separated slugs from SCHOOL_FORM_QUALIFICATIONS.
 * A note in the third column is a review flag.
 *
 * Usage:
 *   node scripts/applySchoolFormQualifications.js
 *   node scripts/applySchoolFormQualifications.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');
const { SCHOOL_FORM_QUALIFICATIONS } = SchoolForm;

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-qualifications.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'school-forms.txt');
const QUALIFICATION_SET = new Set(SCHOOL_FORM_QUALIFICATIONS);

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

function parseQualifications(raw, name) {
  const qualifications = String(raw || '')
    .split(',')
    .map((qualification) => qualification.trim())
    .filter(Boolean);
  if (!qualifications.length) throw new Error(`${name}: qualification list is empty`);
  const seen = new Set();
  for (const qualification of qualifications) {
    if (!QUALIFICATION_SET.has(qualification)) {
      throw new Error(`${name}: unknown qualification "${qualification}"`);
    }
    if (seen.has(qualification)) throw new Error(`${name}: duplicate qualification "${qualification}"`);
    seen.add(qualification);
  }
  return qualifications;
}

function parseFile(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const header = lines[0].split('\t');
  if (header[0] !== 'name' || header[1] !== 'qualifications' || header[2] !== 'note') {
    throw new Error('Expected header: name, qualifications, note');
  }

  const seen = new Set();
  const rows = [];
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    if (parts.length < 2 || parts.length > 3) {
      throw new Error(`Expected 2 or 3 columns: ${line}`);
    }
    const name = parts[0].trim();
    const qualifications = parseQualifications(parts[1], name);
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    rows.push({ name, qualifications, note });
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

  const documents = await SchoolForm.find({}).select('key title.de qualifications').lean();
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
  const noted = rows.filter((row) => row.note);

  console.log('=== Apply school form qualifications ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  for (const row of rows) {
    console.log(`  ${row.name}: ${row.qualifications.join(', ')}`);
    if (row.note) console.log(`    note: ${row.note}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no qualification row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { qualifications: row.qualifications } },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillEmpty = await SchoolForm.countDocuments({ qualifications: { $size: 0 } });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolFormQualifications] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
