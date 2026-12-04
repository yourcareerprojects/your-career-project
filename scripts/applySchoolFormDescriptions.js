#!/usr/bin/env node
/**
 * Set shortDescription on school forms from scripts/data/school-form-descriptions.json.
 *
 * Each row has exactly three German bullets and three English bullets.
 * Matches documents by German title. Updates only shortDescription.
 *
 * Usage:
 *   node scripts/applySchoolFormDescriptions.js
 *   node scripts/applySchoolFormDescriptions.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-descriptions.json');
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

function parseBullets(value, name, lang) {
  if (!Array.isArray(value)) throw new Error(`${name}: ${lang} must be a list`);
  const bullets = value.map((item) => (typeof item === 'string' ? item.trim() : ''));
  if (bullets.length !== 3) {
    throw new Error(`${name}: ${lang} must have 3 bullets, got ${bullets.length}`);
  }
  if (bullets.some((item) => !item)) throw new Error(`${name}: ${lang} has an empty bullet`);
  return bullets;
}

function parseFile(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!Array.isArray(raw)) throw new Error('Expected a JSON array');
  const seen = new Set();
  const rows = [];
  for (const entry of raw) {
    const name = typeof entry?.name === 'string' ? entry.name.trim() : '';
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    const de = parseBullets(entry.de, name, 'de');
    const en = parseBullets(entry.en, name, 'en');
    rows.push({ name, de, en });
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

  const documents = await SchoolForm.find({}).select('key title.de shortDescription').lean();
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

  console.log('=== Apply school form descriptions ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  const sample = matched[0];
  if (sample) {
    console.log(`Sample: ${sample.row.name}`);
    for (const bullet of sample.row.en) console.log(`  - ${bullet}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no description row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { shortDescription: { de: row.de, en: row.en } } },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillEmpty = await SchoolForm.countDocuments({
    $or: [
      { $expr: { $ne: [{ $size: { $ifNull: ['$shortDescription.de', []] } }, 3] } },
      { $expr: { $ne: [{ $size: { $ifNull: ['$shortDescription.en', []] } }, 3] } },
    ],
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolFormDescriptions] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
