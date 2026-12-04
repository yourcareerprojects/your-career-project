#!/usr/bin/env node
/**
 * Replace generated school-certificate gates in links.
 *
 * A school form that awards a mapped qualification links to every active
 * apprenticeship or first degree that accepts that certificate. One directed
 * leads_to link per pair, strength 1, source manual.
 *
 * Usage:
 *   node scripts/applySchoolCertificateGates.js
 *   node scripts/applySchoolCertificateGates.js --dry-run
 */
require('dotenv').config();

const mongoose = require('mongoose');
const Link = require('../src/server/models/Link');
const SchoolForm = require('../src/server/models/SchoolForm');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const StudyProgram = require('../src/server/models/StudyProgram');
const {
  certificateGateLinks,
  generatedCertificateGateFilter,
} = require('./lib/schoolCertificateGates');
const {
  VOCATIONAL_GATE_MARK,
  withVocationalReason,
} = require('./lib/schoolVocationalGates');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function countBy(links, field) {
  const counts = new Map();
  for (const link of links) {
    const key = link[field];
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const schools = await SchoolForm.find({ status: 'active' })
    .select('key qualifications')
    .lean();
  const apprenticeships = await Apprenticeship.find({ status: 'active' })
    .select('key entryLevel')
    .lean();
  const studyPrograms = await StudyProgram.find({
    status: 'active',
    degreeLevel: { $in: ['bachelor', 'staatsexamen'] },
  })
    .select('key degreeLevel routes.type')
    .lean();

  const links = certificateGateLinks(schools, apprenticeships, studyPrograms);
  const apprenticeshipLinks = links.filter((link) => link.toType === 'apprenticeship').length;
  const studyLinks = links.filter((link) => link.toType === 'studyProgram').length;

  console.log('=== Apply school certificate gates ===');
  console.log(`  Schools:          ${schools.length}`);
  console.log(`  Apprenticeships:  ${apprenticeships.length}`);
  console.log(`  First degrees:    ${studyPrograms.length}`);
  console.log(`  Links:            ${links.length}`);
  console.log(`  → apprenticeship: ${apprenticeshipLinks}`);
  console.log(`  → study program:  ${studyLinks}`);
  console.log(`  Dry run:          ${args.dryRun}`);
  console.log('');
  console.log('Links by school:');
  for (const [key, count] of countBy(links, 'fromId')) {
    console.log(`  ${key}: ${count}`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const vocationalMark = VOCATIONAL_GATE_MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const enriched = await Link.find({
    fromType: 'schoolform',
    toType: { $in: ['apprenticeship', 'studyProgram'] },
    relationType: 'leads_to',
    reason: { $regex: vocationalMark },
  });
  const enrichedByKey = new Map(
    enriched.map((doc) => [`${doc.fromId}|${doc.toType}|${doc.toId}`, doc])
  );

  const removed = await Link.deleteMany(generatedCertificateGateFilter());
  const fresh = [];
  let refreshed = 0;
  for (const link of links) {
    const current = enrichedByKey.get(`${link.fromId}|${link.toType}|${link.toId}`);
    if (!current) {
      fresh.push(link);
      continue;
    }
    current.reason = withVocationalReason(link.reason, current.reason.slice(current.reason.indexOf(VOCATIONAL_GATE_MARK)));
    current.directed = true;
    current.source = 'manual';
    current.strength = 1;
    await current.save();
    refreshed += 1;
  }
  if (fresh.length) await Link.insertMany(fresh);

  const stored = await Link.countDocuments(generatedCertificateGateFilter());
  const total = await Link.countDocuments();
  console.log('');
  console.log('Write result:');
  console.log(`  removed: ${removed.deletedCount}`);
  console.log(`  written: ${fresh.length}`);
  console.log(`  vocational sentence kept: ${refreshed}`);
  console.log(`  certificate gates stored: ${stored}`);
  console.log(`  links in collection: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applySchoolCertificateGates] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
