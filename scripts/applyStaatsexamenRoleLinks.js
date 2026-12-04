#!/usr/bin/env node
/**
 * Upsert the reviewed Staatsexamen-to-role links.
 *
 * Usage:
 *   node scripts/applyStaatsexamenRoleLinks.js --dry-run
 *   node scripts/applyStaatsexamenRoleLinks.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const StudyProgram = require('../src/server/models/StudyProgram');
const CareerPath = require('../src/server/models/CareerPath');
const {
  staatsexamenRoleLinks,
  generatedStaatsexamenRoleFilter,
} = require('./lib/staatsexamenRoleLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function assertEndpointsExist(links) {
  const programIds = [...new Set(links.map((link) => link.fromId))];
  const roleIds = [...new Set(links.map((link) => link.toId))];
  const programs = await StudyProgram.find({ key: { $in: programIds } }).select('key').lean();
  const roles = await CareerPath.find({ escoId: { $in: roleIds } }).select('escoId').lean();
  const programKeys = new Set(programs.map((program) => program.key));
  const escoIds = new Set(roles.map((role) => role.escoId));
  const missingPrograms = programIds.filter((id) => !programKeys.has(id));
  const missingRoles = roleIds.filter((id) => !escoIds.has(id));
  if (missingPrograms.length) {
    throw new Error(`No study program exists for: ${missingPrograms.join(', ')}`);
  }
  if (missingRoles.length) {
    throw new Error(`No role exists for: ${missingRoles.join(', ')}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const links = staatsexamenRoleLinks();
  const byStrength = links.reduce((counts, link) => {
    counts[link.strength] = (counts[link.strength] || 0) + 1;
    return counts;
  }, {});

  console.log('=== Apply Staatsexamen role links ===');
  console.log(`  Links:     ${links.length}`);
  console.log(`  Strength 1: ${byStrength[1] || 0}`);
  console.log(`  Strength 2: ${byStrength[2] || 0}`);
  console.log(`  Strength 3: ${byStrength[3] || 0}`);
  console.log(`  Dry run:   ${args.dryRun}`);

  await assertEndpointsExist(links);

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const desired = new Set(links.map((link) => `${link.fromId}|${link.toId}`));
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
    existing.directed = true;
    existing.reason = link.reason;
    existing.strength = link.strength;
    existing.source = link.source;
    await existing.save();
    updated += 1;
  }

  const stale = await Link.find(generatedStaatsexamenRoleFilter());
  let removed = 0;
  for (const link of stale) {
    if (desired.has(`${link.fromId}|${link.toId}`)) continue;
    await link.deleteOne();
    removed += 1;
  }

  const stored = await Link.countDocuments(generatedStaatsexamenRoleFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  removed: ${removed}`);
  console.log(`  staatsexamen role links stored: ${stored}`);
  console.log(`  links in collection: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyStaatsexamenRoleLinks] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
