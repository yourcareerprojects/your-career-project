import { loadPreferredSimulationSnapshot } from './simulationPersistence';
import { areBothSimulationRankingsComplete } from './simulationRoleRanking';

/**
 * Identity Discover unlocks only after Next and Outside-the-Box rankings are both complete.
 * Session snapshot covers in-progress PuzzleJOB ranking that has not yet been refetched.
 *
 * @param {object | null | undefined} lastSimData — GET /simulation/last payload
 * @param {{ loadSessionSnapshot?: () => ({ results?: { evaluationFlow?: object } } | null) }} [options]
 * @returns {boolean}
 */
export function isIdentityExplorationUnlockedBySimulation(lastSimData, options = {}) {
  const queryFlow = lastSimData?.results?.evaluationFlow;
  if (areBothSimulationRankingsComplete(queryFlow)) return true;
  const loadSession = options.loadSessionSnapshot || loadPreferredSimulationSnapshot;
  try {
    const sessionFlow = loadSession()?.results?.evaluationFlow;
    return areBothSimulationRankingsComplete(sessionFlow);
  } catch {
    return false;
  }
}

const SELF_ADDED_CATALOG_TYPES = ['studyProgram', 'apprenticeship', 'schoolform'];

/**
 * A PuzzleJOB item the person placed there themselves.
 * Mirrors server `puzzleJobSaveUnlocksPostRankingAreas`.
 * Ranking-only Cool marks do not count.
 *
 * @param {object | null | undefined} row
 * @returns {boolean}
 */
export function puzzleJobSaveUnlocksPostRankingAreas(row) {
  if (!row?.entityType || String(row.entityId || '').trim() === '') return false;
  if (row.origin === 'manual') return true;
  return SELF_ADDED_CATALOG_TYPES.includes(row.entityType);
}

/**
 * True when PuzzleJOB already contains something the person added,
 * which opens the same areas as a finished simulation ranking.
 *
 * @param {object[] | null | undefined} saves
 * @returns {boolean}
 */
export function puzzleJobSavesUnlockPostRankingAreas(saves) {
  return (saves || []).some(puzzleJobSaveUnlocksPostRankingAreas);
}
