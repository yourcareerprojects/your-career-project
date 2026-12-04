#!/usr/bin/env node
/**
 * Set duration fields on school forms from scripts/data/school-form-duration-details.json.
 *
 * durationMonths is the usual full course in months. One school year counts as 12.
 * usualCourse states that course in German and English.
 * specialities lists exceptions as bullets. A form can have none.
 * Matches documents by German title. Updates only these three fields.
 *
 * Usage:
 *   node scripts/applySchoolFormDurations.js
 *   node scripts/applySchoolFormDurations.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-form-duration-details.json');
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

function parseDuration(value, name) {
  if (!Number.isInteger(value) || value < 1 || value > 180) {
    throw new Error(`${name}: duration must be 1 to 180 months, got "${value}"`);
  }
  return value;
}

function parseCourse(value, name, lang) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text) throw new Error(`${name}: usual course ${lang} is empty`);
  return text;
}

function parseSpecialities(value, name, lang) {
  if (!Array.isArray(value)) throw new Error(`${name}: specialities ${lang} must be a list`);
  if (value.length > 5) {
    throw new Error(`${name}: specialities ${lang} has ${value.length} bullets, the maximum is 5`);
  }
  const bullets = value.map((item) => (typeof item === 'string' ? item.trim() : ''));
  if (bullets.some((item) => !item)) throw new Error(`${name}: specialities ${lang} has an empty bullet`);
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
    const de = parseSpecialities(entry.specialities?.de, name, 'de');
    const en = parseSpecialities(entry.specialities?.en, name, 'en');
    if (de.length !== en.length) {
      throw new Error(`${name}: German and English speciality counts differ`);
    }
    rows.push({
      name,
      durationMonths: parseDuration(entry.durationMonths, name),
      usualCourse: {
        de: parseCourse(entry.usualCourse?.de, name, 'de'),
        en: parseCourse(entry.usualCourse?.en, name, 'en'),
      },
      specialities: { de, en },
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

  console.log('=== Apply school form durations ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  for (const row of rows) {
    console.log(`  ${row.name}: ${row.durationMonths} months`);
    console.log(`    usual: ${row.usualCourse.en}`);
    if (row.specialities.en.length) {
      for (const bullet of row.specialities.en) console.log(`    - ${bullet}`);
    }
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a school form`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} school form(s) have no duration row`);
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
          durationMonths: row.durationMonths,
          usualCourse: row.usualCourse,
          specialities: row.specialities,
        },
      },
    },
  }));
  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const stillEmpty = await SchoolForm.countDocuments({
    $or: [
      { durationMonths: null },
      { durationMonths: { $exists: false } },
      { 'usualCourse.de': '' },
      { 'usualCourse.de': null },
      { 'usualCourse.de': { $exists: false } },
      { 'usualCourse.en': '' },
      { 'usualCourse.en': null },
      { 'usualCourse.en': { $exists: false } },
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
  console.error('[applySchoolFormDurations] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
