/**
 * Single owner for merging exploration rankings into the last simulation evaluationFlow.
 * Load → merge → session → flush PUT → invalidate (mark-seen stays with the caller).
 */

import {
  loadSimulationFromStorage,
  saveSimulationToStorage,
} from './simulationPersistence';
import {
  normalizeEvaluationFlow,
  toPersistedSimulationResults,
  withMaterializedEvaluationFlow,
} from './evaluationFlowModel';
import {
  schedulePersistLastSimulationProgress,
  flushPersistLastSimulationProgress,
} from './persistLastSimulationProgress';
import {
  mergeExplorationRolesIntoSimulationResults,
  resolveExplorationRolesForMerge,
} from './explorationRoleEvaluation';
import { publishExplorationRolesToPuzzleJobOverview } from './publishExplorationRolesToPuzzleJobOverview';
import {
  areBothSimulationRankingsComplete,
  ensureEvaluationFlow,
} from './simulationRoleRanking';
import { getProfileApiLangQuery } from './profileApiLangQuery';
import {
  invalidateLastSimulationQuery,
  invalidateSavedSimulationsListQuery,
} from '../hooks/useProfileQueries';

/**
 * @param {object} results
 * @returns {object}
 */
function withEnsuredEvaluationFlow(results) {
  if (!results || typeof results !== 'object') return results;
  const withFlow = results.evaluationFlow
    ? results
    : { ...results, evaluationFlow: ensureEvaluationFlow(results) };
  return withMaterializedEvaluationFlow(withFlow);
}

/**
 * Clear wizardPaused so merged rankings are not hidden behind a paused prompt.
 * @param {object} results
 * @returns {object}
 */
export function clearWizardPausedOnResults(results) {
  if (!results?.evaluationFlow?.wizardPaused) return results;
  return {
    ...results,
    evaluationFlow: { ...results.evaluationFlow, wizardPaused: false },
  };
}

/**
 * Newest saved run that already has a ranking the PuzzleJOB overview can show.
 * @returns {Promise<{ results: object, metadata: object, savedSimulation: object } | null>}
 */
async function loadNewestSavedSimulationForExplorationMerge() {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token) return null;

  try {
    const res = await fetch(`/api/profile/simulation/saved?${getProfileApiLangQuery()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) return null;
    const list = Array.isArray(data.savedSimulations) ? data.savedSimulations : [];
    const withFlow = list.filter((sim) => sim?.results?.evaluationFlow && sim.status !== 'deleted');
    const complete = withFlow.filter((sim) =>
      areBothSimulationRankingsComplete(sim.results.evaluationFlow)
    );
    const chosen = complete[0] || withFlow[0] || null;
    if (!chosen?.results) return null;
    const results = withEnsuredEvaluationFlow(chosen.results);
    if (!results?.evaluationFlow) return null;
    return {
      results,
      metadata: {
        simulationDate: chosen.timestamp || new Date(),
        profileCompletion: chosen.profileCompletion,
      },
      savedSimulation: chosen,
    };
  } catch {
    return null;
  }
}

/**
 * Write the merged ranking onto a saved simulation so the overview survives refresh.
 * @param {object} savedSimulation
 * @param {object} results
 * @returns {Promise<boolean>}
 */
async function persistSavedSimulationResults(savedSimulation, results) {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token || !savedSimulation?.id || !results) return false;

  try {
    const res = await fetch(
      `/api/profile/simulation-results/${encodeURIComponent(savedSimulation.id)}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...savedSimulation,
          results: toPersistedSimulationResults(results),
        }),
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      console.warn(
        'Failed to persist discovery roles onto the saved simulation:',
        data.error || data.message || res.status
      );
      return false;
    }
    invalidateSavedSimulationsListQuery();
    return true;
  } catch (err) {
    console.warn('Failed to persist discovery roles onto the saved simulation:', err);
    return false;
  }
}

/**
 * Load last simulation results for exploration merge (session first, then server).
 * Falls back to the newest saved simulation when the unsaved last run is gone.
 * @returns {Promise<{
 *   results: object,
 *   metadata: object,
 *   fromSession: boolean,
 *   savedSimulation?: object|null,
 * } | null>}
 */
export async function loadSimulationResultsForExplorationMerge() {
  const stored = loadSimulationFromStorage();
  if (stored?.results) {
    const results = withEnsuredEvaluationFlow(stored.results);
    if (results?.evaluationFlow) {
      return {
        results,
        metadata: stored.metadata || {},
        fromSession: true,
      };
    }
  }

  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    try {
      const res = await fetch(`/api/profile/simulation/last?${getProfileApiLangQuery()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.results) {
        const results = withEnsuredEvaluationFlow(data.results);
        if (results?.evaluationFlow) {
          return {
            results,
            metadata: {
              simulationDate: data.date || new Date(),
              profileCompletion: undefined,
            },
            fromSession: false,
            savedSimulation: null,
          };
        }
      }
    } catch {
      // Fall through to a saved simulation when the last-run request fails.
    }
  }

  const saved = await loadNewestSavedSimulationForExplorationMerge();
  if (!saved?.results?.evaluationFlow) return null;
  return {
    ...saved,
    fromSession: false,
  };
}

/**
 * @param {object} opts
 * @param {string} [opts.sessionId]
 * @param {object[]} [opts.roles]
 * @param {object[]} [opts.rankedRows]
 * @param {object} [opts.results] — live in-memory results (preferred over load)
 * @param {object} [opts.storageMetadata] — { simulationDate, profileCompletion }
 * @param {object|null} [opts.savedSimulation] — open saved run; persist the merge onto it
 * @param {boolean} [opts.persistToServer=true]
 * @param {boolean} [opts.invalidate=true]
 * @param {boolean} [opts.publishOverview=true]
 * @returns {Promise<{
 *   ok: boolean,
 *   reason?: string,
 *   results?: object,
 *   previousResults?: object,
 *   unchanged?: boolean,
 *   metadata?: object,
 *   overviewSavedCount?: number,
 *   persistedSaved?: boolean,
 * }>}
 */
export async function applyExplorationRankingToLastSimulation(opts = {}) {
  const {
    sessionId = null,
    roles = null,
    rankedRows = null,
    results: providedResults = null,
    storageMetadata = null,
    savedSimulation: providedSavedSimulation = null,
    persistToServer = true,
    invalidate = true,
    publishOverview = true,
  } = opts;

  const rolesForMerge = resolveExplorationRolesForMerge(roles, rankedRows);
  if (!rolesForMerge.length) {
    return { ok: false, reason: 'no-roles' };
  }

  const publishOverviewSaves = async () => {
    if (!publishOverview) return { count: 0, failed: 0 };
    try {
      const published = await publishExplorationRolesToPuzzleJobOverview(rolesForMerge);
      return {
        count: Number(published?.count) || 0,
        failed: Number(published?.failed) || 0,
      };
    } catch (err) {
      console.warn('Failed to add discovery roles to the PuzzleJOB overview:', err);
      return { count: 0, failed: rolesForMerge.length };
    }
  };

  let previousResults = providedResults;
  let metadata = storageMetadata || {};
  let savedSimulation = providedSavedSimulation?.id ? providedSavedSimulation : null;

  if (!previousResults) {
    const loaded = await loadSimulationResultsForExplorationMerge();
    if (!loaded?.results?.evaluationFlow) {
      const published = await publishOverviewSaves();
      if (published.count > 0) {
        return {
          ok: true,
          overviewOnly: true,
          overviewSavedCount: published.count,
          results: null,
        };
      }
      return { ok: false, reason: 'no-evaluation-flow' };
    }
    previousResults = loaded.results;
    if (!savedSimulation && loaded.savedSimulation?.id) {
      savedSimulation = loaded.savedSimulation;
    }
    metadata = {
      simulationDate: loaded.metadata?.simulationDate || new Date(),
      profileCompletion: loaded.metadata?.profileCompletion,
      ...metadata,
    };
  } else {
    previousResults = withEnsuredEvaluationFlow(previousResults);
    if (!previousResults?.evaluationFlow) {
      const published = await publishOverviewSaves();
      if (published.count > 0) {
        return {
          ok: true,
          overviewOnly: true,
          overviewSavedCount: published.count,
          results: previousResults,
        };
      }
      return { ok: false, reason: 'no-evaluation-flow' };
    }
    metadata = {
      simulationDate: metadata.simulationDate || new Date(),
      profileCompletion: metadata.profileCompletion,
    };
  }

  const nextResults = mergeExplorationRolesIntoSimulationResults(
    previousResults,
    rolesForMerge,
    { sessionId }
  );

  if (nextResults === previousResults) {
    const published = await publishOverviewSaves();
    return {
      ok: true,
      unchanged: true,
      results: previousResults,
      previousResults,
      metadata,
      overviewSavedCount: published.count,
    };
  }

  let resultsToApply = clearWizardPausedOnResults(nextResults);
  if (resultsToApply?.evaluationFlow) {
    resultsToApply = {
      ...resultsToApply,
      evaluationFlow: normalizeEvaluationFlow(resultsToApply.evaluationFlow),
    };
  }

  if (!savedSimulation?.id) {
    try {
      saveSimulationToStorage(
        {
          results: resultsToApply,
          simulationDate: metadata.simulationDate || new Date(),
          profileCompletion: metadata.profileCompletion,
        },
        'modified'
      );
    } catch (err) {
      console.warn('Session persistence failed after exploration merge:', err);
    }
  }

  let persistedSaved = false;
  if (persistToServer && savedSimulation?.id) {
    persistedSaved = await persistSavedSimulationResults(savedSimulation, resultsToApply);
  } else if (persistToServer) {
    schedulePersistLastSimulationProgress(resultsToApply);
    await flushPersistLastSimulationProgress();
  }

  const published = await publishOverviewSaves();

  if (invalidate && !savedSimulation?.id) {
    invalidateLastSimulationQuery();
  }

  return {
    ok: true,
    unchanged: false,
    results: resultsToApply,
    previousResults,
    metadata,
    overviewSavedCount: Number(published?.count) || 0,
    persistedSaved,
  };
}
