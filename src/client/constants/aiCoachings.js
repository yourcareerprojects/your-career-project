import { standaloneReflectionSentence } from '../../constants/standaloneReflectionSentence';
import { normalizeDesiredWorkReflectionLines } from '../../constants/desiredWorkReflection';
import { USER_IDENTITY_FIELDS } from './userIdentityFields';

/** Coaching families. Identity chats write the five identity answers. Desired work is stored separately. */
export const AI_COACHING_KIND = {
  DESIRED_WORK: 'desiredWork',
  IDENTITY: 'identity',
  VALUES: 'values',
  LEARNING: 'learning',
  FUTURE_LIFE: 'futureLife',
  ROLE_MODELS: 'roleModels',
  SLOWDOWN: 'slowdown',
};

export const DESIRED_WORK_COACHING_ID = 'desiredWork';
export const MY_VALUES_COACHING_ID = 'myValues';
export const HOW_YOU_LEARN_COACHING_ID = 'howYouLearn';
export const EVERYDAY_IN_TEN_YEARS_COACHING_ID = 'everydayInTenYears';
export const YOUR_ROLE_MODELS_COACHING_ID = 'yourRoleModels';
export const WHAT_SLOWS_YOU_DOWN_COACHING_ID = 'whatSlowsYouDown';

const IDENTITY_COACHINGS = USER_IDENTITY_FIELDS.map((field) => ({
  id: field.key,
  kind: AI_COACHING_KIND.IDENTITY,
  fieldKey: field.key,
  titleKey: field.questionKey,
  titleNs: 'onboarding',
}));

/**
 * Catalog of AI Coachings shown on PuzzleYOU.
 * Desired work is first. Identity entries mirror the five profile questions and still feed the identity text.
 * `myValues`, `howYouLearn`, `everydayInTenYears`, `yourRoleModels`, and `whatSlowsYouDown` are PuzzleYOU-only and are not identity fields.
 */
export const AI_COACHINGS = [
  {
    id: DESIRED_WORK_COACHING_ID,
    kind: AI_COACHING_KIND.DESIRED_WORK,
    titleKey: 'identityQuestions.desiredWork',
    titleNs: 'onboarding',
  },
  ...IDENTITY_COACHINGS,
  {
    id: MY_VALUES_COACHING_ID,
    kind: AI_COACHING_KIND.VALUES,
    titleKey: 'careerIdentity.aiCoachings.cards.myValues',
    titleNs: 'dashboard',
  },
  {
    id: HOW_YOU_LEARN_COACHING_ID,
    kind: AI_COACHING_KIND.LEARNING,
    titleKey: 'careerIdentity.aiCoachings.cards.howYouLearn',
    titleNs: 'dashboard',
  },
  {
    id: EVERYDAY_IN_TEN_YEARS_COACHING_ID,
    kind: AI_COACHING_KIND.FUTURE_LIFE,
    titleKey: 'careerIdentity.aiCoachings.cards.everydayInTenYears',
    titleNs: 'dashboard',
  },
  {
    id: YOUR_ROLE_MODELS_COACHING_ID,
    kind: AI_COACHING_KIND.ROLE_MODELS,
    titleKey: 'careerIdentity.aiCoachings.cards.yourRoleModels',
    titleNs: 'dashboard',
  },
  {
    id: WHAT_SLOWS_YOU_DOWN_COACHING_ID,
    kind: AI_COACHING_KIND.SLOWDOWN,
    titleKey: 'careerIdentity.aiCoachings.cards.whatSlowsYouDown',
    titleNs: 'dashboard',
  },
];

export function findAiCoachingById(id) {
  const key = String(id || '').trim();
  if (!key) return null;
  return AI_COACHINGS.find((item) => item.id === key) || null;
}

/** A coaching is answered when the saved identity string has text. */
export function isIdentityCoachingAnswered(answer) {
  return String(answer || '').trim().length > 0;
}

/** True when this coaching already has a saved result on the profile. */
export function isAiCoachingCompleted(coaching, profileData) {
  if (!coaching) return false;
  const lines = readAiCoachingResultLines(coaching, profileData);
  if (lines) return lines.length > 0;
  return isIdentityCoachingAnswered(readIdentityAnswer(profileData, coaching.fieldKey));
}

/**
 * Split the catalog into coachings that still need a result and ones that have one.
 * Order inside each group follows the catalog.
 */
export function partitionAiCoachings(coachings, profileData) {
  const completed = [];
  const open = [];
  (Array.isArray(coachings) ? coachings : []).forEach((coaching) => {
    if (isAiCoachingCompleted(coaching, profileData)) completed.push(coaching);
    else open.push(coaching);
  });
  return { completed, open };
}

/**
 * Desktop column span for a card inside one area.
 * Pairs follow the 7/5, 5/7 rhythm. A card left alone on the last row
 * keeps the width it would have next to a partner.
 */
export function coachingGridSpan(index) {
  const position = Number(index) || 0;
  const pair = Math.floor(position / 2);
  const isFirstInPair = position % 2 === 0;
  const wideFirst = pair % 2 === 0;
  return isFirstInPair === wideFirst ? 7 : 5;
}

export function readIdentityAnswer(profileData, fieldKey) {
  const identity = profileData?.userIdentity || profileData?.userIdentityAnswers || {};
  return String(identity?.[fieldKey] || '').trim();
}

/** Single-line preview of a saved answer for the coaching list. */
export function identityAnswerPreview(answer) {
  return String(answer || '').replace(/\s+/g, ' ').trim();
}

/** Saved desired-work lines. Missing until this coaching is completed. Not an identity answer. */
export function readDesiredWorkReflectionLines(profileData) {
  return normalizeDesiredWorkReflectionLines(profileData?.desiredWorkReflection?.lines);
}

/** Saved "My values" lines. Missing on profiles that have not done this coaching. */
export function readValuesReflectionLines(profileData) {
  const lines = profileData?.valuesReflection?.lines;
  if (!Array.isArray(lines)) return [];
  return lines.map((line) => standaloneReflectionSentence(line)).filter(Boolean);
}

/** Saved "How you like to learn" lines. Missing on profiles that have not done this coaching. */
export function readLearningReflectionLines(profileData) {
  const lines = profileData?.learningReflection?.lines;
  if (!Array.isArray(lines)) return [];
  return lines.map((line) => standaloneReflectionSentence(line)).filter(Boolean);
}

/** Saved "Everyday life in 10 years" lines. Missing on profiles that have not done this coaching. */
export function readFutureLifeReflectionLines(profileData) {
  const lines = profileData?.futureLifeReflection?.lines;
  if (!Array.isArray(lines)) return [];
  return lines.map((line) => standaloneReflectionSentence(line)).filter(Boolean);
}

/** Saved "Your role models" lines. Missing on profiles that have not done this coaching. */
export function readRoleModelReflectionLines(profileData) {
  const lines = profileData?.roleModelReflection?.lines;
  if (!Array.isArray(lines)) return [];
  return lines.map((line) => standaloneReflectionSentence(line)).filter(Boolean);
}

/** Saved "What slows you down" lines. Missing on profiles that have not done this coaching. */
export function readSlowdownReflectionLines(profileData) {
  const lines = profileData?.slowdownReflection?.lines;
  if (!Array.isArray(lines)) return [];
  return lines.map((line) => standaloneReflectionSentence(line)).filter(Boolean);
}

/**
 * Saved lines for a PuzzleYOU-only coaching.
 * Returns null for identity coachings, which store a single answer string.
 */
export function readAiCoachingResultLines(coaching, profileData) {
  if (!coaching) return null;
  if (coaching.kind === AI_COACHING_KIND.DESIRED_WORK) return readDesiredWorkReflectionLines(profileData);
  if (coaching.kind === AI_COACHING_KIND.VALUES) return readValuesReflectionLines(profileData);
  if (coaching.kind === AI_COACHING_KIND.LEARNING) return readLearningReflectionLines(profileData);
  if (coaching.kind === AI_COACHING_KIND.FUTURE_LIFE) return readFutureLifeReflectionLines(profileData);
  if (coaching.kind === AI_COACHING_KIND.ROLE_MODELS) return readRoleModelReflectionLines(profileData);
  if (coaching.kind === AI_COACHING_KIND.SLOWDOWN) return readSlowdownReflectionLines(profileData);
  return null;
}
