import { useEffect, useRef } from 'react';
import { useQuery } from 'react-query';
import { baseUILanguage } from './useProfileQueries';

const EXPLORE_TYPES = new Set(['role', 'schoolform', 'apprenticeship', 'studyProgram']);

/**
 * Explore search across roles, school forms, apprenticeships, and study programs.
 * @param {string} query
 * @param {{ enabled?: boolean, domain?: string|null, type?: string|null }} [options]
 *   `type` omitted or unknown searches every catalog.
 */
export function useExploreSearch(query, options = {}) {
  const { enabled = true, domain = null, type = null } = options;
  const lang = baseUILanguage();
  const trimmed = String(query ?? '').trim();
  const domainFilter = typeof domain === 'string' && domain.trim() ? domain.trim() : null;
  const typeFilter = EXPLORE_TYPES.has(type) ? type : null;
  const canSearch = trimmed.length >= 2 || Boolean(domainFilter);

  const prevDomainRef = useRef(domainFilter || '');
  const prevTypeRef = useRef(typeFilter || '');
  const prevQueryRef = useRef(trimmed);
  const domainChanged = prevDomainRef.current !== (domainFilter || '');
  const typeChanged = prevTypeRef.current !== (typeFilter || '');
  const queryCleared = prevQueryRef.current.length >= 2 && trimmed.length < 2;
  useEffect(() => {
    prevDomainRef.current = domainFilter || '';
    prevTypeRef.current = typeFilter || '';
    prevQueryRef.current = trimmed;
  }, [domainFilter, typeFilter, trimmed]);

  return useQuery(
    ['explore', 'search', trimmed, lang, domainFilter || '', typeFilter || ''],
    async () => {
      const qs = new URLSearchParams({ lang });
      if (trimmed.length >= 2) qs.set('q', trimmed);
      if (domainFilter) qs.set('domain', domainFilter);
      if (typeFilter) qs.set('type', typeFilter);

      const res = await fetch(`/api/explore/search?${qs.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Search failed');
      }
      return data.results || [];
    },
    {
      enabled: enabled && canSearch,
      staleTime: 30_000,
      keepPreviousData: canSearch && !domainChanged && !typeChanged && !queryCleared,
    }
  );
}
