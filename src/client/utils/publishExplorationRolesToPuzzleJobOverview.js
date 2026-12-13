/**
 * Put rated discovery roles on the PuzzleJOB overview.
 * origin "manual" shows the card on every overview, including when that
 * occupation is not already in the open simulation ranking.
 * syncRanking stays false so Skip / Dislike are not rewritten to Cool.
 */

import {
  putPuzzleJobSave,
  stagePuzzleJobSaves,
  writePuzzleJobSaves,
} from '../hooks/useCareerPuzzleQueries';

const OVERVIEW_EVALUATIONS = new Set(['keep', 'skip', 'dislike']);

/**
 * @param {object|null|undefined} role
 * @returns {string}
 */
function roleEscoId(role) {
  return String(role?.escoId || role?.step?.escoId || '').trim();
}

/**
 * @param {object[]|null|undefined} roles
 * @returns {object[]}
 */
export function explorationRolesToOverviewSaves(roles) {
  const seen = new Set();
  const saves = [];
  for (const role of roles || []) {
    if (!role || role.userEvaluation == null) continue;
    const evaluation = String(role.userEvaluation).trim().toLowerCase();
    if (!OVERVIEW_EVALUATIONS.has(evaluation)) continue;
    const escoId = roleEscoId(role);
    if (!escoId) continue;
    const key = escoId.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    saves.push({
      entityType: 'role',
      entityId: escoId,
      saved: true,
      userEvaluation: evaluation,
      origin: 'manual',
      syncRanking: false,
      fromRanking: true,
      title: role.title || null,
      careerPathId: role.careerPathId || role.step?.careerPathId || null,
      category: 'occupation',
    });
  }
  return saves;
}

/**
 * @param {object[]|null|undefined} roles — rated exploration roles
 * @returns {Promise<{ count: number, failed: number }>}
 */
export async function publishExplorationRolesToPuzzleJobOverview(roles) {
  const payloads = explorationRolesToOverviewSaves(roles);
  stagePuzzleJobSaves(payloads);
  let count = 0;
  let failed = 0;
  let latestSaves = null;

  for (const payload of payloads) {
    try {
      const result = await putPuzzleJobSave(payload);
      count += 1;
      if (Array.isArray(result?.saves)) latestSaves = result.saves;
    } catch (err) {
      failed += 1;
      console.warn('Failed to add discovery role to the PuzzleJOB overview:', err);
    }
  }

  if (latestSaves) writePuzzleJobSaves(latestSaves);
  return { count, failed };
}
