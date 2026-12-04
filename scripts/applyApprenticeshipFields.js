#!/usr/bin/env node
/**
 * Store the Fachrichtung of each apprenticeship.
 *
 * Matches documents by German title, then English title. Writes orientations,
 * neighbouring fields, Berufsoberschule fields, and Fachschule titles.
 * An occupation the map does not know is left unchanged and reported.
 *
 * Usage:
 *   node scripts/applyApprenticeshipFields.js
 *   node scripts/applyApprenticeshipFields.js --dry-run
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const { classifyApprenticeshipTitle } = require('../src/constants/apprenticeshipFields');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function main() {
  const { dryRun } = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/career-path-explorer';
  await mongoose.connect(uri);

  const docs = await Apprenticeship.find({})
    .select('key title orientations adjacentOrientations schoolOrientations fachschuleQualifications')
    .lean();

  const operations = [];
  const unmatched = [];
  for (const doc of docs) {
    const fields = classifyApprenticeshipTitle(doc.title?.de || '')
      || classifyApprenticeshipTitle(doc.title?.en || '');
    if (!fields) {
      unmatched.push(doc.title?.de || doc.title?.en || doc.key);
      continue;
    }
    operations.push({
      updateOne: {
        filter: { key: doc.key },
        update: {
          $set: {
            orientations: [...fields.orientations],
            adjacentOrientations: [...fields.adjacent],
            schoolOrientations: [...fields.school],
            fachschuleQualifications: [...fields.certificates],
          },
        },
      },
    });
  }

  console.log('=== Apply apprenticeship fields ===');
  console.log(`  Documents: ${docs.length}`);
  console.log(`  Mapped: ${operations.length}`);
  console.log(`  Unmatched: ${unmatched.length}`);
  for (const title of unmatched) console.log(`  - ${title}`);

  if (!dryRun && operations.length) {
    const result = await Apprenticeship.bulkWrite(operations);
    console.log(`  Modified: ${result.modifiedCount}`);
  } else if (dryRun) {
    console.log('  Dry run: no documents written');
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
