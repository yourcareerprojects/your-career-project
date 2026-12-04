#!/usr/bin/env node
/**
 * Split each study program into one document per degree.
 *
 * subjectKey keeps the previous key (stud.informatik).
 * The document key becomes stud.informatik.bachelor, and so on.
 * Title, description, and domain are copied onto each degree.
 * A bachelor that qualifies for a master becomes a directed leads_to link.
 * Area rules such as "Bachelor in einem ingenieurwissenschaftlichen Fach" stay text.
 *
 * Usage:
 *   node scripts/splitStudyProgramsByDegree.js --dry-run
 *   node scripts/splitStudyProgramsByDegree.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const Link = require('../src/server/models/Link');
const { degreeKey } = require('./lib/studyProgramSubjects');
const {
  linksForMasters,
  generatedMasterLinkFilter,
} = require('./lib/studyProgramDegreeLinks');

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function degreeList(doc) {
  if (Array.isArray(doc.degreeLevel)) return doc.degreeLevel.filter(Boolean);
  if (typeof doc.degreeLevel === 'string' && doc.degreeLevel) return [doc.degreeLevel];
  return [];
}

function rowFor(rows, level) {
  if (!Array.isArray(rows)) return null;
  return rows.find((row) => row && row.degreeLevel === level) || null;
}

function splitDocument(doc) {
  const degrees = degreeList(doc);
  if (!degrees.length) {
    throw new Error(`${doc.key}: degree list is empty`);
  }
  const subjectKey = doc.subjectKey || doc.key;
  return degrees.map((level) => {
    const entry = rowFor(doc.entryLevel, level);
    const semesters = rowFor(doc.standardSemesters, level);
    const routes = doc.routes && !Array.isArray(doc.entryLevel) ? doc.routes : (entry && entry.routes) || [];
    const checks = doc.checks && !Array.isArray(doc.entryLevel) ? doc.checks : (entry && entry.checks) || [];
    const standardSemesters = typeof doc.standardSemesters === 'number'
      ? doc.standardSemesters
      : (semesters ? semesters.semesters : null);
    return {
      subjectKey,
      key: degreeKey(subjectKey, level),
      degreeLevel: level,
      title: doc.title,
      shortDescription: doc.shortDescription || { en: [], de: [] },
      routes,
      checks,
      standardSemesters,
      iscoGroup: doc.iscoGroup || null,
      domain: doc.domain || null,
      relatedEscoIds: doc.relatedEscoIds || [],
      externalId: doc.externalId || subjectKey,
      source: doc.source || null,
      sourceVersion: doc.sourceVersion || null,
      status: doc.status || 'active',
    };
  });
}

async function refreshMasterLinks(documents) {
  const links = linksForMasters(documents);
  const removed = await Link.deleteMany(generatedMasterLinkFilter());
  if (links.length) await Link.insertMany(links);
  return { links: links.length, removed: removed.deletedCount };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const raw = await mongoose.connection.collection('studyprograms').find({}).toArray();
  const legacy = raw.filter((doc) => Array.isArray(doc.degreeLevel));
  const current = raw.filter((doc) => typeof doc.degreeLevel === 'string' && doc.subjectKey);
  if (legacy.length && current.length) {
    throw new Error('studyprograms is only partly split. Stop and inspect the collection before continuing.');
  }

  console.log('=== Split study programs by degree ===');
  console.log(`  Documents now: ${raw.length}`);
  console.log(`  Combined:      ${legacy.length}`);
  console.log(`  Already split: ${current.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);

  let nextDocuments = current;
  if (legacy.length) {
    const replacements = legacy.flatMap(splitDocument);
    const degreeCounts = new Map();
    for (const doc of replacements) {
      degreeCounts.set(doc.degreeLevel, (degreeCounts.get(doc.degreeLevel) || 0) + 1);
    }
    console.log(`  Documents after split: ${replacements.length}`);
    for (const [level, count] of degreeCounts) {
      console.log(`    ${String(count).padStart(3)}  ${level}`);
    }
    const seenKeys = new Set();
    for (const doc of replacements) {
      if (seenKeys.has(doc.key)) throw new Error(`Duplicate degree key ${doc.key}`);
      seenKeys.add(doc.key);
      if (legacy.some((currentDoc) => currentDoc.key === doc.key)) {
        throw new Error(`Degree key collides with an existing subject key: ${doc.key}`);
      }
    }
    const tooLong = replacements.filter((doc) => doc.key.length > 160);
    if (tooLong.length) {
      throw new Error(`Key longer than 160 characters: ${tooLong[0].key}`);
    }
    for (const doc of replacements) {
      const error = new StudyProgram(doc).validateSync();
      if (error) throw new Error(`${doc.key}: ${error.message}`);
    }
    nextDocuments = replacements;

    if (!args.dryRun) {
      await StudyProgram.insertMany(replacements);
      await StudyProgram.deleteMany({ _id: { $in: legacy.map((doc) => doc._id) } });
      await StudyProgram.syncIndexes();
    }
  }

  const linkPreview = linksForMasters(nextDocuments);
  console.log(`  Master links: ${linkPreview.length}`);
  if (args.dryRun) {
    const sample = linkPreview.slice(0, 5);
    for (const link of sample) {
      console.log(`    ${link.fromId} → ${link.toId} (${link.strength}) ${link.reason}`);
    }
    await mongoose.disconnect();
    return;
  }

  const written = await refreshMasterLinks(nextDocuments);
  const stored = await StudyProgram.countDocuments();
  const subjects = await StudyProgram.distinct('subjectKey');
  console.log('');
  console.log('Write result:');
  console.log(`  study programs: ${stored}`);
  console.log(`  subjects:       ${subjects.length}`);
  console.log(`  links removed:  ${written.removed}`);
  console.log(`  links written:  ${written.links}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[splitStudyProgramsByDegree] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
