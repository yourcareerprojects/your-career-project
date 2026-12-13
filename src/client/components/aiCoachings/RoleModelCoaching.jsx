import React from 'react';
import { normalizeRoleModelReflectionLines } from '../../../constants/roleModelReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const ROLE_MODEL_DRAFT_COUNT = 4;

async function postRoleModelCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/role-model-coaching?${getProfileApiLangQuery()}`, {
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

function buildRoleModelCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * PuzzleYOU-only coaching for who someone looks up to, and what that says about them.
 * Three questions, then a short list the user can edit before saving.
 * Not an identity field.
 */
export default function RoleModelCoaching(props) {
  return (
    <ReflectionLinesCoaching
      {...props}
      draftCount={ROLE_MODEL_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.roleModels"
      summaryField="insights"
      normalizeLines={normalizeRoleModelReflectionLines}
      postCoaching={postRoleModelCoaching}
      buildCvContext={buildRoleModelCvContext}
    />
  );
}
