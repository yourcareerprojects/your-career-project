import React from 'react';
import { normalizeLearningReflectionLines } from '../../../constants/learningReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const LEARNING_DRAFT_COUNT = 4;

async function postLearningCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/learning-coaching?${getProfileApiLangQuery()}`, {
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

function buildLearningCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * PuzzleYOU-only coaching for how someone likes to learn.
 * Three questions, then a short list the user can edit before saving.
 * Not an identity field.
 */
export default function LearningCoaching(props) {
  return (
    <ReflectionLinesCoaching
      {...props}
      draftCount={LEARNING_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.learning"
      summaryField="approaches"
      normalizeLines={normalizeLearningReflectionLines}
      postCoaching={postLearningCoaching}
      buildCvContext={buildLearningCvContext}
    />
  );
}
