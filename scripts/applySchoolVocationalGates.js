#!/usr/bin/env node
/**
 * Upsert Fachschule vocational gates into links.
 *
 * A bachelor or Staatsexamen is linked when a vocational route names a title
 * the Fachschule awards. An existing certificate gate for the same pair keeps
 * its certificate sentence, and this script adds the vocational sentence.
 *
 * Usage:
 *   node scripts/applySchoolVocationalGates.js
 *   node scripts/applySchoolVocationalGates.js --dry-run
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const SchoolForm = require('../src/server/models/SchoolForm');
const StudyProgram = require('../src/server/models/StudyProgram');
const {
  FACHSCHULE_KEY,
  vocationalGatePlan,
  withVocationalReason,
  withoutVocationalReason,
  VOCATIONAL_GATE_MARK,
} = require('./lib/schoolVocationalGates');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function printPhrases(label, phrases) {
  console.log('');
  console.log(label);
  if (phrases.length === 0) {
    console.log('  (none)');
    return;
  }
  for (const phrase of phrases) {
    const titles = phrase.titles.length ? phrase.titles.join(', ') : 'left as text';
    console.log(`  ${phrase.count}\t${titles}\t${phrase.phrase}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const school = await SchoolForm.findOne({ key: FACHSCHULE_KEY, status: 'active' })
    .select('key qualifications')
    .lean();
  if (!school) throw new Error(`No active school form for ${FACHSCHULE_KEY}`);

  const studyPrograms = await StudyProgram.find({
    status: 'active',
    degreeLevel: { $in: ['bachelor', 'staatsexamen'] },
  })
    .select('key degreeLevel routes')
    .lean();

  const plan = vocationalGatePlan(school, studyPrograms);
  const desiredIds = new Set(plan.links.map((link) => link.toId));
  const existing = await Link.find({
    fromType: 'schoolform',
    fromId: school.key,
    toType: 'studyProgram',
    relationType: 'leads_to',
  });
  const existingByTarget = new Map(existing.map((doc) => [doc.toId, doc]));

  let create = 0;
  let merge = 0;
  let longest = 0;
  for (const link of plan.links) {
    const current = existingByTarget.get(link.toId);
    const reason = withVocationalReason(current && current.reason, link.reason);
    if (reason.length > longest) longest = reason.length;
    if (current) merge += 1;
    else create += 1;
  }

  const matched = plan.phrases.filter((phrase) => phrase.titles.length > 0);
  const excluded = plan.phrases.filter((phrase) => phrase.titles.length === 0);

  console.log('=== Apply Fachschule vocational gates ===');
  console.log(`  First degrees:     ${studyPrograms.length}`);
  console.log(`  Links:             ${plan.links.length}`);
  console.log(`  New links:         ${create}`);
  console.log(`  Added to existing: ${merge}`);
  console.log(`  Longest reason:    ${longest}`);
  console.log(`  Dry run:           ${args.dryRun}`);
  printPhrases('Titles that become a gate:', matched);
  printPhrases('Routes left as text:', excluded);

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  for (const link of plan.links) {
    const current = existingByTarget.get(link.toId);
    if (!current) {
      await Link.create(link);
      continue;
    }
    current.reason = withVocationalReason(current.reason, link.reason);
    current.directed = true;
    current.source = 'manual';
    current.strength = 1;
    await current.save();
  }

  let removed = 0;
  let restored = 0;
  for (const current of existing) {
    if (desiredIds.has(current.toId)) continue;
    if (!current.reason || !current.reason.includes(VOCATIONAL_GATE_MARK)) continue;
    const certificate = withoutVocationalReason(current.reason);
    if (!certificate) {
      await current.deleteOne();
      removed += 1;
      continue;
    }
    current.reason = certificate;
    await current.save();
    restored += 1;
  }

  const stored = await Link.countDocuments({
    fromType: 'schoolform',
    fromId: school.key,
    toType: 'studyProgram',
    relationType: 'leads_to',
    reason: { $regex: VOCATIONAL_GATE_MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') },
  });
  const total = await Link.countDocuments();

  console.log('');
  console.log('Write result:');
  console.log(`  created: ${create}`);
  console.log(`  updated: ${merge}`);
  console.log(`  vocational gates stored: ${stored}`);
  console.log(`  removed: ${removed}`);
  console.log(`  certificate sentence restored: ${restored}`);
  console.log(`  links in collection: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolVocationalGates] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
