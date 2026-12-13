import React from 'react';
import { normalizeSlowdownReflectionLines } from '../../../constants/slowdownReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const SLOWDOWN_DRAFT_COUNT = 4;

async function postSlowdownCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/slowdown-coaching?${getProfileApiLangQuery()}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      seniority,
      messages,
      lang,
      ...(cvContext ? { cvContext } : {}),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || data.details || 'Coaching request failed');
    err.status = res.status;
    throw err;
  }
  return data;
}

function buildSlowdownCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * PuzzleYOU-only coaching for what slows someone down and what that means for them.
 * Three questions, then a short list the user can edit before saving.
 * Not an identity field.
 */
export default function SlowdownCoaching(props) {
  return (
    <ReflectionLinesCoaching
      {...props}
      draftCount={SLOWDOWN_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.slowdown"
      summaryField="brakes"
      normalizeLines={normalizeSlowdownReflectionLines}
      postCoaching={postSlowdownCoaching}
      buildCvContext={buildSlowdownCvContext}
    />
  );
}
