#!/usr/bin/env node
/**
 * Upsert the reviewed school-form ladder into links.
 *
 * Each row is one directed connection. School forms are referenced by key.
 * Running again updates reason and strength for the same endpoints.
 *
 * Usage:
 *   node scripts/applySchoolFormLadder.js
 *   node scripts/applySchoolFormLadder.js --dry-run
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const steps = require('./data/school-form-ladder');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function payload(step) {
  return {
    fromType: 'schoolform',
    fromId: step.from,
    toType: 'schoolform',
    toId: step.to,
    relationType: step.relationType,
    directed: true,
    reason: step.reason,
    strength: step.strength,
    source: 'manual',
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const rows = steps.map(payload);
  const seen = new Set();
  for (const row of rows) {
    const key = [row.fromId, row.toId, row.relationType].join('|');
    if (seen.has(key)) throw new Error(`Duplicate ladder row: ${key}`);
    seen.add(key);
  }

  console.log('=== Apply school-form ladder ===');
  console.log(`  Links:   ${rows.length}`);
  console.log(`  Dry run: ${args.dryRun}`);

  if (args.dryRun) return;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  let created = 0;
  let updated = 0;
  for (const row of rows) {
    const filter = {
      fromType: row.fromType,
      fromId: row.fromId,
      toType: row.toType,
      toId: row.toId,
      relationType: row.relationType,
    };
    const existing = await Link.findOne(filter);
    if (!existing) {
      await Link.create(row);
      created += 1;
      continue;
    }
    existing.directed = row.directed;
    existing.reason = row.reason;
    existing.strength = row.strength;
    existing.source = row.source;
    await existing.save();
    updated += 1;
  }

  const stored = await Link.countDocuments({
    fromType: 'schoolform',
    toType: 'schoolform',
    source: 'manual',
  });
  const gymnasium = await Link.findOne({
    fromType: 'schoolform',
    fromId: 'school.realschule',
    toType: 'schoolform',
    toId: 'school.gymnasium',
    relationType: 'advancement',
  }).lean();

  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  school-form links stored: ${stored}`);
  console.log(`  Realschule → Gymnasium: ${gymnasium ? `strength ${gymnasium.strength}` : 'missing'}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolFormLadder] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
