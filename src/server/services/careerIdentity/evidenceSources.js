/**
 * Evidence source collectors — extract plain text and metadata from user data.
 * Trait discovery is handled uniformly by evidenceAggregation.js.
 */

const {
  stableId,
  localized,
  textBlob,
  localizedTitles,
  narrativeItems,
  splitEvidenceChunks,
  extractCvEvidenceTexts,
  isJunkEvidenceText,
  isCuratedProfileLabel,
  normalizeEvidenceText,
} = require('./evidenceTextUtils');
const {
  weightReflection,
  weightStructuredProfile,
  weightCv,
  weightSimulation,
} = require('./evidenceWeighting');
const { normalizeDesiredWorkReflectionLines } = require('../../../constants/desiredWorkReflection');
const { normalizeValuesReflectionLines } = require('../../../constants/valuesReflection');
const { normalizeLearningReflectionLines } = require('../../../constants/learningReflection');
const { normalizeFutureLifeReflectionLines } = require('../../../constants/futureLifeReflection');
const { normalizeRoleModelReflectionLines } = require('../../../constants/roleModelReflection');
const { normalizeSlowdownReflectionLines } = require('../../../constants/slowdownReflection');
const {
  explainReflectionEvidence,
  explainStructuredProfileEvidence,
  explainCvEvidence,
  explainSimulationEvidence,
  explainCoolEvidence,
} = require('./evidenceExplanations');
const {
  getEvaluationFlow,
  isExplorationRankingRole,
  listEvaluationFlowRoles,
} = require('../../utils/evaluationFlowRoles');
const { currentEmploymentStatusLabel } = require('../../../constants/currentEmploymentStatus');
const { highestDegreeLabel } = require('../../../constants/highestDegree');
const { MOST_SENIOR_OPTIONS } = require('../../../constants/senioritySelectOptions');

const MOST_SENIOR_LABEL_BY_VALUE = Object.fromEntries(
  MOST_SENIOR_OPTIONS.map((option) => [option.value, option.label])
);

function evidenceRecord(fields, matchStrength) {
  return {
    ...fields,
    matchStrength: Math.max(0, Math.min(1, Number(matchStrength) || 0)),
  };
}

/**
 * @typedef {Object} TextEvidenceItem
 * @property {string} text - Plain text passed to semantic matching
 * @property {string} sourceType - coaching | profile | cv | simulation | cool
 * @property {(traitId: string, strength: number) => object} toEvidence
 */

/**
 * Coaching answers that feed identity traits.
 * All five identity answers are sources. The line coachings that follow them
 * (desired work, values, learning, future life, role models, slowdown) are too.
 * The generated "who are you" summary is not a source.
 */
const IDENTITY_ANSWER_COACHINGS = [
  {
    key: 'workEnjoyMost',
    en: 'What kind of work do you enjoy doing most?',
    de: 'Welche Arbeitstätigkeiten führst du am liebsten aus?',
  },
  {
    key: 'topicsIndustriesInterest',
    en: 'What topics are you most interested in?',
    de: 'Welche Themen interessieren dich am meisten?',
  },
  {
    key: 'naturallyGoodAt',
    en: 'What are you naturally good at or confident doing?',
    de: 'Worin bist du von Natur aus gut oder fühlst dich besonders sicher?',
  },
  {
    key: 'workEnvironmentFit',
    en: 'What kind of work environment or way of working suits you best?',
    de: 'Welche Art Arbeitsumfeld oder Arbeitsweise passt am besten zu dir?',
  },
  {
    key: 'workingLifeAchievement',
    en: 'What would you like to achieve in your working life?',
    de: 'Was möchtest du in deinem Berufsleben erreichen?',
  },
];

const WORKING_LIFE_COACHING = IDENTITY_ANSWER_COACHINGS.find(
  (coaching) => coaching.key === 'workingLifeAchievement'
);

const LINE_COACHINGS = [
  {
    key: 'desiredWork',
    profileKey: 'desiredWorkReflection',
    normalize: normalizeDesiredWorkReflectionLines,
    en: 'What work do you want to spend your days doing?',
    de: 'Welche Arbeit möchtest du den Großteil deiner Tage machen?',
  },
  {
    key: 'values',
    profileKey: 'valuesReflection',
    normalize: normalizeValuesReflectionLines,
    en: 'Your values',
    de: 'Deine Werte',
  },
  {
    key: 'learning',
    profileKey: 'learningReflection',
    normalize: normalizeLearningReflectionLines,
    en: 'How you like to learn',
    de: 'Wie du gerne lernst',
  },
  {
    key: 'futureLife',
    profileKey: 'futureLifeReflection',
    normalize: normalizeFutureLifeReflectionLines,
    en: 'Your everyday life in 10 years',
    de: 'Dein Alltag in 10 Jahren',
  },
  {
    key: 'roleModels',
    profileKey: 'roleModelReflection',
    normalize: normalizeRoleModelReflectionLines,
    en: 'Your role models',
    de: 'Deine Vorbilder',
  },
  {
    key: 'slowdown',
    profileKey: 'slowdownReflection',
    normalize: normalizeSlowdownReflectionLines,
    en: 'What slows you down',
    de: 'Was dich bremst',
  },
];

const COOL_ENTITY_TYPES = ['role', 'studyProgram', 'apprenticeship', 'schoolform'];

const COOL_ENTITY_LABELS = {
  role: { en: 'Role', de: 'Rolle' },
  studyProgram: { en: 'Study program', de: 'Studiengang' },
  apprenticeship: { en: 'Apprenticeship', de: 'Ausbildung' },
  schoolform: { en: 'School form', de: 'Schulform' },
};

const STRUCTURED_PROFILE_SECTIONS = [
  {
    key: 'skillDomains',
    en: 'Your strengths',
    de: 'Deine Stärken',
  },
  {
    key: 'domains',
    en: 'Industry sectors',
    de: 'Deine Branchen',
  },
  {
    key: 'keyResponsibilities',
    en: 'Tasks & responsibilities',
    de: 'Deine Aufgaben & Verantwortungen',
  },
  {
    key: 'skills',
    en: 'Your skills',
    de: 'Deine Fähigkeiten',
  },
  {
    key: 'skillsInDevelopment',
    en: 'Your learning goals',
    de: 'Deine Lernziele',
  },
];

function pushCoachingText(items, { key, label, text, timestamp }) {
  for (const chunk of splitEvidenceChunks(text)) {
    if (isJunkEvidenceText(chunk)) continue;
    items.push({
      text: normalizeEvidenceText(chunk),
      sourceType: 'coaching',
      toEvidence(traitId, strength) {
        return evidenceRecord(
          {
            evidenceId: stableId('coaching', key, traitId, chunk.slice(0, 80)),
            sourceType: 'coaching',
            sourceId: `coaching:${key}`,
            contentKey: chunk,
            weight: weightReflection(strength),
            timestamp,
            explanation: explainReflectionEvidence(traitId, label, chunk),
            label,
          },
          strength
        );
      },
    });
  }
}

/**
 * The five identity coachings plus the line coachings that follow them.
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectCoachingEvidence(user) {
  const items = [];
  const profile = user?.profile || {};
  const timestamp = user.updatedAt || new Date();
  const answers = profile.userIdentityAnswers || {};

  for (const coaching of IDENTITY_ANSWER_COACHINGS) {
    const text = String(answers[coaching.key] || '').trim();
    if (!text) continue;
    pushCoachingText(items, {
      key: coaching.key,
      label: localized(coaching.en, coaching.de),
      text,
      timestamp,
    });
  }

  for (const coaching of LINE_COACHINGS) {
    const stored = profile[coaching.profileKey];
    const lines = coaching.normalize(stored?.lines);
    const coachingTime = stored?.updatedAt || timestamp;
    for (const line of lines) {
      pushCoachingText(items, {
        key: coaching.key,
        label: localized(coaching.en, coaching.de),
        text: line,
        timestamp: coachingTime,
      });
    }
  }

  return items;
}

/**
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectStructuredProfileEvidence(user) {
  const items = [];
  const structured =
    user?.profile?.structuredUserInfo ||
    user?.profile?.careerSimulationInputs?.structuredUserInfo ||
    {};
  const timestamp = user.updatedAt || new Date();

  const sections = STRUCTURED_PROFILE_SECTIONS.map((section) => ({
    ...section,
    items: narrativeItems(structured[section.key]).filter(isCuratedProfileLabel),
  }));
  for (const section of sections) {
    const longLabels = [];
    const shortLabels = [];
    for (const itemText of section.items) {
      if (itemText.length >= 8) longLabels.push(itemText);
      else shortLabels.push(itemText);
    }

    const texts = [];
    for (const itemText of longLabels) {
      for (const chunk of splitEvidenceChunks(itemText)) {
        if (!isCuratedProfileLabel(chunk) || isJunkEvidenceText(chunk)) continue;
        texts.push(chunk);
      }
    }
    if (shortLabels.length > 0) {
      // Short chosen labels ("Python", "SQL") are real profile answers.
      // Group them so matching sees the section, not a discarded fragment.
      texts.push(`${section.en}: ${shortLabels.join(', ')}`);
    }

    for (const chunk of texts) {
      items.push({
        text: normalizeEvidenceText(chunk),
        sourceType: 'profile',
        toEvidence(traitId, strength) {
          return evidenceRecord(
            {
              evidenceId: stableId('structured', section.key, traitId, chunk.slice(0, 80)),
              sourceType: 'profile',
              sourceId: `structured:${section.key}`,
              contentKey: chunk,
              weight: weightStructuredProfile(strength),
              timestamp,
              explanation: explainStructuredProfileEvidence(traitId, section, chunk),
              label: localized(section.en, section.de),
            },
            strength
          );
        },
      });
    }
  }

  return items;
}

/**
 * Seniority answers count toward the shared profile minimum and feed the puzzle
 * even when the person skipped the CV.
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectSeniorityEvidence(user) {
  const seniority = user?.profile?.seniority || {};
  const parts = [];
  const status = currentEmploymentStatusLabel(seniority.currentStatus);
  if (status) parts.push(`Current status: ${status}`);
  if (seniority.yearsOfExperience !== undefined && seniority.yearsOfExperience !== null && seniority.yearsOfExperience !== '') {
    parts.push(`${seniority.yearsOfExperience} years of work experience`);
  }
  const degree = highestDegreeLabel(seniority.highestDegree);
  if (degree) parts.push(`Highest degree: ${degree}`);
  const seniorKey = String(seniority.mostSeniorWorkExperience || '').trim();
  const seniorLabel = MOST_SENIOR_LABEL_BY_VALUE[seniorKey] || seniorKey;
  if (seniorLabel) parts.push(`Most senior work experience: ${seniorLabel}`);
  if (parts.length === 0) return [];

  const text = parts.join('. ');
  const timestamp = user?.updatedAt || new Date();
  const section = {
    key: 'seniority',
    en: 'Your experience',
    de: 'Deine Erfahrung',
  };

  return [{
    text: normalizeEvidenceText(text),
    sourceType: 'profile',
    toEvidence(traitId, strength) {
      return evidenceRecord(
        {
          evidenceId: stableId('structured', 'seniority', traitId, text.slice(0, 80)),
          sourceType: 'profile',
          sourceId: 'structured:seniority',
          contentKey: text,
          weight: weightStructuredProfile(strength),
          timestamp,
          explanation: explainStructuredProfileEvidence(traitId, section, text),
          label: localized(section.en, section.de),
        },
        strength
      );
    },
  }];
}

/**
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectCvEvidence(user) {
  const items = [];
  const documents = Array.isArray(user?.profile?.documents) ? user.profile.documents : [];

  for (const doc of documents) {
    if (!doc) continue;
    const docId = String(doc._id || doc.path || doc.name || 'cv');
    const chunks = extractCvEvidenceTexts(doc);
    if (chunks.length === 0) continue;

    const timestamp = doc.uploadDate || user.updatedAt || new Date();
    const docName = doc.name;

    for (const chunk of chunks) {
      items.push({
        text: normalizeEvidenceText(chunk),
        sourceType: 'cv',
        toEvidence(traitId, strength) {
          return evidenceRecord(
            {
              evidenceId: stableId('cv', docId, traitId, chunk.slice(0, 80)),
              sourceType: 'cv',
              sourceId: `document:${docId}`,
              contentKey: chunk,
              weight: weightCv(strength),
              timestamp,
              explanation: explainCvEvidence(traitId, docName, chunk),
              label: localized(
                docName ? `CV: ${docName}` : 'Uploaded CV',
                docName ? `Lebenslauf: ${docName}` : 'Hochgeladener Lebenslauf'
              ),
            },
            strength
          );
        },
      });
    }
  }

  return items;
}

function normalizeRole(value) {
  if (typeof value === 'string') return { id: value, title: value, titles: localizedTitles(value) };
  if (!value || typeof value !== 'object') {
    const title = String(value);
    return { id: title, title, titles: localizedTitles(title) };
  }
  const titles = localizedTitles(value.title);
  return {
    id: value.id || value.stepId || titles.en || titles.de,
    title: titles.en || titles.de,
    titles,
    description: textBlob(value.description),
  };
}

function isCoolEvaluation(value) {
  const key = String(value || '').trim().toLowerCase();
  return key === 'keep' || key === 'cool';
}

function rememberId(set, value) {
  const key = String(value || '').trim().toLowerCase();
  if (key) set.add(key);
}

function coolSaveText(row) {
  const en = String(row?.title?.en || '').trim();
  const de = String(row?.title?.de || '').trim();
  if (en && de && en.toLowerCase() !== de.toLowerCase()) return `${en} ${de}`;
  return en || de;
}

/**
 * A puzzle-job save counts as cool when it is keep/cool, or when it has no
 * other rating (the list default is Cool).
 * @param {object} row
 * @returns {boolean}
 */
function isCoolSave(row) {
  const value = row?.userEvaluation;
  if (value == null || String(value).trim() === '') return true;
  return isCoolEvaluation(value);
}

/**
 * @param {object} user
 * @param {Set<string>|null} [roleIds] filled with cool simulation role ids
 * @returns {TextEvidenceItem[]}
 */
function collectSimulationEvidence(user, roleIds = null) {
  const items = [];
  const results = [];
  if (user?.lastSimulationResult) results.push(user.lastSimulationResult);
  if (Array.isArray(user?.simulationResults)) {
    for (const r of user.simulationResults) results.push(r);
  }

  const seen = new Set();

  for (const result of results) {
    if (!result) continue;
    const flow = getEvaluationFlow(result);
    if (!flow || typeof flow !== 'object') continue;

    const modernRoles = listEvaluationFlowRoles(flow).filter(
      (role) => role && role.userEvaluation != null
    );

    let entries = [];
    if (modernRoles.length) {
      entries = modernRoles.map((role) => ({
        id: role.id || role.stepId || role.escoId || role.careerPathId,
        escoId: role.escoId,
        careerPathId: role.careerPathId,
        evaluation: role.userEvaluation,
        title: role.title,
        description: role.description,
        source: role.source,
        explorationSessionId: role.explorationSessionId,
        stepId: role.stepId,
        instanceId: role.instanceId,
      }));
    } else {
      const ratings =
        flow.ratings ||
        flow.roleRatings ||
        flow.evaluations ||
        (Array.isArray(flow) ? flow : null);

      if (Array.isArray(ratings)) {
        entries = ratings;
      } else if (ratings && typeof ratings === 'object') {
        entries = Object.entries(ratings).map(([id, value]) => ({
          id,
          evaluation: typeof value === 'string' ? value : value?.evaluation || value?.rating,
          title: value?.title || id,
        }));
      } else {
        for (const [key, value] of Object.entries(flow)) {
          if (['kept', 'keep', 'cool'].includes(key) && Array.isArray(value)) {
            entries.push(...value.map((v) => ({ ...normalizeRole(v), evaluation: 'keep' })));
          } else if (['disliked', 'dislike', 'uncool'].includes(key) && Array.isArray(value)) {
            entries.push(...value.map((v) => ({ ...normalizeRole(v), evaluation: 'dislike' })));
          } else if (['skipped', 'skip', 'dontKnow'].includes(key) && Array.isArray(value)) {
            entries.push(...value.map((v) => ({ ...normalizeRole(v), evaluation: 'skip' })));
          } else if (value && typeof value === 'object' && (value.evaluation || value.rating)) {
            entries.push({
              id: key,
              evaluation: value.evaluation || value.rating,
              title: textBlob(value.title) || key,
              description: textBlob(value.description),
            });
          }
        }
      }
    }

    for (const entry of entries) {
      const titles = entry.titles || localizedTitles(entry.title);
      const description = textBlob(entry.description);
      const normalized = {
        id: entry.id || entry.stepId || titles.en || titles.de,
        evaluation: String(entry.evaluation || entry.rating || '').toLowerCase(),
        titles,
        description,
      };
      if (!normalized.id) continue;

      const dedupeKey = `${result._id || result.id || 'sim'}:${normalized.id}:${normalized.evaluation}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      if (!isCoolEvaluation(normalized.evaluation)) continue;
      // Cool marks on roles the user just ranked in Discover stay out of the
      // identity diff, so that rating does not unlock the next proposals.
      // Their ids are not reserved: adding the same role to Cool from search
      // or the puzzle can still count.
      if (isExplorationRankingRole(entry)) continue;
      if (roleIds) {
        rememberId(roleIds, normalized.id);
        rememberId(roleIds, entry.escoId);
        rememberId(roleIds, entry.careerPathId);
      }

      const text = `${titles.en} ${titles.de} ${description}`.trim();
      if (!text) continue;

      const resultId = String(result._id || 'last');
      const timestamp =
        result.updatedAt || result.createdAt || result.completedAt || user.updatedAt || new Date();

      items.push({
        text: normalizeEvidenceText(text),
        sourceType: 'simulation',
        toEvidence(traitId, strength) {
          return evidenceRecord(
            {
              evidenceId: stableId('sim', resultId, normalized.id, traitId),
              sourceType: 'simulation',
              sourceId: `simulation:${resultId}:${normalized.id}`,
              contentKey: text,
              weight: weightSimulation(strength),
              timestamp,
              explanation: explainSimulationEvidence(traitId, titles.de || titles.en, description),
              label: localized(
                `Simulation: ${titles.en}`,
                `Simulation: ${titles.de}`
              ),
            },
            strength
          );
        },
      });
    }
  }

  return items;
}

/**
 * Cool marks made outside a simulation ranking: PuzzleJOB / PuzzlePATH saves
 * for roles, study programs, apprenticeships, and school forms.
 * Roles already taken from a simulation ranking are skipped.
 * @param {object} user
 * @param {Set<string>} simulationRoleIds
 * @returns {TextEvidenceItem[]}
 */
function collectPuzzleCoolEvidence(user, simulationRoleIds) {
  const items = [];
  const saves = Array.isArray(user?.puzzleJobSaves) ? user.puzzleJobSaves : [];
  const seen = new Set();

  for (const row of saves) {
    const entityType = String(row?.entityType || '').trim();
    const entityId = String(row?.entityId || '').trim();
    if (!COOL_ENTITY_TYPES.includes(entityType) || !entityId) continue;
    if (row.fromRanking === true) continue;
    if (!isCoolSave(row)) continue;
    if (entityType === 'role' && simulationRoleIds.has(entityId.toLowerCase())) continue;

    const dedupeKey = `${entityType}:${entityId.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const text = coolSaveText(row);
    if (text.length < 2) continue;

    const labels = COOL_ENTITY_LABELS[entityType];
    const titleEn = String(row?.title?.en || '').trim() || text;
    const titleDe = String(row?.title?.de || '').trim() || titleEn;
    const timestamp = row.savedAt || user.updatedAt || new Date();

    items.push({
      text: normalizeEvidenceText(text),
      sourceType: 'cool',
      toEvidence(traitId, strength) {
        return evidenceRecord(
          {
            evidenceId: stableId('cool', entityType, entityId, traitId),
            sourceType: 'cool',
            sourceId: `cool:${entityType}:${entityId}`,
            contentKey: text,
            weight: weightSimulation(strength),
            timestamp,
            explanation: explainCoolEvidence(traitId, titleDe || titleEn, text, entityType),
            label: localized(
              `${labels.en}: ${titleEn}`,
              `${labels.de}: ${titleDe}`
            ),
          },
          strength
        );
      },
    });
  }

  return items;
}

/**
 * Cool roles from simulations, plus cool roles, study programs, apprenticeships,
 * and school forms saved anywhere else.
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectCoolMarkedEvidence(user) {
  const simulationRoleIds = new Set();
  const simulationItems = collectSimulationEvidence(user, simulationRoleIds);
  return [...simulationItems, ...collectPuzzleCoolEvidence(user, simulationRoleIds)];
}

/**
 * @param {object} user
 * @returns {TextEvidenceItem[]}
 */
function collectAllTextEvidence(user) {
  return [
    ...collectCoachingEvidence(user),
    ...collectStructuredProfileEvidence(user),
    ...collectSeniorityEvidence(user),
    ...collectCvEvidence(user),
    ...collectCoolMarkedEvidence(user),
  ];
}

module.exports = {
  collectCoachingEvidence,
  collectStructuredProfileEvidence,
  collectSeniorityEvidence,
  collectCvEvidence,
  collectSimulationEvidence,
  collectPuzzleCoolEvidence,
  collectCoolMarkedEvidence,
  collectAllTextEvidence,
  IDENTITY_ANSWER_COACHINGS,
  WORKING_LIFE_COACHING,
  LINE_COACHINGS,
  STRUCTURED_PROFILE_SECTIONS,
};
