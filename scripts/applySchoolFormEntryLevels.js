#!/usr/bin/env node
/**
 * Set entryLevel and entryRequirement on school forms from
 * scripts/data/school-form-entry-levels.json.
 *
 * entryLevel lists the school certificates that allow starting the form.
 * An empty list is allowed where no single certificate belongs on the form.
 * entryRequirement is the further condition, in German and English.
 * Matches documents by German title. Updates only these two fields.
 *
 * Usage:
 *   node scripts/applySchoolFormEntryLevels.js
 *   node scripts/applySchoolFormEntryLevels.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');
const { SCHOOL_FORM_ENTRY_LEVELS } = SchoolForm;

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-entry-levels.json');
const NAME_LIST = path.join(__dirname, 'data', 'school-forms.txt');
const ENTRY_LEVEL_SET = new Set(SCHOOL_FORM_ENTRY_LEVELS);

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

function parseEntryLevel(value, name) {
  if (!Array.isArray(value)) throw new Error(`${name}: entryLevel must be a list`);
  const levels = value.map((item) => (typeof item === 'string' ? item.trim() : ''));
  if (levels.some((item) => !item)) throw new Error(`${name}: entryLevel has an empty value`);
  const seen = new Set();
  for (const level of levels) {
    if (!ENTRY_LEVEL_SET.has(level)) throw new Error(`${name}: unknown entry level "${level}"`);
    if (seen.has(level)) throw new Error(`${name}: duplicate entry level "${level}"`);
    seen.add(level);
  }
  return levels;
}

function parseRequirement(value, name, lang) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) throw new Error(`${name}: entry requirement ${lang} is empty`);
  return text;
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
    rows.push({
      name,
      entryLevel: parseEntryLevel(entry.entryLevel, name),
      entryRequirement: {
        de: parseRequirement(entry.entryRequirement?.de, name, 'de'),
        en: parseRequirement(entry.entryRequirement?.en, name, 'en'),
      },
    });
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

  const documents = await SchoolForm.find({}).select('key title.de').lean();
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

  console.log('=== Apply school form entry levels ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  for (const row of rows) {
    const levels = row.entryLevel.length ? row.entryLevel.join(', ') : '(none stored)';
    console.log(`  ${row.name}: ${levels}`);
    console.log(`    ${row.entryRequirement.en}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no entry row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { key: doc.key },
      update: {
        $set: {
          entryLevel: row.entryLevel,
          entryRequirement: row.entryRequirement,
        },
      },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillEmpty = await SchoolForm.countDocuments({
    $or: [
      { 'entryRequirement.de': '' },
      { 'entryRequirement.de': null },
      { 'entryRequirement.de': { $exists: false } },
      { 'entryRequirement.en': '' },
      { 'entryRequirement.en': null },
      { 'entryRequirement.en': { $exists: false } },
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
  console.error('[applySchoolFormEntryLevels] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
