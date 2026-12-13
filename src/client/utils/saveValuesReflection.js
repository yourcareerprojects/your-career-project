import axios from 'axios';
import { normalizeValuesReflectionLines } from '../../constants/valuesReflection';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Save the PuzzleYOU values tile.
 * Writes profile.valuesReflection only — not identity answers, narratives, or embeddings.
 */
export async function saveValuesReflection({ lines } = {}) {
  const normalized = normalizeValuesReflectionLines(lines);
  const res = await axios.put(
    `/api/profile/values-reflection?${getProfileApiLangQuery()}`,
    { lines: normalized }
  );
  const saved = res.data?.valuesReflection || { lines: normalized, updatedAt: null };

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        valuesReflection: {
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
