import React from 'react';
import {
  DESIRED_WORK_MAX_LINES,
  normalizeDesiredWorkReflectionLines,
} from '../../../constants/desiredWorkReflection';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import ReflectionLinesCoaching from './ReflectionLinesCoaching';

const DESIRED_WORK_DRAFT_COUNT = DESIRED_WORK_MAX_LINES;

async function postDesiredWorkCoaching({ seniority, messages, lang, cvContext }) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/profile/desired-work-coaching?${getProfileApiLangQuery()}`, {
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

function buildDesiredWorkCvContext(profileData) {
  if (!profileData || typeof profileData !== 'object') return null;
  const seniority = profileData.seniority || {};
  const hasSeniority = Object.values(seniority).some((entry) => entry != null && entry !== '');
  if (!hasSeniority) return null;
  return { seniority };
}

/**
 * Coaching for the work someone wants to spend their days doing.
 * Three questions, then a short list. Saving the list rebuilds the identity embedding text.
 */
export default function DesiredWorkCoaching({
  profileData = null,
  seniority,
  cvContext,
  onComplete,
  disabled = false,
  layout = 'page',
  confirmInFooter = false,
  onSummaryFooterStateChange,
  onBindConfirm,
  onChatPersist,
  initialLines = [],
  initialMessages = [],
  initialManualEntry = false,
}) {
  const mergedProfile = profileData || { seniority: seniority || {} };
  return (
    <ReflectionLinesCoaching
      profileData={mergedProfile}
      seniority={seniority}
      cvContext={cvContext}
      onComplete={onComplete}
      disabled={disabled}
      layout={layout}
      confirmInFooter={confirmInFooter}
      onSummaryFooterStateChange={onSummaryFooterStateChange}
      onBindConfirm={onBindConfirm}
      onChatPersist={onChatPersist}
      initialLines={initialLines}
      initialMessages={initialMessages}
      initialManualEntry={initialManualEntry}
      draftCount={DESIRED_WORK_DRAFT_COUNT}
      i18nBase="careerIdentity.aiCoachings.desiredWork"
      summaryField="lines"
      normalizeLines={normalizeDesiredWorkReflectionLines}
      postCoaching={postDesiredWorkCoaching}
      buildCvContext={buildDesiredWorkCvContext}
    />
  );
}
