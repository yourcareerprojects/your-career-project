import axios from 'axios';
import { normalizeFutureLifeReflectionLines } from '../../constants/futureLifeReflection';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Save the PuzzleYOU future-life tile.
 * Writes profile.futureLifeReflection only — not identity answers, narratives, or embeddings.
 */
export async function saveFutureLifeReflection({ lines } = {}) {
  const normalized = normalizeFutureLifeReflectionLines(lines);
  const res = await axios.put(
    `/api/profile/future-life-reflection?${getProfileApiLangQuery()}`,
    { lines: normalized }
  );
  const saved = res.data?.futureLifeReflection || { lines: normalized, updatedAt: null };

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        futureLifeReflection: {
          lines: Array.isArray(saved.lines) ? saved.lines : normalized,
          updatedAt: saved.updatedAt || null,
        },
      },
    };
  });
  invalidateFullProfileQuery();
  invalidateCareerIdentityQueries({ watchExploration: true });
  return saved;
}
