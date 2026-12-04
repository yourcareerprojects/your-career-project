#!/usr/bin/env node
/**
 * Split Staatsexamen subjects that have two or three examinations.
 *
 * The existing key, such as stud.rechtswissenschaft.staatsexamen, stays the
 * first examination. Certificate gates already point at that key.
 * A later examination is a new document. The previous examination leads to it.
 *
 * Usage:
 *   node scripts/splitStaatsexamenStages.js --dry-run
 *   node scripts/splitStaatsexamenStages.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const Link = require('../src/server/models/Link');
const { germanTitle } = require('./lib/studyProgramSubjects');
const {
  STAGES,
  stageLevels,
  semestersFor,
  laterStageDocument,
  linksForStage,
  generatedStageLinkFilter,
} = require('./lib/staatsexamenStages');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function englishTitle(doc, name) {
  const en = doc.title && doc.title.en && doc.title.en.trim();
  if (!en) throw new Error(`${name}: missing English title`);
  return en;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const documents = await StudyProgram.find({ degreeLevel: 'staatsexamen' }).lean();
  const byName = new Map();
  for (const doc of documents) {
    const name = germanTitle(doc);
    if (byName.has(name)) throw new Error(`More than one first Staatsexamen is titled "${name}"`);
    byName.set(name, doc);
  }

  const missing = Object.keys(STAGES).filter((name) => !byName.has(name));
  if (missing.length) throw new Error(`Missing first Staatsexamen: ${missing.join('; ')}`);

  const laterDocuments = [];
  const semesterUpdates = [];
  const links = [];
  for (const [name, source] of byName) {
    const levels = stageLevels(name);
    if (!levels) continue;
    const en = englishTitle(source, name);
    const firstSemesters = semestersFor(name, 'staatsexamen');
    if (source.standardSemesters !== firstSemesters) {
      semesterUpdates.push({ key: source.key, semesters: firstSemesters });
    }
    for (const level of levels.slice(1)) {
      laterDocuments.push(laterStageDocument(source, name, en, level));
    }
    links.push(...linksForStage(name, source.subjectKey));
  }

  for (const doc of laterDocuments) {
    const error = new StudyProgram(doc).validateSync();
    if (error) throw new Error(`${doc.key}: ${error.message}`);
  }

  console.log('=== Split Staatsexamen stages ===');
  console.log(`  First examinations: ${documents.length}`);
  console.log(`  Subjects split:     ${Object.keys(STAGES).length}`);
  console.log(`  Later documents:    ${laterDocuments.length}`);
  console.log(`  Semester updates:   ${semesterUpdates.length}`);
  console.log(`  Links:              ${links.length}`);
  console.log(`  Dry run:            ${args.dryRun}`);
  for (const doc of laterDocuments) {
    console.log(`    ${doc.key}  ${doc.standardSemesters} semesters`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  for (const update of semesterUpdates) {
    await StudyProgram.updateOne(
      { key: update.key },
      { $set: { standardSemesters: update.semesters } }
    );
  }

  let created = 0;
  let updated = 0;
  for (const doc of laterDocuments) {
    const existing = await StudyProgram.findOne({ key: doc.key });
    if (!existing) {
      await StudyProgram.create(doc);
      created += 1;
      continue;
    }
    existing.title = doc.title;
    existing.shortDescription = doc.shortDescription;
    existing.routes = doc.routes;
    existing.checks = doc.checks;
    existing.standardSemesters = doc.standardSemesters;
    existing.iscoGroup = doc.iscoGroup;
    existing.domain = doc.domain;
    existing.relatedEscoIds = doc.relatedEscoIds;
    existing.externalId = doc.externalId;
    existing.source = doc.source;
    existing.sourceVersion = doc.sourceVersion;
    existing.status = doc.status;
    await existing.save();
    updated += 1;
  }

  const desired = new Set(links.map((link) => `${link.fromId}|${link.toId}`));
  let linksCreated = 0;
  let linksUpdated = 0;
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
      linksCreated += 1;
      continue;
    }
    existing.directed = true;
    existing.reason = link.reason;
    existing.strength = link.strength;
    existing.source = link.source;
    await existing.save();
    linksUpdated += 1;
  }

  const stale = await Link.find(generatedStageLinkFilter());
  let removed = 0;
  for (const link of stale) {
    if (desired.has(`${link.fromId}|${link.toId}`)) continue;
    await link.deleteOne();
    removed += 1;
  }

  const storedPrograms = await StudyProgram.countDocuments();
  const storedLinks = await Link.countDocuments(generatedStageLinkFilter());
  console.log('');
  console.log('Write result:');
  console.log(`  documents created: ${created}`);
  console.log(`  documents updated: ${updated}`);
  console.log(`  links created:     ${linksCreated}`);
  console.log(`  links updated:     ${linksUpdated}`);
  console.log(`  links removed:     ${removed}`);
  console.log(`  stage links:       ${storedLinks}`);
  console.log(`  study programs:    ${storedPrograms}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[splitStaatsexamenStages] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
