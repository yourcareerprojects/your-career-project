#!/usr/bin/env node
/**
 * Upsert one document per degree. An existing subject is matched by subjectKey,
 * and only the shared import fields are updated. A new name is created from
 * scripts/data/study-program-degree-levels.tsv, one document per degree.
 *
 * One name per line in scripts/data/study-programs.txt.
 * Stores that name in title.de. title.en is set to the same name only when
 * the document is first created, so a later translation is not overwritten.
 * Does not set degree level, duration, domain, or entry requirements.
 *
 * Usage:
 *   node scripts/importStudyPrograms.js
 *   node scripts/importStudyPrograms.js --dry-run
 *   node scripts/importStudyPrograms.js --limit=10
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');

const DEFAULT_FILE = path.join(__dirname, 'data', 'study-programs.txt');
const DEGREE_FILE = path.join(__dirname, 'data', 'study-program-degree-levels.tsv');
const SOURCE = 'name-list';
const SOURCE_VERSION = 'names-v1';

function parseArgs(argv) {
  const out = { dryRun: false, limit: null, file: DEFAULT_FILE };
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [k, v] = arg.slice(2).split('=');
    if (k === 'dry-run' || k === 'dry') out.dryRun = true;
    else if (k === 'file') out.file = v ? path.resolve(v) : DEFAULT_FILE;
    else if (k === 'limit') {
      const n = Number.parseInt(String(v), 10);
      out.limit = Number.isFinite(n) && n > 0 ? n : null;
    }
  }
  return out;
}

function slugFromName(name) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!slug) throw new Error(`Cannot build a key from "${name}"`);
  const key = `stud.${slug}`;
  if (key.length > 128) {
    throw new Error(`${name}: key exceeds 128 characters`);
  }
  return key;
}

function readDegreeMap(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const header = lines[0].split('\t');
  if (header[0] !== 'name' || header[1] !== 'degrees') {
    throw new Error('Degree file header must start with: name, degrees');
  }
  const byName = new Map();
  for (const line of lines.slice(1)) {
    const parts = line.split('\t');
    const name = parts[0].trim();
    const degrees = parts[1].split(',').map((level) => level.trim()).filter(Boolean);
    if (!name || !degrees.length) throw new Error(`Invalid degree row: ${line}`);
    byName.set(name, degrees);
  }
  return byName;
}

function readNames(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function toPayloads(names) {
  const seenNames = new Map();
  const seenKeys = new Map();
  const payloads = [];

  for (const name of names) {
    const nameKey = name.toLowerCase();
    if (seenNames.has(nameKey)) {
      throw new Error(`Duplicate name: ${name}`);
    }
    seenNames.set(nameKey, true);

    const key = slugFromName(name);
    if (seenKeys.has(key)) {
      throw new Error(`Duplicate key ${key} for "${name}" and "${seenKeys.get(key)}"`);
    }
    seenKeys.set(key, name);

    payloads.push({
      key,
      title: { en: name, de: name },
      externalId: key,
      source: SOURCE,
      sourceVersion: SOURCE_VERSION,
    });
  }

  return payloads;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const names = readNames(args.file);
  const selected = args.limit != null ? names.slice(0, args.limit) : names;
  const payloads = toPayloads(selected);

  console.log('=== Import study programs ===');
  console.log(`  File:     ${args.file}`);
  console.log(`  Programs: ${payloads.length}${args.limit ? ' (limited)' : ''}`);
  console.log(`  Dry run:  ${args.dryRun}`);
  console.log('');
  console.log('Sample:');
  for (const payload of payloads.slice(0, 5)) {
    console.log(`  - ${payload.key} | ${payload.title.de}`);
  }

  if (args.dryRun) return;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const legacy = await mongoose.connection.collection('studyprograms').countDocuments({
    degreeLevel: { $type: 'array' },
  });
  if (legacy) {
    throw new Error('Run scripts/splitStudyProgramsByDegree.js before importing.');
  }

  const degreesByName = readDegreeMap(DEGREE_FILE);
  let matched = 0;
  let modified = 0;
  let created = 0;

  for (const payload of payloads) {
    const existing = await StudyProgram.countDocuments({ subjectKey: payload.key });
    if (existing) {
      const result = await StudyProgram.updateMany(
        { subjectKey: payload.key },
        {
          $set: {
            'title.de': payload.title.de,
            externalId: payload.externalId,
            source: payload.source,
            sourceVersion: payload.sourceVersion,
          },
        }
      );
      matched += result.matchedCount;
      modified += result.modifiedCount;
      continue;
    }

    const degrees = degreesByName.get(payload.title.de);
    if (!degrees) {
      throw new Error(`${payload.title.de}: no degree list, cannot create a study program`);
    }
    await StudyProgram.create(degrees.map((degreeLevel) => ({
      subjectKey: payload.key,
      key: `${payload.key}.${degreeLevel}`,
      degreeLevel,
      title: payload.title,
      externalId: payload.externalId,
      source: payload.source,
      sourceVersion: payload.sourceVersion,
      status: 'active',
    })));
    created += degrees.length;
  }

  const total = await StudyProgram.countDocuments({
    source: SOURCE,
    sourceVersion: SOURCE_VERSION,
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:  ${matched}`);
  console.log(`  modified: ${modified}`);
  console.log(`  created:  ${created}`);
  console.log(`  study programs from ${SOURCE} ${SOURCE_VERSION}: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[importStudyPrograms] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
