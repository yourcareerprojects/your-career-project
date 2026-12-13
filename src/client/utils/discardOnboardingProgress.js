import axios from 'axios';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import { careerPuzzleQueryKey } from '../hooks/useCareerPuzzleQueries';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
  invalidateProfileCompletionQuery,
} from '../hooks/useProfileQueries';
import { queryClient } from '../queryClient';

/**
 * Remove desired-work answers and the profile path saved before setup is finished.
 */
export async function discardOnboardingServerProgress() {
  const res = await axios.post(`/api/profile/onboarding-progress/discard?${getProfileApiLangQuery()}`);
  if (res.data?.preservedCompletedProfile) return;

  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    return {
      ...prev,
      profile: {
        ...prev.profile,
        desiredWorkReflection: {
          lines: [],
          updatedAt: null,
        },
      },
    };
  });
  invalidateFullProfileQuery();
  invalidateProfileCompletionQuery();
  queryClient.removeQueries(careerPuzzleQueryKey);
}
