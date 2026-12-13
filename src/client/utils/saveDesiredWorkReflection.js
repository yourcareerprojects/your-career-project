import axios from 'axios';
import { normalizeDesiredWorkReflectionLines } from '../../constants/desiredWorkReflection';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Save the desired-work coaching.
 * Writes profile.desiredWorkReflection. The server rebuilds the identity embedding text from these phrases.
 */
export async function saveDesiredWorkReflection({ lines } = {}) {
  const normalized = normalizeDesiredWorkReflectionLines(lines);
  const res = await axios.put(
    `/api/profile/desired-work-reflection?${getProfileApiLangQuery()}`,
    { lines: normalized }
  );
  const saved = res.data?.desiredWorkReflection || { lines: normalized, updatedAt: null };

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        desiredWorkReflection: {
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
