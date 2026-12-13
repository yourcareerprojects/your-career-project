const USER_IDENTITY_HINT_KEYS = [
  'workEnjoyMost',
  'topicsIndustriesInterest',
  'naturallyGoodAt',
  'workEnvironmentFit',
  'workingLifeAchievement',
];

const { normalizeGermanCvResponsibilityList } = require('../../constants/normalizeGermanCvResponsibilities');
const { normalizeIndustryDomains } = require('../../constants/industries');

function hasNonEmptyString(value) {
  return String(value || '').trim().length > 0;
}

function listFromField(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && Array.isArray(value.raw_items)) return value.raw_items;
  return [];
}

function labeledText(item) {
  if (typeof item === 'string' || typeof item === 'number') return String(item).trim();
  if (!item || typeof item !== 'object') return '';
  const direct = item.description || item.name || item.text || item.bullet || item.task || item.responsibility;
  if (typeof direct === 'string' || typeof direct === 'number') {
    const text = String(direct).trim();
    if (text) return text;
  }
  if (typeof item.en === 'string' || typeof item.de === 'string') {
    return String(item.en || item.de || '').trim();
  }
  return '';
}

function normalizeStringList(items) {
  return listFromField(items).map((item) => labeledText(item)).filter(Boolean);
}

function normalizeResponsibilityList(items) {
  return listFromField(items).map((item) => labeledText(item)).filter(Boolean);
}

function responsibilityLinesFromWorkExperience(workExperience) {
  return listFromField(workExperience)
    .map((row) => labeledText(row?.description) || labeledText(row?.highlights) || labeledText(row?.responsibilities))
    .filter(Boolean);
}

/**
 * Build identity hints from extracted profile (coaching prompts only — not reviewProfile.userIdentity).
 * @param {object|null|undefined} extractedProfile
 */
function buildIdentityHintsFromExtractedProfile(extractedProfile) {
  const userIdentity = extractedProfile?.userIdentity && typeof extractedProfile.userIdentity === 'object'
    ? extractedProfile.userIdentity
    : {};
  const hints = {};
  for (const key of USER_IDENTITY_HINT_KEYS) {
    hints[key] = String(userIdentity[key] || '').trim();
  }
  return hints;
}

/**
 * @param {object|null|undefined} extractedProfile
 * @param {object} options
 */
function buildManualFillCvSnapshot(extractedProfile, options = {}) {
  const profile = extractedProfile && typeof extractedProfile === 'object' ? extractedProfile : {};
  const structured = profile.structuredUserInfo && typeof profile.structuredUserInfo === 'object'
    ? profile.structuredUserInfo
    : {};
  const seniority = profile.seniority && typeof profile.seniority === 'object' ? profile.seniority : {};
  const documentLanguage = options.cvExtractLocalization?.documentLanguage === 'de'
    ? 'de'
    : (options.documentLanguage === 'de' ? 'de' : 'en');
  let rawKeyResponsibilities = normalizeResponsibilityList(structured.keyResponsibilities);
  if (rawKeyResponsibilities.length === 0) {
    rawKeyResponsibilities = responsibilityLinesFromWorkExperience(structured.workExperience);
  }

  return {
    pendingUploadedDocId: options.pendingUploadedDocId
      ? String(options.pendingUploadedDocId)
      : null,
    seniority: {
      currentStatus: String(seniority.currentStatus || '').trim(),
      yearsOfExperience: seniority.yearsOfExperience ?? null,
      highestDegree: String(seniority.highestDegree || '').trim(),
      mostSeniorWorkExperience: String(seniority.mostSeniorWorkExperience || '').trim(),
    },
    education: (Array.isArray(structured.education) ? structured.education : [])
      .map((row) => ({
        institution: String(row?.institution || '').trim(),
        degree: String(row?.degree || '').trim(),
        field: String(row?.field || row?.fieldOfStudy || '').trim(),
      }))
      .filter((row) => row.institution || row.degree || row.field),
    workExperience: (Array.isArray(structured.workExperience) ? structured.workExperience : [])
      .map((row) => ({
        title: String(row?.title || '').trim(),
        company: String(row?.company || '').trim(),
      }))
      .filter((row) => row.title),
    structuredUserInfo: {
      skillDomains: normalizeStringList(structured.skillDomains),
      skills: normalizeStringList(structured.skills).map((name) => ({ name })),
      domains: normalizeIndustryDomains(listFromField(structured.domains), { keepUnknown: false }),
      keyResponsibilities: documentLanguage === 'de'
        ? normalizeGermanCvResponsibilityList(rawKeyResponsibilities, { force: true })
        : rawKeyResponsibilities,
      skillsInDevelopment: normalizeStringList(structured.skillsInDevelopment).map((name) => ({ name })),
    },
    identityHints: buildIdentityHintsFromExtractedProfile(profile),
    cvExtractLocalization: options.cvExtractLocalization && typeof options.cvExtractLocalization === 'object'
      ? options.cvExtractLocalization
      : null,
  };
}

/**
 * @param {object|null|undefined} snapshot
 */
function hasManualFillCvSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return false;
  if (hasNonEmptyString(snapshot.pendingUploadedDocId)) return true;
  if (hasIdentityHints(snapshot.identityHints)) return true;
  if (hasStructuredSnapshot(snapshot.structuredUserInfo)) return true;
  return hasSenioritySnapshot(snapshot.seniority);
}

function hasIdentityHints(identityHints) {
  if (!identityHints || typeof identityHints !== 'object') return false;
  return USER_IDENTITY_HINT_KEYS.some((key) => hasNonEmptyString(identityHints[key]));
}

function hasSenioritySnapshot(seniority) {
  if (!seniority || typeof seniority !== 'object') return false;
  return Boolean(
    hasNonEmptyString(seniority.currentStatus)
    || (seniority.yearsOfExperience !== null && seniority.yearsOfExperience !== undefined)
    || hasNonEmptyString(seniority.highestDegree)
    || hasNonEmptyString(seniority.mostSeniorWorkExperience)
  );
}

function hasStructuredSnapshot(structuredUserInfo) {
  if (!structuredUserInfo || typeof structuredUserInfo !== 'object') return false;
  return ['skills', 'domains', 'skillDomains', 'keyResponsibilities', 'skillsInDevelopment'].some(
    (key) => Array.isArray(structuredUserInfo[key]) && structuredUserInfo[key].length > 0
  );
}

/**
 * API payload for coaching endpoints.
 * @param {object|null|undefined} snapshot
 */
function buildCoachingCvContextFromSnapshot(snapshot) {
  if (!hasManualFillCvSnapshot(snapshot)) return null;
  return {
    documentId: snapshot.pendingUploadedDocId ? String(snapshot.pendingUploadedDocId) : undefined,
    seniority: snapshot.seniority || {},
    identityHints: snapshot.identityHints || {},
  };
}

/**
 * Pre-fill seniority on review profile without touching userIdentity.
 * @param {object} reviewProfile
 * @param {object|null|undefined} snapshot
 */
function applySeniorityFromCvSnapshot(reviewProfile, snapshot) {
  if (!reviewProfile || typeof reviewProfile !== 'object') return reviewProfile;
  if (!hasSenioritySnapshot(snapshot?.seniority)) return reviewProfile;
  return {
    ...reviewProfile,
    seniority: {
      ...(reviewProfile.seniority || {}),
      ...snapshot.seniority,
    },
  };
}

/**
 * Merge CV structured suggestions into review profile for empty categories only.
 * @param {object} reviewProfile
 * @param {object|null|undefined} snapshot
 * @param {object} options
 */
function mergeStructuredFromCvSnapshot(reviewProfile, snapshot, options = {}) {
  if (!reviewProfile || typeof reviewProfile !== 'object') return reviewProfile;
  const structured = snapshot?.structuredUserInfo;
  if (!hasStructuredSnapshot(structured)) return reviewProfile;

  const existing = reviewProfile.structuredUserInfo && typeof reviewProfile.structuredUserInfo === 'object'
    ? reviewProfile.structuredUserInfo
    : {};
  const next = { ...existing };

  const mergeListIfEmpty = (key, normalize = (items) => items) => {
    const current = listFromField(existing[key]);
    if (current.some((item) => labeledText(item))) return;
    if (options[`${key}UserEdited`]) return;
    let incoming = normalize(Array.isArray(structured[key]) ? structured[key] : []);
    if (key === 'keyResponsibilities' && (options.uiLanguage === 'de' || options.documentLanguage === 'de')) {
      incoming = normalizeGermanCvResponsibilityList(incoming, { force: true });
    }
    if (incoming.length > 0) next[key] = incoming;
  };

  mergeListIfEmpty('skillDomains');
  mergeListIfEmpty('domains');
  mergeListIfEmpty('skills', (items) => items.map((item) => (
    typeof item === 'string' ? { name: item } : item
  )));
  mergeListIfEmpty('keyResponsibilities');
  // skillsInDevelopment is resolved against the role-skill catalog when entering the learning-goals step.

  return {
    ...reviewProfile,
    structuredUserInfo: next,
  };
}

/**
 * CV skill names suggested for the skills-selection step.
 * @param {object|null|undefined} snapshot
 */
function buildCvSkillSelectionCandidates(snapshot) {
  const structured = snapshot?.structuredUserInfo;
  if (!structured || typeof structured !== 'object') return [];
  return normalizeStringList(structured.skills);
}

/**
 * Apply extraction to manual-fill CV snapshot without pre-filling identity (coaching stays in chat mode).
 * @param {object} reviewProfile
 * @param {object} extractedProfile
 * @param {object} options
 */
function applyManualFillCvExtraction(reviewProfile, extractedProfile, options = {}) {
  const snapshot = buildManualFillCvSnapshot(extractedProfile, options);
  let nextProfile = applySeniorityFromCvSnapshot(reviewProfile, snapshot);
  const userIdentity = { ...(nextProfile.userIdentity || {}) };
  for (const key of USER_IDENTITY_HINT_KEYS) {
    delete userIdentity[key];
  }
  nextProfile = {
    ...nextProfile,
    userIdentity,
  };
  return {
    snapshot,
    reviewProfile: nextProfile,
    pendingUploadedDocId: snapshot.pendingUploadedDocId,
    cvExtractLocalization: snapshot.cvExtractLocalization,
  };
}

module.exports = {
  USER_IDENTITY_HINT_KEYS,
  buildIdentityHintsFromExtractedProfile,
  buildManualFillCvSnapshot,
  hasManualFillCvSnapshot,
  buildCoachingCvContextFromSnapshot,
  applySeniorityFromCvSnapshot,
  mergeStructuredFromCvSnapshot,
  buildCvSkillSelectionCandidates,
  applyManualFillCvExtraction,
};
