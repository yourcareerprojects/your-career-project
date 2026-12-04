#!/usr/bin/env node
/**
 * Set category on school forms from scripts/data/school-form-categories.tsv.
 *
 * Matches rows to documents by German title. Updates only category.
 * The file uses the German labels Allgemeinbildend, Beruflich, and Zweiter Bildungsweg.
 *
 * Usage:
 *   node scripts/applySchoolFormCategories.js
 *   node scripts/applySchoolFormCategories.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');
const { SCHOOL_FORM_CATEGORIES } = SchoolForm;

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-categories.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'school-forms.txt');
const CATEGORY_BY_LABEL = new Map([
  ['allgemeinbildend', 'allgemeinbildend'],
  ['beruflich', 'beruflich'],
  ['zweiter bildungsweg', 'zweiter_bildungsweg'],
]);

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

function parseCategory(raw, name) {
  const label = String(raw || '').trim().toLowerCase();
  const category = CATEGORY_BY_LABEL.get(label);
  if (!category || !SCHOOL_FORM_CATEGORIES.includes(category)) {
    throw new Error(`${name}: unknown category "${raw}"`);
  }
  return category;
}

function parseFile(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const header = lines[0].split('\t');
  if (header[0] !== 'name' || header[1] !== 'category' || header.length !== 2) {
    throw new Error('Expected header: name, category');
  }

  const seen = new Set();
  const rows = [];
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    if (parts.length !== 2) throw new Error(`Expected 2 columns: ${line}`);
    const name = parts[0].trim();
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    rows.push({ name, category: parseCategory(parts[1], name) });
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

  const documents = await SchoolForm.find({}).select('key title.de category').lean();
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
  const counts = new Map();
  for (const row of rows) {
    counts.set(row.category, (counts.get(row.category) || 0) + 1);
  }

  console.log('=== Apply school form categories ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  console.log('Categories:');
  for (const [label, count] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(count).padStart(3)}  ${label}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no category row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { category: row.category } },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillEmpty = await SchoolForm.countDocuments({
    $or: [{ category: null }, { category: { $exists: false } }],
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolFormCategories] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
