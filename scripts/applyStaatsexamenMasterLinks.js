#!/usr/bin/env node
/**
 * Upsert the reviewed first-Staatsexamen-to-master links.
 *
 * Usage:
 *   node scripts/applyStaatsexamenMasterLinks.js --dry-run
 *   node scripts/applyStaatsexamenMasterLinks.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const StudyProgram = require('../src/server/models/StudyProgram');
const {
  staatsexamenMasterLinks,
  generatedStaatsexamenMasterFilter,
} = require('./lib/staatsexamenMasterLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function assertEndpointsExist(links) {
  const ids = [...new Set(links.flatMap((link) => [link.fromId, link.toId]))];
  const programs = await StudyProgram.find({ key: { $in: ids } }).select('key').lean();
  const keys = new Set(programs.map((program) => program.key));
  const missing = ids.filter((id) => !keys.has(id));
  if (missing.length) {
    throw new Error(`No study program exists for: ${missing.join(', ')}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const links = staatsexamenMasterLinks();
  const byStrength = links.reduce((counts, link) => {
    counts[link.strength] = (counts[link.strength] || 0) + 1;
    return counts;
  }, {});

  console.log('=== Apply Staatsexamen master links ===');
  console.log(`  Links:      ${links.length}`);
  console.log(`  Strength 1: ${byStrength[1] || 0}`);
  console.log(`  Strength 2: ${byStrength[2] || 0}`);
  console.log(`  Strength 3: ${byStrength[3] || 0}`);
  console.log(`  Dry run:    ${args.dryRun}`);

  await assertEndpointsExist(links);

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const desired = new Set(links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`));
  let created = 0;
  let updated = 0;
  for (const link of links) {
    const existing = await Link.findOne({
      fromType: link.fromType,
      fromId: link.fromId,
      toType: link.toType,
      toId: link.toId,
      relationType: link.relationType,
    });
    if (!existing) {
      await Link.create(link);
      created += 1;
      continue;
    }
    existing.directed = link.directed;
    existing.reason = link.reason;
    existing.strength = link.strength;
    existing.source = link.source;
    await existing.save();
    updated += 1;
  }

  const stale = await Link.find(generatedStaatsexamenMasterFilter());
  let removed = 0;
  for (const link of stale) {
    if (desired.has(`${link.fromId}|${link.toId}|${link.relationType}`)) continue;
    await link.deleteOne();
    removed += 1;
  }

  const stored = await Link.countDocuments(generatedStaatsexamenMasterFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  removed: ${removed}`);
  console.log(`  staatsexamen master links stored: ${stored}`);
  console.log(`  links in collection: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyStaatsexamenMasterLinks] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
