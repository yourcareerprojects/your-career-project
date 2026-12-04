const CareerPath = require('../../models/CareerPath');
const Apprenticeship = require('../../models/Apprenticeship');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const {
  resolveCanonicalIndustry,
  listOccupationDomainFilterValues,
} = require('../../../constants/industries');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
const { applyLocalizedFieldsToCareerPathPayload } = require('../../utils/localizedResponse');
const { getLocalizedFieldLenient } = require('../../utils/i18nFields');
const { normalizeLanguage } = require('../../utils/languageResolution');
const {
  escapeRegExp,
  bestMatchInList,
  classifyOccupationSearchMatch,
  compareOccupationSearchResults,
} = require('../../utils/occupationSearchMatch');

const EXPLORE_TYPES = ['role', 'schoolform', 'apprenticeship', 'studyProgram'];

function activeFilter() {
  return { status: { $ne: 'deprecated' } };
}

function parseExploreType(raw) {
  const value = String(raw ?? '').trim();
  if (!value) return null;
  if (!EXPLORE_TYPES.includes(value)) {
    const err = new Error('Invalid type filter');
    err.status = 400;
    throw err;
  }
  return value;
}

function parseExploreDomain(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return null;
  const canonical = resolveCanonicalIndustry(trimmed);
  if (!canonical) {
    const err = new Error('Invalid domain filter');
    err.status = 400;
    throw err;
  }
  return canonical;
}

function parseExploreLimit(raw) {
  if (raw == null || String(raw).trim() === '') return null;
  const parsed = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(parsed)) return null;
  return Math.min(Math.max(parsed, 1), 50);
}

function displayTitle(title, lang) {
  return getLocalizedFieldLenient(title, normalizeLanguage(lang)) || '';
}

function previewSynonyms(values, title) {
  const titleKey = String(title || '').trim().toLowerCase();
  const seen = new Set();
  const preview = [];
  for (const value of values || []) {
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (key === titleKey || seen.has(key)) continue;
    seen.add(key);
    preview.push(trimmed);
    if (preview.length === 2) break;
  }
  return preview;
}

function classifyTitleOrSynonym(doc, query) {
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

function emptyExploreResult(fields) {
  return {
    entityType: fields.entityType,
    entityId: fields.entityId,
    title: fields.title || '',
    domain: fields.domain ?? null,
    degreeLevel: fields.degreeLevel ?? null,
    schoolCategory: fields.schoolCategory ?? null,
    matchedBy: fields.matchedBy || 'title',
    matchedValue: fields.matchedValue || fields.title || '',
    synonymsPreview: fields.synonymsPreview || [],
    matchQuality: fields.matchQuality ?? 0,
  };
}

function compareExploreResults(a, b, lang, hasQuery) {
  const forRank = (item) => ({
    ...item,
    matchedBy: item.matchedBy === 'synonym' ? 'altTitles' : item.matchedBy,
  });
  const ranked = compareOccupationSearchResults(forRank(a), forRank(b), lang, { hasQuery });
  if (ranked !== 0) return ranked;
  const typeDiff = String(a.entityType).localeCompare(String(b.entityType));
  if (typeDiff !== 0) return typeDiff;
  return String(a.entityId).localeCompare(String(b.entityId));
}

async function searchRoles({ query, hasQuery, domain, lang }) {
  if (!hasQuery && !domain) return [];
  const filter = {};
  if (domain) filter.domain = { $in: listOccupationDomainFilterValues(domain) };
  if (hasQuery) {
    const rx = new RegExp(escapeRegExp(query), 'i');
    filter.$or = [
      { 'title.en': rx },
      { 'title.de': rx },
      { altTitles: rx },
      { altTitlesDe: rx },
    ];
  }
  const rawDocs = await CareerPath.find(
    mergeSimulationPoolFilter(filter),
    { escoId: 1, title: 1, domain: 1, altTitles: 1, altTitlesDe: 1 }
  ).lean();
  const language = normalizeLanguage(lang);
  return rawDocs
    .filter((doc) => doc.escoId)
    .map((rawDoc) => {
      const localized = applyLocalizedFieldsToCareerPathPayload(rawDoc, language);
      const title = typeof localized?.title === 'string' ? localized.title : '';
      const altTitles = Array.isArray(localized?.altTitles) ? localized.altTitles.filter(Boolean) : [];
      const match = hasQuery
        ? classifyOccupationSearchMatch(rawDoc, localized, query)
        : { matchedBy: 'title', matchedValue: title, matchQuality: 0 };
      return emptyExploreResult({
        entityType: 'role',
        entityId: rawDoc.escoId,
        title,
        domain: localized?.domain || rawDoc.domain || null,
        matchedBy: match.matchedBy,
        matchedValue: match.matchedValue,
        matchQuality: match.matchQuality,
        synonymsPreview: previewSynonyms(altTitles, title),
      });
    });
}

async function searchSchoolForms({ query, hasQuery, lang }) {
  const filter = { ...activeFilter() };
  if (hasQuery) {
    const rx = new RegExp(escapeRegExp(query), 'i');
    filter.$or = [{ 'title.en': rx }, { 'title.de': rx }, { synonyms: rx }];
  }
  const docs = await SchoolForm.find(filter).select('key title synonyms category').lean();
  const language = normalizeLanguage(lang);
  return docs
    .filter((doc) => doc.key)
    .map((doc) => {
      const title = displayTitle(doc.title, language);
      const match = hasQuery
        ? classifyTitleOrSynonym(doc, query)
        : { matchedBy: 'title', matchedValue: title, matchQuality: 0 };
      return emptyExploreResult({
        entityType: 'schoolform',
        entityId: doc.key,
        title,
        schoolCategory: doc.category || null,
        matchedBy: match.matchedBy,
        matchedValue: match.matchedValue,
        matchQuality: match.matchQuality,
        synonymsPreview: previewSynonyms(doc.synonyms, title),
      });
    })
    .filter((item) => !hasQuery || item.matchQuality <= 2);
}

async function searchSubstringCatalog({
  entityType,
  model,
  select,
  query,
  hasQuery,
  domain,
  lang,
  present,
}) {
  if (!hasQuery && !domain) return [];
  const filter = { ...activeFilter() };
  if (domain) filter.domain = { $in: listOccupationDomainFilterValues(domain) };
  if (hasQuery) {
    const rx = new RegExp(escapeRegExp(query), 'i');
    filter.$or = [{ 'title.en': rx }, { 'title.de': rx }, { synonyms: rx }];
  }
  const docs = await model.find(filter).select(select).lean();
  const language = normalizeLanguage(lang);
  return docs
    .filter((doc) => doc.key)
    .map((doc) => {
      const title = displayTitle(doc.title, language);
      const match = hasQuery
        ? classifyTitleOrSynonym(doc, query)
        : { matchedBy: 'title', matchedValue: title, matchQuality: 0 };
      return emptyExploreResult({
        entityType,
        entityId: doc.key,
        title,
        domain: doc.domain || null,
        matchedBy: match.matchedBy,
        matchedValue: match.matchedValue,
        matchQuality: match.matchQuality,
        synonymsPreview: previewSynonyms(doc.synonyms, title),
        ...present(doc),
      });
    })
    .filter((item) => !hasQuery || item.matchQuality <= 2);
}

/**
 * Search roles, school forms, apprenticeships, and study programs for Explore.
 * School forms stay in every domain.
 * School forms, apprenticeships, and study programs match titles and synonyms
 * by substring, including the middle of a word.
 * @param {{ query?: unknown, domain?: unknown, type?: unknown, lang?: string, limit?: unknown }} args
 */
async function searchExplore({ query, domain, type, lang = 'de', limit } = {}) {
  const qRaw = String(query || '').trim();
  const hasQuery = qRaw.length >= 2;
  const domainFilter = parseExploreDomain(domain);
  const typeFilter = parseExploreType(type);
  const cappedLimit = parseExploreLimit(limit);
  if (!hasQuery && !domainFilter) return [];

  const include = (entityType) => !typeFilter || typeFilter === entityType;
  const tasks = [];
  if (include('role')) {
    tasks.push(searchRoles({ query: qRaw, hasQuery, domain: domainFilter, lang }));
  }
  if (include('schoolform') && (hasQuery || domainFilter)) {
    tasks.push(searchSchoolForms({ query: qRaw, hasQuery, lang }));
  }
  if (include('apprenticeship')) {
    tasks.push(searchSubstringCatalog({
      entityType: 'apprenticeship',
      model: Apprenticeship,
      select: 'key title synonyms domain',
      query: qRaw,
      hasQuery,
      domain: domainFilter,
      lang,
      present: () => ({}),
    }));
  }
  if (include('studyProgram')) {
    tasks.push(searchSubstringCatalog({
      entityType: 'studyProgram',
      model: StudyProgram,
      select: 'key title synonyms domain degreeLevel',
      query: qRaw,
      hasQuery,
      domain: domainFilter,
      lang,
      present: (doc) => ({ degreeLevel: doc.degreeLevel || null }),
    }));
  }

  const groups = await Promise.all(tasks);
  const language = normalizeLanguage(lang);
  const ranked = groups.flat().sort((a, b) => compareExploreResults(a, b, language, hasQuery));
  const visible = cappedLimit == null ? ranked : ranked.slice(0, cappedLimit);
  return visible.map(({ matchQuality: _matchQuality, ...rest }) => rest);
}

module.exports = {
  EXPLORE_TYPES,
  searchExplore,
};
