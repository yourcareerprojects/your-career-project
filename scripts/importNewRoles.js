#!/usr/bin/env node
/**
 * Upsert manual occupations from new_roles.json into CareerPath.
 *
 * Sets source fields (title, description, domain, requiredSkills, …) and
 * computes requiredSkillKeys. Does not overwrite enrichment fields
 * (skillModel, seniority, keyResponsibilities, roleIdentity, roleVectors).
 *
 * Usage:
 *   node scripts/importNewRoles.js
 *   node scripts/importNewRoles.js --dry-run
 *   node scripts/importNewRoles.js --file=new_roles.json
 *   node scripts/importNewRoles.js --limit=10
 */
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const CareerPath = require('../src/server/models/CareerPath');
const { normalizeOccupationDomain } = require('../src/constants/industries');
const { normalizeSkillKey } = require('../src/server/services/escoService');

const DEFAULT_FILE = path.join(__dirname, '..', 'new_roles.json');
const ESCO_PREFIX = 'de-cleanup2026-';

function parseArgs(argv) {
  const out = { dryRun: false, limit: null, file: DEFAULT_FILE };
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const [k, v] = arg.slice(2).split('=');
    if (k === 'dry-run' || k === 'dry') out.dryRun = true;
    else if (k === 'file') out.file = v ? path.resolve(v) : DEFAULT_FILE;
    else if (k === 'limit') {
      const n = Number.parseInt(String(v), 10);
      out.limit = Number.isFinite(n) && n > 0 ? n : null;
    }
  }
  return out;
}

function asStringArray(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    const text = item.trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

function localizedPair(value, field) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${field} must be an object with en/de`);
  }
  const en = typeof value.en === 'string' ? value.en.trim() : '';
  if (!en) throw new Error(`${field}.en is required`);
  const de = typeof value.de === 'string' && value.de.trim() ? value.de.trim() : null;
  return { en, de };
}

function requiredSkillKeysFrom(skills) {
  const seen = new Set();
  const out = [];
  for (const skill of skills) {
    const key = normalizeSkillKey(skill);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

function mapRole(role, index) {
  const label = role?.title?.en || role?.escoId || `#${index}`;
  const prefix = `[${index}] ${label}`;

  if (!role || typeof role !== 'object' || Array.isArray(role)) {
    throw new Error(`${prefix}: not an object`);
  }

  const escoId = typeof role.escoId === 'string' ? role.escoId.trim() : '';
  if (!escoId) throw new Error(`${prefix}: missing escoId`);

  const domain = normalizeOccupationDomain(role.domain, { allowUnassigned: false });
  if (!domain) {
    throw new Error(`${prefix}: invalid domain "${role.domain}"`);
  }

  const title = localizedPair(role.title, `${prefix} title`);
  const description = localizedPair(role.description, `${prefix} description`);
  const requiredSkills = asStringArray(role.requiredSkills);

  return {
    escoId,
    code: role.code == null || role.code === '' ? null : String(role.code),
    iscoGroup: role.iscoGroup == null || role.iscoGroup === '' ? null : String(role.iscoGroup),
    domain,
    title,
    description,
    altTitles: asStringArray(role.altTitles),
    altTitlesDe: asStringArray(role.altTitlesDe),
    hiddenTitles: asStringArray(role.hiddenTitles),
    hiddenTitlesDe: asStringArray(role.hiddenTitlesDe),
    requiredSkills,
    requiredSkillKeys: requiredSkillKeysFrom(requiredSkills),
    requiredSkillUris: [],
    source: typeof role.source === 'string' && role.source.trim() ? role.source.trim() : 'manual',
    sourceVersion:
      typeof role.sourceVersion === 'string' && role.sourceVersion.trim()
        ? role.sourceVersion.trim()
        : 'Cleanup2026-v1',
    importedFrom:
      typeof role.importedFrom === 'string' && role.importedFrom.trim()
        ? role.importedFrom.trim()
        : 'json',
    lastUpdated: new Date(),
  };
}

function loadRoles(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const roles = Array.isArray(data) ? data : data?.roles;
  if (!Array.isArray(roles)) {
    throw new Error('Expected a JSON array or an object with a "roles" array');
  }
  return roles;
}

async function countEnrichmentGaps(escoIds) {
  const filter = { escoId: { $in: escoIds } };
  const [missingSkillModel, missingSeniority, missingResponsibilities, missingIdentity, missingVectors] =
    await Promise.all([
      CareerPath.countDocuments({
        ...filter,
        $or: [{ skillModel: null }, { skillModel: { $exists: false } }],
      }),
      CareerPath.countDocuments({
        ...filter,
        $or: [{ seniority: null }, { seniority: { $exists: false } }],
      }),
      CareerPath.countDocuments({
        ...filter,
        $or: [{ keyResponsibilities: null }, { keyResponsibilities: { $exists: false } }],
      }),
      CareerPath.countDocuments({
        ...filter,
        $or: [{ roleIdentity: null }, { roleIdentity: { $exists: false } }],
      }),
      CareerPath.countDocuments({
        ...filter,
        $or: [
          { roleVectors: null },
          { roleVectors: { $exists: false } },
          { 'roleVectors.finalVectors.default': { $exists: false } },
          { 'roleVectors.finalVectors.default': { $size: 0 } },
        ],
      }),
    ]);

  return {
    missingSkillModel,
    missingSeniority,
    missingResponsibilities,
    missingIdentity,
    missingVectors,
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const rawRoles = loadRoles(args.file);
  const sliced = args.limit != null ? rawRoles.slice(0, args.limit) : rawRoles;

  const payloads = sliced.map((role, i) => mapRole(role, i));
  const escoIds = payloads.map((p) => p.escoId);
  const duplicates = escoIds.filter((id, i) => escoIds.indexOf(id) !== i);
  if (duplicates.length) {
    throw new Error(`Duplicate escoId in file: ${[...new Set(duplicates)].join(', ')}`);
  }

  console.log('=== Import new roles ===');
  console.log(`  File:     ${args.file}`);
  console.log(`  Roles:    ${payloads.length}${args.limit ? ` (limited from ${rawRoles.length})` : ''}`);
  console.log(`  Dry run:  ${args.dryRun}`);
  console.log('');

  await connectDB();

  const existing = await CareerPath.find(
    { escoId: { $in: escoIds } },
    { escoId: 1, skillModel: 1, roleVectors: 1, keyResponsibilities: 1, roleIdentity: 1, seniority: 1 }
  ).lean();
  const existingById = new Map(existing.map((doc) => [doc.escoId, doc]));
  const toInsert = payloads.filter((p) => !existingById.has(p.escoId));
  const toUpdate = payloads.filter((p) => existingById.has(p.escoId));
  const alreadyEnriched = toUpdate.filter(
    (p) => existingById.get(p.escoId)?.skillModel
      || existingById.get(p.escoId)?.roleIdentity
      || existingById.get(p.escoId)?.roleVectors
  );

  console.log(`Would insert: ${toInsert.length}`);
  console.log(`Would update: ${toUpdate.length}`);
  if (alreadyEnriched.length) {
    console.log(
      `Note: ${alreadyEnriched.length} existing role(s) already have enrichment. ` +
        'Source fields will update; skillModel / seniority / responsibilities / identity / vectors are left as-is. ' +
        'Re-run those scripts with --force if titles or skills changed.'
    );
  }

  if (args.dryRun) {
    const sample = payloads.slice(0, 5);
    console.log('\nSample payloads:');
    for (const p of sample) {
      console.log(
        `  - ${p.escoId} | ${p.title.en} | ${p.domain} | skills=${p.requiredSkills.length} keys=${p.requiredSkillKeys.length}`
      );
    }
    await mongoose.disconnect();
    return;
  }

  const ops = payloads.map((payload) => ({
    updateOne: {
      filter: { escoId: payload.escoId },
      update: { $set: payload },
      upsert: true,
    },
  }));

  const result = await CareerPath.bulkWrite(ops, { ordered: false });
  const prefixCount = await CareerPath.countDocuments({
    escoId: new RegExp(`^${ESCO_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`),
  });
  const gaps = await countEnrichmentGaps(escoIds);

  console.log('');
  console.log('Write result:');
  console.log(`  matched:  ${result.matchedCount}`);
  console.log(`  upserted: ${result.upsertedCount}`);
  console.log(`  modified: ${result.modifiedCount}`);
  console.log(`  DB total with prefix ${ESCO_PREFIX}: ${prefixCount}`);
  console.log('');
  console.log('Enrichment still needed for these imported ids:');
  console.log(`  skillModel:          ${gaps.missingSkillModel}`);
  console.log(`  seniority:           ${gaps.missingSeniority}`);
  console.log(`  keyResponsibilities: ${gaps.missingResponsibilities}`);
  console.log(`  roleIdentity:        ${gaps.missingIdentity}`);
  console.log(`  roleVectors:         ${gaps.missingVectors}`);
  console.log('');
  console.log(`Use --esco-prefix=${ESCO_PREFIX} on enrichment scripts that support it.`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error('[importNewRoles] failed:', err.message || err);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
