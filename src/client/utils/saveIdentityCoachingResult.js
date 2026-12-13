import axios from 'axios';
import { USER_IDENTITY_FIELDS } from '../constants/userIdentityFields';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  getProfileFullQueryKeyFull,
  invalidateFullProfileQuery,
  invalidateProfileCompletionQuery,
} from '../hooks/useProfileQueries';
import { invalidateCareerIdentityQueries } from '../hooks/useCareerIdentityQueries';
import { queryClient } from '../queryClient';

/**
 * Only the coaching that was just confirmed. Other identity answers stay on the server.
 */
export function buildIdentityAnswersPayload(_currentAnswers = {}, overrides = {}) {
  const payload = {};
  for (const { key } of USER_IDENTITY_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(overrides, key)) continue;
    const value = String(overrides[key] || '').trim();
    if (value) payload[key] = value;
  }
  return payload;
}

function invalidateProfileCachesAfterIdentityCoaching() {
  invalidateFullProfileQuery();
  invalidateProfileCompletionQuery();
  invalidateCareerIdentityQueries({ watchExploration: true });
}

function applyIdentityCoachingSaveToProfileCache({ identityPayload, identityBody }) {
  queryClient.setQueryData(getProfileFullQueryKeyFull(), (prev) => {
    if (!prev || typeof prev !== 'object' || !prev.profile) return prev;
    const previousIdentity = prev.profile.userIdentity || prev.profile.userIdentityAnswers || {};
    const nextIdentity = {
      ...previousIdentity,
      ...(identityBody?.userIdentity || identityPayload),
    };
    return {
      ...prev,
      profile: {
        ...prev.profile,
        userIdentity: nextIdentity,
        userIdentityAnswers: {
          ...(prev.profile.userIdentityAnswers || {}),
          ...nextIdentity,
        },
        who_are_you: identityBody?.who_are_you ?? prev.profile.who_are_you,
        careerSimulationInputs: identityBody?.careerSimulationInputs
          ?? prev.profile.careerSimulationInputs,
      },
    };
  });
}

/**
 * Save one confirmed identity coaching.
 * Only that answer is sent. Strengths, industries, skills, tasks, and learning
 * goals in “What are you good at?” are left unchanged.
 */
export async function saveIdentityCoachingResult({
  fieldKey,
  formattedText,
  currentAnswers = {},
  regenerateNarrative = true,
} = {}) {
  const identityPayload = buildIdentityAnswersPayload(currentAnswers, {
    [fieldKey]: formattedText,
  });
  if (regenerateNarrative) {
    identityPayload.forceRegenerateWhoAreYouField = fieldKey;
  }

  const identityRes = await axios.put(
    `/api/profile/user-identity?${getProfileApiLangQuery()}`,
    identityPayload
  );

  applyIdentityCoachingSaveToProfileCache({
    identityPayload,
    identityBody: identityRes.data,
  });
  invalidateProfileCachesAfterIdentityCoaching();

  return {
    identity: identityRes.data,
  };
}

export function identityCoachingSaveErrorMessage(err, fallback) {
  const data = err?.response?.data;
  if (Array.isArray(data?.errors) && typeof data.errors[0]?.msg === 'string' && data.errors[0].msg.trim()) {
    return data.errors[0].msg.trim();
  }
  const msg = data?.message || data?.error;
  if (typeof msg === 'string' && msg.trim() && msg.trim() !== 'Validation failed') return msg.trim();
  if (typeof err?.message === 'string' && err.message.trim() && !/^request failed/i.test(err.message)) {
    return err.message.trim();
  }
  return fallback;
}
