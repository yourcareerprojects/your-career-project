#!/usr/bin/env node
/**
 * Upsert one link from each apprenticeship to its training occupation.
 *
 * The role id is the de-ausbildung- value on relatedEscoIds. Other roles in
 * the same ISCO group are not linked here.
 *
 * Usage:
 *   node scripts/applyApprenticeshipTrainingRoles.js
 *   node scripts/applyApprenticeshipTrainingRoles.js --dry-run
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const CareerPath = require('../src/server/models/CareerPath');
const {
  TRAINING_ROLE_PREFIX,
  TRAINING_ROLE_REASON,
  apprenticeshipTrainingRoleLinks,
  generatedTrainingRoleFilter,
} = require('./lib/apprenticeshipTrainingRoleLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const apprenticeships = await Apprenticeship.find({})
    .select('key relatedEscoIds status')
    .lean();
  const trainingIds = apprenticeships.flatMap((apprenticeship) => (
    Array.isArray(apprenticeship.relatedEscoIds) ? apprenticeship.relatedEscoIds : []
  )).filter((id) => typeof id === 'string' && id.startsWith(TRAINING_ROLE_PREFIX));
  const roles = await CareerPath.find({ escoId: { $in: trainingIds } })
    .select('escoId')
    .lean();

  const plan = apprenticeshipTrainingRoleLinks(
    apprenticeships,
    roles.map((role) => role.escoId)
  );
  const byStatus = new Map();
  const linkedKeys = new Set(plan.links.map((link) => link.fromId));
  for (const apprenticeship of apprenticeships) {
    if (!linkedKeys.has(apprenticeship.key)) continue;
    const status = apprenticeship.status || 'active';
    byStatus.set(status, (byStatus.get(status) || 0) + 1);
  }

  console.log('=== Apply apprenticeship training-role links ===');
  console.log(`  Apprenticeships: ${apprenticeships.length}`);
  console.log(`  Links:           ${plan.links.length}`);
  console.log(`  Skipped:         ${plan.skipped.length}`);
  for (const [status, count] of [...byStatus.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(`  ${status}: ${count}`);
  }
  console.log(`  Dry run:         ${args.dryRun}`);
  if (plan.skipped.length) {
    console.log(`  Skipped keys:    ${plan.skipped.join(', ')}`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const desired = new Set(plan.links.map((link) => `${link.fromId}|${link.toId}`));
  let created = 0;
  let updated = 0;
  for (const link of plan.links) {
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

  const stale = await Link.find(generatedTrainingRoleFilter());
  let removed = 0;
  for (const link of stale) {
    if (desired.has(`${link.fromId}|${link.toId}`)) continue;
    await link.deleteOne();
    removed += 1;
  }

  const stored = await Link.countDocuments(generatedTrainingRoleFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  created: ${created}`);
  console.log(`  updated: ${updated}`);
  console.log(`  removed: ${removed}`);
  console.log(`  training-role links stored: ${stored}`);
  console.log(`  links in collection: ${total}`);
  console.log(`  reason: ${TRAINING_ROLE_REASON}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyApprenticeshipTrainingRoles] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
