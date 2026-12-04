#!/usr/bin/env node
/**
 * Upsert the reviewed munitions, statistics, deputy-executive, construction-diving,
 * vehicle-testing, garment-sewing, animal-shelter, and animal-training links.
 * Advancement and adjacent links are directed. Lateral links are undirected.
 *
 * Usage:
 *   node scripts/applySprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks.js --dry-run
 *   node scripts/applySprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const CareerPath = require('../src/server/models/CareerPath');
const {
  sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks,
  generatedSprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinksFilter,
} = require('./lib/sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks');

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
  const excluded = roleIds.filter((id) => {
    const role = byId.get(id);
    return role?.simulationExcluded === true || role?.simulationExcluded === 'true';
  });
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

  const links = sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks();
  const byRelation = links.reduce((counts, link) => {
    counts[link.relationType] = (counts[link.relationType] || 0) + 1;
    return counts;
  }, {});

  console.log('=== Apply munitions, statistics, deputy executive, construction diving, vehicle testing, garment sewing, animal shelter, and animal training role links ===');
  console.log(`  Links:        ${links.length}`);
  console.log(`  Advancement:  ${byRelation.advancement || 0}`);
  console.log(`  Lateral:      ${byRelation.lateral || 0}`);
  console.log(`  Adjacent:     ${byRelation.adjacent || 0}`);
  console.log(`  Dry run:      ${args.dryRun}`);

  await assertEndpointsExist(links);

  const existingRows = await Link.find(generatedSprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinksFilter())
    .select('fromId toId relationType')
    .lean();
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

  const stored = await Link.countDocuments(generatedSprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinksFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  munitions statistics deputy diving test driving tailoring shelter trainer role links stored: ${stored}`);
  console.log(`  links in collection: ${total}`);

  if (stored !== links.length) {
    throw new Error(`Expected ${links.length} stored links, found ${stored}`);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
