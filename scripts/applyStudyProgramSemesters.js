#!/usr/bin/env node
/**
 * Set standardSemesters on each degree document from
 * scripts/data/study-program-standard-semesters.tsv.
 *
 * One semester count per degree. A subject has one document per degree.
 * A filled cell must match a degree in study-program-degree-levels.tsv.
 * A note in the last column is a review flag and is not stored.
 *
 * Defaults used to build the file:
 *   bachelor 6, master 4, diplom 9
 * Staatsexamen follows the legal or usual full-time rule for that stage.
 * A later examination has its own column.
 *
 * Usage:
 *   node scripts/applyStudyProgramSemesters.js
 *   node scripts/applyStudyProgramSemesters.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const { STUDY_PROGRAM_DEGREE_LEVELS } = StudyProgram;
const { matchStudyProgramSubjects, orderedDegrees } = require('./lib/studyProgramSubjects');

const DEFAULT_FILE = path.join(__dirname, 'data', 'study-program-standard-semesters.tsv');
const DEGREE_FILE = path.join(__dirname, 'data', 'study-program-degree-levels.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'study-programs.txt');
const DEGREE_COLUMNS = STUDY_PROGRAM_DEGREE_LEVELS;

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

function readTable(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim());
  return {
    header: lines[0].split('\t').map((cell) => cell.trim()),
    rows: lines.slice(1),
  };
}

function parseDegrees(filePath) {
  const { header, rows } = readTable(filePath);
  if (header[0] !== 'name' || header[1] !== 'degrees' || header[2] !== 'note') {
    throw new Error('Degree file header must be: name, degrees, note');
  }
  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    const name = parts[0].trim();
    const degrees = parts[1].split(',').map((level) => level.trim()).filter(Boolean);
    if (byName.has(name)) throw new Error(`Duplicate degree row: ${name}`);
    byName.set(name, degrees);
  }
  return byName;
}

function parseSemesters(raw, name, column) {
  if (!/^[1-9]\d*$/.test(raw)) {
    throw new Error(`${name}: ${column} must be a positive whole number, got "${raw}"`);
  }
  const semesters = Number(raw);
  if (semesters > 16) throw new Error(`${name}: ${column} is above 16`);
  return semesters;
}

function parseFile(filePath, degreesByName) {
  const { header, rows } = readTable(filePath);
  const expected = ['name', ...DEGREE_COLUMNS, 'note'];
  if (header.join('\t') !== expected.join('\t')) {
    throw new Error(`Expected header: ${expected.join(', ')}`);
  }

  const seen = new Set();
  const parsed = [];
  for (const line of rows) {
    const parts = line.split('\t');
    if (parts.length < expected.length - 1 || parts.length > expected.length) {
      throw new Error(`Expected ${expected.length - 1} or ${expected.length} columns: ${line}`);
    }
    const name = parts[0].trim();
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);

    const degrees = degreesByName.get(name);
    if (!degrees) throw new Error(`${name}: missing from the degree file`);

    const byLevel = {};
    DEGREE_COLUMNS.forEach((level, index) => {
      const raw = (parts[index + 1] || '').trim();
      if (!raw) return;
      byLevel[level] = parseSemesters(raw, name, level);
    });

    const filled = DEGREE_COLUMNS.filter((level) => byLevel[level] != null);
    if (filled.join(',') !== degrees.join(',')) {
      throw new Error(
        `${name}: semester columns [${filled.join(', ')}] do not match degrees [${degrees.join(', ')}]`
      );
    }

    parsed.push({
      name,
      note: (parts[expected.length - 1] || '').trim(),
      standardSemesters: degrees.map((degreeLevel) => ({
        degreeLevel,
        semesters: byLevel[degreeLevel],
      })),
    });
  }
  return parsed;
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
  const degreesByName = parseDegrees(DEGREE_FILE);
  const rows = parseFile(args.file, degreesByName);
  assertSameNames(rows);

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const documents = await StudyProgram.find({}).select('key subjectKey title.de degreeLevel').lean();
  const { missingInDb, matched, notInFile } = matchStudyProgramSubjects(documents, rows);
  const degreeMismatch = [];
  for (const { row, docs } of matched) {
    const stored = orderedDegrees(docs.map((doc) => doc.degreeLevel)).join(',');
    const expected = orderedDegrees(row.standardSemesters.map((entry) => entry.degreeLevel)).join(',');
    if (stored !== expected) {
      degreeMismatch.push(`${row.name}: database [${stored}] file [${expected}]`);
    }
  }
  const noted = rows.filter((row) => row.note);
  const counts = new Map();
  for (const row of rows) {
    const label = row.standardSemesters
      .map((entry) => `${entry.degreeLevel}:${entry.semesters}`)
      .join(', ');
    counts.set(label, (counts.get(label) || 0) + 1);
  }

  console.log('=== Apply study program standard semesters ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  console.log('Semester sets:');
  for (const [label, count] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(count).padStart(3)}  ${label}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a study program`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} study program(s) have no semester row`);
  }
  if (degreeMismatch.length) {
    throw new Error(`degreeLevel does not match the file:\n${degreeMismatch.join('\n')}`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.flatMap(({ row, docs }) => row.standardSemesters.map((entry) => {
    const doc = docs.find((item) => item.degreeLevel === entry.degreeLevel);
    if (!doc) throw new Error(`${row.name}: missing ${entry.degreeLevel} document`);
    return {
      updateOne: {
        filter: { key: doc.key },
        update: { $set: { standardSemesters: entry.semesters } },
      },
    };
  }));
  const result = await StudyProgram.bulkWrite(ops, { ordered: false });
  const stillEmpty = await StudyProgram.countDocuments({ standardSemesters: null });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyStudyProgramSemesters] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
