const CareerPath = require('../../models/CareerPath');
const Apprenticeship = require('../../models/Apprenticeship');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../../constants/industries');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
const { getLocalizedFieldLenient } = require('../../utils/i18nFields');
const { normalizeLanguage } = require('../../utils/languageResolution');
const { offeredQualifications } = require('../../../constants/studyCredentials');
const {
  escapeRegExp,
  bestMatchInList,
  classifyOccupationSearchMatch,
  compareOccupationSearchResults,
} = require('../../utils/occupationSearchMatch');

const CATALOG_ENTITY_TYPES = ['role', 'apprenticeship', 'schoolform', 'studyProgram'];

const SEARCHABLE_ENTITY_TYPES = ['apprenticeship', 'schoolform', 'studyProgram'];

/**
 * Puzzle category stored on a profile step for a catalog document.
 * Berufliche school forms are further education. Other school forms stay school.
 * @param {string} entityType
 * @param {object|null|undefined} doc
 * @returns {string}
 */
function puzzleCategoryForProfileCatalog(entityType, doc) {
  if (entityType === 'role') return 'occupation';
  if (entityType === 'apprenticeship') return 'apprenticeship';
  if (entityType === 'studyProgram') return 'university';
  if (entityType === 'schoolform') {
    return doc?.category === 'beruflich' ? 'further_education' : 'school';
  }
  return '';
}

function linesToText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) {
    return value.map((line) => String(line || '').trim()).filter(Boolean).join(' ');
  }
  return '';
}

function localizedSnapshotText(value, maxLength) {
  const en = linesToText(value?.en).slice(0, maxLength);
  const de = linesToText(value?.de).slice(0, maxLength);
  return { en, de: de || null };
}

function descriptionField(entityType, doc) {
  if (entityType === 'role') return doc?.description;
  return doc?.shortDescription;
}

/**
 * Title and description copied onto a profile step from the catalog document.
 * @param {string} entityType
 * @param {object} doc
 * @returns {{ category: string, title: {en: string, de: string|null}, shortDescription: {en: string, de: string|null}, degreeLevel: string|null }}
 */
function snapshotFromCatalogDoc(entityType, doc) {
  const category = puzzleCategoryForProfileCatalog(entityType, doc);
  const title = localizedSnapshotText(doc?.title, 200);
  if (!title.en && !title.de) {
    const err = new Error('Catalog item has no title');
    err.status = 400;
    throw err;
  }
  if (!title.en) title.en = title.de;
  return {
    category,
    title,
    shortDescription: localizedSnapshotText(descriptionField(entityType, doc), 1000),
    degreeLevel: entityType === 'studyProgram' ? doc?.degreeLevel || null : null,
  };
}

function activeFilter() {
  return { status: { $ne: 'deprecated' } };
}

/**
 * @param {string} entityType
 * @param {string} entityId
 * @returns {Promise<object|null>}
 */
async function findActiveCatalogDoc(entityType, entityId) {
  const id = String(entityId || '').trim();
  if (!id || !CATALOG_ENTITY_TYPES.includes(entityType)) return null;
  if (entityType === 'role') {
    return CareerPath.findOne(mergeSimulationPoolFilter({ escoId: id }))
      .select('escoId title description simulationExcluded')
      .lean();
  }
  const spec = {
    apprenticeship: Apprenticeship,
    schoolform: SchoolForm,
    studyProgram: StudyProgram,
  }[entityType];
  return spec.findOne({ ...activeFilter(), key: id }).lean();
}

/**
 * @param {{ entityType: string, entityId: string }} endpoint
 */
async function catalogSnapshotForEndpoint(endpoint) {
  const entityType = endpoint?.entityType;
  const entityId = String(endpoint?.entityId || '').trim();
  if (!CATALOG_ENTITY_TYPES.includes(entityType) || !entityId) {
    const err = new Error('Select a matching item from the catalog');
    err.status = 400;
    throw err;
  }
  const doc = await findActiveCatalogDoc(entityType, entityId);
  if (!doc) {
    const err = new Error(`No ${entityType} exists for id "${entityId}"`);
    err.status = 400;
    throw err;
  }
  const snapshot = snapshotFromCatalogDoc(entityType, doc);
  if (!snapshot.category) {
    const err = new Error('This catalog item does not match a puzzle category');
    err.status = 400;
    throw err;
  }
  return snapshot;
}

function displayText(value, lang) {
  const code = normalizeLanguage(lang);
  if (Array.isArray(value?.en) || Array.isArray(value?.de)) {
    const preferred = linesToText(value?.[code]);
    if (preferred) return preferred;
    return linesToText(value?.en) || linesToText(value?.de);
  }
  return getLocalizedFieldLenient(value, code);
}

function classifyCatalogMatch(doc, query) {
  const titles = [doc?.title?.en, doc?.title?.de].filter((value) => typeof value === 'string' && value);
  const titleHit = bestMatchInList(titles, query);
  const synonymHit = bestMatchInList(doc?.synonyms, query);
  if (titleHit && (!synonymHit || titleHit.quality <= synonymHit.quality)) {
    return { matchedBy: 'title', matchedValue: titleHit.value, matchQuality: titleHit.quality };
  }
  if (synonymHit) {
    return { matchedBy: 'synonym', matchedValue: synonymHit.value, matchQuality: synonymHit.quality };
  }
  return { matchedBy: 'title', matchedValue: '', matchQuality: 99 };
}

function resolveSearchLimit(limit) {
  if (limit === undefined || limit === null || limit === '') return 12;
  const requested = Number(limit);
  if (!Number.isFinite(requested)) return 12;
  if (requested <= 0) return Infinity;
  return Math.min(Math.max(requested, 1), 50);
}

/**
 * Title search for school forms, apprenticeships, and study programs.
 * Roles stay on the occupation search, which also ranks synonyms.
 * A limit of 0 returns every match. Any other limit stays within 50.
 * @param {{ entityType: string, query: string, lang?: string, limit?: number }} args
 */
async function searchCatalogItems({ entityType, query, lang = 'de', limit = 12, withTitles = false }) {
  if (!SEARCHABLE_ENTITY_TYPES.includes(entityType)) {
    const err = new Error('entityType must be schoolform, apprenticeship, or studyProgram');
    err.status = 400;
    throw err;
  }
  const qRaw = String(query || '').trim();
  if (qRaw.length < 2) return [];
  const cappedLimit = resolveSearchLimit(limit);
  // Match a whole word or the start of one. "Realschule" must not hit
  // "Abendrealschule" or the synonym "Werkrealschule".
  const rx = new RegExp(`\\b${escapeRegExp(qRaw)}`, 'i');
  const or = [{ 'title.en': rx }, { 'title.de': rx }];
  if (entityType === 'schoolform') or.push({ synonyms: rx });

  const model = {
    apprenticeship: Apprenticeship,
    schoolform: SchoolForm,
    studyProgram: StudyProgram,
  }[entityType];
  const select = entityType === 'schoolform'
    ? 'key title synonyms category status'
    : entityType === 'studyProgram'
      ? 'key title degreeLevel status'
      : 'key title status';

  const findDocs = model.find({ ...activeFilter(), $or: or }).select(select);
  if (Number.isFinite(cappedLimit)) findDocs.limit(400);
  const docs = await findDocs.lean();
  const language = normalizeLanguage(lang);
  const ranked = docs.map((doc) => {
    const match = classifyCatalogMatch(doc, qRaw);
    return {
      entityType,
      entityId: doc.key,
      title: displayText(doc.title, language),
      puzzleCategory: puzzleCategoryForProfileCatalog(entityType, doc),
      degreeLevel: entityType === 'studyProgram' ? doc.degreeLevel || null : null,
      ...(withTitles ? {
        titles: [doc.title?.en, doc.title?.de].filter((value) => typeof value === 'string' && value),
      } : {}),
      matchedBy: match.matchedBy,
      matchedValue: match.matchedValue,
      matchQuality: match.matchQuality,
    };
  });
  ranked.sort((a, b) => compareOccupationSearchResults(
    { ...a, matchedBy: a.matchedBy === 'synonym' ? 'altTitles' : 'title' },
    { ...b, matchedBy: b.matchedBy === 'synonym' ? 'altTitles' : 'title' },
    language
  ));
  const matched = ranked
    .filter((item) => item.matchQuality < 2)
    .map(({ matchQuality, ...rest }) => rest);
  return Number.isFinite(cappedLimit) ? matched.slice(0, cappedLimit) : matched;
}

/**
 * Title and synonym search for occupations in the simulation pool.
 * @param {{ query: string, lang?: string, limit?: number }} args
 * @returns {Promise<Array<{ entityType: 'role', entityId: string, title: string, matchQuality: number, doc: object }>>}
 */
async function searchRoleCatalogItems({ query, lang = 'de', limit = 12 }) {
  const qRaw = String(query || '').trim();
  if (qRaw.length < 2) return [];
  const cappedLimit = resolveSearchLimit(limit);
  const rx = new RegExp(escapeRegExp(qRaw), 'i');
  const findRoles = CareerPath.find(mergeSimulationPoolFilter({
    $or: [
      { 'title.en': rx },
      { 'title.de': rx },
      { altTitles: rx },
      { altTitlesDe: rx },
    ],
  }))
    .select('escoId title description altTitles altTitlesDe domain seniority');
  if (Number.isFinite(cappedLimit)) findRoles.limit(400);
  const docs = await findRoles.lean();
  const language = normalizeLanguage(lang);
  const ranked = docs.map((doc) => {
    const title = displayText(doc.title, language);
    const altTitles = language === 'de'
      ? (Array.isArray(doc.altTitlesDe) && doc.altTitlesDe.length ? doc.altTitlesDe : doc.altTitles)
      : doc.altTitles;
    const match = classifyOccupationSearchMatch(
      doc,
      { title, altTitles: Array.isArray(altTitles) ? altTitles : [] },
      qRaw
    );
    return {
      entityType: 'role',
      entityId: doc.escoId,
      title,
      matchQuality: match.matchQuality,
      matchedBy: match.matchedBy,
      doc,
    };
  });
  ranked.sort((a, b) => compareOccupationSearchResults(a, b, language));
  const matched = ranked.filter((item) => item.entityId && item.matchQuality < 2);
  return Number.isFinite(cappedLimit) ? matched.slice(0, cappedLimit) : matched;
}

/**
 * @param {{ entityType: string, entityId: string, lang?: string }} args
 */
async function lookupCatalogItem({ entityType, entityId, lang = 'de' }) {
  if (!CATALOG_ENTITY_TYPES.includes(entityType)) {
    const err = new Error('entityType must be role, schoolform, apprenticeship, or studyProgram');
    err.status = 400;
    throw err;
  }
  const id = String(entityId || '').trim();
  if (!id) {
    const err = new Error('entityId is required');
    err.status = 400;
    throw err;
  }
  const doc = await findActiveCatalogDoc(entityType, id);
  if (!doc) return null;
  const snapshot = snapshotFromCatalogDoc(entityType, doc);
  const language = normalizeLanguage(lang);
  return {
    entityType,
    entityId: id,
    puzzleCategory: snapshot.category,
    degreeLevel: snapshot.degreeLevel,
    title: snapshot.title,
    shortDescription: snapshot.shortDescription,
    displayTitle: displayText(snapshot.title, language),
    displayDescription: displayText(snapshot.shortDescription, language),
    qualifications: entityType === 'schoolform'
      ? offeredQualifications(id, doc.qualifications)
      : [],
  };
}

function textOrNull(value, lang) {
  const text = displayText(value, lang);
  return typeof text === 'string' && text.trim() ? text.trim() : null;
}

function localizedLines(value, lang) {
  const code = normalizeLanguage(lang);
  const preferred = Array.isArray(value?.[code]) ? value[code] : [];
  const english = Array.isArray(value?.en) ? value.en : [];
  const german = Array.isArray(value?.de) ? value.de : [];
  const source = preferred.some((line) => String(line || '').trim())
    ? preferred
    : (english.some((line) => String(line || '').trim()) ? english : german);
  return source.map((line) => String(line || '').trim()).filter(Boolean);
}

function positiveNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return null;
  return number;
}

function stringList(values) {
  if (!Array.isArray(values)) return [];
  return values.map((value) => String(value || '').trim()).filter(Boolean);
}

function publicDomain(domain) {
  if (!domain || domain === UNASSIGNED_ROLE_DOMAIN) return null;
  return domain;
}

/**
 * Fields a user can read about one catalog item. Internal source ids stay out.
 * @param {string} entityType
 * @param {object} doc
 * @param {string} lang
 */
function presentCatalogDetail(entityType, doc, lang) {
  const language = normalizeLanguage(lang);
  const snapshot = snapshotFromCatalogDoc(entityType, doc);
  const entityId = entityType === 'role' ? doc.escoId : doc.key;
  const base = {
    entityType,
    entityId,
    puzzleCategory: snapshot.category,
    title: displayText(snapshot.title, language),
  };

  if (entityType === 'role') {
    return {
      ...base,
      description: textOrNull(doc.description, language),
    };
  }

  if (entityType === 'apprenticeship') {
    return {
      ...base,
      description: textOrNull(doc.shortDescription, language),
      durationMonths: positiveNumber(doc.durationMonths),
      entryLevels: stringList(doc.entryLevel),
      domain: publicDomain(doc.domain),
    };
  }

  if (entityType === 'schoolform') {
    return {
      ...base,
      highlights: localizedLines(doc.shortDescription, language),
      schoolCategory: doc.category || null,
      durationMonths: positiveNumber(doc.durationMonths),
      usualCourse: textOrNull(doc.usualCourse, language),
      specialities: localizedLines(doc.specialities, language),
      entryLevels: stringList(doc.entryLevel),
      entryRequirement: textOrNull(doc.entryRequirement, language),
      qualifications: stringList(doc.qualifications),
    };
  }

  return {
    ...base,
    degreeLevel: doc.degreeLevel || null,
    highlights: localizedLines(doc.shortDescription, language),
    standardSemesters: positiveNumber(doc.standardSemesters),
    routes: (Array.isArray(doc.routes) ? doc.routes : [])
      .map((route) => textOrNull(route?.label, language))
      .filter(Boolean),
    checks: stringList(doc.checks),
    domain: publicDomain(doc.domain),
  };
}

/**
 * Detail view for a school form, apprenticeship, study program, or role.
 * @param {{ entityType: string, entityId: string, lang?: string }} args
 */
async function catalogDetailForEndpoint({ entityType, entityId, lang = 'de' }) {
  if (!CATALOG_ENTITY_TYPES.includes(entityType)) {
    const err = new Error('entityType must be role, schoolform, apprenticeship, or studyProgram');
    err.status = 400;
    throw err;
  }
  const id = String(entityId || '').trim();
  if (!id) {
    const err = new Error('entityId is required');
    err.status = 400;
    throw err;
  }
  const doc = await findActiveCatalogDoc(entityType, id);
  if (!doc) return null;
  return presentCatalogDetail(entityType, doc, lang);
}

module.exports = {
  CATALOG_ENTITY_TYPES,
  SEARCHABLE_ENTITY_TYPES,
  puzzleCategoryForProfileCatalog,
  snapshotFromCatalogDoc,
  catalogSnapshotForEndpoint,
  searchCatalogItems,
  searchRoleCatalogItems,
  lookupCatalogItem,
  catalogDetailForEndpoint,
};
