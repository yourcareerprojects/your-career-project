/** Manual profile fill: optional CV → seniority → profile path → desired work → strengths → industries → tasks → skills → learning goals. */
const MANUAL_FILL_REVIEW_STEPS = {
  OPTIONAL_CV: 1,
  SENIORITY: 5,
  DESIRED_WORK_COACHING: 14,
  PROFILE_PATH: 17,
  STRENGTHS: 15,
  DOMAINS: 16,
  TASKS_RESPONSIBILITIES: 12,
  SKILLS_SELECTION: 11,
  SKILLS_TO_LEARN: 13,
};

/** Earlier setups stored these coaching steps. Restore jumps them to tasks. */
const RETIRED_MANUAL_FILL_STEPS = [6, 7, 8, 9, 10];

const MANUAL_FILL_STEP_ORDER = [
  MANUAL_FILL_REVIEW_STEPS.OPTIONAL_CV,
  MANUAL_FILL_REVIEW_STEPS.SENIORITY,
  MANUAL_FILL_REVIEW_STEPS.PROFILE_PATH,
  MANUAL_FILL_REVIEW_STEPS.DESIRED_WORK_COACHING,
  MANUAL_FILL_REVIEW_STEPS.STRENGTHS,
  MANUAL_FILL_REVIEW_STEPS.DOMAINS,
  MANUAL_FILL_REVIEW_STEPS.TASKS_RESPONSIBILITIES,
  MANUAL_FILL_REVIEW_STEPS.SKILLS_SELECTION,
  MANUAL_FILL_REVIEW_STEPS.SKILLS_TO_LEARN,
];

const MANUAL_FILL_STEP_COUNT = MANUAL_FILL_STEP_ORDER.length;

function manualFillProgressIndex(reviewStep) {
  const idx = MANUAL_FILL_STEP_ORDER.indexOf(reviewStep);
  return idx >= 0 ? idx + 1 : 1;
}

function nextManualFillStep(reviewStep) {
  const idx = MANUAL_FILL_STEP_ORDER.indexOf(reviewStep);
  if (idx < 0 || idx >= MANUAL_FILL_STEP_ORDER.length - 1) return null;
  return MANUAL_FILL_STEP_ORDER[idx + 1];
}

function prevManualFillStep(reviewStep) {
  const idx = MANUAL_FILL_STEP_ORDER.indexOf(reviewStep);
  if (idx <= 0) return null;
  return MANUAL_FILL_STEP_ORDER[idx - 1];
}

function isManualFillFirstStep(reviewStep) {
  return reviewStep === MANUAL_FILL_STEP_ORDER[0];
}

function isManualFillLastStep(reviewStep) {
  return reviewStep === MANUAL_FILL_STEP_ORDER[MANUAL_FILL_STEP_ORDER.length - 1];
}

module.exports = {
  MANUAL_FILL_REVIEW_STEPS,
  RETIRED_MANUAL_FILL_STEPS,
  MANUAL_FILL_STEP_ORDER,
  MANUAL_FILL_STEP_COUNT,
  manualFillProgressIndex,
  nextManualFillStep,
  prevManualFillStep,
  isManualFillFirstStep,
  isManualFillLastStep,
};
