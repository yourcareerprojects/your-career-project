#!/usr/bin/env node
/**
 * Set shortDescription on study programs from scripts/data/study-program-descriptions.json.
 *
 * Each row has 3 to 5 German bullets and the same number of English bullets.
 * Matches every degree document of a subject by German title. Updates only shortDescription.
 * A note is a review flag and is not stored.
 *
 * Usage:
 *   node scripts/applyStudyProgramDescriptions.js
 *   node scripts/applyStudyProgramDescriptions.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const { matchStudyProgramSubjects } = require('./lib/studyProgramSubjects');

const DEFAULT_FILE = path.join(__dirname, 'data', 'study-program-descriptions.json');
const NAME_LIST = path.join(__dirname, 'data', 'study-programs.txt');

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
  if (bullets.length < 3 || bullets.length > 5) {
    throw new Error(`${name}: ${lang} must have 3 to 5 bullets, got ${bullets.length}`);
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
    if (de.length !== en.length) {
      throw new Error(`${name}: German and English bullet counts differ`);
    }
    const note = typeof entry.note === 'string' ? entry.note.trim() : '';
    rows.push({ name, de, en, note });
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

  const documents = await StudyProgram.find({}).select('key subjectKey title.de degreeLevel').lean();
  const { missingInDb, matched, notInFile } = matchStudyProgramSubjects(documents, rows);
  const noted = rows.filter((row) => row.note);

  console.log('=== Apply study program descriptions ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  const sample = matched[0];
  if (sample) {
    console.log(`Sample: ${sample.row.name}`);
    for (const bullet of sample.row.de) console.log(`  - ${bullet}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a study program`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} study program(s) have no description row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.flatMap(({ row, docs }) => docs.map((doc) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { shortDescription: { de: row.de, en: row.en } } },
    },
  })));
  const result = await StudyProgram.bulkWrite(ops, { ordered: false });
  const stillEmpty = await StudyProgram.countDocuments({
    $or: [
      { 'shortDescription.de': { $size: 0 } },
      { 'shortDescription.en': { $size: 0 } },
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
  console.error('[applyStudyProgramDescriptions] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
