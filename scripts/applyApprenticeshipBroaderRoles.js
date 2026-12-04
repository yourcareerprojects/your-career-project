#!/usr/bin/env node
/**
 * Upsert the reviewed broader apprenticeship-to-role links.
 * These are directed leads_to links at strength 1.
 * The training-occupation links stay untouched.
 *
 * Usage:
 *   node scripts/applyApprenticeshipBroaderRoles.js --dry-run
 *   node scripts/applyApprenticeshipBroaderRoles.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const CareerPath = require('../src/server/models/CareerPath');
const { generatedTrainingRoleFilter } = require('./lib/apprenticeshipTrainingRoleLinks');
const {
  apprenticeshipBroaderRoleLinks,
  generatedApprenticeshipBroaderRoleFilter,
} = require('./lib/apprenticeshipBroaderRoleLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function assertEndpointsExist(links) {
  const apprenticeshipIds = [...new Set(links.map((link) => link.fromId))];
  const roleIds = [...new Set(links.map((link) => link.toId))];
  const apprenticeships = await Apprenticeship.find({ key: { $in: apprenticeshipIds } }).select('key').lean();
  const roles = await CareerPath.find({ escoId: { $in: roleIds } }).select('escoId').lean();
  const keys = new Set(apprenticeships.map((apprenticeship) => apprenticeship.key));
  const escoIds = new Set(roles.map((role) => role.escoId));
  const missingApprenticeships = apprenticeshipIds.filter((id) => !keys.has(id));
  const missingRoles = roleIds.filter((id) => !escoIds.has(id));
  if (missingApprenticeships.length) {
    throw new Error(`No apprenticeship exists for: ${missingApprenticeships.join(', ')}`);
  }
  if (missingRoles.length) {
    throw new Error(`No role exists for: ${missingRoles.join(', ')}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const links = apprenticeshipBroaderRoleLinks();
  const trainingBefore = await Link.countDocuments(generatedTrainingRoleFilter());

  console.log('=== Apply apprenticeship broader role links ===');
  console.log(`  Links:            ${links.length}`);
  console.log(`  Strength 1:       ${links.filter((link) => link.strength === 1).length}`);
  console.log(`  Training links:   ${trainingBefore}`);
  console.log(`  Dry run:          ${args.dryRun}`);

  await assertEndpointsExist(links);

  const desired = new Set(links.map((link) => `${link.fromId}|${link.toId}`));
  const existingRows = await Link.find(generatedApprenticeshipBroaderRoleFilter()).select('fromId toId').lean();
  const wouldRemove = existingRows.filter((link) => !desired.has(`${link.fromId}|${link.toId}`));
  console.log(`  Already stored in this set: ${existingRows.length}`);
  console.log(`  Outside the reviewed set:   ${wouldRemove.length}`);

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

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
    if (existing && existing.source !== 'manual') {
      throw new Error(`Refusing to overwrite ${existing.source} link ${link.fromId} -> ${link.toId}`);
    }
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

  const stale = await Link.find(generatedApprenticeshipBroaderRoleFilter());
  let removed = 0;
  for (const link of stale) {
    if (desired.has(`${link.fromId}|${link.toId}`)) continue;
    if (link.source !== 'manual') {
      throw new Error(`Refusing to remove ${link.source} link ${link.fromId} -> ${link.toId}`);
    }
    await link.deleteOne();
    removed += 1;
  }

  const stored = await Link.countDocuments(generatedApprenticeshipBroaderRoleFilter());
  const trainingAfter = await Link.countDocuments(generatedTrainingRoleFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  removed: ${removed}`);
  console.log(`  broader role links stored: ${stored}`);
  console.log(`  training links: ${trainingAfter}`);
  console.log(`  links in collection: ${total}`);

  if (stored !== links.length) {
    throw new Error(`Expected ${links.length} stored broader role links, found ${stored}`);
  }
  if (trainingAfter !== trainingBefore) {
    throw new Error(`Training-role links changed from ${trainingBefore} to ${trainingAfter}`);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyApprenticeshipBroaderRoles] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
