import React from 'react';
import { normalizeFutureLifeReflectionLines } from '../../../constants/futureLifeReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const FUTURE_LIFE_DRAFT_COUNT = 4;

async function postFutureLifeCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/future-life-coaching?${getProfileApiLangQuery()}`, {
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

function buildFutureLifeCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * PuzzleYOU-only coaching for an ordinary day ten years from now.
 * Three questions, then a short list the user can edit before saving.
 * Not an identity field.
 */
export default function FutureLifeCoaching(props) {
  return (
    <ReflectionLinesCoaching
      {...props}
      draftCount={FUTURE_LIFE_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.futureLife"
      summaryField="wishes"
      normalizeLines={normalizeFutureLifeReflectionLines}
      postCoaching={postFutureLifeCoaching}
      buildCvContext={buildFutureLifeCvContext}
    />
  );
}
