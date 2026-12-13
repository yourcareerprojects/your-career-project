import axios from 'axios';
import { normalizeLearningReflectionLines } from '../../constants/learningReflection';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Save the PuzzleYOU learning tile.
 * Writes profile.learningReflection only — not identity answers, narratives, or embeddings.
 */
export async function saveLearningReflection({ lines } = {}) {
  const normalized = normalizeLearningReflectionLines(lines);
  const res = await axios.put(
    `/api/profile/learning-reflection?${getProfileApiLangQuery()}`,
    { lines: normalized }
  );
  const saved = res.data?.learningReflection || { lines: normalized, updatedAt: null };

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        learningReflection: {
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
