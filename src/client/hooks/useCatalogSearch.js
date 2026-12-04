import { useQuery } from 'react-query';
import { baseUILanguage } from './useProfileQueries';

const SEARCHABLE_CATALOGS = new Set(['schoolform', 'apprenticeship', 'studyProgram']);

/**
 * Title search for school forms, apprenticeships, and study programs.
 * Roles use the occupation search.
 * @param {string} entityType
 * @param {string} query
 * @param {{ enabled?: boolean, limit?: number }} [options]
 */
export function useCatalogSearch(entityType, query, options = {}) {
  const { enabled = true, limit = 12 } = options;
  const lang = baseUILanguage();
  const trimmed = String(query ?? '').trim();
  const canSearch = SEARCHABLE_CATALOGS.has(entityType) && trimmed.length >= 2;

  return useQuery(
    ['catalog', 'search', entityType || '', trimmed, lang, limit],
    async () => {
      const qs = new URLSearchParams({
        entityType,
        q: trimmed,
        lang,
        limit: String(limit),
      });
      const res = await fetch(`/api/catalog/search?${qs.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Search failed');
      }
      return data.results || [];
    },
    {
      enabled: enabled && canSearch,
      staleTime: 30_000,
      keepPreviousData: canSearch,
    }
  );
}

/**
 * Load one catalog item, including roles.
 * @param {string} entityType
 * @param {string} entityId
 * @param {string} [lang]
 */
export async function lookupCatalogItem(entityType, entityId, lang) {
  const qs = new URLSearchParams({
    entityType,
    entityId,
    lang: lang || baseUILanguage(),
  });
  const res = await fetch(`/api/catalog/lookup?${qs.toString()}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success || !data.item) {
    throw new Error(data.error || 'Catalog lookup failed');
  }
  return data.item;
}

const DETAIL_CATALOGS = new Set(['schoolform', 'apprenticeship', 'studyProgram']);

/**
 * Database detail for a school form, apprenticeship, or study program.
 * Roles use the occupation lookup, which carries the fuller role page.
 * @param {string} entityType
 * @param {string} entityId
 * @param {{ enabled?: boolean }} [options]
 */
export function useCatalogDetailQuery(entityType, entityId, options = {}) {
  const { enabled = true } = options;
  const lang = baseUILanguage();
  const type = String(entityType || '');
  const id = String(entityId || '').trim();
  const canLoad = DETAIL_CATALOGS.has(type) && Boolean(id);

  return useQuery(
    ['catalog', 'detail', type, id, lang],
    async () => {
      const qs = new URLSearchParams({ entityType: type, entityId: id, lang });
      const res = await fetch(`/api/catalog/detail?${qs.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.item) {
        throw new Error(data.error || 'Catalog detail failed');
      }
      return data.item;
    },
    {
      enabled: enabled && canLoad,
      staleTime: 60_000,
    }
  );
}
