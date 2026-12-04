#!/usr/bin/env node
/**
 * Set routes and checks on each degree document.
 *
 * One subject can have several documents, one per degree.
 * Bachelor, Staatsexamen, and Diplom list the ways into that subject:
 * Abitur, plus a matching Fachabitur and Meister, Techniker, or Fachwirt where that path exists.
 * The phrases come from scripts/data/study-program-entry-route-profiles.js.
 * Which profile a subject uses is in scripts/data/study-program-entry-routes.tsv.
 * A master lists the bachelor in the same subject. Further bachelors, where another
 * field commonly qualifies, are in scripts/data/study-program-prior-degrees.tsv.
 * A later state examination lists the previous examination in the same subject.
 * Credit minimums and bridging courses stay with the university.
 * Every row includes the check "university_specifics": grades and local rules stay with the university.
 * The exception file adds further checks for a degree. A note is a review flag and is not stored.
 *
 * Usage:
 *   node scripts/applyStudyProgramEntryLevels.js
 *   node scripts/applyStudyProgramEntryLevels.js --dry-run
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const StudyProgram = require('../src/server/models/StudyProgram');
const Link = require('../src/server/models/Link');
const { STUDY_PROGRAM_DEGREE_LEVELS, STUDY_PROGRAM_ENTRY_ROUTE_TYPES } = StudyProgram;
const { matchStudyProgramSubjects, orderedDegrees, degreeKey } = require('./lib/studyProgramSubjects');
const {
  linksForMasters,
  generatedMasterLinkFilter,
} = require('./lib/studyProgramDegreeLinks');
const { PROFILES, PRIOR_DEGREE_AREAS } = require('./data/study-program-entry-route-profiles');
const { structureRoute } = require('../src/constants/studyCredentials');
const { priorRoutesForStage } = require('./lib/staatsexamenStages');

const EXCEPTION_FILE = path.join(__dirname, 'data', 'study-program-entry-exceptions.tsv');
const ROUTE_FILE = path.join(__dirname, 'data', 'study-program-entry-routes.tsv');
const PRIOR_FILE = path.join(__dirname, 'data', 'study-program-prior-degrees.tsv');
const TITLE_FILE = path.join(__dirname, 'data', 'study-program-titles-en.tsv');
const DEGREE_FILE = path.join(__dirname, 'data', 'study-program-degree-levels.tsv');
const NAME_LIST = path.join(__dirname, 'data', 'study-programs.txt');
const DEGREE_COLUMNS = STUDY_PROGRAM_DEGREE_LEVELS;
const EXTRA_CHECKS = ['numerus_clausus', 'aptitude', 'internship', 'central_allocation'];
const CHECK_ORDER = ['university_specifics', ...EXTRA_CHECKS];
const EXTRA_SET = new Set(EXTRA_CHECKS);
const ROUTE_TYPE_SET = new Set(STUDY_PROGRAM_ENTRY_ROUTE_TYPES);

function parseArgs(argv) {
  const out = { dryRun: false, file: EXCEPTION_FILE };
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [k, v] = arg.slice(2).split('=');
    if (k === 'dry-run' || k === 'dry') out.dryRun = true;
    else if (k === 'file') out.file = v ? path.resolve(v) : EXCEPTION_FILE;
  }
  return out;
}

function readNames(filePath) {
  return fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function readTable(filePath) {
  const lines = fs
    .readFileSync(filePath, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim());
  return {
    header: lines[0].split('\t').map((cell) => cell.trim()),
    rows: lines.slice(1),
  };
}

function parseDegrees(filePath) {
  const { header, rows } = readTable(filePath);
  if (header[0] !== 'name' || header[1] !== 'degrees' || header[2] !== 'note') {
    throw new Error('Degree file header must be: name, degrees, note');
  }
  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    const name = parts[0].trim();
    const degrees = parts[1].split(',').map((level) => level.trim()).filter(Boolean);
    if (!name) throw new Error('Missing name in the degree file');
    if (byName.has(name)) throw new Error(`Duplicate degree row: ${name}`);
    byName.set(name, degrees);
  }
  return byName;
}

function parseExtraChecks(raw, name, column) {
  if (!raw) return [];
  const checks = raw.split(',').map((check) => check.trim()).filter(Boolean);
  const seen = new Set();
  for (const check of checks) {
    if (!EXTRA_SET.has(check)) {
      throw new Error(`${name}: ${column} has unknown check "${check}"`);
    }
    if (seen.has(check)) throw new Error(`${name}: duplicate check "${check}"`);
    seen.add(check);
  }
  if (checks.includes('central_allocation') && column !== 'staatsexamen') {
    throw new Error(`${name}: central_allocation is only used for staatsexamen`);
  }
  return checks;
}

function orderedChecks(extra) {
  const present = new Set(['university_specifics', ...extra]);
  return CHECK_ORDER.filter((check) => present.has(check));
}

function assertProfiles() {
  for (const [name, routes] of Object.entries(PROFILES)) {
    if (!Array.isArray(routes) || routes.length === 0) {
      throw new Error(`Profile ${name} is empty`);
    }
    if (routes[0].type !== 'abitur') {
      throw new Error(`Profile ${name} must start with the Abitur`);
    }
    const seen = new Set();
    for (const route of routes) {
      if (!ROUTE_TYPE_SET.has(route.type)) {
        throw new Error(`Profile ${name}: unknown route type "${route.type}"`);
      }
      if (route.type === 'prior_degree') {
        throw new Error(`Profile ${name} cannot use a prior degree`);
      }
      const de = route.label && route.label.de;
      const en = route.label && route.label.en;
      if (!de || !en) throw new Error(`Profile ${name} has an empty label`);
      if (route.type === 'fachabitur' && !de.startsWith('Fachabitur in ')) {
        throw new Error(`Profile ${name}: Fachabitur label must name the field`);
      }
      const structured = structureRoute(route);
      if (route.type === 'fachabitur' && structured.orientations.length === 0) {
        throw new Error(`Profile ${name}: Fachabitur "${de}" has no Fachrichtung`);
      }
      if (route.type === 'vocational' && structured.qualifications.length === 0) {
        throw new Error(`Profile ${name}: vocational route "${de}" names no certificate`);
      }
      if (seen.has(de)) throw new Error(`Profile ${name}: duplicate label "${de}"`);
      seen.add(de);
    }
  }
  const areaLabels = new Set();
  for (const [name, areaRoute] of Object.entries(PRIOR_DEGREE_AREAS)) {
    if (areaRoute.type !== 'prior_degree') {
      throw new Error(`Area ${name} must be a prior degree`);
    }
    const de = areaRoute.label && areaRoute.label.de;
    const en = areaRoute.label && areaRoute.label.en;
    if (!de || !en) throw new Error(`Area ${name} has an empty label`);
    if (!de.startsWith('Bachelor in ')) {
      throw new Error(`Area ${name} must name a bachelor`);
    }
    if (areaLabels.has(de)) throw new Error(`Duplicate area label "${de}"`);
    areaLabels.add(de);
  }
}

function parseRouteAssignments(filePath, degreesByName) {
  const { header, rows } = readTable(filePath);
  if (header[0] !== 'name' || header[1] !== 'profile' || header[2] !== 'note') {
    throw new Error('Route file header must be: name, profile, note');
  }
  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    if (parts.length < 2 || parts.length > 3) {
      throw new Error(`Expected 2 or 3 columns: ${line}`);
    }
    const name = parts[0].trim();
    const profile = parts[1].trim();
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (byName.has(name)) throw new Error(`Duplicate route row: ${name}`);
    if (!degreesByName.has(name)) throw new Error(`${name}: missing from the degree file`);
    if (!PROFILES[profile]) throw new Error(`${name}: unknown profile "${profile}"`);
    byName.set(name, { profile, note });
  }
  const missing = [...degreesByName.keys()].filter((name) => !byName.has(name));
  if (missing.length) throw new Error(`Missing route rows: ${missing.join('; ')}`);
  return byName;
}

function copyRoute(route) {
  const structured = structureRoute(route);
  return {
    type: route.type,
    label: { de: route.label.de, en: route.label.en },
    qualifications: structured.qualifications,
    orientations: structured.orientations,
  };
}

function parseTitles(filePath) {
  const { header, rows } = readTable(filePath);
  if (header[0] !== 'name' || header[1] !== 'en' || header[2] !== 'note') {
    throw new Error('Title file header must be: name, en, note');
  }
  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    const name = parts[0].trim();
    const en = (parts[1] || '').trim();
    if (!name) throw new Error('Missing name in the title file');
    if (!en) throw new Error(`${name}: missing English title`);
    if (byName.has(name)) throw new Error(`Duplicate title row: ${name}`);
    byName.set(name, en);
  }
  return byName;
}

function assertTitles(degreesByName, titlesByName) {
  const missing = [...degreesByName.keys()].filter((name) => !titlesByName.has(name));
  if (missing.length) throw new Error(`Missing English titles: ${missing.join('; ')}`);
}

function bachelorRoute(deTitle, enTitle) {
  return copyRoute({
    type: 'prior_degree',
    label: {
      de: `Bachelor in ${deTitle}`,
      en: `Bachelor's degree in ${enTitle}`,
    },
  });
}

function priorDegreeRoutes(name, also, titlesByName) {
  const routes = [bachelorRoute(name, titlesByName.get(name))];
  for (const item of also) {
    if (item.startsWith('@')) {
      routes.push(copyRoute(PRIOR_DEGREE_AREAS[item.slice(1)]));
    } else {
      routes.push(bachelorRoute(item, titlesByName.get(item)));
    }
  }
  return routes;
}

function parsePriorDegrees(filePath, degreesByName) {
  const { header, rows } = readTable(filePath);
  if (header[0] !== 'name' || header[1] !== 'also' || header[2] !== 'note') {
    throw new Error('Prior-degree file header must be: name, also, note');
  }
  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    if (parts.length > 3) throw new Error(`Expected at most 3 columns: ${line}`);
    const name = parts[0].trim();
    const also = (parts[1] || '').split(';').map((item) => item.trim()).filter(Boolean);
    const note = (parts[2] || '').trim();
    if (!name) throw new Error('Missing name');
    if (byName.has(name)) throw new Error(`Duplicate prior-degree row: ${name}`);
    const degrees = degreesByName.get(name);
    if (!degrees) throw new Error(`${name}: missing from the degree file`);
    if (!degrees.includes('master')) throw new Error(`${name}: has no master`);
    if (!also.length) throw new Error(`${name}: prior-degree row lists no subjects`);

    const seen = new Set();
    for (const item of also) {
      if (seen.has(item)) throw new Error(`${name}: duplicate prior degree "${item}"`);
      seen.add(item);
      if (item.startsWith('@')) {
        const area = item.slice(1);
        if (!PRIOR_DEGREE_AREAS[area]) throw new Error(`${name}: unknown area "${item}"`);
        continue;
      }
      if (item === name) throw new Error(`${name}: lists its own bachelor twice`);
      const priorDegrees = degreesByName.get(item);
      if (!priorDegrees) throw new Error(`${name}: unknown prior degree "${item}"`);
      if (!priorDegrees.includes('bachelor')) {
        throw new Error(`${name}: "${item}" has no bachelor`);
      }
    }
    byName.set(name, { also, note });
  }
  return byName;
}

function routesFor(degreeLevel, profile, name, also, titlesByName) {
  if (degreeLevel === 'master') return priorDegreeRoutes(name, also, titlesByName);
  const stageRoutes = priorRoutesForStage(name, degreeLevel, titlesByName.get(name));
  if (stageRoutes) return stageRoutes.map(copyRoute);
  return PROFILES[profile].map(copyRoute);
}

function parseExceptions(filePath, degreesByName) {
  const { header, rows } = readTable(filePath);
  const expected = ['name', ...DEGREE_COLUMNS, 'note'];
  if (header.join('\t') !== expected.join('\t')) {
    throw new Error(`Expected header: ${expected.join(', ')}`);
  }

  const byName = new Map();
  for (const line of rows) {
    const parts = line.split('\t');
    if (parts.length > expected.length) {
      throw new Error(`Expected at most ${expected.length} columns: ${line}`);
    }
    while (parts.length < expected.length) parts.push('');

    const name = parts[0].trim();
    if (!name) throw new Error('Missing name');
    if (byName.has(name)) throw new Error(`Duplicate exception: ${name}`);
    const degrees = degreesByName.get(name);
    if (!degrees) throw new Error(`${name}: missing from the degree file`);

    const extraByDegree = {};
    let extraCount = 0;
    DEGREE_COLUMNS.forEach((level, index) => {
      const extra = parseExtraChecks((parts[index + 1] || '').trim(), name, level);
      if (extra.length && !degrees.includes(level)) {
        throw new Error(`${name}: ${level} is not one of its degrees`);
      }
      extraByDegree[level] = extra;
      extraCount += extra.length;
    });

    const note = (parts[expected.length - 1] || '').trim();
    if (!extraCount && !note) throw new Error(`${name}: exception row has no checks and no note`);
    byName.set(name, { extraByDegree, note });
  }
  return byName;
}

function buildRows(degreesByName, exceptionsByName, routesByName, priorByName, titlesByName) {
  const rows = [];
  for (const [name, degrees] of degreesByName) {
    const exception = exceptionsByName.get(name);
    const extraByDegree = exception ? exception.extraByDegree : {};
    const profile = routesByName.get(name).profile;
    const prior = priorByName.get(name);
    const also = prior ? prior.also : [];
    rows.push({
      name,
      profile,
      note: [exception && exception.note, routesByName.get(name).note].filter(Boolean).join(' | '),
      entryLevel: degrees.map((degreeLevel) => ({
        degreeLevel,
        routes: routesFor(degreeLevel, profile, name, also, titlesByName),
        checks: orderedChecks(extraByDegree[degreeLevel] || []),
      })),
    });
  }
  return rows;
}

function assertValid(rows) {
  for (const row of rows) {
    for (const entry of row.entryLevel) {
      const doc = new StudyProgram({
        subjectKey: 'stud.probe',
        key: degreeKey('stud.probe', entry.degreeLevel),
        degreeLevel: entry.degreeLevel,
        title: { en: row.name, de: row.name },
        routes: entry.routes,
        checks: entry.checks,
      });
      const err = doc.validateSync();
      if (!err) continue;
      const messages = Object.values(err.errors)
        .filter((item) => item.path === 'routes' || item.path === 'checks' || String(item.path).startsWith('routes'))
        .map((item) => item.message);
      if (messages.length) throw new Error(`${row.name} ${entry.degreeLevel}: ${messages.join('; ')}`);
      throw new Error(`${row.name} ${entry.degreeLevel}: ${err.message}`);
    }
  }
}

function assertSameNames(degreesByName) {
  const listed = new Set(readNames(NAME_LIST));
  const mapped = new Set(degreesByName.keys());
  const missing = [...listed].filter((name) => !mapped.has(name));
  const extra = [...mapped].filter((name) => !listed.has(name));
  if (missing.length || extra.length) {
    const parts = [];
    if (missing.length) parts.push(`missing from degree file: ${missing.join('; ')}`);
    if (extra.length) parts.push(`not in name list: ${extra.join('; ')}`);
    throw new Error(parts.join(' | '));
  }
}

function describe(row) {
  const extras = row.entryLevel
    .map((entry) => {
      const extra = entry.checks.filter((check) => check !== 'university_specifics');
      return extra.length ? `${entry.degreeLevel}:${extra.join(',')}` : null;
    })
    .filter(Boolean);
  return extras.join(' | ') || 'review only';
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  assertProfiles();
  const degreesByName = parseDegrees(DEGREE_FILE);
  const titlesByName = parseTitles(TITLE_FILE);
  const exceptionsByName = parseExceptions(args.file, degreesByName);
  const routesByName = parseRouteAssignments(ROUTE_FILE, degreesByName);
  const priorByName = parsePriorDegrees(PRIOR_FILE, degreesByName);
  assertTitles(degreesByName, titlesByName);
  assertSameNames(degreesByName);
  const rows = buildRows(degreesByName, exceptionsByName, routesByName, priorByName, titlesByName);
  assertValid(rows);

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);

  const documents = await StudyProgram.find({}).select('key subjectKey title.de degreeLevel').lean();
  const { missingInDb, matched, notInFile } = matchStudyProgramSubjects(documents, rows);
  const degreeMismatch = [];
  for (const { row, docs } of matched) {
    const stored = orderedDegrees(docs.map((doc) => doc.degreeLevel)).join(',');
    const expected = orderedDegrees(row.entryLevel.map((entry) => entry.degreeLevel)).join(',');
    if (stored !== expected) {
      degreeMismatch.push(`${row.name}: database [${stored}] file [${expected}]`);
    }
  }
  const noted = rows.filter((row) => row.note);
  const profileCounts = new Map();
  for (const row of rows) {
    profileCounts.set(row.profile, (profileCounts.get(row.profile) || 0) + 1);
  }

  console.log('=== Apply study program entry levels ===');
  console.log(`  File rows:     ${rows.length}`);
  console.log(`  Exceptions:    ${exceptionsByName.size}`);
  console.log(`  Documents:     ${documents.length}`);
  console.log(`  Matched:       ${matched.length}`);
  console.log(`  To review:     ${noted.length}`);
  console.log(`  Missing in DB: ${missingInDb.length}`);
  console.log(`  Not in file:   ${notInFile.length}`);
  console.log(`  Dry run:       ${args.dryRun}`);
  console.log('');
  console.log('Ways into a bachelor or Staatsexamen:');
  const byCount = [...profileCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  for (const [profile, count] of byCount) {
    const phrases = PROFILES[profile].map((route) => route.label.de).join('; ');
    console.log(`  ${String(count).padStart(3)}  ${phrases}`);
  }
  console.log('');
  const masterRows = rows.filter((row) =>
    row.entryLevel.some((entry) => entry.degreeLevel === 'master')
  );
  const mastersWithExtras = masterRows.filter((row) => {
    const master = row.entryLevel.find((entry) => entry.degreeLevel === 'master');
    return master.routes.length > 1;
  });
  console.log('Prior degrees for a master:');
  console.log(`  ${String(masterRows.length - mastersWithExtras.length).padStart(3)}  bachelor in the same subject only`);
  console.log(`  ${String(mastersWithExtras.length).padStart(3)}  also a bachelor in another subject`);
  for (const row of mastersWithExtras) {
    const master = row.entryLevel.find((entry) => entry.degreeLevel === 'master');
    console.log(`  - ${row.name}`);
    console.log(`    ${master.routes.map((route) => route.label.de).join('; ')}`);
  }
  console.log('');
  console.log('Exceptions:');
  for (const row of noted) {
    console.log(`  - ${row.name} | ${describe(row)}`);
    console.log(`    ${row.note}`);
  }

  if (missingInDb.length) {
    throw new Error(`${missingInDb.length} row(s) did not match a study program`);
  }
  if (notInFile.length) {
    throw new Error(`${notInFile.length} study program(s) have no entry row`);
  }
  if (degreeMismatch.length) {
    throw new Error(`degreeLevel does not match the file:\n${degreeMismatch.join('\n')}`);
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = matched.flatMap(({ row, docs }) => row.entryLevel.map((entry) => {
    const doc = docs.find((item) => item.degreeLevel === entry.degreeLevel);
    if (!doc) throw new Error(`${row.name}: missing ${entry.degreeLevel} document`);
    return {
      updateOne: {
        filter: { key: doc.key },
        update: { $set: { routes: entry.routes, checks: entry.checks } },
      },
    };
  }));
  const result = await StudyProgram.bulkWrite(ops, { ordered: false });
  const stillEmpty = await StudyProgram.countDocuments({ routes: { $size: 0 } });
  const masters = await StudyProgram.find({ degreeLevel: 'master' }).lean();
  const bachelors = await StudyProgram.find({ degreeLevel: 'bachelor' }).select('key title.de degreeLevel').lean();
  const linkDocs = linksForMasters([...bachelors, ...masters]);
  const removed = await Link.deleteMany(generatedMasterLinkFilter());
  if (linkDocs.length) await Link.insertMany(linkDocs);

  console.log('');
  console.log('Write result:');
  console.log(`  matched:     ${result.matchedCount}`);
  console.log(`  modified:    ${result.modifiedCount}`);
  console.log(`  still empty: ${stillEmpty}`);
  console.log(`  links removed: ${removed.deletedCount}`);
  console.log(`  links written: ${linkDocs.length}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[applyStudyProgramEntryLevels] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
