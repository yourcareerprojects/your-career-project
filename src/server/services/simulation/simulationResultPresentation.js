/**
 * Fields the PuzzleJOB list never reads. Embeddings in particular make the
 * page slower as more roles are stored.
 */
const ALWAYS_OMIT = [
  'roleVectors',
  'hybrid_vector',
  'scoringDebug',
  'scoreBreakdown',
  'scoringWeights',
];

/**
 * Skill catalogs are loaded when a person opens a role. Ranked overview cards
 * only show the title, so these stay off the list payload.
 */
const RANKED_OVERVIEW_OMIT = [
  'requiredSkills',
  'optionalSkills',
  'requiredSkillUris',
  'skillModel',
  'skillDomains',
  'matchedSkills',
  'matchedInputs',
  'skillGaps',
  'recommendedActions',
  'progressionNotes',
  'altTitles',
  'hiddenTitles',
  'keyResponsibilities',
  'keyResponsibilitiesDe',
];

/**
 * A role already placed in Cool, don't know, or Uncool.
 * @param {object|null|undefined} step
 * @returns {boolean}
 */
function isRankedOverviewRole(step) {
  if (!step || typeof step !== 'object') return false;
  const value = step.userEvaluation;
  return value != null && String(value).trim() !== '';
}

/**
 * Copy a simulation role for the client. Ranked roles keep identity and title
 * fields; unevaluated roles keep skills for the rating card.
 * @param {object|null|undefined} step
 * @returns {object|null|undefined}
 */
function presentSimulationRoleForClient(step) {
  if (!step || typeof step !== 'object') return step;
  const next = { ...step };
  for (const key of ALWAYS_OMIT) delete next[key];
  if (!isRankedOverviewRole(step)) return next;
  for (const key of RANKED_OVERVIEW_OMIT) delete next[key];
  return next;
}

module.exports = {
  isRankedOverviewRole,
  presentSimulationRoleForClient,
};
