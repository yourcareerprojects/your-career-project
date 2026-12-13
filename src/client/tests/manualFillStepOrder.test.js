const {
  isManualFillFirstStep,
  isManualFillLastStep,
  MANUAL_FILL_REVIEW_STEPS,
  MANUAL_FILL_STEP_COUNT,
  manualFillProgressIndex,
  nextManualFillStep,
  prevManualFillStep,
} = require('../utils/manualFillStepOrder');

describe('manualFillStepOrder', () => {
  it('starts with optional CV and includes nine manual steps', () => {
    expect(MANUAL_FILL_STEP_COUNT).toBe(9);
    expect(MANUAL_FILL_REVIEW_STEPS.OPTIONAL_CV).toBe(1);
    expect(manualFillProgressIndex(1)).toBe(1);
    expect(manualFillProgressIndex(5)).toBe(2);
    expect(manualFillProgressIndex(17)).toBe(3);
    expect(manualFillProgressIndex(14)).toBe(4);
    expect(manualFillProgressIndex(15)).toBe(5);
    expect(manualFillProgressIndex(16)).toBe(6);
    expect(manualFillProgressIndex(12)).toBe(7);
    expect(manualFillProgressIndex(11)).toBe(8);
    expect(manualFillProgressIndex(13)).toBe(9);
  });

  it('navigates forward and backward through manual steps', () => {
    expect(nextManualFillStep(1)).toBe(5);
    expect(nextManualFillStep(5)).toBe(17);
    expect(nextManualFillStep(17)).toBe(14);
    expect(nextManualFillStep(14)).toBe(15);
    expect(nextManualFillStep(15)).toBe(16);
    expect(nextManualFillStep(16)).toBe(12);
    expect(nextManualFillStep(12)).toBe(11);
    expect(nextManualFillStep(11)).toBe(13);
    expect(nextManualFillStep(13)).toBeNull();

    expect(prevManualFillStep(13)).toBe(11);
    expect(prevManualFillStep(11)).toBe(12);
    expect(prevManualFillStep(12)).toBe(16);
    expect(prevManualFillStep(16)).toBe(15);
    expect(prevManualFillStep(15)).toBe(14);
    expect(prevManualFillStep(14)).toBe(17);
    expect(prevManualFillStep(17)).toBe(5);
    expect(prevManualFillStep(5)).toBe(1);
    expect(prevManualFillStep(1)).toBeNull();
  });

  it('identifies first and last manual steps', () => {
    expect(isManualFillFirstStep(1)).toBe(true);
    expect(isManualFillFirstStep(5)).toBe(false);
    expect(isManualFillLastStep(4)).toBe(false);
    expect(isManualFillLastStep(13)).toBe(true);
    expect(isManualFillLastStep(3)).toBe(false);
  });

  it('exposes dedicated review steps for desired work, strengths, industries, tasks, and skill selection', () => {
    expect(MANUAL_FILL_REVIEW_STEPS.DESIRED_WORK_COACHING).toBe(14);
    expect(MANUAL_FILL_REVIEW_STEPS.PROFILE_PATH).toBe(17);
    expect(MANUAL_FILL_REVIEW_STEPS.STRENGTHS).toBe(15);
    expect(MANUAL_FILL_REVIEW_STEPS.DOMAINS).toBe(16);
    expect(MANUAL_FILL_REVIEW_STEPS.TASKS_RESPONSIBILITIES).toBe(12);
    expect(MANUAL_FILL_REVIEW_STEPS.SKILLS_SELECTION).toBe(11);
    expect(MANUAL_FILL_REVIEW_STEPS.SKILLS_TO_LEARN).toBe(13);
  });
});
