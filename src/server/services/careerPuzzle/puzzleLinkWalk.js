const crypto = require('crypto');
const Link = require('../../models/Link');
const CareerPath = require('../../models/CareerPath');
const Apprenticeship = require('../../models/Apprenticeship');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const PuzzlePiece = require('../../models/PuzzlePiece');
const User = require('../../models/User');
const { ensurePieceFromCareerPath } = require('./puzzleEscoMaterializer');
const {
  serializePiece,
  NEXT_STEPS_PER_CATEGORY,
  NEXT_STEPS_POOL_PER_CATEGORY,
} = require('./puzzleGraphService');
const { orderSpineNodes } = require('./puzzleSeedService');
const { collectCoolOccupationRefsFromUser } = require('./simulationCoolOccupationSteps');
const {
  getAllowedNextCategories,
  getNodeDisplayCategory,
} = require('../../../constants/puzzleCategories');
const { endpointFromPiece, readPathEndpoint } = require('../../../constants/catalogEndpoint');
const { mapHighestDegreeToPieceKey } = require('../../../constants/puzzleSeedMappings');
const { normalizeOccupationDomain } = require('../../../constants/industries');
const {
  FIRST_DEGREE_LEVELS,
  catalogDocMatchesCredentials,
  credentialsForQualifications,
  describeCredential,
  entryLevelsSatisfiedBy,
  matchingRoute,
  offeredQualifications,
  qualificationsOpenProgram,
  attainableQualifications,
  heldQualificationsFromNodes,
} = require('../../../constants/studyCredentials');
const {
  BOS_FORM_ID,
  fieldContextForNodes,
  recordForApprenticeship,
} = require('../../../constants/apprenticeshipFields');

/** Profile seed piece → school-form qualifications, used when the profile degree is unknown. */
const QUALIFICATIONS_BY_PIECE_KEY = {
  'edu.hauptschulabschluss': ['hauptschulabschluss'],
  'edu.realschulabschluss': ['realschulabschluss'],
  'edu.fachabitur': ['fachabitur'],
  'edu.abitur': ['abitur', 'fachgebundene_hochschulreife'],
  'edu.associate': ['schulischer_berufsabschluss'],
  'edu.professional': [
    'techniker',
    'meister',
    'fachwirt',
    'staatlich_gepruefter_betriebswirt',
    'staatlich_anerkannter_erzieher',
  ],
};

/** Qualifications stored on SchoolForm. A profile degree uses one of these when it matches the seed. */
const SCHOOL_QUALIFICATIONS = new Set([
  'hauptschulabschluss',
  'realschulabschluss',
  'schulischer_berufsabschluss',
  'fachabitur',
  'fachgebundene_hochschulreife',
  'abitur',
  'techniker',
  'meister',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
]);

const APPRENTICESHIP_DEGREES = new Set(['ausbildung', 'anerkannter_ausbildungsberuf']);

const DEGREE_LEVEL_BY_PROFILE = {
  bachelors: 'bachelor',
  masters: 'master',
  staatsexamen: 'staatsexamen',
};

const DEGREE_LEVEL_BY_PIECE_KEY = {
  'edu.bachelors': 'bachelor',
  'edu.masters': 'master',
  'edu.staatsexamen': 'staatsexamen',
};

/** Lowest to highest school leaving certificate. Vocational titles sit beside this rank. */
const SCHOOL_CERTIFICATE_RANK = {
  hauptschulabschluss: 1,
  realschulabschluss: 2,
  fachabitur: 3,
  fachgebundene_hochschulreife: 4,
  abitur: 5,
};

/** Qualification with no specific school form on the path → the form that certificate stands for. */
const REPRESENTATIVE_SCHOOL_FORM = {
  hauptschulabschluss: 'school.hauptschule',
  realschulabschluss: 'school.realschule',
  fachabitur: 'school.fachoberschule',
  fachgebundene_hochschulreife: 'school.berufsoberschule',
  abitur: 'school.gymnasium',
};

const VOCATIONAL_QUALIFICATIONS = new Set([
  'techniker',
  'meister',
  'fachwirt',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
]);

const HIGHER_EDUCATION_QUALIFICATIONS = [
  'fachabitur',
  'fachgebundene_hochschulreife',
  'abitur',
];

const BERUFSCHULE_FORM_ID = 'school.berufsschule';

const DEGREE_PIECE_KEYS = new Set([
  'edu.bachelors',
  'edu.masters',
  'edu.staatsexamen',
  'edu.phd',
]);

/** A held degree still opens these later programs after the tip has moved on. */
const LATER_DEGREE_LEVELS = {
  bachelor: new Set(['master']),
  staatsexamen: new Set(['master', 'staatsexamen-2']),
  'staatsexamen-2': new Set(['staatsexamen-3']),
};

const HYDRATE_PER_CATEGORY = NEXT_STEPS_POOL_PER_CATEGORY;
const FORWARD_RELATIONS = new Set(['leads_to', 'advancement']);
const ALTERNATIVE_RELATIONS = new Set(['alternative']);
const SIDEWAYS_RELATIONS = new Set(['lateral', 'adjacent']);

const VISUAL_BY_CATEGORY = {
  school: { icon: 'school', colorToken: 'education' },
  apprenticeship: { icon: 'build', colorToken: 'apprenticeship' },
  university: { icon: 'university', colorToken: 'university' },
  further_education: { icon: 'school', colorToken: 'education' },
  occupation: { icon: 'work', colorToken: 'occupation' },
};

function endpointKey(endpoint) {
  if (!endpoint?.entityType || !endpoint?.entityId) return '';
  return `${endpoint.entityType}:${endpoint.entityId}`;
}

/**
 * @param {string} pieceKey
 * @returns {string[]}
 */
function qualificationsForPieceKey(pieceKey) {
  return QUALIFICATIONS_BY_PIECE_KEY[String(pieceKey || '')] || [];
}

/**
 * How an unnamed profile seed becomes catalog links.
 * The profile degree wins when this node is still that seed, so Abitur does not
 * also open the fachgebundene Hochschulreife.
 * @param {{ pieceKey?: string, profileDegree?: string }} args
 * @returns {{
 *   kind: 'qualifications'|'choice'|'entrySchool'|'none',
 *   qualifications?: string[],
 *   entityType?: string,
 *   degreeLevel?: string,
 * }}
 */
function resolveSeed({ pieceKey, profileDegree } = {}) {
  const key = String(pieceKey || '');
  const degree = String(profileDegree || '').trim();
  const degreeMatchesSeed = Boolean(degree) && mapHighestDegreeToPieceKey(degree) === key;

  if (degreeMatchesSeed && SCHOOL_QUALIFICATIONS.has(degree)) {
    return { kind: 'qualifications', qualifications: [degree] };
  }
  if (degreeMatchesSeed && degree === 'high_school') {
    return { kind: 'qualifications', qualifications: ['abitur'] };
  }
  if (degreeMatchesSeed && APPRENTICESHIP_DEGREES.has(degree)) {
    return { kind: 'choice', entityType: 'apprenticeship' };
  }
  if (degreeMatchesSeed && DEGREE_LEVEL_BY_PROFILE[degree]) {
    return {
      kind: 'choice',
      entityType: 'studyProgram',
      degreeLevel: DEGREE_LEVEL_BY_PROFILE[degree],
    };
  }

  const qualifications = qualificationsForPieceKey(key);
  if (qualifications.length) return { kind: 'qualifications', qualifications };
  if (key === 'edu.ausbildung') return { kind: 'choice', entityType: 'apprenticeship' };
  if (DEGREE_LEVEL_BY_PIECE_KEY[key]) {
    return {
      kind: 'choice',
      entityType: 'studyProgram',
      degreeLevel: DEGREE_LEVEL_BY_PIECE_KEY[key],
    };
  }
  if (key === 'edu.none') return { kind: 'entrySchool' };
  return { kind: 'none' };
}

/**
 * 0 = forward, 1 = alternative, 2 = sideways, 3 = ignore.
 * @param {string} relationType
 * @returns {number}
 */
function relationRank(relationType) {
  if (FORWARD_RELATIONS.has(relationType)) return 0;
  if (ALTERNATIVE_RELATIONS.has(relationType)) return 1;
  if (SIDEWAYS_RELATIONS.has(relationType)) return 2;
  return 3;
}

/**
 * The other end of a link, when one end is a walk source.
 * Directed links only count from the source outward.
 * @param {object} link
 * @param {Set<string>} sourceKeys
 * @returns {{ entityType: string, entityId: string }|null}
 */
function targetOfLink(link, sourceKeys) {
  if (!link || relationRank(link.relationType) === 3) return null;
  const fromKey = `${link.fromType}:${link.fromId}`;
  const toKey = `${link.toType}:${link.toId}`;
  const fromIsSource = sourceKeys.has(fromKey);
  const toIsSource = sourceKeys.has(toKey);
  if (fromIsSource && toIsSource) return null;
  if (link.directed === false) {
    if (fromIsSource) return { entityType: link.toType, entityId: link.toId };
    if (toIsSource) return { entityType: link.fromType, entityId: link.fromId };
    return null;
  }
  if (fromIsSource) return { entityType: link.toType, entityId: link.toId };
  return null;
}

function linkIsBetter(candidate, current) {
  const rankDiff = relationRank(candidate.relationType) - relationRank(current.relationType);
  if (rankDiff !== 0) return rankDiff < 0;
  return (Number(candidate.strength) || 0) > (Number(current.strength) || 0);
}

/**
 * One best link per target. Forward links beat alternatives, which beat sideways links.
 * @param {object[]} links
 * @param {Array<{ entityType: string, entityId: string }>} sources
 * @returns {object[]}
 */
function bestTargetLinks(links, sources) {
  const sourceKeys = new Set((sources || []).map(endpointKey).filter(Boolean));
  const best = new Map();
  for (const link of links || []) {
    const target = targetOfLink(link, sourceKeys);
    if (!target?.entityType || !target?.entityId) continue;
    const key = endpointKey(target);
    if (!key || sourceKeys.has(key)) continue;
    const row = {
      entityType: target.entityType,
      entityId: target.entityId,
      relationType: link.relationType,
      strength: Number(link.strength) || 0,
      reason: typeof link.reason === 'string' ? link.reason.trim() : '',
    };
    const prev = best.get(key);
    if (!prev || linkIsBetter(row, prev)) best.set(key, row);
  }
  return [...best.values()];
}

function isCoolRole(target, coolEscoIds) {
  if (target?.entityType !== 'role' || !coolEscoIds) return false;
  return coolEscoIds.has(String(target.entityId).toLowerCase());
}

function compareLinkTargets(a, b, coolEscoIds) {
  const rankDiff = relationRank(a.relationType) - relationRank(b.relationType);
  if (rankDiff) return rankDiff;
  const strengthDiff = (Number(b.strength) || 0) - (Number(a.strength) || 0);
  if (strengthDiff) return strengthDiff;
  const choiceCool = (Number(b.choiceCool) || 0) - (Number(a.choiceCool) || 0);
  if (choiceCool) return choiceCool;
  const choiceDomain = (Number(b.choiceDomain) || 0) - (Number(a.choiceDomain) || 0);
  if (choiceDomain) return choiceDomain;
  const coolDiff = Number(isCoolRole(b, coolEscoIds)) - Number(isCoolRole(a, coolEscoIds));
  if (coolDiff) return coolDiff;
  return String(a.sortTitle || '').localeCompare(String(b.sortTitle || ''), 'de');
}

/**
 * Keep forward and alternative links first. Sideways links fill categories that still have room.
 * @param {object[]} targets — already categorized
 * @param {{ perCategory?: number, coolEscoIds?: Set<string> }} [options]
 * @returns {object[]}
 */
function selectLinkTargets(targets, options = {}) {
  const perCategory = Math.max(0, options.perCategory ?? NEXT_STEPS_PER_CATEGORY);
  const coolEscoIds = options.coolEscoIds || new Set();
  const sorted = [...(targets || [])].sort((a, b) => compareLinkTargets(a, b, coolEscoIds));
  const counts = Object.create(null);
  const chosen = [];
  const sideways = [];

  for (const target of sorted) {
    if (!target?.category) continue;
    if (relationRank(target.relationType) >= 2) {
      sideways.push(target);
      continue;
    }
    const used = counts[target.category] || 0;
    if (used >= perCategory) continue;
    counts[target.category] = used + 1;
    chosen.push(target);
  }

  for (const target of sideways) {
    const used = counts[target.category] || 0;
    if (used >= perCategory) continue;
    counts[target.category] = used + 1;
    chosen.push(target);
  }

  return chosen;
}

function predictedCategory(entityType) {
  if (entityType === 'role') return 'occupation';
  if (entityType === 'apprenticeship') return 'apprenticeship';
  if (entityType === 'studyProgram') return 'university';
  if (entityType === 'schoolform') return 'school';
  return '';
}

function entityTypeAllowed(entityType, allowed) {
  if (entityType === 'schoolform') {
    return allowed.has('school') || allowed.has('further_education');
  }
  const category = predictedCategory(entityType);
  return Boolean(category) && allowed.has(category);
}

/**
 * Puzzle category for a catalog document.
 * Berufliche school forms count as further education after the school stage.
 * @param {string} entityType
 * @param {object|null} doc
 * @param {string} stageCategory
 * @returns {string}
 */
function puzzleCategoryForCatalog(entityType, doc, stageCategory) {
  if (entityType === 'schoolform') {
    if (doc?.category === 'beruflich' && stageCategory && stageCategory !== 'school') {
      return 'further_education';
    }
    return 'school';
  }
  return predictedCategory(entityType);
}

function catalogPieceKey(entityType, entityId) {
  const suffix = `${entityType}.${entityId}`;
  const key = `cat.${suffix}`;
  if (key.length <= 128) return key;
  const hash = crypto.createHash('sha256').update(suffix).digest('hex').slice(0, 20);
  return `cat.${entityType}.${hash}`.slice(0, 128);
}

function localizedTitle(value, fallback) {
  const en = typeof value?.en === 'string' ? value.en.trim() : '';
  const de = typeof value?.de === 'string' ? value.de.trim() : '';
  const resolvedEn = (en || de || fallback || '').slice(0, 200);
  if (!resolvedEn) return null;
  return { en: resolvedEn, de: de ? de.slice(0, 200) : null };
}

function linesToText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return value.map((line) => String(line || '').trim()).filter(Boolean).join(' ');
  return '';
}

function localizedDescription(value) {
  if (!value || typeof value !== 'object') return { en: '', de: null };
  if (typeof value.en === 'string' || typeof value.de === 'string') {
    const en = linesToText(value.en).slice(0, 1000);
    const de = linesToText(value.de).slice(0, 1000);
    return { en, de: de || null };
  }
  const en = linesToText(value.en).slice(0, 1000);
  const de = linesToText(value.de).slice(0, 1000);
  return { en, de: de || null };
}

/**
 * Node the walk starts from. A narrative "no experience" tip uses the education step.
 * @param {{ nodes?: object[] }} path
 * @param {object} tip
 * @returns {object|null}
 */
function linkAnchorNode(path, tip) {
  if (!tip) return null;
  if (readPathEndpoint(tip).entityType) return tip;

  const tipKey = String(tip.pieceKey || '');
  const tipCategory = getNodeDisplayCategory(tip);
  if (tipKey !== 'exp.none' || tipCategory !== 'occupation') return tip;

  const ordered = orderSpineNodes(path);
  const tipIdx = ordered.findIndex((node) => node.instanceId === tip.instanceId);
  for (let i = tipIdx - 1; i >= 0; i -= 1) {
    const node = ordered[i];
    if (readPathEndpoint(node).entityType) return node;
    if (String(node.pieceKey || '').startsWith('edu.')) return node;
  }
  return tip;
}

/**
 * Endpoint stored on the node, or on its puzzle piece (ESCO roles).
 * @param {object|null|undefined} node
 * @returns {Promise<{ entityType: string|null, entityId: string|null }>}
 */
async function endpointOfNode(node) {
  const stored = readPathEndpoint(node);
  if (stored.entityType || !node?.pieceId) return stored;
  const piece = await PuzzlePiece.findById(node.pieceId)
    .select('escoId entityType entityId')
    .lean();
  return endpointFromPiece(piece);
}

/**
 * @param {{ path: { nodes?: object[] }, tip: object, profileDegree?: string }} args
 * @returns {Promise<{
 *   sources: Array<{ entityType: string, entityId: string }>,
 *   anchorKey: string,
 *   anchorInstanceId: string|null,
 *   seedChoice: { entityType: string, degreeLevel?: string, anchorInstanceId: string|null }|null,
 * }>}
 */
async function resolveLinkSources({ path, tip, profileDegree } = {}) {
  const anchor = linkAnchorNode(path, tip);
  const anchorKey = String(anchor?.pieceKey || '');
  const anchorInstanceId = anchor?.instanceId || null;
  const endpoint = await endpointOfNode(anchor);
  if (endpoint.entityType) {
    return { sources: [endpoint], anchorKey, anchorInstanceId, seedChoice: null };
  }

  const resolution = resolveSeed({ pieceKey: anchorKey, profileDegree });
  if (resolution.kind === 'qualifications') {
    const forms = await SchoolForm.find({
      status: 'active',
      qualifications: { $in: resolution.qualifications },
    })
      .select('key')
      .lean();
    return {
      sources: forms
        .filter((form) => form.key)
        .map((form) => ({ entityType: 'schoolform', entityId: form.key })),
      anchorKey,
      anchorInstanceId,
      seedChoice: null,
    };
  }

  if (resolution.kind === 'choice') {
    return {
      sources: [],
      anchorKey,
      anchorInstanceId,
      seedChoice: {
        entityType: resolution.entityType,
        degreeLevel: resolution.degreeLevel || null,
        anchorInstanceId,
      },
    };
  }

  return { sources: [], anchorKey, anchorInstanceId, seedChoice: null };
}

async function findLinksFromSources(sources) {
  if (!sources.length) return [];
  const fromClauses = sources.map((source) => ({
    fromType: source.entityType,
    fromId: source.entityId,
  }));
  const undirectedClauses = sources.map((source) => ({
    directed: false,
    toType: source.entityType,
    toId: source.entityId,
  }));
  return Link.find({ $or: [...fromClauses, ...undirectedClauses] })
    .select('fromType fromId toType toId relationType directed strength reason')
    .lean();
}

const BRIDGE_PREDECESSOR_CAP = 80;

async function findLinksToward(endpoints) {
  if (!endpoints.length) return [];
  const or = [];
  for (const endpoint of endpoints) {
    or.push({ directed: true, toType: endpoint.entityType, toId: endpoint.entityId });
    or.push({ directed: false, toType: endpoint.entityType, toId: endpoint.entityId });
    or.push({ directed: false, fromType: endpoint.entityType, fromId: endpoint.entityId });
  }
  return Link.find({ $or: or })
    .select('fromType fromId toType toId relationType directed strength reason')
    .lean();
}

/**
 * Catalog items that can reach `target` in 1..maxHops steps, following the
 * same category order as adding a step. The map value is that distance.
 * @param {{ entityType: string, entityId: string }} target
 * @param {string} targetCategory
 * @param {number} maxHops
 * @returns {Promise<Map<string, number>>}
 */
async function endpointsThatReachTarget(target, targetCategory, maxHops) {
  const distances = new Map();
  const targetKey = endpointKey(target);
  if (!targetKey || !targetCategory || maxHops < 1) return distances;

  let frontier = [{ endpoint: target, category: targetCategory }];
  const seen = new Set([targetKey]);

  for (let hop = 1; hop <= maxHops; hop += 1) {
    const links = await findLinksToward(frontier.map((row) => row.endpoint));
    const childByKey = new Map(frontier.map((row) => [endpointKey(row.endpoint), row]));
    const bestPred = new Map();
    for (const link of links) {
      if (relationRank(link.relationType) === 3) continue;
      const toKey = `${link.toType}:${link.toId}`;
      const fromKey = `${link.fromType}:${link.fromId}`;
      let child = null;
      let pred = null;
      if (link.directed !== false) {
        child = childByKey.get(toKey);
        if (!child) continue;
        pred = { entityType: link.fromType, entityId: link.fromId };
      } else if (childByKey.has(toKey)) {
        child = childByKey.get(toKey);
        pred = { entityType: link.fromType, entityId: link.fromId };
      } else if (childByKey.has(fromKey)) {
        child = childByKey.get(fromKey);
        pred = { entityType: link.toType, entityId: link.toId };
      }
      if (!child || !pred) continue;
      const predKey = endpointKey(pred);
      if (!predKey || seen.has(predKey)) continue;
      const strength = Number(link.strength) || 0;
      const prev = bestPred.get(predKey);
      if (!prev || strength > prev.strength) {
        bestPred.set(predKey, { pred, predKey, child, strength });
      }
    }

    const limited = [...bestPred.values()]
      .sort((a, b) => b.strength - a.strength)
      .slice(0, BRIDGE_PREDECESSOR_CAP);
    const docs = await loadCatalogDocs(limited.map((row) => row.pred));
    const next = [];
    for (const row of limited) {
      if (seen.has(row.predKey)) continue;
      const doc = docs[row.pred.entityType]?.get(row.pred.entityId);
      if (!isActiveCatalogDoc(doc)) continue;
      const category = puzzleCategoryForCatalog(row.pred.entityType, doc, row.child.category);
      if (!category || !getAllowedNextCategories(category).includes(row.child.category)) continue;
      seen.add(row.predKey);
      distances.set(row.predKey, hop);
      next.push({ endpoint: row.pred, category });
    }
    frontier = next;
    if (!frontier.length) break;
  }

  return distances;
}

/**
 * Distances from the path tip's catalog sources, following the same category
 * order as a bridge. Distance 1 is a direct neighbor that can be added next.
 * Later distances are goals that neighbor can still reach inside the planning
 * budget. One walk replaces a reverse search from every domain candidate.
 * @param {{
 *   sources: Array<{ entityType: string, entityId: string }>,
 *   stageCategory?: string,
 *   maxDistance: number,
 *   excludeKeys?: Set<string>,
 *   allowedCategories?: string[],
 *   credentials?: object[],
 *   heldQualifications?: string[],
 *   fieldContext?: object,
 *   interestKeys?: Set<string>,
 * }} options
 * @returns {Promise<Map<string, { distance: number, category: string, entityType: string, entityId: string }>>}
 */
async function forwardReachFromSources(options = {}) {
  const reach = new Map();
  const sources = options.sources || [];
  const maxDistance = options.maxDistance;
  if (!sources.length || maxDistance < 1) return reach;

  const excludeKeys = options.excludeKeys || new Set();
  const interestKeys = options.interestKeys || new Set();
  const allowed = new Set(options.allowedCategories || []);
  const credentials = options.credentials || [];
  const stageCategory = options.stageCategory || '';
  const seen = new Set(excludeKeys);
  for (const source of sources) {
    const key = endpointKey(source);
    if (key) seen.add(key);
  }

  const firstLinks = await findLinksFromSources(sources);
  const neighbors = bestTargetLinks(firstLinks, sources).filter((row) => {
    const key = endpointKey(row);
    return key && !seen.has(key);
  });
  const firstDocs = await loadCatalogDocs(neighbors);
  let frontier = [];
  for (const row of neighbors) {
    const doc = firstDocs[row.entityType]?.get(row.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    const credentialChecked = row.entityType === 'studyProgram'
      || row.entityType === 'apprenticeship'
      || row.entityType === 'schoolform';
    if (
      credentials.length
      && credentialChecked
      && !catalogDocMatchesCredentials(row.entityType, doc, credentials)
    ) continue;
    const category = puzzleCategoryForCatalog(row.entityType, doc, stageCategory);
    if (!category || (allowed.size && !allowed.has(category))) continue;
    if (
      row.entityType === 'schoolform'
      && !restrictSchoolTargets(
        [{ ...row, category, doc }],
        options.heldQualifications,
        options.fieldContext
      ).length
    ) continue;
    const key = endpointKey(row);
    reach.set(key, {
      distance: 1,
      category,
      entityType: row.entityType,
      entityId: row.entityId,
    });
    seen.add(key);
    frontier.push({
      entityType: row.entityType,
      entityId: row.entityId,
      category,
      strength: Number(row.strength) || 0,
    });
  }

  for (let hop = 2; hop <= maxDistance && frontier.length; hop += 1) {
    const structural = frontier.filter((node) => node.entityType !== 'role');
    const roleFrontier = frontier
      .filter((node) => node.entityType === 'role')
      .sort((left, right) => right.strength - left.strength)
      .slice(0, BRIDGE_PREDECESSOR_CAP);
    const wave = [...structural, ...roleFrontier];
    const links = await findLinksFromSources(wave);
    const sourceKeys = new Set(wave.map((node) => endpointKey(node)).filter(Boolean));
    const parentByKey = new Map(wave.map((node) => [endpointKey(node), node]));
    const best = new Map();
    for (const link of links) {
      const child = targetOfLink(link, sourceKeys);
      if (!child?.entityType || !child.entityId) continue;
      const childKey = endpointKey(child);
      if (!childKey || seen.has(childKey)) continue;
      const fromKey = `${link.fromType}:${link.fromId}`;
      const toKey = `${link.toType}:${link.toId}`;
      const parentKey = sourceKeys.has(fromKey) ? fromKey : toKey;
      const strength = Number(link.strength) || 0;
      const prev = best.get(childKey);
      if (!prev || strength > prev.strength) {
        best.set(childKey, { child, childKey, parentKey, strength });
      }
    }

    const ranked = [...best.values()].sort((left, right) => right.strength - left.strength);
    const must = [];
    const extra = [];
    for (const row of ranked) {
      if (interestKeys.has(row.childKey) || row.child.entityType === 'schoolform') must.push(row);
      else extra.push(row);
    }
    const limited = [...must, ...extra.slice(0, BRIDGE_PREDECESSOR_CAP)];
    const docs = await loadCatalogDocs(limited
      .filter((row) => !(row.child.entityType === 'role' && interestKeys.has(row.childKey)))
      .map((row) => row.child));
    const next = [];
    for (const row of limited) {
      if (seen.has(row.childKey)) continue;
      const parent = parentByKey.get(row.parentKey);
      if (!parent?.category) continue;
      const knownRole = row.child.entityType === 'role' && interestKeys.has(row.childKey);
      const doc = knownRole ? { escoId: row.child.entityId } : docs[row.child.entityType]?.get(row.child.entityId);
      if (!knownRole && !isActiveCatalogDoc(doc)) continue;
      const category = knownRole
        ? 'occupation'
        : puzzleCategoryForCatalog(row.child.entityType, doc, parent.category);
      if (!category || !getAllowedNextCategories(parent.category).includes(category)) continue;
      const canExpand = row.child.entityType !== 'schoolform'
        || restrictSchoolTargets(
          [{ ...row.child, category, doc }],
          options.heldQualifications,
          options.fieldContext
        ).length > 0;
      reach.set(row.childKey, {
        distance: hop,
        category,
        entityType: row.child.entityType,
        entityId: row.child.entityId,
      });
      seen.add(row.childKey);
      if (!canExpand) continue;
      next.push({
        entityType: row.child.entityType,
        entityId: row.child.entityId,
        category,
        strength: row.strength,
      });
    }
    frontier = next;
  }

  return reach;
}

async function reachesCatalogTarget({ start, target, targetCategory, maxHops }) {
  if (!start?.entityType || !start?.entityId) return false;
  const distances = await endpointsThatReachTarget(target, targetCategory, maxHops);
  return distances.has(endpointKey(start));
}

async function loadFirstDegree(entityId) {
  if (!entityId) return null;
  const program = await StudyProgram.findOne({
    key: entityId,
    status: { $ne: 'deprecated' },
  })
    .select('key degreeLevel routes status')
    .lean();
  if (!program || !FIRST_DEGREE_LEVELS.has(program.degreeLevel)) return null;
  return program;
}

/**
 * Credential continuations that directly open the fixed step after a hole.
 * A school stays when a certificate it can still award opens that first degree.
 * Any other continuation stays only when a catalog link reaches the step in one hop.
 * @param {object[]} steps
 * @param {{ entityType?: string, entityId?: string }} target
 * @param {string} targetCategory
 * @param {object} [fieldContext]
 * @returns {Promise<object[]>}
 */
async function continuationsThatFillGap(steps, target, targetCategory, fieldContext) {
  const list = Array.isArray(steps) ? steps : [];
  if (!target?.entityType || !target?.entityId || !list.length) return [];
  const program = target.entityType === 'studyProgram'
    ? await loadFirstDegree(target.entityId)
    : null;
  const distances = await endpointsThatReachTarget(target, targetCategory, 1);
  return list.filter((step) => {
    const entityType = step?.piece?.entityType;
    const entityId = step?.piece?.entityId;
    if (!entityType || !entityId) return false;
    if (entityType === 'schoolform') {
      return qualificationsOpenProgram(entityId, step.piece?.qualifications, program, fieldContext);
    }
    return distances.has(endpointKey({ entityType, entityId }));
  });
}

/**
 * True when this school can still leave with a certificate that opens the study target.
 * @param {{ entityType?: string, entityId?: string }} endpoint
 * @param {{ entityType?: string, entityId?: string }} target
 * @param {string[]} heldQualifications
 * @param {object} [fieldContext]
 * @returns {Promise<boolean>}
 */
async function attainableSchoolOpensTarget(endpoint, target, heldQualifications, fieldContext) {
  if (endpoint?.entityType !== 'schoolform' || !endpoint.entityId) return false;
  if (target?.entityType !== 'studyProgram') return false;
  const [program, form] = await Promise.all([
    loadFirstDegree(target.entityId),
    SchoolForm.findOne({ key: endpoint.entityId }).select('qualifications').lean(),
  ]);
  if (!program) return false;
  const offered = offeredQualifications(endpoint.entityId, form?.qualifications);
  const scoped = fieldContext ? { ...fieldContext, formId: endpoint.entityId } : null;
  const attainable = attainableQualifications(offered, heldQualifications, '', scoped);
  return qualificationsOpenProgram(endpoint.entityId, attainable, program, fieldContext);
}

/**
 * How a held certificate treats a first degree that would follow `fromNode`.
 * `allow` when a named certificate opens it. `deny` when named certificates exist
 * and none of them do. `skip` when this rule does not apply.
 * An unnamed school still counts every certificate that form can award.
 * @param {{ nodes?: object[] }} path
 * @param {object|null|undefined} fromNode
 * @param {{ entityType?: string, entityId?: string }} toEndpoint
 * @returns {Promise<'allow'|'deny'|'skip'>}
 */
async function firstDegreeCredentialDecision(path, fromNode, toEndpoint) {
  if (toEndpoint?.entityType !== 'studyProgram' || !toEndpoint.entityId) return 'skip';
  const program = await loadFirstDegree(toEndpoint.entityId);
  if (!program) return 'skip';
  const credentials = readExplicitCredentials(path, fromNode);
  const endpoint = readPathEndpoint(fromNode);
  if (
    endpoint.entityType === 'schoolform'
    && endpoint.entityId
    && !fromNode?.snapshot?.credential?.qualification
  ) {
    const form = await SchoolForm.findOne({ key: endpoint.entityId })
      .select('qualifications')
      .lean();
    credentials.push(...credentialsForQualifications(
      endpoint.entityId,
      offeredQualifications(endpoint.entityId, form?.qualifications)
    ));
  }
  if (!credentials.length) return 'skip';
  return matchingRoute(program, credentials) ? 'allow' : 'deny';
}

/**
 * Keep the current page of each category. Counts include the whole ranked pool.
 * @param {object[]} targets ranked, already capped per category
 * @param {{ limit?: number, pageByCategory?: Record<string, number> }} [options]
 * @returns {{ targets: object[], optionCounts: Record<string, number> }}
 */
function pageCategoryTargets(targets, options = {}) {
  const limit = Math.max(0, options.limit ?? NEXT_STEPS_PER_CATEGORY);
  const pages = options.pageByCategory || {};
  const grouped = new Map();
  for (const target of targets || []) {
    const category = target?.category;
    if (!category) continue;
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category).push(target);
  }

  const chosen = [];
  const optionCounts = {};
  for (const [category, list] of grouped) {
    optionCounts[category] = list.length;
    const maxOffset = list.length <= limit
      ? 0
      : Math.floor((list.length - 1) / limit) * limit;
    const requested = Math.max(0, Math.floor(Number(pages[category]) || 0));
    const offset = Math.min(requested, maxOffset);
    chosen.push(...list.slice(offset, offset + limit));
  }
  return { targets: chosen, optionCounts };
}

function targetsWithinCategoryCap(targets, perCategory) {
  const counts = Object.create(null);
  const kept = [];
  for (const target of targets || []) {
    const category = target?.category || '';
    const used = counts[category] || 0;
    if (!category || used >= perCategory) continue;
    counts[category] = used + 1;
    kept.push(target);
  }
  return kept;
}

/**
 * Create puzzle pieces for the targets the picker will show.
 * When `pageLimit` is set, only that page of each category is written.
 * @param {object[]} targets
 * @param {{ pageLimit?: number, pageByCategory?: Record<string, number> }} [options]
 * @returns {Promise<object[]>}
 */
async function materializeStepTargets(targets, options = {}) {
  let chosen = targets || [];
  let optionCounts = null;
  if (options.pageLimit != null) {
    const paged = pageCategoryTargets(chosen, {
      limit: options.pageLimit,
      pageByCategory: options.pageByCategory,
    });
    chosen = paged.targets;
    optionCounts = paged.optionCounts;
  }

  const steps = [];
  for (const target of chosen) {
    const piece = await ensureCatalogPiece(target);
    steps.push(stepFromPiece(piece, target));
  }
  if (optionCounts) steps.optionCounts = optionCounts;
  return steps;
}

/**
 * Next steps from the open side of a hole that can still reach the fixed step
 * on the other side within `maxHops` additions.
 */
async function generateBridgeSteps(options = {}) {
  const maxHops = options.maxHops;
  const target = options.target;
  const targetCategory = options.targetCategory || '';
  if (maxHops < 1 || !target?.entityType || !target?.entityId) return [];

  const distances = await endpointsThatReachTarget(target, targetCategory, maxHops);
  if (!distances.size) return [];

  const excludeKeys = options.excludeKeys || new Set();
  const sources = options.sources || [];
  const perCategory = Math.max(0, options.perCategory ?? NEXT_STEPS_PER_CATEGORY);
  if (!sources.length) {
    const ranked = await generateLinkSteps({
      ...options,
      perCategory: Math.max(perCategory, 40),
      pageLimit: undefined,
      pageByCategory: undefined,
      returnTargets: true,
    });
    const bridged = (Array.isArray(ranked) ? ranked : []).filter((target) => {
      const key = endpointKey(target);
      return key && distances.has(key);
    });
    bridged.sort((a, b) => {
      const left = distances.get(endpointKey(a)) || 99;
      const right = distances.get(endpointKey(b)) || 99;
      return left - right;
    });
    const capped = targetsWithinCategoryCap(bridged, perCategory);
    if (options.returnTargets) return capped;
    return materializeStepTargets(capped, options);
  }

  const links = await findLinksFromSources(sources);
  const forward = bestTargetLinks(links, sources).filter((row) => {
    const key = endpointKey(row);
    return key && distances.has(key) && !excludeKeys.has(key);
  });
  await stampChoiceRelevance(forward, {
    coolEscoIds: options.coolEscoIds,
    profileDomains: options.profileDomains,
  });
  const docs = await loadCatalogDocs(forward);
  const allowed = new Set(options.allowedCategories || []);
  const categorized = [];
  for (const row of forward) {
    const doc = docs[row.entityType]?.get(row.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    const category = puzzleCategoryForCatalog(row.entityType, doc, options.stageCategory || '');
    if (!category || (allowed.size && !allowed.has(category))) continue;
    const hops = distances.get(endpointKey(row)) || 99;
    categorized.push({
      ...row,
      category,
      sortTitle: sortTitleOf(doc),
      doc,
      strength: 1000 - hops * 50 + (Number(row.strength) || 0),
      relationType: hops === 1 ? 'leads_to' : row.relationType,
    });
  }

  const selected = selectLinkTargets(
    restrictSchoolTargets(
      await applyExplicitCredentials(categorized, options.credentials || []),
      options.heldQualifications,
      options.fieldContext
    ),
    {
      perCategory,
      coolEscoIds: options.coolEscoIds,
    }
  );
  if (options.returnTargets) return selected;
  return materializeStepTargets(selected, options);
}

function limitTargetsForHydration(targets, allowed, coolEscoIds) {
  const groups = new Map();
  for (const target of targets) {
    if (!entityTypeAllowed(target.entityType, allowed)) continue;
    const bucket = target.entityType === 'schoolform'
      ? 'schoolform'
      : predictedCategory(target.entityType);
    if (!groups.has(bucket)) groups.set(bucket, []);
    groups.get(bucket).push(target);
  }

  const limited = [];
  for (const [bucket, rows] of groups) {
    rows.sort((a, b) => compareLinkTargets(a, b, coolEscoIds));
    const cap = bucket === 'schoolform' ? HYDRATE_PER_CATEGORY * 2 : HYDRATE_PER_CATEGORY;
    limited.push(...rows.slice(0, cap));
  }
  return limited;
}

function isActiveCatalogDoc(doc) {
  if (!doc) return false;
  if (doc.simulationExcluded === true) return false;
  if (doc.status === 'deprecated') return false;
  return true;
}

async function loadCatalogDocs(targets) {
  const idsByType = {
    role: [],
    apprenticeship: [],
    schoolform: [],
    studyProgram: [],
  };
  for (const target of targets) {
    if (idsByType[target.entityType]) idsByType[target.entityType].push(target.entityId);
  }

  const [roles, apprenticeships, schoolForms, studyPrograms] = await Promise.all([
    idsByType.role.length
      ? CareerPath.find({ escoId: { $in: idsByType.role } })
        .select('escoId title description seniority skillModel simulationExcluded')
        .lean()
      : [],
    idsByType.apprenticeship.length
      ? Apprenticeship.find({ key: { $in: idsByType.apprenticeship } })
        .select('key title shortDescription status entryLevel')
        .lean()
      : [],
    idsByType.schoolform.length
      ? SchoolForm.find({ key: { $in: idsByType.schoolform } })
        .select('key title shortDescription category status entryLevel qualifications')
        .lean()
      : [],
    idsByType.studyProgram.length
      ? StudyProgram.find({ key: { $in: idsByType.studyProgram } })
        .select('key title shortDescription status degreeLevel routes')
        .lean()
      : [],
  ]);

  return {
    role: new Map(roles.map((doc) => [doc.escoId, doc])),
    apprenticeship: new Map(apprenticeships.map((doc) => [doc.key, doc])),
    schoolform: new Map(schoolForms.map((doc) => [doc.key, doc])),
    studyProgram: new Map(studyPrograms.map((doc) => [doc.key, doc])),
  };
}

function sortTitleOf(doc) {
  const title = doc?.title || {};
  return (typeof title.de === 'string' && title.de.trim())
    || (typeof title.en === 'string' && title.en.trim())
    || '';
}

/**
 * The catalog document is still available to add. Deprecated programs and
 * simulation-excluded roles are not.
 * @param {{ entityType?: string, entityId?: string }} target
 * @returns {Promise<boolean>}
 */
async function catalogTargetIsOpen(target) {
  if (!target?.entityType || !target?.entityId) return false;
  if (target.entityType === 'role') {
    const doc = await CareerPath.findOne({ escoId: target.entityId })
      .select('simulationExcluded')
      .lean();
    return Boolean(doc) && doc.simulationExcluded !== true;
  }
  const model = {
    apprenticeship: Apprenticeship,
    schoolform: SchoolForm,
    studyProgram: StudyProgram,
  }[target.entityType];
  if (!model) return false;
  const doc = await model.findOne({ key: target.entityId }).select('status').lean();
  return Boolean(doc) && doc.status !== 'deprecated';
}

/**
 * @param {Array<{ entityType: string, entityId: string }>} sources
 * @param {{ entityType: string, entityId: string }} target
 * @returns {Promise<boolean>}
 */
async function hasCatalogLink(sources, target) {
  if (!target?.entityType || !target?.entityId || !sources?.length) return false;
  const or = [];
  for (const source of sources) {
    if (!source?.entityType || !source?.entityId) continue;
    if (source.entityType === target.entityType && source.entityId === target.entityId) {
      continue;
    }
    or.push({
      directed: true,
      fromType: source.entityType,
      fromId: source.entityId,
      toType: target.entityType,
      toId: target.entityId,
    });
    or.push({
      directed: false,
      fromType: source.entityType,
      fromId: source.entityId,
      toType: target.entityType,
      toId: target.entityId,
    });
    or.push({
      directed: false,
      fromType: target.entityType,
      fromId: target.entityId,
      toType: source.entityType,
      toId: source.entityId,
    });
  }
  if (!or.length) return false;
  const found = await Link.findOne({ $or: or }).select('_id').lean();
  return Boolean(found);
}

/**
 * A school form that can be the first step when the profile has no certificate.
 * @param {string} anchorKey
 * @param {{ entityType?: string, entityId?: string }} target
 * @returns {Promise<boolean>}
 */
/**
 * An unnamed apprenticeship or degree seed may be named with any active item of that kind.
 * @param {{ entityType?: string, degreeLevel?: string|null }|null} seedChoice
 * @param {{ entityType?: string, entityId?: string }} target
 * @returns {Promise<boolean>}
 */
async function matchesSeedChoice(seedChoice, target) {
  if (!seedChoice?.entityType || seedChoice.entityType !== target?.entityType || !target?.entityId) {
    return false;
  }
  if (target.entityType === 'apprenticeship') return true;
  if (target.entityType !== 'studyProgram' || !seedChoice.degreeLevel) return false;
  const doc = await StudyProgram.findOne({
    key: target.entityId,
    status: 'active',
    degreeLevel: seedChoice.degreeLevel,
  })
    .select('_id')
    .lean();
  return Boolean(doc);
}

async function isEntrySchoolChoice(anchorKey, target) {
  if (anchorKey !== 'edu.none' || target?.entityType !== 'schoolform' || !target.entityId) {
    return false;
  }
  const form = await SchoolForm.findOne({
    key: target.entityId,
    status: 'active',
    entryLevel: 'none',
  })
    .select('_id')
    .lean();
  return Boolean(form);
}

async function ensureCatalogPiece(target) {
  if (target.entityType === 'role') {
    return ensurePieceFromCareerPath(target.doc);
  }

  const title = localizedTitle(target.doc.title, target.entityId);
  if (!title) {
    throw new Error(`Catalog item ${target.entityType} ${target.entityId} has no title`);
  }
  const description = localizedDescription(target.doc.shortDescription);
  const visual = VISUAL_BY_CATEGORY[target.category] || VISUAL_BY_CATEGORY.school;
  const key = catalogPieceKey(target.entityType, target.entityId);

  return PuzzlePiece.findOneAndUpdate(
    { key },
    {
      $set: {
        key,
        category: target.category,
        title,
        shortDescription: description,
        localeScope: ['de', 'en'],
        entityType: target.entityType,
        entityId: target.entityId,
        tags: ['catalog', target.entityType],
        visual,
        status: 'active',
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  ).lean();
}

/**
 * Drop a school the path cannot leave with a new certificate, and remember
 * the certificates that remain for the planning dialog.
 * @param {object[]} targets
 * @param {string[]|null|undefined} heldQualifications
 */
function restrictSchoolTargets(targets, heldQualifications, fieldContext) {
  const list = targets || [];
  const gated = fieldContext
    ? list.filter((target) => !(
      target?.entityId === BOS_FORM_ID && !fieldContext.hasApprenticeship
    ))
    : list;
  if (!heldQualifications) return gated;
  const next = [];
  for (const target of gated) {
    if (target?.entityType !== 'schoolform') {
      next.push(target);
      continue;
    }
    const offered = offeredQualifications(target.entityId, target.doc?.qualifications);
    if (!offered.length) {
      next.push(target);
      continue;
    }
    const attainable = attainableQualifications(
      offered,
      heldQualifications,
      '',
      fieldContext ? { ...fieldContext, formId: target.entityId } : null
    );
    if (!attainable.length) continue;
    next.push({ ...target, attainableQualifications: attainable });
  }
  return next;
}

/**
 * Field filter for the schools that follow these spine nodes.
 * Catalog titles fill in when the path snapshot has no classifiable name.
 * @param {object[]} nodes
 */
async function fieldContextForSpine(nodes) {
  const apprenticeshipIds = [];
  for (const node of nodes || []) {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType === 'apprenticeship' && endpoint.entityId) {
      apprenticeshipIds.push(endpoint.entityId);
    }
  }
  if (!apprenticeshipIds.length) return fieldContextForNodes(nodes);
  const docs = await Apprenticeship.find({ key: { $in: apprenticeshipIds } })
    .select('key title orientations adjacentOrientations fachschuleQualifications schoolOrientations')
    .lean();
  const byKey = new Map(docs.map((doc) => [doc.key, doc]));
  const enriched = (nodes || []).map((node) => {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType !== 'apprenticeship') return node;
    const doc = byKey.get(endpoint.entityId);
    if (!doc) return node;
    const fromSnapshot = recordForApprenticeship({ title: node?.snapshot?.title });
    if (fromSnapshot) return node;
    return {
      ...node,
      orientations: doc.orientations,
      adjacentOrientations: doc.adjacentOrientations,
      fachschuleQualifications: doc.fachschuleQualifications,
      schoolOrientations: doc.schoolOrientations,
      snapshot: {
        ...(node.snapshot || {}),
        title: doc.title,
      },
    };
  });
  return fieldContextForNodes(enriched);
}

/**
 * Qualifications already on the spine through these nodes.
 * @param {object[]} nodes
 * @param {string} [profileDegree]
 */
async function heldQualificationsForNodes(nodes, profileDegree) {
  const formIds = [];
  for (const node of nodes || []) {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType !== 'schoolform' || !endpoint.entityId) continue;
    if (node?.snapshot?.credential?.qualification) continue;
    formIds.push(endpoint.entityId);
  }
  const forms = formIds.length
    ? await SchoolForm.find({ key: { $in: formIds } }).select('key qualifications').lean()
    : [];
  const byId = new Map(forms.map((form) => [
    form.key,
    offeredQualifications(form.key, form.qualifications),
  ]));
  return heldQualificationsFromNodes(
    (nodes || []).map((node) => {
      const endpoint = readPathEndpoint(node);
      return {
        pieceKey: node.pieceKey,
        entityType: endpoint.entityType,
        entityId: endpoint.entityId,
        snapshot: node.snapshot,
      };
    }),
    profileDegree,
    (formId) => byId.get(formId) || []
  );
}

function stepFromPiece(piece, target) {
  const serialized = serializePiece(piece);
  const degreeLevel = target?.entityType === 'studyProgram'
    ? target.doc?.degreeLevel || null
    : null;
  if (serialized && degreeLevel) serialized.degreeLevel = degreeLevel;
  if (serialized && target?.entityType === 'schoolform') {
    serialized.qualifications = target.attainableQualifications
      || offeredQualifications(target.entityId, target.doc?.qualifications);
  }
  return {
    piece: serialized,
    edge: {
      id: null,
      relationType: target.relationType,
      weight: target.strength || 0,
      metadata: {
        source: 'link',
        reason: target.reason || null,
        ...(target.credentialMatch ? { credentialMatch: target.credentialMatch } : {}),
        ...(target.credentialContinuation ? { credentialContinuation: true } : {}),
      },
    },
    source: 'link',
    ruleId: null,
  };
}

function choiceReason(seedChoice) {
  if (seedChoice?.entityType === 'apprenticeship') {
    return 'Name the apprenticeship this step stands for.';
  }
  return 'Name the study program this step stands for.';
}

function linkedId(value) {
  return String(value || '').trim().toLowerCase();
}

/**
 * Cool roles and profile industries used to order an unnamed degree or apprenticeship.
 * @param {{ coolEscoIds?: Iterable<string>, profileDomains?: Iterable<string> }} [options]
 * @returns {{ coolEscoIds: Set<string>, profileDomains: Set<string> }}
 */
function choiceSignalSets(options = {}) {
  const coolEscoIds = new Set();
  for (const id of options.coolEscoIds || []) {
    const key = linkedId(id);
    if (key) coolEscoIds.add(key);
  }
  const profileDomains = new Set();
  for (const domain of options.profileDomains || []) {
    const canonical = normalizeOccupationDomain(domain, { allowUnassigned: false });
    if (canonical) profileDomains.add(canonical);
  }
  return { coolEscoIds, profileDomains };
}

function bestLinkedStrength(targets, matches) {
  let best = 0;
  for (const target of targets || []) {
    if (target?.toType !== 'role' || !matches(target)) continue;
    const strength = Number(target.strength) || 0;
    if (strength > best) best = strength;
  }
  return best;
}

async function domainsForRoleIds(roleIds) {
  if (!roleIds.length) return new Map();
  const docs = await CareerPath.find({ escoId: { $in: roleIds } })
    .select('escoId domain')
    .lean();
  return new Map(docs.map((doc) => [linkedId(doc.escoId), doc.domain || '']));
}

const CHOICE_ENTITY_TYPES = new Set(['studyProgram', 'apprenticeship']);

/**
 * Cool-role and profile-industry scores for catalog items that open a profession.
 * @param {string} entityType
 * @param {string[]} ids
 * @param {{ coolEscoIds?: Iterable<string>, profileDomains?: Iterable<string> }} [options]
 * @returns {Promise<Map<string, { n: number, strength: number, cool: number, domain: number }>>}
 */
async function loadChoiceScores(entityType, ids, options = {}) {
  const uniqueIds = [...new Set((ids || []).filter(Boolean))];
  const scores = new Map();
  if (!uniqueIds.length) return scores;
  const { coolEscoIds, profileDomains } = choiceSignalSets(options);
  const rows = await Link.aggregate([
    {
      $match: {
        fromType: entityType,
        fromId: { $in: uniqueIds },
        directed: true,
        relationType: { $in: ['leads_to', 'advancement'] },
      },
    },
    {
      $group: {
        _id: '$fromId',
        n: { $sum: 1 },
        strength: { $max: '$strength' },
        targets: {
          $push: { toType: '$toType', toId: '$toId', strength: '$strength' },
        },
      },
    },
  ]);

  const roleIds = [];
  const seenRoles = new Set();
  if (profileDomains.size) {
    for (const row of rows) {
      for (const target of row.targets || []) {
        if (target?.toType !== 'role') continue;
        const id = String(target.toId || '').trim();
        const key = linkedId(id);
        if (!key || seenRoles.has(key)) continue;
        seenRoles.add(key);
        roleIds.push(id);
      }
    }
  }
  const domainsByRole = await domainsForRoleIds(roleIds);

  for (const row of rows) {
    const targets = row.targets || [];
    scores.set(row._id, {
      n: row.n || 0,
      strength: Number(row.strength) || 0,
      cool: bestLinkedStrength(targets, (target) => coolEscoIds.has(linkedId(target.toId))),
      domain: bestLinkedStrength(targets, (target) => {
        const domain = domainsByRole.get(linkedId(target.toId));
        return Boolean(domain) && profileDomains.has(domain);
      }),
    });
  }
  return scores;
}

/**
 * Mark study programs and apprenticeships with the profession they open for this user.
 * Empty signals leave the targets unchanged.
 * @param {object[]} targets
 * @param {{ coolEscoIds?: Iterable<string>, profileDomains?: Iterable<string> }} [options]
 * @returns {Promise<object[]>}
 */
async function stampChoiceRelevance(targets, options = {}) {
  const { coolEscoIds, profileDomains } = choiceSignalSets(options);
  if (!coolEscoIds.size && !profileDomains.size) return targets || [];
  const idsByType = new Map();
  for (const target of targets || []) {
    if (!CHOICE_ENTITY_TYPES.has(target?.entityType) || !target.entityId) continue;
    if (!idsByType.has(target.entityType)) idsByType.set(target.entityType, []);
    idsByType.get(target.entityType).push(target.entityId);
  }
  const byKey = new Map();
  await Promise.all([...idsByType.entries()].map(async ([entityType, ids]) => {
    const scores = await loadChoiceScores(entityType, ids, { coolEscoIds, profileDomains });
    for (const [id, score] of scores) byKey.set(`${entityType}:${id}`, score);
  }));
  for (const target of targets || []) {
    const score = byKey.get(`${target.entityType}:${target.entityId}`);
    target.choiceCool = score?.cool || 0;
    target.choiceDomain = score?.domain || 0;
  }
  return targets || [];
}

/**
 * Order unnamed catalog choices for this user.
 * A link into a cool role comes first, then a link into a profile industry,
 * then the number of profession links, then link strength, then the German title.
 * @param {string} entityType
 * @param {object[]} docs
 * @param {{ coolEscoIds?: Iterable<string>, profileDomains?: Iterable<string> }} [options]
 * @returns {Promise<object[]>}
 */
async function rankChoiceDocs(entityType, docs, options = {}) {
  const ids = docs.map((doc) => doc.key).filter(Boolean);
  if (!ids.length) return [];
  const byId = await loadChoiceScores(entityType, ids, options);
  const empty = { n: 0, strength: 0, cool: 0, domain: 0 };
  return [...docs].sort((a, b) => {
    const left = byId.get(a.key) || empty;
    const right = byId.get(b.key) || empty;
    if (right.cool !== left.cool) return right.cool - left.cool;
    if (right.domain !== left.domain) return right.domain - left.domain;
    if (right.n !== left.n) return right.n - left.n;
    if (right.strength !== left.strength) return right.strength - left.strength;
    return sortTitleOf(a).localeCompare(sortTitleOf(b), 'de');
  });
}

async function seedChoiceTargets(seedChoice, excludeKeys, limit, relevance = {}) {
  const entityType = seedChoice.entityType;
  const reason = choiceReason(seedChoice);
  let docs = [];
  if (entityType === 'apprenticeship') {
    docs = await Apprenticeship.find({ status: 'active' })
      .select('key title shortDescription status')
      .lean();
  } else if (entityType === 'studyProgram' && seedChoice.degreeLevel) {
    docs = await StudyProgram.find({
      status: 'active',
      degreeLevel: seedChoice.degreeLevel,
    })
      .select('key title shortDescription status degreeLevel')
      .lean();
  }

  const ranked = await rankChoiceDocs(entityType, docs, relevance);
  return ranked
    .filter((doc) => doc.key && !excludeKeys.has(`${entityType}:${doc.key}`))
    .slice(0, limit)
    .map((doc) => ({
      entityType,
      entityId: doc.key,
      relationType: 'leads_to',
      strength: 1,
      reason,
      category: entityType === 'studyProgram' ? 'university' : 'apprenticeship',
      sortTitle: sortTitleOf(doc),
      doc,
    }));
}

async function entrySchoolTargets(excludeKeys, limit = NEXT_STEPS_PER_CATEGORY) {
  const forms = await SchoolForm.find({
    status: 'active',
    entryLevel: 'none',
  })
    .select('key title shortDescription category status entryLevel')
    .lean();

  return forms
    .filter((form) => form.key && !excludeKeys.has(`schoolform:${form.key}`))
    .map((form) => ({
      entityType: 'schoolform',
      entityId: form.key,
      relationType: 'leads_to',
      strength: 1,
      reason: 'This school form can be started without a leaving certificate.',
      category: 'school',
      sortTitle: sortTitleOf(form),
      doc: form,
    }))
    .sort((a, b) => String(a.sortTitle).localeCompare(String(b.sortTitle), 'de'))
    .slice(0, Math.max(0, limit));
}

/**
 * Next steps reached by one hop through the links collection.
 * @param {{
 *   sources: Array<{ entityType: string, entityId: string }>,
 *   anchorKey?: string,
 *   allowedCategories?: string[],
 *   excludeKeys?: Set<string>,
 *   coolEscoIds?: Set<string>,
 *   profileDomains?: Iterable<string>,
 *   stageCategory?: string,
 *   perCategory?: number,
 *   seedChoice?: { entityType: string, degreeLevel?: string|null }|null,
 * }} options
 * @returns {Promise<object[]>}
 */
/**
 * A degree already on the path ends the school-certificate lookback.
 * Later schools can name a new certificate. Earlier ones no longer choose tiles.
 * @param {object|null|undefined} node
 * @returns {boolean}
 */
function nodeEndsCredentialLookback(node) {
  const endpoint = readPathEndpoint(node);
  if (endpoint.entityType === 'studyProgram') return true;
  return DEGREE_PIECE_KEYS.has(String(node?.pieceKey || ''));
}

/**
 * Certificates the path has named. Empty when every school step is still unnamed.
 * Certificates from before a degree are left behind: the degree is the new tip
 * of that part of the path, so they must not add first degrees or apprenticeships.
 * @param {{ nodes?: object[] }} path
 * @param {object|null|undefined} tip
 */
function readExplicitCredentials(path, tip) {
  const spine = spineThroughTip(path, tip);
  let start = 0;
  for (let i = 0; i < spine.length; i += 1) {
    if (nodeEndsCredentialLookback(spine[i])) start = i + 1;
  }
  const list = [];
  for (const node of spine.slice(start)) {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType !== 'schoolform' || !endpoint.entityId) continue;
    const credential = describeCredential(endpoint.entityId, node?.snapshot?.credential);
    if (credential) list.push(credential);
    if (credential && node?.snapshot?.credential?.includesFachabitur) {
      list.push({
        qualification: 'fachabitur',
        orientation: null,
        orientationGeneral: true,
        formId: endpoint.entityId,
      });
    }
  }
  return list;
}

function credentialMatchLabel(doc, credentials) {
  const route = matchingRoute(doc, credentials);
  const de = route?.label?.de || route?.label?.en || '';
  const en = route?.label?.en || route?.label?.de || '';
  if (!de && !en) return null;
  return { de, en };
}

async function studyTargetsForCredentials(credentials, excludeKeys) {
  const opening = (credentials || []).filter((credential) => (
    credential.qualification === 'abitur'
    || credential.qualification === 'fachabitur'
    || credential.qualification === 'fachgebundene_hochschulreife'
    || VOCATIONAL_QUALIFICATIONS.has(credential.qualification)
  ));
  if (!opening.length) return [];
  const docs = await StudyProgram.find({
    status: 'active',
    degreeLevel: { $in: [...FIRST_DEGREE_LEVELS] },
  })
    .select('key title shortDescription status degreeLevel routes')
    .lean();
  const targets = [];
  for (const doc of docs) {
    if (!doc.key || excludeKeys.has(`studyProgram:${doc.key}`)) continue;
    const label = credentialMatchLabel(doc, opening);
    if (!label) continue;
    targets.push({
      entityType: 'studyProgram',
      entityId: doc.key,
      relationType: 'leads_to',
      strength: 1,
      reason: label.en,
      credentialMatch: label,
      category: 'university',
      sortTitle: sortTitleOf(doc),
      doc,
    });
  }
  return targets;
}

async function apprenticeshipTargetsForCredentials(credentials, excludeKeys) {
  const satisfied = [...entryLevelsSatisfiedBy(credentials)];
  if (!satisfied.length) return [];
  const docs = await Apprenticeship.find({
    status: 'active',
    entryLevel: { $in: satisfied },
  })
    .select('key title shortDescription status entryLevel')
    .lean();
  const targets = [];
  for (const doc of docs) {
    if (!doc.key || excludeKeys.has(`apprenticeship:${doc.key}`)) continue;
    targets.push({
      entityType: 'apprenticeship',
      entityId: doc.key,
      relationType: 'leads_to',
      strength: 1,
      reason: 'This certificate meets the entrance requirement for this apprenticeship.',
      category: 'apprenticeship',
      sortTitle: sortTitleOf(doc),
      doc,
    });
  }
  return targets;
}

/**
 * Drop catalog targets the named certificate does not open, and add first
 * degrees and apprenticeships the links never recorded.
 * A higher certificate covers a lower apprenticeship entrance.
 * @param {object[]} targets
 * @param {object[]} credentials
 * @param {{ includeStudyPrograms?: boolean, includeApprenticeships?: boolean, excludeKeys?: Set<string>, coolEscoIds?: Set<string>, profileDomains?: Iterable<string> }} [options]
 */
async function applyExplicitCredentials(targets, credentials, options = {}) {
  if (!credentials?.length) return targets || [];
  const filtered = (targets || []).filter((target) => (
    catalogDocMatchesCredentials(target?.entityType, target?.doc, credentials)
  ));
  for (const target of filtered) {
    if (target.entityType !== 'studyProgram') continue;
    const label = credentialMatchLabel(target.doc, credentials);
    if (!label) continue;
    target.credentialMatch = label;
    target.reason = label.en;
  }
  const seen = new Set(filtered.map((target) => endpointKey(target)));
  const extras = [];
  if (options.includeStudyPrograms) {
    extras.push(...await studyTargetsForCredentials(credentials, options.excludeKeys || seen));
  }
  if (options.includeApprenticeships) {
    extras.push(...await apprenticeshipTargetsForCredentials(credentials, options.excludeKeys || seen));
  }
  const added = extras.filter((target) => {
    const key = endpointKey(target);
    return key && !seen.has(key);
  });
  if (added.length) {
    await stampChoiceRelevance(added, {
      coolEscoIds: options.coolEscoIds,
      profileDomains: options.profileDomains,
    });
  }
  return [...filtered, ...added];
}

async function generateLinkSteps(options = {}) {
  const sources = options.sources || [];
  const allowed = new Set(options.allowedCategories || []);
  const excludeKeys = options.excludeKeys || new Set();
  const coolEscoIds = options.coolEscoIds || new Set();
  const stageCategory = options.stageCategory || '';
  const perCategory = Math.max(0, options.perCategory ?? NEXT_STEPS_PER_CATEGORY);

  if (options.seedChoice?.entityType) {
    const category = options.seedChoice.entityType === 'studyProgram'
      ? 'university'
      : 'apprenticeship';
    if (allowed.size && !allowed.has(category)) return [];
    const targets = await seedChoiceTargets(
      options.seedChoice,
      excludeKeys,
      perCategory,
      {
        coolEscoIds,
        profileDomains: options.profileDomains,
      },
    );
    if (options.returnTargets) return targets;
    return materializeStepTargets(targets, options);
  }

  if (!sources.length) {
    if (options.anchorKey !== 'edu.none' || !allowed.has('school')) return [];
    const starters = await entrySchoolTargets(excludeKeys, perCategory);
    if (options.returnTargets) return starters;
    return materializeStepTargets(starters, options);
  }

  const links = await findLinksFromSources(sources);
  const best = bestTargetLinks(links, sources).filter((target) => {
    const key = endpointKey(target);
    return key && !excludeKeys.has(key);
  });
  await stampChoiceRelevance(best, {
    coolEscoIds,
    profileDomains: options.profileDomains,
  });
  const toLoad = limitTargetsForHydration(best, allowed, coolEscoIds);
  const docs = await loadCatalogDocs(toLoad);

  const categorized = [];
  for (const target of toLoad) {
    const doc = docs[target.entityType]?.get(target.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    const category = puzzleCategoryForCatalog(target.entityType, doc, stageCategory);
    if (!category || (allowed.size && !allowed.has(category))) continue;
    categorized.push({
      ...target,
      category,
      sortTitle: sortTitleOf(doc),
      doc,
    });
  }

  const selected = selectLinkTargets(
    restrictSchoolTargets(
      await applyExplicitCredentials(categorized, options.credentials || [], {
        includeStudyPrograms: !allowed.size || allowed.has('university'),
        includeApprenticeships: !allowed.size || allowed.has('apprenticeship'),
        excludeKeys,
        coolEscoIds,
        profileDomains: options.profileDomains,
      }),
      options.heldQualifications,
      options.fieldContext
    ),
    { perCategory, coolEscoIds }
  );
  if (options.returnTargets) return selected;
  return materializeStepTargets(selected, options);
}

/**
 * Spine from the root through `tip`. A tip that is not stored yet (a piece
 * just inserted into a gap) is included. Nodes after the tip are not: a step
 * being removed must not keep a continuation alive.
 * @param {{ nodes?: object[] }} path
 * @param {object|null|undefined} tip
 * @returns {object[]}
 */
function spineThroughTip(path, tip) {
  const ordered = orderSpineNodes(path);
  if (!tip?.instanceId) return ordered;
  const tipIdx = ordered.findIndex((node) => node.instanceId === tip.instanceId);
  if (tipIdx === -1) return [...ordered, tip];
  return ordered.slice(0, tipIdx + 1);
}

/**
 * A completed apprenticeship is already on the spine through `tip`.
 * A later school form then does not offer another apprenticeship: that route
 * stays possible in the catalog, but it is not a usual next step.
 * @param {{ nodes?: object[] }} path
 * @param {object|null|undefined} tip
 * @returns {boolean}
 */
function schoolFormSuppressesFurtherApprenticeship(path, tip) {
  if (readPathEndpoint(tip).entityType !== 'schoolform') return false;
  return spineThroughTip(path, tip).some((node) => (
    readPathEndpoint(node).entityType === 'apprenticeship'
  ));
}

/**
 * @param {Iterable<string>} qualifications
 * @returns {string}
 */
function highestSchoolQualification(qualifications) {
  let best = '';
  let bestRank = 0;
  for (const qualification of qualifications) {
    const rank = SCHOOL_CERTIFICATE_RANK[qualification] || 0;
    if (rank > bestRank) {
      bestRank = rank;
      best = qualification;
    }
  }
  return best;
}

/**
 * @param {string[]} formIds spine order
 * @param {Map<string, { key: string, qualifications?: string[] }>} formsByKey
 * @param {string} qualification
 * @returns {string}
 */
function formAwardingQualification(formIds, formsByKey, qualification) {
  if (!qualification) return '';
  for (let i = formIds.length - 1; i >= 0; i -= 1) {
    const form = formsByKey.get(formIds[i]);
    if ((form?.qualifications || []).includes(qualification)) return form.key;
  }
  return REPRESENTATIVE_SCHOOL_FORM[qualification] || '';
}

/**
 * @param {string[]|undefined} qualifications
 * @param {{ highest: string, vocational: Set<string> }} held
 * @returns {boolean}
 */
function formAwardsNewVocationalTitle(qualifications, held) {
  const list = Array.isArray(qualifications) ? qualifications : [];
  return list.some((qualification) => (
    VOCATIONAL_QUALIFICATIONS.has(qualification) && !held.vocational.has(qualification)
  ));
}

function formRaisesHeldCredential(qualifications, held) {
  const list = Array.isArray(qualifications) ? qualifications : [];
  const heldRank = SCHOOL_CERTIFICATE_RANK[held.highest] || 0;
  const higherSchool = list.some((qualification) => (
    (SCHOOL_CERTIFICATE_RANK[qualification] || 0) > heldRank
  ));
  return higherSchool || formAwardsNewVocationalTitle(list, held);
}

/**
 * Certificates and vocational titles still held on the spine through `tip`.
 * A degree ends the school and apprenticeship lookback. A bachelor or Staatsexamen
 * still remembers the later degree it opens.
 * @param {{ nodes?: object[] }} path
 * @param {object|null|undefined} tip
 * @param {string} [profileDegree]
 */
async function collectHeldCredentials(path, tip, profileDegree) {
  const held = {
    hasDegree: false,
    hasApprenticeship: false,
    apprenticeshipIds: [],
    studyProgramIds: [],
    schoolQualifications: new Set(),
    vocational: new Set(),
    schoolFormIds: [],
    credentialFormIds: new Set(),
  };

  for (const node of spineThroughTip(path, tip)) {
    const endpoint = readPathEndpoint(node);
    const pieceKey = String(node.pieceKey || '');
    // A locked profile step keeps its original piece key after the user names a
    // catalog item. The catalog item is the credential; the old key is not.
    if (endpoint.entityType === 'studyProgram') {
      held.hasDegree = true;
      if (endpoint.entityId && !held.studyProgramIds.includes(endpoint.entityId)) {
        held.studyProgramIds.push(endpoint.entityId);
      }
      continue;
    }
    if (endpoint.entityType === 'apprenticeship') {
      held.hasApprenticeship = true;
      if (endpoint.entityId && !held.apprenticeshipIds.includes(endpoint.entityId)) {
        held.apprenticeshipIds.push(endpoint.entityId);
      }
      continue;
    }
    if (endpoint.entityType === 'schoolform' && endpoint.entityId) {
      held.schoolFormIds.push(endpoint.entityId);
      if (describeCredential(endpoint.entityId, node?.snapshot?.credential)) {
        held.credentialFormIds.add(endpoint.entityId);
      }
      continue;
    }
    if (endpoint.entityType) continue;

    if (DEGREE_PIECE_KEYS.has(pieceKey)) held.hasDegree = true;
    const seed = resolveSeed({ pieceKey, profileDegree });
    if (seed.kind === 'choice' && seed.entityType === 'studyProgram') {
      held.hasDegree = true;
    }
    if (seed.kind !== 'qualifications') continue;
    for (const qualification of seed.qualifications || []) {
      if (SCHOOL_CERTIFICATE_RANK[qualification]) held.schoolQualifications.add(qualification);
      if (VOCATIONAL_QUALIFICATIONS.has(qualification)) held.vocational.add(qualification);
    }
  }

  if (held.schoolFormIds.length) {
    const forms = await SchoolForm.find({
      key: { $in: held.schoolFormIds },
      status: 'active',
    })
      .select('key qualifications')
      .lean();
    held.formsByKey = new Map(forms.map((form) => [form.key, form]));
    for (const form of forms) {
      if (held.credentialFormIds.has(form.key)) continue;
      for (const qualification of form.qualifications || []) {
        if (SCHOOL_CERTIFICATE_RANK[qualification]) held.schoolQualifications.add(qualification);
        if (VOCATIONAL_QUALIFICATIONS.has(qualification)) held.vocational.add(qualification);
      }
    }
    for (const node of spineThroughTip(path, tip)) {
      const endpoint = readPathEndpoint(node);
      if (!held.credentialFormIds.has(endpoint.entityId)) continue;
      const credential = describeCredential(endpoint.entityId, node?.snapshot?.credential);
      if (!credential) continue;
      if (SCHOOL_CERTIFICATE_RANK[credential.qualification]) {
        held.schoolQualifications.add(credential.qualification);
      }
      if (VOCATIONAL_QUALIFICATIONS.has(credential.qualification)) {
        held.vocational.add(credential.qualification);
      }
    }
  } else {
    held.formsByKey = new Map();
  }

  held.highest = highestSchoolQualification(held.schoolQualifications);
  const highestEntrance = highestSchoolQualification(
    [...held.schoolQualifications].filter((qualification) => (
      HIGHER_EDUCATION_QUALIFICATIONS.includes(qualification)
    ))
  );
  held.ladderFormId = formAwardingQualification(
    held.schoolFormIds,
    held.formsByKey,
    held.highest
  );
  held.entranceFormId = formAwardingQualification(
    held.schoolFormIds,
    held.formsByKey,
    highestEntrance
  );
  return held;
}

/**
 * Occupations a completed apprenticeship still opens after a later school form.
 * Capped like study programs. While the apprenticeship is itself the tip, those
 * occupations are direct next steps and are not listed here.
 * @param {string[]} apprenticeshipIds
 * @param {Set<string>} excludeKeys
 * @returns {Promise<object[]>}
 */
async function apprenticeshipOccupationTargets(apprenticeshipIds, excludeKeys) {
  if (!apprenticeshipIds.length) return [];
  const sources = apprenticeshipIds.map((entityId) => ({
    entityType: 'apprenticeship',
    entityId,
  }));
  const links = await findLinksFromSources(sources);
  const roleRows = bestTargetLinks(links, sources).filter((row) => (
    row.entityType === 'role' && !excludeKeys.has(endpointKey(row))
  ));
  const docs = await loadCatalogDocs(roleRows);
  const categorized = [];
  for (const row of roleRows) {
    const doc = docs.role?.get(row.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    categorized.push({
      ...row,
      category: 'occupation',
      sortTitle: sortTitleOf(doc),
      doc,
      credentialContinuation: true,
    });
  }
  return selectLinkTargets(categorized, { perCategory: NEXT_STEPS_PER_CATEGORY });
}

/**
 * Masters, and the next Staatsexamen stage, that a held degree still opens
 * after a later step. Capped like other study programs. While that degree is
 * itself the tip, these are direct next steps and are not listed here.
 * @param {string[]} studyProgramIds
 * @param {Set<string>} excludeKeys
 * @returns {Promise<object[]>}
 */
async function laterDegreeTargets(studyProgramIds, excludeKeys, relevance = {}) {
  if (!studyProgramIds.length) return [];
  const programs = await StudyProgram.find({
    key: { $in: studyProgramIds },
    status: { $ne: 'deprecated' },
  })
    .select('key degreeLevel')
    .lean();
  const sources = programs
    .filter((doc) => LATER_DEGREE_LEVELS[doc.degreeLevel])
    .map((doc) => ({ entityType: 'studyProgram', entityId: doc.key }));
  if (!sources.length) return [];
  const levelBySource = new Map(programs.map((doc) => [doc.key, doc.degreeLevel]));
  const links = await findLinksFromSources(sources);
  const rows = bestTargetLinks(links, sources).filter((row) => (
    row.entityType === 'studyProgram' && !excludeKeys.has(endpointKey(row))
  ));
  await stampChoiceRelevance(rows, relevance);
  const docs = await loadCatalogDocs(rows);
  const categorized = [];
  for (const row of rows) {
    const doc = docs.studyProgram?.get(row.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    const sourceLevel = levelBySource.get(
      sources.find((source) => (
        links.some((link) => (
          (link.fromId === source.entityId && link.toId === row.entityId)
          || (link.directed === false && link.toId === source.entityId && link.fromId === row.entityId)
        ))
      ))?.entityId
    );
    const allowedLevels = LATER_DEGREE_LEVELS[sourceLevel];
    if (!allowedLevels || !allowedLevels.has(doc.degreeLevel)) continue;
    categorized.push({
      ...row,
      category: 'university',
      sortTitle: sortTitleOf(doc),
      doc,
      credentialContinuation: true,
    });
  }
  return selectLinkTargets(categorized, { perCategory: NEXT_STEPS_PER_CATEGORY });
}

/**
 * Vocational titles a completed apprenticeship still opens from the Berufsschule
 * after a later school form. General routes back to the Abitur stay with the tip.
 * Not capped. Empty once every such title is already held.
 * @param {{ hasApprenticeship: boolean, vocational: Set<string> }} held
 * @param {Set<string>} excludeKeys
 * @returns {Promise<object[]>}
 */
async function berufsschuleVocationalTargets(held, excludeKeys) {
  if (!held.hasApprenticeship) return [];
  const sources = [{ entityType: 'schoolform', entityId: BERUFSCHULE_FORM_ID }];
  const links = await findLinksFromSources(sources);
  const schoolRows = bestTargetLinks(links, sources).filter((row) => (
    row.entityType === 'schoolform' && !excludeKeys.has(endpointKey(row))
  ));
  const docs = await loadCatalogDocs(schoolRows);
  const targets = [];
  for (const row of schoolRows) {
    const doc = docs.schoolform?.get(row.entityId);
    if (!isActiveCatalogDoc(doc)) continue;
    if (!formAwardsNewVocationalTitle(doc.qualifications, held)) continue;
    const category = puzzleCategoryForCatalog(row.entityType, doc, 'apprenticeship');
    if (category !== 'further_education') continue;
    targets.push({
      ...row,
      category,
      sortTitle: sortTitleOf(doc),
      doc,
      credentialContinuation: true,
    });
  }
  targets.sort((a, b) => compareLinkTargets(a, b));
  return targets;
}

/**
 * School-ladder and unused higher-education targets a held credential still opens.
 * The general ladder is empty when a degree is on the path, or when the tip is itself a school form.
 * A completed apprenticeship still opens its occupations and its vocational titles
 * after a later school form, until a degree is on the path.
 * A bachelor or Staatsexamen still opens its later degree after a later step.
 * @param {{
 *   path: { nodes?: object[] },
 *   tip: object,
 *   profileDegree?: string,
 *   stageCategory?: string,
 *   excludeKeys?: Set<string>,
 * }} options
 * @returns {Promise<object[]>}
 */
async function listCredentialContinuations(options = {}) {
  const tip = options.tip;
  if (!tip) return [];

  const held = await collectHeldCredentials(options.path, tip, options.profileDegree);
  const excludeKeys = options.excludeKeys || new Set();
  if (held.hasDegree) {
    if (readPathEndpoint(tip).entityType === 'studyProgram') return [];
    return laterDegreeTargets(held.studyProgramIds, excludeKeys, {
      coolEscoIds: options.coolEscoIds,
      profileDomains: options.profileDomains,
    });
  }

  const stageCategory = options.stageCategory || '';
  const tipIsSchoolForm = readPathEndpoint(tip).entityType === 'schoolform';
  if (tipIsSchoolForm) {
    const [occupations, vocational] = await Promise.all([
      apprenticeshipOccupationTargets(held.apprenticeshipIds, excludeKeys),
      berufsschuleVocationalTargets(held, excludeKeys),
    ]);
    return [...vocational, ...occupations];
  }

  const schoolSourceIds = [];
  if (held.ladderFormId) schoolSourceIds.push(held.ladderFormId);
  if (held.hasApprenticeship && !schoolSourceIds.includes(BERUFSCHULE_FORM_ID)) {
    schoolSourceIds.push(BERUFSCHULE_FORM_ID);
  }

  const targets = [];
  if (schoolSourceIds.length) {
    const sources = schoolSourceIds.map((entityId) => ({ entityType: 'schoolform', entityId }));
    const links = await findLinksFromSources(sources);
    const schoolRows = bestTargetLinks(links, sources).filter((row) => (
      row.entityType === 'schoolform' && !excludeKeys.has(endpointKey(row))
    ));
    const docs = await loadCatalogDocs(schoolRows);
    const heldView = { highest: held.highest, vocational: held.vocational };
    for (const row of schoolRows) {
      const doc = docs.schoolform?.get(row.entityId);
      if (!isActiveCatalogDoc(doc)) continue;
      if (!formRaisesHeldCredential(doc.qualifications, heldView)) continue;
      const category = puzzleCategoryForCatalog(row.entityType, doc, stageCategory);
      if (!category) continue;
      targets.push({
        ...row,
        category,
        sortTitle: sortTitleOf(doc),
        doc,
        credentialContinuation: true,
      });
    }
    targets.sort((a, b) => compareLinkTargets(a, b));
  }

  if (held.entranceFormId) {
    const sources = [{ entityType: 'schoolform', entityId: held.entranceFormId }];
    const links = await findLinksFromSources(sources);
    const studyRows = bestTargetLinks(links, sources).filter((row) => (
      row.entityType === 'studyProgram' && !excludeKeys.has(endpointKey(row))
    ));
    await stampChoiceRelevance(studyRows, {
      coolEscoIds: options.coolEscoIds,
      profileDomains: options.profileDomains,
    });
    const docs = await loadCatalogDocs(studyRows);
    const categorized = [];
    for (const row of studyRows) {
      const doc = docs.studyProgram?.get(row.entityId);
      if (!isActiveCatalogDoc(doc)) continue;
      categorized.push({
        ...row,
        category: 'university',
        sortTitle: sortTitleOf(doc),
        doc,
        credentialContinuation: true,
      });
    }
    const credentials = readExplicitCredentials(options.path, tip);
    targets.push(...selectLinkTargets(
      await applyExplicitCredentials(categorized, credentials, {
        includeStudyPrograms: true,
        excludeKeys,
        coolEscoIds: options.coolEscoIds,
        profileDomains: options.profileDomains,
      }),
      { perCategory: NEXT_STEPS_PER_CATEGORY }
    ));
  }

  return targets;
}

/**
 * Continuation steps for credentials the path still holds.
 * School-ladder targets, including vocational titles from the Berufsschule, are not capped.
 * Higher-education programs, later degrees opened by a bachelor or Staatsexamen,
 * and occupations opened by a completed apprenticeship stay at 3.
 * @param {{
 *   path: { nodes?: object[] },
 *   tip: object,
 *   profileDegree?: string,
 *   stageCategory?: string,
 *   excludeKeys?: Set<string>,
 * }} options
 * @returns {Promise<object[]>}
 */
async function generateCredentialContinuations(options = {}) {
  const fieldContext = options.fieldContext
    || await fieldContextForSpine(spineThroughTip(options.path, options.tip));
  const targets = restrictSchoolTargets(
    await listCredentialContinuations(options),
    options.heldQualifications,
    fieldContext
  );
  const steps = [];
  for (const target of targets) {
    const piece = await ensureCatalogPiece(target);
    steps.push(stepFromPiece(piece, target));
  }
  return steps;
}

/**
 * @param {{
 *   path: { nodes?: object[] },
 *   tip: object,
 *   profileDegree?: string,
 *   stageCategory?: string,
 *   target?: { entityType?: string, entityId?: string },
 *   excludeKeys?: Set<string>,
 * }} options
 * @returns {Promise<boolean>}
 */
async function isCredentialContinuation(options = {}) {
  const target = options.target;
  if (!target?.entityType || !target?.entityId) return false;
  const targets = await listCredentialContinuations(options);
  return targets.some((row) => (
    row.entityType === target.entityType && row.entityId === target.entityId
  ));
}

async function listCoolEscoIds(userId) {
  if (!userId) return new Set();
  const user = await User.findById(userId)
    .select(
      'puzzleJobSaves.entityType puzzleJobSaves.entityId lastSimulationResult.results.evaluationFlow simulationResults.status simulationResults.timestamp simulationResults.results.evaluationFlow'
    )
    .lean();
  if (!user) return new Set();
  const ids = collectCoolOccupationRefsFromUser(user)
    .map((ref) => String(ref.escoId || '').trim().toLowerCase())
    .filter(Boolean);
  for (const save of user.puzzleJobSaves || []) {
    if (save?.entityType !== 'role') continue;
    const id = String(save.entityId || '').trim().toLowerCase();
    if (id) ids.push(id);
  }
  return new Set(ids);
}

module.exports = {
  QUALIFICATIONS_BY_PIECE_KEY,
  qualificationsForPieceKey,
  resolveSeed,
  relationRank,
  targetOfLink,
  bestTargetLinks,
  selectLinkTargets,
  puzzleCategoryForCatalog,
  catalogPieceKey,
  ensureCatalogPiece,
  linkAnchorNode,
  resolveLinkSources,
  catalogTargetIsOpen,
  hasCatalogLink,
  matchesSeedChoice,
  isEntrySchoolChoice,
  readExplicitCredentials,
  heldQualificationsForNodes,
  fieldContextForSpine,
  generateLinkSteps,
  generateBridgeSteps,
  forwardReachFromSources,
  endpointsThatReachTarget,
  generateCredentialContinuations,
  continuationsThatFillGap,
  attainableSchoolOpensTarget,
  firstDegreeCredentialDecision,
  isCredentialContinuation,
  schoolFormSuppressesFurtherApprenticeship,
  reachesCatalogTarget,
  listCoolEscoIds,
};
