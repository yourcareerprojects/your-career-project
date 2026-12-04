#!/usr/bin/env node
/**
 * Upsert the reviewed role-to-role links.
 * Advancement links are directed. The lateral link is undirected.
 *
 * Usage:
 *   node scripts/applyRoleRoleLinks.js --dry-run
 *   node scripts/applyRoleRoleLinks.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const CareerPath = require('../src/server/models/CareerPath');
const {
  roleRoleLinks,
  generatedRoleRoleFilter,
} = require('./lib/roleRoleLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function assertEndpointsExist(links) {
  const roleIds = [...new Set(links.flatMap((link) => [link.fromId, link.toId]))];
  const roles = await CareerPath.find({ escoId: { $in: roleIds } })
    .select('escoId simulationExcluded')
    .lean();
  const byId = new Map(roles.map((role) => [role.escoId, role]));
  const missing = roleIds.filter((id) => !byId.has(id));
  const excluded = roleIds.filter((id) => byId.get(id)?.simulationExcluded === true);
  if (missing.length) {
    throw new Error(`No role exists for: ${missing.join(', ')}`);
  }
  if (excluded.length) {
    throw new Error(`Role is simulationExcluded: ${excluded.join(', ')}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const links = roleRoleLinks();
  const byStrength = links.reduce((counts, link) => {
    counts[link.strength] = (counts[link.strength] || 0) + 1;
    return counts;
  }, {});
  const byRelation = links.reduce((counts, link) => {
    counts[link.relationType] = (counts[link.relationType] || 0) + 1;
    return counts;
  }, {});

  console.log('=== Apply role-to-role links ===');
  console.log(`  Links:        ${links.length}`);
  console.log(`  Advancement:  ${byRelation.advancement || 0}`);
  console.log(`  Lateral:      ${byRelation.lateral || 0}`);
  console.log(`  Strength 2:   ${byStrength[2] || 0}`);
  console.log(`  Strength 3:   ${byStrength[3] || 0}`);
  console.log(`  Dry run:      ${args.dryRun}`);

  await assertEndpointsExist(links);

  const existingRows = await Link.find(generatedRoleRoleFilter()).select('fromId toId relationType').lean();
  console.log(`  Already stored in this set: ${existingRows.length}`);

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

  const stored = await Link.countDocuments(generatedRoleRoleFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  role-to-role links stored: ${stored}`);
  console.log(`  links in collection: ${total}`);

  if (stored !== links.length) {
    throw new Error(`Expected ${links.length} stored role-to-role links, found ${stored}`);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyRoleRoleLinks] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
