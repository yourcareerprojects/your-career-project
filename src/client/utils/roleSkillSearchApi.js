import { getProfileApiLangQuery } from './profileApiLangQuery';

const SEARCH_CACHE_TTL_MS = 2 * 60 * 1000;
const SEARCH_ATTEMPT_TIMEOUT_MS = 20000;
const searchResultCache = new Map();
const inflightSearches = new Map();

function isRetryableSkillSearchError(err) {
  if (!err) return false;
  if (err.name === 'TimeoutError' || err.name === 'AbortError') return true;
  if (!err.status) return true;
  return err.status === 502 || err.status === 503 || err.status === 504;
}

function normalizeLabelList(labels) {
  return (Array.isArray(labels) ? labels : [])
    .map((item) => String(item || '').trim().toLowerCase())
    .filter(Boolean)
    .sort();
}

function buildSearchCacheKey({
  query,
  contextTexts,
  langQuery,
  purpose,
  excludeLabels,
  anchorLabels,
}) {
  return JSON.stringify({
    query: String(query || ''),
    contextTexts: (Array.isArray(contextTexts) ? contextTexts : [])
      .map((item) => String(item || '').trim())
      .filter(Boolean),
    langQuery: String(langQuery || ''),
    purpose: purpose === 'learning' ? 'learning' : 'skills',
    excludeLabels: normalizeLabelList(excludeLabels),
    anchorLabels: normalizeLabelList(anchorLabels),
  });
}

function readSearchCache(cacheKey) {
  const entry = searchResultCache.get(cacheKey);
  if (!entry) return null;
  if (Date.now() - entry.at > SEARCH_CACHE_TTL_MS) {
    searchResultCache.delete(cacheKey);
    return null;
  }
  return entry.data;
}

function writeSearchCache(cacheKey, data) {
  searchResultCache.set(cacheKey, { at: Date.now(), data });
  if (searchResultCache.size > 40) {
    const oldestKey = searchResultCache.keys().next().value;
    if (oldestKey) searchResultCache.delete(oldestKey);
  }
}

/**
 * Search or recommend role skills for the profile picker.
 * Results are cached briefly to avoid duplicate requests across steps/dialog opens.
 */
export async function postRoleSkillSearch({
  token,
  query,
  contextTexts,
  selectedLabels,
  excludeLabels,
  anchorLabels,
  purpose,
  cache = true,
}) {
  const langQuery = getProfileApiLangQuery();
  const cacheKey = buildSearchCacheKey({
    query,
    contextTexts,
    langQuery,
    purpose,
    excludeLabels,
    anchorLabels,
  });
  if (cache) {
    const cached = readSearchCache(cacheKey);
    if (cached) return cached;
  }

  const inflight = inflightSearches.get(cacheKey);
  if (inflight) return inflight;

  const requestPromise = (async () => {
    const payload = JSON.stringify({
      query: query || '',
      contextTexts: Array.isArray(contextTexts) ? contextTexts : [],
      selectedLabels: Array.isArray(selectedLabels) ? selectedLabels : [],
      excludeLabels: Array.isArray(excludeLabels) ? excludeLabels : [],
      anchorLabels: Array.isArray(anchorLabels) ? anchorLabels : [],
      purpose: purpose === 'learning' ? 'learning' : 'skills',
    });
    let lastError;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const res = await fetch(`/api/profile/role-skills/search?${langQuery}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: payload,
          signal: typeof AbortSignal?.timeout === 'function'
            ? AbortSignal.timeout(SEARCH_ATTEMPT_TIMEOUT_MS)
            : undefined,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const err = new Error(data.error || data.details || 'Failed to load skills');
          err.status = res.status;
          throw err;
        }
        const result = {
          mode: data.mode === 'search' ? 'search' : 'recommendations',
          requiredSkills: Array.isArray(data.requiredSkills) ? data.requiredSkills : [],
          optionalSkills: Array.isArray(data.optionalSkills) ? data.optionalSkills : [],
        };
        if (cache) writeSearchCache(cacheKey, result);
        return result;
      } catch (err) {
        lastError = err;
        if (attempt === 1 || !isRetryableSkillSearchError(err)) throw err;
      }
    }
    throw lastError;
  })().finally(() => {
    inflightSearches.delete(cacheKey);
  });

  inflightSearches.set(cacheKey, requestPromise);
  return requestPromise;
}

export function peekRoleSkillSearchCache({
  query,
  contextTexts,
  purpose,
  excludeLabels,
  anchorLabels,
}) {
  const langQuery = getProfileApiLangQuery();
  const cacheKey = buildSearchCacheKey({
    query,
    contextTexts,
    langQuery,
    purpose,
    excludeLabels,
    anchorLabels,
  });
  return readSearchCache(cacheKey);
}

export function peekRoleSkillSearchInflight({
  query,
  contextTexts,
  purpose,
  excludeLabels,
  anchorLabels,
}) {
  const langQuery = getProfileApiLangQuery();
  const cacheKey = buildSearchCacheKey({
    query,
    contextTexts,
    langQuery,
    purpose,
    excludeLabels,
    anchorLabels,
  });
  return inflightSearches.get(cacheKey) || null;
}

/** Warm recommendations cache before the user reaches the skills steps. */
export function prefetchRoleSkillRecommendations({
  contextTexts = [],
  excludeLabels = [],
  anchorLabels = [],
  purpose = 'skills',
} = {}) {
  const token = localStorage.getItem('token');
  return postRoleSkillSearch({
    token,
    query: '',
    contextTexts,
    selectedLabels: [],
    excludeLabels,
    anchorLabels,
    purpose,
    cache: true,
  }).catch(() => undefined);
}

export function __clearRoleSkillSearchCacheForTests() {
  searchResultCache.clear();
  inflightSearches.clear();
}

/** Best cached recommendations for display while a contextual fetch is in flight. */
export function peekBestRoleSkillRecommendationsCache(contextTexts = [], options = {}) {
  const exact = peekRoleSkillSearchCache({
    query: '',
    contextTexts,
    purpose: options.purpose,
    excludeLabels: options.excludeLabels,
    anchorLabels: options.anchorLabels,
  });
  if (exact) return exact;
  if (contextTexts.length > 0) {
    return peekRoleSkillSearchCache({
      query: '',
      contextTexts: [],
      purpose: options.purpose,
      excludeLabels: options.excludeLabels,
      anchorLabels: options.anchorLabels,
    });
  }
  return null;
}
