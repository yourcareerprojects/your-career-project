import React from 'react';
import { normalizeValuesReflectionLines } from '../../../constants/valuesReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const VALUE_DRAFT_COUNT = 4;

async function postValuesCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/values-coaching?${getProfileApiLangQuery()}`, {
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

function buildValuesCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * PuzzleYOU-only coaching for personal values.
 * Three questions, then a short list the user can edit before saving.
 */
export default function ValuesCoaching(props) {
  return (
    <ReflectionLinesCoaching
      {...props}
      draftCount={VALUE_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.values"
      summaryField="values"
      normalizeLines={normalizeValuesReflectionLines}
      postCoaching={postValuesCoaching}
      buildCvContext={buildValuesCvContext}
    />
  );
}
