import axios from 'axios';
import { normalizeRoleModelReflectionLines } from '../../constants/roleModelReflection';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Save the PuzzleYOU role-model tile.
 * Writes profile.roleModelReflection only — not identity answers, narratives, or embeddings.
 */
export async function saveRoleModelReflection({ lines } = {}) {
  const normalized = normalizeRoleModelReflectionLines(lines);
  const res = await axios.put(
    `/api/profile/role-model-reflection?${getProfileApiLangQuery()}`,
    { lines: normalized }
  );
  const saved = res.data?.roleModelReflection || { lines: normalized, updatedAt: null };

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        roleModelReflection: {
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
