#!/usr/bin/env node
/**
 * Check degree documents against scripts/data/study-program-degree-levels.tsv.
 *
 * One subject can have several documents, one per degree. Rows match on the
 * German title. A note in the third column is a review flag and is not stored.
 *
 * Usage:
 *   node scripts/applyStudyProgramDegrees.js
 *   node scripts/applyStudyProgramDegrees.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const { STUDY_PROGRAM_DEGREE_LEVELS } = StudyProgram;
const { matchStudyProgramSubjects, orderedDegrees } = require('./lib/studyProgramSubjects');

const DEFAULT_FILE = path.join(__dirname, 'data', 'study-program-degree-levels.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'study-programs.txt');
const LEVEL_SET = new Set(STUDY_PROGRAM_DEGREE_LEVELS);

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

function parseDegrees(raw, name) {
  const levels = String(raw || '')
    .split(',')
    .map((level) => level.trim())
    .filter(Boolean);
  if (!levels.length) throw new Error(`${name}: degree list is empty`);
  const seen = new Set();
  for (const level of levels) {
    if (!LEVEL_SET.has(level)) throw new Error(`${name}: unknown degree "${level}"`);
    if (seen.has(level)) throw new Error(`${name}: duplicate degree "${level}"`);
    seen.add(level);
  }
  return levels;
}

function parseFile(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const header = lines[0].split('\t');
  if (header[0] !== 'name' || header[1] !== 'degrees' || header[2] !== 'note') {
    throw new Error('Expected header: name, degrees, note');
  }

  const seen = new Set();
  const rows = [];
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    if (parts.length < 2 || parts.length > 3) {
      throw new Error(`Expected 2 or 3 columns: ${line}`);
    }
    const name = parts[0].trim();
    const degrees = parseDegrees(parts[1], name);
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    rows.push({ name, degrees, note });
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
  const degreeMismatch = [];
  for (const { row, docs } of matched) {
    const stored = orderedDegrees(docs.map((doc) => doc.degreeLevel)).join(',');
    const expected = orderedDegrees(row.degrees).join(',');
    if (stored !== expected) {
      degreeMismatch.push(`${row.name}: database [${stored}] file [${expected}]`);
    }
  }
  const noted = rows.filter((row) => row.note);
  const counts = new Map();
  for (const row of rows) {
    const label = row.degrees.join(', ');
    counts.set(label, (counts.get(label) || 0) + 1);
  }

  console.log('=== Apply study program degree levels ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  console.log('Degree sets:');
  for (const [label, count] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(count).padStart(3)}  ${label}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a study program`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} study program(s) have no degree row`);
  }
  if (degreeMismatch.length) {
    throw new Error(`degree documents do not match the file:\n${degreeMismatch.join('\n')}`);
  }

  console.log('');
  console.log(`Each of the ${matched.length} subjects already has its own document per degree.`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyStudyProgramDegrees] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
