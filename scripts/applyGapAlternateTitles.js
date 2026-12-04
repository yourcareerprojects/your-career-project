#!/usr/bin/env node
/**
 * Add German occupational titles that name a role already stored.
 * Each title is appended to that role. A title already present is left as it is.
 *
 * Usage:
 *   node scripts/applyGapAlternateTitles.js --dry-run
 *   node scripts/applyGapAlternateTitles.js
 */
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/database');
const CareerPath = require('../src/server/models/CareerPath');

const UPDATES = [
  {
    escoId: 'de-cleanup2026-learning-development-manager',
    expectDe: 'Learning & Development Manager',
    altTitles: ['Personnel Developer'],
    altTitlesDe: ['Personalentwickler*in'],
  },
  {
    escoId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    expectDe: 'Politische Referent*in',
    // Political Advisor already lists political consultant and Politische*r Berater*in.
    // Politikberater*in is the compound form used in search.
    altTitles: [],
    altTitlesDe: ['Politikberater*in'],
    // This title sits on an excluded social-work consultant, as a translation of "policy advisor".
    releaseFrom: ['http://data.europa.eu/esco/occupation/186ef31e-f26f-4320-a307-c5f95d6cb284'],
  },
  {
    escoId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    expectDe: 'Sozialpädagog*in',
    altTitles: ['Social Worker'],
    altTitlesDe: ['Sozialarbeiter*in'],
    // Specialist records borrowed the general title. Their own titles stay.
    releaseFrom: [
      'http://data.europa.eu/esco/occupation/3b2229b4-807c-482a-89ca-2d0a542be196',
      'http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775',
      'http://data.europa.eu/esco/occupation/738257d3-7e56-4745-9b2e-014e60d41d48',
      'http://data.europa.eu/esco/occupation/a9a41b21-8dd4-476f-96c7-85733fa63d3b',
    ],
  },
  {
    escoId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    expectDe: 'Perfusionist*in',
    // Kardiotechniker is the German name for the person who runs the heart-lung machine.
    altTitles: ['Cardiovascular Perfusionist'],
    altTitlesDe: ['Kardiotechniker*in', 'Kardiotechniker', 'Kardiotechnikerin'],
  },
  {
    escoId: 'http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234',
    expectDe: 'Archivist*in',
    // Archivar*in is the German occupational title of the stored archivist.
    altTitles: [],
    altTitlesDe: ['Archivar*in', 'Archivar', 'Archivarin'],
  },
  {
    escoId: 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c',
    expectDe: 'Sales Manager*in',
    // Vertriebsleiter*in is the German occupational title of the stored sales manager.
    altTitles: [],
    altTitlesDe: ['Vertriebsleiter*in', 'Vertriebsleiter', 'Vertriebsleiterin'],
  },
];

function parseArgs(argv) {
  return { dryRun: argv.includes('--dry-run') || argv.includes('--dry') };
}

function asList(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
}

function keyOf(value) {
  return String(value || '').trim().toLowerCase();
}

function titleDe(doc) {
  const title = doc?.title;
  if (title && typeof title === 'object' && typeof title.de === 'string') return title.de.trim();
  return '';
}

function titleEn(doc) {
  const title = doc?.title;
  if (title && typeof title === 'object' && typeof title.en === 'string') return title.en.trim();
  return '';
}

function knownKeys(doc) {
  return new Set(
    [titleEn(doc), titleDe(doc), ...asList(doc.altTitles), ...asList(doc.altTitlesDe), ...asList(doc.hiddenTitles), ...asList(doc.hiddenTitlesDe)]
      .map(keyOf)
      .filter(Boolean)
  );
}

function appendMissing(current, additions, known) {
  const next = asList(current).slice();
  const added = [];
  for (const title of additions) {
    const key = keyOf(title);
    if (!key || known.has(key)) continue;
    known.add(key);
    next.push(title);
    added.push(title);
  }
  return { next, added };
}

function withoutTitles(list, titles) {
  const drop = new Set(titles.map(keyOf));
  return asList(list).filter((label) => !drop.has(keyOf(label)));
}

async function findOtherHolders(titles, escoId) {
  const wanted = new Set(titles.map(keyOf).filter(Boolean));
  if (!wanted.size) return [];
  const docs = await CareerPath.find(
    { escoId: { $ne: escoId } },
    { escoId: 1, title: 1, altTitles: 1, altTitlesDe: 1, hiddenTitles: 1, hiddenTitlesDe: 1, simulationExcluded: 1 }
  ).lean();
  const holders = [];
  for (const doc of docs) {
    const labels = [titleEn(doc), titleDe(doc), ...asList(doc.altTitles), ...asList(doc.altTitlesDe), ...asList(doc.hiddenTitles), ...asList(doc.hiddenTitlesDe)];
    const hit = labels.find((label) => wanted.has(keyOf(label)));
    if (hit) {
      const primary = keyOf(titleDe(doc)) === keyOf(hit) || keyOf(titleEn(doc)) === keyOf(hit);
      holders.push({
        escoId: doc.escoId,
        title: titleDe(doc) || titleEn(doc),
        matched: hit,
        primary,
        simulationExcluded: doc.simulationExcluded === true,
      });
    }
  }
  return holders;
}

async function main() {
  const { dryRun } = parseArgs(process.argv.slice(2));
  await connectDB();

  const ids = UPDATES.map((update) => update.escoId);
  const docs = await CareerPath.find({ escoId: { $in: ids } })
    .select('escoId title altTitles altTitlesDe hiddenTitles hiddenTitlesDe simulationExcluded')
    .lean();
  const byId = new Map(docs.map((doc) => [doc.escoId, doc]));
  const missing = ids.filter((id) => !byId.has(id));
  if (missing.length) {
    throw new Error(`No role exists for: ${missing.join(', ')}`);
  }

  const plans = [];
  for (const update of UPDATES) {
    const doc = byId.get(update.escoId);
    const de = titleDe(doc);
    if (de !== update.expectDe) {
      throw new Error(`${update.escoId} has German title "${de}", expected "${update.expectDe}"`);
    }
    if (doc.simulationExcluded === true) {
      throw new Error(`${update.escoId} is excluded from the catalog`);
    }
    const incoming = [...update.altTitles, ...update.altTitlesDe];
    const releaseIds = new Set(update.releaseFrom || []);
    const holders = await findOtherHolders(incoming, update.escoId);
    const blocked = holders.filter((holder) => !releaseIds.has(holder.escoId));
    if (blocked.length) {
      const detail = blocked
        .map((holder) => `${holder.matched} on ${holder.title} (${holder.escoId})`)
        .join('; ');
      throw new Error(`Title already stored elsewhere: ${detail}`);
    }
    const releases = [];
    for (const holder of holders.filter((item) => releaseIds.has(item.escoId))) {
      if (holder.primary) {
        throw new Error(`${holder.matched} is the title of ${holder.title}, not an alternate`);
      }
      const source = await CareerPath.findOne({ escoId: holder.escoId })
        .select('escoId altTitles altTitlesDe hiddenTitles hiddenTitlesDe')
        .lean();
      const removed = incoming.filter((title) =>
        [titleEn(source), titleDe(source), ...asList(source.altTitles), ...asList(source.altTitlesDe), ...asList(source.hiddenTitles), ...asList(source.hiddenTitlesDe)]
          .some((label) => keyOf(label) === keyOf(title))
      );
      releases.push({
        escoId: holder.escoId,
        title: holder.title,
        removed,
        altTitles: withoutTitles(source.altTitles, incoming),
        altTitlesDe: withoutTitles(source.altTitlesDe, incoming),
        hiddenTitles: withoutTitles(source.hiddenTitles, incoming),
        hiddenTitlesDe: withoutTitles(source.hiddenTitlesDe, incoming),
      });
    }
    const known = knownKeys(doc);
    const en = appendMissing(doc.altTitles, update.altTitles, known);
    const deTitles = appendMissing(doc.altTitlesDe, update.altTitlesDe, known);
    plans.push({
      escoId: update.escoId,
      title: de,
      addedEn: en.added,
      addedDe: deTitles.added,
      altTitles: en.next,
      altTitlesDe: deTitles.next,
      releases,
    });
  }

  console.log(dryRun ? 'Dry run. No titles written.' : 'Writing alternate titles.');
  for (const plan of plans) {
    const added = [...plan.addedEn, ...plan.addedDe];
    console.log(`  ${plan.title}: ${added.length ? added.join(', ') : 'already present'}`);
    for (const release of plan.releases) {
      console.log(`  Removed ${release.removed.join(', ')} from ${release.title}`);
    }
  }

  if (!dryRun) {
    for (const plan of plans) {
      if (plan.addedEn.length || plan.addedDe.length) {
        await CareerPath.updateOne(
          { escoId: plan.escoId },
          { $set: { altTitles: plan.altTitles, altTitlesDe: plan.altTitlesDe, lastUpdated: new Date() } }
        );
      }
      for (const release of plan.releases) {
        await CareerPath.updateOne(
          { escoId: release.escoId },
          {
            $set: {
              altTitles: release.altTitles,
              altTitlesDe: release.altTitlesDe,
              hiddenTitles: release.hiddenTitles,
              hiddenTitlesDe: release.hiddenTitlesDe,
              lastUpdated: new Date(),
            },
          }
        );
      }
    }
  }

  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error.message || error);
  try {
    await mongoose.disconnect();
  } catch (_) {
    /* ignore */
  }
  process.exit(1);
});
