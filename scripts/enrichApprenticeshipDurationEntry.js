#!/usr/bin/env node
/**
 * Set durationMonths and entryLevel on existing apprenticeship documents.
 *
 * Matches rows in scripts/data/apprenticeship-duration-entry.tsv to documents
 * by German title. Updates only those two fields. Does not insert documents.
 *
 * Usage:
 *   node scripts/enrichApprenticeshipDurationEntry.js
 *   node scripts/enrichApprenticeshipDurationEntry.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const { APPRENTICESHIP_ENTRY_LEVELS } = Apprenticeship;

const DEFAULT_FILE = path.join(__dirname, 'data', 'apprenticeship-duration-entry.tsv');

const ENTRY_LEVEL_LABELS = {
  hauptschulabschluss: ['hauptschule'],
  realschulabschluss: ['realschule'],
  'haupt- oder realschulabschluss': ['hauptschule', 'realschule'],
  'realschulabschluss oder fachabitur': ['realschule', 'fachabitur'],
  'fachabitur & abitur': ['fachabitur', 'abitur'],
  'realschulabschluss oder abitur': ['realschule', 'abitur'],
};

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

function normalizeTitle(value) {
  let title = String(value || '').trim().toLowerCase().normalize('NFC');
  title = title.replace(/^ausbildung als\s+/, '');
  title = title.replace(/\*innen\b/g, '');
  title = title.replace(/\*in\b/g, '');
  title = title.replace(/\*r\b/g, '');
  title = title.replace(/\*e\b/g, '');
  title = title.replace(/\*/g, '');
  title = title.replace(/\/-frau\b/g, '');
  title = title.replace(/\/frau\b/g, '');
  title = title.replace(/\/-mann\b/g, '');
  title = title.replace(/\/mann\b/g, '');
  title = title.replace(/technologe\b/g, 'technolog');
  title = title.replace(/angestellter\b/g, 'angestellte');
  title = title.replace(/\s+/g, ' ').trim();
  return title;
}

function parseEntryLevel(label, title) {
  const key = String(label || '').trim().toLowerCase().normalize('NFC');
  const levels = ENTRY_LEVEL_LABELS[key];
  if (!levels) {
    throw new Error(`${title}: unknown entry level "${label}"`);
  }
  for (const level of levels) {
    if (!APPRENTICESHIP_ENTRY_LEVELS.includes(level)) {
      throw new Error(`${title}: entry level "${level}" is not allowed`);
    }
  }
  return levels;
}

function parseDuration(value, title) {
  const months = Number.parseInt(String(value).trim(), 10);
  if (!Number.isFinite(months) || months < 0 || String(months) !== String(value).trim()) {
    throw new Error(`${title}: duration must be a whole number of months, got "${value}"`);
  }
  return months;
}

function parseFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter((line) => line.trim());
  const [header, ...rows] = lines;
  const columns = header.split('\t');
  if (columns.join('\t') !== 'title\tdurationMonths\tentryLevel') {
    throw new Error(`Unexpected header in ${filePath}`);
  }

  const seen = new Map();
  return rows.map((line, index) => {
    const parts = line.split('\t');
    if (parts.length !== 3) {
      throw new Error(`Line ${index + 2}: expected 3 columns, got ${parts.length}`);
    }
    const [title, durationRaw, entryLabel] = parts.map((part) => part.trim());
    const normalized = normalizeTitle(title);
    if (!normalized) throw new Error(`Line ${index + 2}: missing title`);
    if (seen.has(normalized)) {
      throw new Error(`Duplicate title after normalization: "${title}" and "${seen.get(normalized)}"`);
    }
    seen.set(normalized, title);
    return {
      title,
      normalized,
      durationMonths: parseDuration(durationRaw, title),
      entryLevel: parseEntryLevel(entryLabel, title),
    };
  });
}

function indexDocuments(documents) {
  const byTitle = new Map();
  for (const doc of documents) {
    const stored = typeof doc.title?.de === 'string' ? doc.title.de : '';
    const normalized = normalizeTitle(stored);
    if (!normalized) {
      throw new Error(`${doc.externalId || doc.key}: missing German title`);
    }
    const existing = byTitle.get(normalized);
    if (existing) {
      throw new Error(
        `Two apprenticeships normalize to the same title: ${existing.externalId} and ${doc.externalId}`
      );
    }
    byTitle.set(normalized, doc);
  }
  return byTitle;
}

function matchRows(rows, documents) {
  const byTitle = indexDocuments(documents);
  const matched = [];
  const missingInDb = [];

  for (const row of rows) {
    const doc = byTitle.get(row.normalized);
    if (!doc) {
      missingInDb.push(row.title);
      continue;
    }
    byTitle.delete(row.normalized);
    matched.push({ row, doc });
  }

  const missingInFile = [...byTitle.values()].map((doc) => doc.title?.de || doc.externalId);
  missingInFile.sort((a, b) => a.localeCompare(b, 'de'));
  return { matched, missingInDb, missingInFile };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const rows = parseFile(args.file);
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/career-path-explorer';
  await mongoose.connect(uri);

  const documents = await Apprenticeship.find({})
    .select('externalId key title.de durationMonths entryLevel')
    .lean();
  const { matched, missingInDb, missingInFile } = matchRows(rows, documents);

  console.log('=== Enrich apprenticeship duration and entry level ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${missingInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);

  if (missingInDb.length) {
    console.log('');
    console.log('Rows with no apprenticeship document:');
    for (const title of missingInDb) console.log(`  - ${title}`);
  }
  if (missingInFile.length) {
    console.log('');
    console.log('Documents with no row in the file (left unchanged):');
    for (const title of missingInFile) console.log(`  - ${title}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} file row(s) did not match an apprenticeship`);
  }

  const sample = matched.slice(0, 5);
  console.log('');
  console.log('Sample:');
  for (const { row, doc } of sample) {
    console.log(
      `  - ${doc.externalId} | ${row.durationMonths} months | ${row.entryLevel.join(', ')}`
    );
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.map(({ row, doc }) => ({
    updateOne: {
      filter: { externalId: doc.externalId },
      update: {
        $set: {
          durationMonths: row.durationMonths,
          entryLevel: row.entryLevel,
        },
      },
    },
  }));

  const result = await Apprenticeship.bulkWrite(ops, { ordered: false });
  const stillEmpty = await Apprenticeship.countDocuments({
    $or: [
      { durationMonths: null },
      { entryLevel: null },
      { entryLevel: { $size: 0 } },
    ],
  });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:    ${result.matchedCount}`);
  console.log(`  modified:   ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[enrichApprenticeshipDurationEntry] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
