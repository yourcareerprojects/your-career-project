#!/usr/bin/env node
/**
 * Create apprenticeship documents from the Ausbildung occupation rows in CareerPath.
 *
 * Reads occupations with escoId prefix `de-ausbildung-` and sourceVersion `ausbildung-v1`.
 * Upserts one apprenticeships document per occupation. Does not write to CareerPath.
 *
 * Usage:
 *   node scripts/importApprenticeshipsFromOccupations.js
 *   node scripts/importApprenticeshipsFromOccupations.js --dry-run
 *   node scripts/importApprenticeshipsFromOccupations.js --limit=10
 */
require('dotenv').config();

const mongoose = require('mongoose');
const CareerPath = require('../src/server/models/CareerPath');
const Apprenticeship = require('../src/server/models/Apprenticeship');
const { normalizeOccupationDomain } = require('../src/constants/industries');
const { classifyApprenticeshipTitle } = require('../src/constants/apprenticeshipFields');

const ESCO_PREFIX = 'de-ausbildung-';
const SOURCE_VERSION = 'ausbildung-v1';
const SOURCE = 'careerpath';

function parseArgs(argv) {
  const out = { dryRun: false, limit: null };
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [k, v] = arg.slice(2).split('=');
    if (k === 'dry-run' || k === 'dry') out.dryRun = true;
    else if (k === 'limit') {
      const n = Number.parseInt(String(v), 10);
      out.limit = Number.isFinite(n) && n > 0 ? n : null;
    }
  }
  return out;
}

function keyFromEscoId(escoId) {
  const suffix = String(escoId).slice(ESCO_PREFIX.length).trim();
  if (!suffix) {
    throw new Error(`${escoId}: missing slug after ${ESCO_PREFIX}`);
  }
  const key = `appr.${suffix}`;
  if (key.length > 128) {
    throw new Error(`${escoId}: apprenticeship key exceeds 128 characters`);
  }
  return key;
}

function programTitle(escoId, title) {
  const en = typeof title?.en === 'string' ? title.en.trim() : '';
  if (!en) throw new Error(`${escoId}: title.en is required`);
  const de = typeof title?.de === 'string' ? title.de.trim() : '';
  return {
    en: `Apprenticeship as ${en}`,
    de: de ? `Ausbildung als ${de}` : null,
  };
}

function shortDescriptionFrom(description) {
  const en = typeof description?.en === 'string' ? description.en.trim() : '';
  const de = typeof description?.de === 'string' ? description.de.trim() : '';
  return { en, de: de || null };
}

function iscoFrom(value) {
  if (typeof value !== 'string') return null;
  const code = value.trim();
  if (!code) return null;
  if (code.length > 16) return null;
  return code;
}

function mapOccupation(occupation) {
  const escoId = typeof occupation.escoId === 'string' ? occupation.escoId.trim() : '';
  if (!escoId.startsWith(ESCO_PREFIX)) {
    throw new Error(`${escoId || '(missing)'}: escoId must start with ${ESCO_PREFIX}`);
  }
  if (escoId.length > 128) {
    throw new Error(`${escoId}: escoId exceeds externalId limit of 128 characters`);
  }

  const domain = normalizeOccupationDomain(occupation.domain, { allowUnassigned: true });
  if (!domain) {
    throw new Error(`${escoId}: invalid domain "${occupation.domain}"`);
  }

  const payload = {
    key: keyFromEscoId(escoId),
    title: programTitle(escoId, occupation.title),
    shortDescription: shortDescriptionFrom(occupation.description),
    domain,
    relatedEscoIds: [escoId],
    externalId: escoId,
    source: SOURCE,
    sourceVersion: SOURCE_VERSION,
  };
  const fields = classifyApprenticeshipTitle(occupation.title?.de || occupation.title?.en || '');
  if (fields) {
    payload.orientations = [...fields.orientations];
    payload.adjacentOrientations = [...fields.adjacent];
    payload.schoolOrientations = [...fields.school];
    payload.fachschuleQualifications = [...fields.certificates];
  }

  const iscoGroup = iscoFrom(occupation.iscoGroup);
  if (iscoGroup) payload.iscoGroup = iscoGroup;
  return payload;
}

function assertUnique(payloads, field) {
  const seen = new Map();
  for (const payload of payloads) {
    const value = payload[field];
    if (seen.has(value)) {
      throw new Error(`Duplicate ${field}: ${value}`);
    }
    seen.set(value, true);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/career-path-explorer';
  await mongoose.connect(uri);

  const query = CareerPath.find({
    escoId: new RegExp(`^${ESCO_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`),
    sourceVersion: SOURCE_VERSION,
  })
    .select('escoId title description domain iscoGroup')
    .sort({ escoId: 1 });

  if (args.limit != null) query.limit(args.limit);

  const occupations = await query.lean();
  const payloads = occupations.map(mapOccupation);
  assertUnique(payloads, 'key');
  assertUnique(payloads, 'externalId');

  const withIsco = payloads.filter((payload) => payload.iscoGroup).length;

  console.log('=== Import apprenticeships from occupations ===');
  console.log(`  Occupations: ${payloads.length}${args.limit ? ' (limited)' : ''}`);
  console.log(`  With ISCO:   ${withIsco}`);
  console.log(`  Dry run:     ${args.dryRun}`);
  console.log('');

  const sample = payloads.slice(0, 5);
  console.log('Sample:');
  for (const payload of sample) {
    console.log(
      `  - ${payload.key} | ${payload.title.de || payload.title.en} | ${payload.domain} | isco=${payload.iscoGroup || '—'}`
    );
  }

  if (args.dryRun) {
    await mongoose.disconnect();
    return;
  }

  const ops = payloads.map((payload) => ({
    updateOne: {
      filter: { externalId: payload.externalId },
      update: {
        $set: payload,
        $setOnInsert: {
          status: 'active',
          durationMonths: null,
          entryLevel: [],
        },
      },
      upsert: true,
    },
  }));

  const result = await Apprenticeship.bulkWrite(ops, { ordered: false });
  const total = await Apprenticeship.countDocuments({ source: SOURCE, sourceVersion: SOURCE_VERSION });

  console.log('');
  console.log('Write result:');
  console.log(`  matched:  ${result.matchedCount}`);
  console.log(`  upserted: ${result.upsertedCount}`);
  console.log(`  modified: ${result.modifiedCount}`);
  console.log(`  apprenticeships from ${SOURCE} ${SOURCE_VERSION}: ${total}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[importApprenticeshipsFromOccupations] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
