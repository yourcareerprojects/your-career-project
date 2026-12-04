#!/usr/bin/env node
/**
 * Upsert school forms from a German name list.
 *
 * One name per line in scripts/data/school-forms.txt.
 * Stores that name in title.de. title.en is set to the same name only when
 * the document is first created, so a later translation is not overwritten.
 * Does not set category, qualifications, duration, entry level, or ESCO links.
 *
 * Usage:
 *   node scripts/importSchoolForms.js
 *   node scripts/importSchoolForms.js --dry-run
 *   node scripts/importSchoolForms.js --limit=10
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SchoolForm = require('../src/server/models/SchoolForm');

const DEFAULT_FILE = path.join(__dirname, 'data', 'school-forms.txt');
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
  const key = `school.${slug}`;
  if (key.length > 128) {
    throw new Error(`${name}: key exceeds 128 characters`);
  }
  return key;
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

  console.log('=== Import school forms ===');
  console.log(`  File:    ${args.file}`);
  console.log(`  Forms:   ${payloads.length}${args.limit ? ' (limited)' : ''}`);
  console.log(`  Dry run: ${args.dryRun}`);
  console.log('');
  console.log('Sample:');
  for (const payload of payloads) {
    console.log(`  - ${payload.key} | ${payload.title.de}`);
  }

  if (args.dryRun) return;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const ops = payloads.map((payload) => ({
    updateOne: {
      filter: { key: payload.key },
      update: {
        $set: {
          key: payload.key,
          'title.de': payload.title.de,
          externalId: payload.externalId,
          source: payload.source,
          sourceVersion: payload.sourceVersion,
        },
        $setOnInsert: {
          'title.en': payload.title.en,
          status: 'active',
          synonyms: [],
          shortDescription: { en: [], de: [] },
          usualCourse: { en: '', de: '' },
          specialities: { en: [], de: [] },
          entryLevel: [],
          entryRequirement: { en: '', de: '' },
          qualifications: [],
          relatedEscoIds: [],
        },
      },
      upsert: true,
    },
  }));

  const result = await SchoolForm.bulkWrite(ops, { ordered: false });
  const total = await SchoolForm.countDocuments({
    source: SOURCE,
    sourceVersion: SOURCE_VERSION,
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:  ${result.matchedCount}`);
  console.log(`  upserted: ${result.upsertedCount}`);
  console.log(`  modified: ${result.modifiedCount}`);
  console.log(`  school forms from ${SOURCE} ${SOURCE_VERSION}: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[importSchoolForms] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
