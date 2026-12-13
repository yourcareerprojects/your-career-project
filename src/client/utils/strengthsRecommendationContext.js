const IDENTITY_KEYS = [
  'workEnjoyMost',
  'topicsIndustriesInterest',
  'naturallyGoodAt',
  'workEnvironmentFit',
  'workingLifeAchievement',
];

function pushText(texts, value) {
  const text = String(value ?? '').trim();
  if (text) texts.push(text);
}

function pushNamedItem(texts, item) {
  if (item == null || item === '') return;
  if (typeof item === 'string') {
    pushText(texts, item);
    return;
  }
  pushText(texts, item.name || item.label || item.title);
}

function pushExperienceRow(texts, row) {
  if (!row || typeof row !== 'object') {
    pushText(texts, row);
    return;
  }
  pushText(texts, row.title);
  pushText(texts, row.company || row.employer || row.organization);
  pushText(texts, row.degree);
  pushText(texts, row.field || row.fieldOfStudy);
  pushText(texts, row.institution);
  pushText(texts, row.description);
}

function appendStructuredContext(texts, structured) {
  if (!structured || typeof structured !== 'object') return;
  ['skillDomains', 'domains', 'skills', 'keyResponsibilities', 'skillsInDevelopment'].forEach((key) => {
    const items = Array.isArray(structured[key]) ? structured[key] : [];
    items.forEach((item) => pushNamedItem(texts, item));
  });
  (Array.isArray(structured.workExperience) ? structured.workExperience : [])
    .forEach((row) => pushExperienceRow(texts, row));
  (Array.isArray(structured.education) ? structured.education : [])
    .forEach((row) => pushExperienceRow(texts, row));
}

function appendCoachingContextTexts(texts, coachingDraft, stepKey) {
  const entry = coachingDraft?.[stepKey];
  if (!entry) return;
  if (Array.isArray(entry.messages)) {
    entry.messages
      .filter((msg) => msg?.role === 'user')
      .forEach((msg) => pushText(texts, msg.content));
  }
  if (entry.phase !== 'summary') return;
  if (stepKey === 'workEnjoy' && Array.isArray(entry.activities)) {
    entry.activities.forEach((item) => pushText(texts, item));
  }
  if (stepKey === 'topics') {
    (Array.isArray(entry.interestTopics) ? entry.interestTopics : [])
      .forEach((item) => pushText(texts, item));
    (Array.isArray(entry.industries) ? entry.industries : [])
      .forEach((item) => pushText(texts, item));
  }
  if (stepKey === 'desiredWork' && Array.isArray(entry.lines)) {
    entry.lines.forEach((item) => pushText(texts, item));
  }
}

function appendCvSnapshot(texts, snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return;
  (Array.isArray(snapshot.workExperience) ? snapshot.workExperience : [])
    .forEach((row) => pushExperienceRow(texts, row));
  (Array.isArray(snapshot.education) ? snapshot.education : [])
    .forEach((row) => pushExperienceRow(texts, row));
  appendStructuredContext(texts, snapshot.structuredUserInfo);
  const hints = snapshot.identityHints && typeof snapshot.identityHints === 'object'
    ? snapshot.identityHints
    : {};
  IDENTITY_KEYS.forEach((key) => pushText(texts, hints[key]));
}

function pushLocalizedTitle(texts, title) {
  if (!title) return;
  if (typeof title === 'string') {
    pushText(texts, title);
    return;
  }
  if (typeof title === 'object') {
    pushText(texts, title.en);
    pushText(texts, title.de);
  }
}

/**
 * Titles from the profile path the user just confirmed (CV-seeded or edited).
 * @param {object|null|undefined} puzzle
 * @returns {string[]}
 */
function collectProfilePathTitles(puzzle) {
  const paths = Array.isArray(puzzle?.paths) ? puzzle.paths : [];
  const draft = paths.find((path) => !path.isFavorite && !path.editSourcePathId) || null;
  const path = draft || puzzle?.activePath || null;
  const nodes = Array.isArray(path?.nodes) ? path.nodes : [];
  const titles = [];
  nodes.forEach((node) => {
    pushLocalizedTitle(titles, node?.snapshot?.title);
    pushLocalizedTitle(titles, node?.piece?.title);
  });
  return titles;
}

function dedupeTexts(texts) {
  const seen = new Set();
  const out = [];
  for (const raw of texts) {
    const text = String(raw || '').trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

function skillLabel(item) {
  if (typeof item === 'string') return item.trim();
  return String(item?.name || item?.label || '').trim();
}

function collectSkillLabels(items) {
  return (Array.isArray(items) ? items : []).map(skillLabel).filter(Boolean);
}

/**
 * Texts used to rank next learning steps.
 * Skills the person already has are omitted so those entries are not suggested again.
 * @param {object} reviewProfile
 * @param {object} coachingDraft
 * @param {{ cvSnapshot?: object|null, profilePathTitles?: string[] }} [extras]
 * @returns {string[]}
 */
function pushStructuredLabels(texts, items) {
  (Array.isArray(items) ? items : []).forEach((item) => {
    if (typeof item === 'string') {
      pushText(texts, item);
      return;
    }
    pushText(texts, item?.name || item?.label || item?.description || item?.title);
  });
}

function buildLearningGoalRecommendationContext(reviewProfile, coachingDraft, extras = {}) {
  const owned = new Set(
    [
      ...collectSkillLabels(reviewProfile?.structuredUserInfo?.skills),
      ...collectSkillLabels(extras.cvSnapshot?.structuredUserInfo?.skills),
    ].map((label) => label.toLowerCase())
  );
  const structured = reviewProfile?.structuredUserInfo || {};
  const texts = [];
  pushStructuredLabels(texts, structured.skillDomains);
  pushStructuredLabels(texts, structured.domains);
  pushStructuredLabels(texts, structured.keyResponsibilities);
  appendCoachingContextTexts(texts, coachingDraft, 'desiredWork');
  (Array.isArray(extras.profilePathTitles) ? extras.profilePathTitles : [])
    .forEach((title) => pushText(texts, title));
  collectSkillLabels(extras.cvSnapshot?.structuredUserInfo?.skillsInDevelopment)
    .forEach((label) => pushText(texts, label));
  return dedupeTexts(texts).filter((text) => !owned.has(String(text || '').trim().toLowerCase()));
}

/**
 * Texts used to rank strength suggestions for this user.
 * Includes the uploaded CV, the profile path, and answers already given.
 * @param {object} reviewProfile
 * @param {object} coachingDraft
 * @param {{ cvSnapshot?: object|null, profilePathTitles?: string[] }} [extras]
 * @returns {string[]}
 */
function buildSkillDomainRecommendationContext(reviewProfile, coachingDraft, extras = {}) {
  const texts = [];
  const seniority = reviewProfile?.seniority || {};
  Object.values(seniority).forEach((value) => {
    if (value == null || value === '') return;
    pushText(texts, value);
  });
  const identity = reviewProfile?.userIdentity || {};
  IDENTITY_KEYS.forEach((key) => pushText(texts, identity[key]));
  appendStructuredContext(texts, reviewProfile?.structuredUserInfo);
  appendCoachingContextTexts(texts, coachingDraft, 'workEnjoy');
  appendCoachingContextTexts(texts, coachingDraft, 'topics');
  appendCoachingContextTexts(texts, coachingDraft, 'strengths');
  appendCoachingContextTexts(texts, coachingDraft, 'desiredWork');
  appendCvSnapshot(texts, extras.cvSnapshot);
  (Array.isArray(extras.profilePathTitles) ? extras.profilePathTitles : [])
    .forEach((title) => pushText(texts, title));
  return dedupeTexts(texts);
}

module.exports = {
  buildSkillDomainRecommendationContext,
  buildLearningGoalRecommendationContext,
  collectSkillLabels,
  collectProfilePathTitles,
  appendCoachingContextTexts,
};
