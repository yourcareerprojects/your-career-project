#!/usr/bin/env node
/**
 * Set domain on study programs from scripts/data/study-program-domains.tsv.
 *
 * Matches every degree document of a subject by German title. Updates only domain.
 * A note in the third column is a review flag; it is not stored.
 *
 * Usage:
 *   node scripts/enrichStudyProgramDomains.js
 *   node scripts/enrichStudyProgramDomains.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const { INDUSTRY_CANONICAL_LABELS } = require('../src/constants/industries');
const { matchStudyProgramSubjects } = require('./lib/studyProgramSubjects');

const DEFAULT_FILE = path.join(__dirname, 'data', 'study-program-domains.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'study-programs.txt');
const DOMAIN_SET = new Set(INDUSTRY_CANONICAL_LABELS);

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
  if (header[0] !== 'name' || header[1] !== 'domain' || header[2] !== 'note') {
    throw new Error('Expected header: name, domain, note');
  }

  const seen = new Set();
  const rows = [];
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    if (parts.length < 2 || parts.length > 3) {
      throw new Error(`Expected 2 or 3 columns: ${line}`);
    }
    const name = parts[0].trim();
    const domain = parts[1].trim();
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (seen.has(name)) throw new Error(`Duplicate name: ${name}`);
    seen.add(name);
    if (!DOMAIN_SET.has(domain)) {
      throw new Error(`${name}: unknown domain "${domain}"`);
    }
    rows.push({ name, domain, note });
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
  const counts = new Map();
  for (const row of rows) counts.set(row.domain, (counts.get(row.domain) || 0) + 1);

  console.log('=== Enrich study program domains ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  console.log('Domains:');
  for (const [domain, count] of [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    console.log(`  ${String(count).padStart(3)}  ${domain}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a study program`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} study program(s) have no domain row`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.flatMap(({ row, docs }) => docs.map((doc) => ({
    updateOne: {
      filter: { key: doc.key },
      update: { $set: { domain: row.domain } },
    },
  })));
  const result = await StudyProgram.bulkWrite(ops, { ordered: false });
  const stillEmpty = await StudyProgram.countDocuments({
    $or: [{ domain: null }, { domain: { $exists: false } }],
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[enrichStudyProgramDomains] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
