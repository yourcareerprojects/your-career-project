/**
 * User-level Cool saves from PuzzlePATH.
 * Roles, study programs, apprenticeships, and school forms share one list.
 * A role that is already in the current simulation ranking also becomes Cool there.
 */

const CareerPath = require('../../models/CareerPath');
const User = require('../../models/User');
const { PUZZLE_JOB_OVERVIEW_LIMIT } = require('../../../constants/puzzleJobOverview');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
const { catalogSnapshotForEndpoint } = require('./catalogItemService');
const {
  areBothSimulationRankingsComplete,
  getEvaluationFlow,
  listEvaluationFlowRoles,
} = require('../../utils/evaluationFlowRoles');

const SAVE_ENTITY_TYPES = ['role', 'studyProgram', 'apprenticeship', 'schoolform'];
const CATALOG_OVERVIEW_TYPES = ['studyProgram', 'apprenticeship', 'schoolform'];
const FLOW_CATEGORIES = ['nextSteps', 'outsideTheBox'];

function isKeepEvaluation(value) {
  const key = String(value || '').trim().toLowerCase();
  return key === 'keep' || key === 'cool';
}

function normalizeRankingEvaluation(value) {
  const key = String(value || '').trim().toLowerCase();
  if (key === 'cool' || key === 'keep') return 'keep';
  if (key === 'skip' || key === 'dislike') return key;
  return null;
}

function roleEscoId(role) {
  if (!role || typeof role !== 'object') return '';
  return String(role.escoId || role.step?.escoId || '').trim();
}

function matchesEsco(role, escoKey) {
  const id = roleEscoId(role);
  return Boolean(id) && id.toLowerCase() === escoKey;
}

/**
 * Cool sets keep. Turning Cool off clears a keep and leaves Don't know / Uncool alone.
 * @param {unknown} current
 * @param {'keep'|null} requested
 */
function nextEvaluation(current, requested) {
  if (requested === 'keep') return 'keep';
  if (isKeepEvaluation(current)) return null;
  return current === undefined ? null : current;
}

function overviewKey(entityType, entityId) {
  const id = entityType === 'role'
    ? String(entityId || '').trim().toLowerCase()
    : String(entityId || '').trim();
  return `${entityType}:${id}`;
}

function hasOverviewEvaluation(value) {
  return String(value ?? '').trim() !== '';
}

/**
 * Items shown in one PuzzleJOB overview.
 * Catalog saves and manually added roles appear on every overview.
 * Ranked simulation roles count only once that run's overview is open,
 * and a role that is also saved still counts once.
 * A role taken off that overview keeps its rating and does not count.
 * @param {object[]|null|undefined} saves
 * @param {object|null|undefined} flow
 * @param {boolean} includeRanked
 * @returns {Set<string>}
 */
function overviewKeys(saves, flow, includeRanked) {
  const keys = new Set();
  if (includeRanked && flow) {
    for (const role of listEvaluationFlowRoles(flow)) {
      const escoId = roleEscoId(role);
      const evaluation = role?.userEvaluation ?? role?.step?.userEvaluation;
      if (!escoId || !hasOverviewEvaluation(evaluation)) continue;
      if (role?.removedFromOverview === true) continue;
      keys.add(overviewKey('role', escoId));
    }
  }
  for (const row of saves || []) {
    if (!row?.entityType || !row.entityId) continue;
    if (CATALOG_OVERVIEW_TYPES.includes(row.entityType)) {
      keys.add(overviewKey(row.entityType, row.entityId));
    } else if (row.entityType === 'role' && row.origin === 'manual') {
      keys.add(overviewKey('role', row.entityId));
    }
  }
  return keys;
}

function overviewFlows(user) {
  const flows = [];
  const last = getEvaluationFlow(user?.lastSimulationResult);
  if (last) flows.push(last);
  const saved = Array.isArray(user?.simulationResults) ? user.simulationResults : [];
  for (const sim of saved) {
    if (sim?.status && sim.status !== 'active') continue;
    const flow = getEvaluationFlow(sim);
    if (flow) flows.push(flow);
  }
  return flows;
}

/**
 * One key set per overview this person can open.
 * The first set is the overview with no completed simulation.
 * @param {object|null|undefined} user
 * @returns {Set<string>[]}
 */
function overviewKeySets(user) {
  const saves = Array.isArray(user?.puzzleJobSaves) ? user.puzzleJobSaves : [];
  const sets = [overviewKeys(saves, null, false)];
  for (const flow of overviewFlows(user)) {
    if (!areBothSimulationRankingsComplete(flow)) continue;
    sets.push(overviewKeys(saves, flow, true));
  }
  return sets;
}

/** Largest overview this person can open. */
function maxPuzzleJobOverviewCount(user) {
  return overviewKeySets(user).reduce((max, keys) => Math.max(max, keys.size), 0);
}

/**
 * A shared item (catalog save or manual role) lands on every overview.
 * Block it when an overview that does not already show it is at the limit.
 * A plain role save does not add a card of its own.
 * @param {object} user
 * @param {{ entityType: string, entityId: string, shared: boolean }} item
 */
function assertOverviewHasRoom(user, item) {
  if (!item.shared) return;
  const key = overviewKey(item.entityType, item.entityId);
  const full = overviewKeySets(user).some((keys) => (
    !keys.has(key) && keys.size >= PUZZLE_JOB_OVERVIEW_LIMIT
  ));
  if (!full) return;
  const err = new Error(
    `Your overview already has ${PUZZLE_JOB_OVERVIEW_LIMIT} items.`
  );
  err.status = 409;
  err.code = 'OVERVIEW_LIMIT';
  throw err;
}

/**
 * Ranking writes keep a Cool mark that was only created by ranking.
 * An add from search, the puzzle, or the add dialog clears that flag.
 * @param {object|null} existing
 * @param {object} input
 * @returns {boolean}
 */
function nextFromRanking(existing, input) {
  if (input.fromRanking === false) return false;
  if (input.fromRanking === true) {
    if (existing && existing.fromRanking !== true) return false;
    return true;
  }
  return existing?.fromRanking === true;
}

/**
 * Role proposals start when Cool is added outside the ranking.
 * @param {object|null} existing
 * @param {object} input
 * @returns {boolean}
 */
function saveStartsExploration(existing, input) {
  if (input.fromRanking === true) return false;
  if (input.fromRanking === false) return true;
  return existing?.fromRanking !== true;
}

function sameIdentity(row, entityType, entityId) {
  if (!row || row.entityType !== entityType) return false;
  const left = String(row.entityId || '').trim();
  const right = String(entityId || '').trim();
  if (entityType === 'role') return left.toLowerCase() === right.toLowerCase();
  return left === right;
}

function titleFromUnknown(title) {
  if (typeof title === 'string') {
    const text = title.trim();
    return { en: text, de: null };
  }
  if (title && typeof title === 'object') {
    const en = typeof title.en === 'string' ? title.en.trim() : '';
    const de = typeof title.de === 'string' ? title.de.trim() : '';
    return { en: en || de, de: de || null };
  }
  return { en: '', de: null };
}

function publicSave(row) {
  const title = titleFromUnknown(row?.title);
  return {
    entityType: row.entityType,
    entityId: row.entityId,
    careerPathId: row.careerPathId || null,
    title,
    category: row.category || '',
    degreeLevel: row.degreeLevel || null,
    userEvaluation: normalizeRankingEvaluation(row.userEvaluation) || 'keep',
    savedAt: row.savedAt || null,
    ...(row.origin === 'manual' ? { origin: 'manual' } : {}),
  };
}

function mapEvaluationList(list, escoKey, requested, state) {
  if (!Array.isArray(list)) return list;
  return list.map((item) => {
    if (!item || typeof item !== 'object') return item;
    const step = item.step && typeof item.step === 'object' ? item.step : null;
    const hit = matchesEsco(item, escoKey) || (step && matchesEsco(step, escoKey));
    if (!hit) return item;
    state.found = true;
    const current = item.userEvaluation ?? step?.userEvaluation;
    const next = nextEvaluation(current, requested);
    if (next === current) return item;
    state.changed = true;
    if (step) {
      return {
        ...item,
        userEvaluation: next,
        step: { ...step, userEvaluation: next },
      };
    }
    return { ...item, userEvaluation: next };
  });
}

/**
 * Set or clear Cool on roles already in an evaluation flow.
 * Does not insert a role that the simulation never suggested.
 * @param {object|null|undefined} flow
 * @param {string} escoId
 * @param {'keep'|null} evaluation
 * @returns {{ flow: object|null|undefined, matched: boolean, changed: boolean }}
 */
function applyEscoEvaluation(flow, escoId, evaluation) {
  if (!flow || typeof flow !== 'object') {
    return { flow, matched: false, changed: false };
  }
  const escoKey = String(escoId || '').trim().toLowerCase();
  if (!escoKey) return { flow, matched: false, changed: false };
  const requested = evaluation === 'keep' ? 'keep' : null;
  const state = { found: false, changed: false };
  const next = { ...flow };
  if (Array.isArray(flow.roles)) {
    next.roles = mapEvaluationList(flow.roles, escoKey, requested, state);
  }
  for (const category of FLOW_CATEGORIES) {
    if (Array.isArray(flow[category])) {
      next[category] = mapEvaluationList(flow[category], escoKey, requested, state);
    }
  }
  if (flow.ranked && typeof flow.ranked === 'object') {
    next.ranked = { ...flow.ranked };
    for (const category of FLOW_CATEGORIES) {
      if (Array.isArray(flow.ranked[category])) {
        next.ranked[category] = mapEvaluationList(flow.ranked[category], escoKey, requested, state);
      }
    }
  }
  return {
    flow: state.changed ? next : flow,
    matched: state.found,
    changed: state.changed,
  };
}

function mapOverviewRemoval(list, escoKey, state) {
  if (!Array.isArray(list)) return list;
  return list.map((item) => {
    if (!item || typeof item !== 'object') return item;
    const step = item.step && typeof item.step === 'object' ? item.step : null;
    const hit = matchesEsco(item, escoKey) || (step && matchesEsco(step, escoKey));
    if (!hit) return item;
    const hidden = item.removedFromOverview === true || step?.removedFromOverview === true;
    if (!hidden) return item;
    state.changed = true;
    const next = { ...item, removedFromOverview: false };
    if (step) next.step = { ...step, removedFromOverview: false };
    return next;
  });
}

/**
 * Adding a role again puts it back on every overview that had hidden it.
 * @param {object|null|undefined} flow
 * @param {string} escoId
 * @returns {object|null|undefined}
 */
function clearRemovedFromOverview(flow, escoId) {
  if (!flow || typeof flow !== 'object') return flow;
  const escoKey = String(escoId || '').trim().toLowerCase();
  if (!escoKey) return flow;
  const state = { changed: false };
  const next = { ...flow };
  if (Array.isArray(flow.roles)) {
    next.roles = mapOverviewRemoval(flow.roles, escoKey, state);
  }
  for (const category of FLOW_CATEGORIES) {
    if (Array.isArray(flow[category])) {
      next[category] = mapOverviewRemoval(flow[category], escoKey, state);
    }
  }
  if (flow.ranked && typeof flow.ranked === 'object') {
    next.ranked = { ...flow.ranked };
    for (const category of FLOW_CATEGORIES) {
      if (Array.isArray(flow.ranked[category])) {
        next.ranked[category] = mapOverviewRemoval(flow.ranked[category], escoKey, state);
      }
    }
  }
  return state.changed ? next : flow;
}

function restoreRoleOnStoredOverviews(user, escoId) {
  const lastResults = user.lastSimulationResult?.results;
  if (lastResults?.evaluationFlow) {
    const nextFlow = clearRemovedFromOverview(lastResults.evaluationFlow, escoId);
    if (nextFlow !== lastResults.evaluationFlow) {
      lastResults.evaluationFlow = nextFlow;
      user.markModified('lastSimulationResult');
    }
  }
  if (!Array.isArray(user.simulationResults)) return;
  for (const sim of user.simulationResults) {
    if (!sim || (sim.status && sim.status !== 'active')) continue;
    if (!sim.results?.evaluationFlow) continue;
    const nextFlow = clearRemovedFromOverview(sim.results.evaluationFlow, escoId);
    if (nextFlow === sim.results.evaluationFlow) continue;
    sim.results.evaluationFlow = nextFlow;
    user.markModified('simulationResults');
  }
}

function rankingRoleSaves(user, omitEscoKeys) {
  const omit = omitEscoKeys || new Set();
  const flows = [];
  const last = getEvaluationFlow(user?.lastSimulationResult);
  if (last) flows.push(last);
  const saved = Array.isArray(user?.simulationResults) ? user.simulationResults : [];
  for (const sim of saved) {
    if (sim?.status && sim.status !== 'active') continue;
    const flow = getEvaluationFlow(sim);
    if (flow) flows.push(flow);
  }

  const out = [];
  const seen = new Set();
  for (const flow of flows) {
    for (const role of listEvaluationFlowRoles(flow)) {
      if (!isKeepEvaluation(role?.userEvaluation)) continue;
      const escoId = roleEscoId(role);
      if (!escoId) continue;
      const key = escoId.toLowerCase();
      if (seen.has(key) || omit.has(key)) continue;
      seen.add(key);
      const careerPathId = role.careerPathId || role.step?.careerPathId || null;
      out.push({
        entityType: 'role',
        entityId: escoId,
        careerPathId: careerPathId ? String(careerPathId) : null,
        title: titleFromUnknown(role.title || role.step?.title),
        category: 'occupation',
        degreeLevel: null,
        savedAt: null,
      });
    }
  }
  return out;
}

function presentSaves(user, options = {}) {
  const omit = new Set(
    (options.omitRankingEscoIds || [])
      .map((id) => String(id || '').trim().toLowerCase())
      .filter(Boolean)
  );
  const persisted = (Array.isArray(user?.puzzleJobSaves) ? user.puzzleJobSaves : [])
    .map(publicSave);
  const seenRoles = new Set(
    persisted
      .filter((row) => row.entityType === 'role')
      .map((row) => String(row.entityId || '').toLowerCase())
  );
  const merged = [...persisted];
  for (const row of rankingRoleSaves(user, omit)) {
    if (seenRoles.has(String(row.entityId || '').toLowerCase())) continue;
    merged.push(row);
  }
  return merged;
}

async function requireCatalogItem(entityType, entityId) {
  const snapshot = await catalogSnapshotForEndpoint({ entityType, entityId });
  if (entityType !== 'role') {
    return {
      snapshot,
      canonicalId: entityId,
      careerPathId: null,
    };
  }
  const doc = await CareerPath.findOne(mergeSimulationPoolFilter({ escoId: entityId }))
    .select('escoId')
    .lean();
  if (!doc?.escoId) {
    const err = new Error(`No role exists for id "${entityId}"`);
    err.status = 400;
    throw err;
  }
  return {
    snapshot,
    canonicalId: doc.escoId,
    careerPathId: String(doc._id),
  };
}

/**
 * Keep every simulation that already contains the role in step with the save.
 * A role that is not in a simulation is not added to its ranking.
 * The returned flow is the run on screen when `simulationId` is set, otherwise the latest run.
 * @param {import('mongoose').Document} user
 * @param {string} escoId
 * @param {'keep'|null} evaluation
 * @param {string} simulationId
 */
function syncRoleRanking(user, escoId, evaluation, simulationId) {
  const result = {
    matched: false,
    evaluationFlow: null,
    simulationId: null,
    patchedLast: false,
    patchedSavedId: null,
  };
  const requested = evaluation === 'keep' ? 'keep' : null;

  const remember = (applied, { savedId = null, lastId = null } = {}) => {
    if (!applied.matched) return;
    result.matched = true;
    if (!applied.changed) return null;
    const prefer = Boolean(simulationId)
      ? savedId === simulationId
      : Boolean(lastId);
    if (prefer || !result.evaluationFlow) {
      result.evaluationFlow = applied.flow;
      result.simulationId = savedId || lastId;
    }
    return applied.flow;
  };

  const lastResults = user.lastSimulationResult?.results;
  if (lastResults?.evaluationFlow) {
    const applied = applyEscoEvaluation(lastResults.evaluationFlow, escoId, requested);
    const nextFlow = remember(applied, {
      lastId: lastResults.simulationId ? String(lastResults.simulationId) : null,
    });
    if (nextFlow) {
      lastResults.evaluationFlow = nextFlow;
      user.markModified('lastSimulationResult');
      result.patchedLast = true;
    }
  }

  if (Array.isArray(user.simulationResults)) {
    for (const sim of user.simulationResults) {
      if (!sim || (sim.status && sim.status !== 'active')) continue;
      if (!sim.results?.evaluationFlow) continue;
      const savedId = sim.id ? String(sim.id) : '';
      const applied = applyEscoEvaluation(sim.results.evaluationFlow, escoId, requested);
      const nextFlow = remember(applied, { savedId });
      if (!nextFlow) continue;
      sim.results.evaluationFlow = nextFlow;
      user.markModified('simulationResults');
      if (!simulationId || savedId === simulationId) {
        result.patchedSavedId = savedId || null;
      }
    }
  }

  return result.matched ? result : null;
}

async function listSaves(userId) {
  const user = await User.findById(userId)
    .select('puzzleJobSaves lastSimulationResult simulationResults')
    .lean();
  if (!user) return [];
  return presentSaves(user);
}

/**
 * @param {string} userId
 * @param {{
 *   entityType: string,
 *   entityId: string,
 *   saved: boolean,
 *   userEvaluation?: 'keep'|'skip'|'dislike',
 *   simulationId?: string,
 *   syncRanking?: boolean,
 *   fromRanking?: boolean,
 * }} input
 */
async function setSave(userId, input = {}) {
  const entityType = String(input.entityType || '').trim();
  const entityId = String(input.entityId || '').trim();
  const saved = Boolean(input.saved);
  const requestedEvaluation = normalizeRankingEvaluation(input.userEvaluation);
  const syncRanking = input.syncRanking !== false;
  const simulationId = String(input.simulationId || '').trim();

  if (!SAVE_ENTITY_TYPES.includes(entityType) || !entityId) {
    const err = new Error('entityType and entityId are required');
    err.status = 400;
    throw err;
  }

  const user = await User.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  if (!Array.isArray(user.puzzleJobSaves)) user.puzzleJobSaves = [];

  const index = user.puzzleJobSaves.findIndex((row) => sameIdentity(row, entityType, entityId));
  const existing = index >= 0 ? user.puzzleJobSaves[index] : null;
  let canonicalId = entityId;

  const placeInRanking = saved || (
    entityType !== 'role' && requestedEvaluation && requestedEvaluation !== 'keep'
  );
  if (placeInRanking) {
    const item = await requireCatalogItem(entityType, entityId);
    canonicalId = item.canonicalId;
    const shared = entityType !== 'role'
      || input.origin === 'manual'
      || existing?.origin === 'manual';
    assertOverviewHasRoom(user, { entityType, entityId: canonicalId, shared });
    const row = {
      entityType,
      entityId: canonicalId,
      careerPathId: item.careerPathId,
      title: item.snapshot.title,
      category: item.snapshot.category,
      degreeLevel: item.snapshot.degreeLevel,
      userEvaluation: requestedEvaluation || 'keep',
      savedAt: new Date(),
    };
    if (input.origin === 'manual' || existing?.origin === 'manual') row.origin = 'manual';
    if (nextFromRanking(existing, input)) row.fromRanking = true;
    if (index >= 0) user.puzzleJobSaves.set(index, row);
    else user.puzzleJobSaves.push(row);
  } else if (index >= 0) {
    user.puzzleJobSaves.splice(index, 1);
  }

  let rankingSync = null;
  if (syncRanking && entityType === 'role') {
    rankingSync = syncRoleRanking(
      user,
      canonicalId,
      saved ? 'keep' : null,
      simulationId
    );
  }
  if (saved && entityType === 'role') {
    restoreRoleOnStoredOverviews(user, canonicalId);
  }

  user.markModified('puzzleJobSaves');
  await user.save();

  return {
    saves: presentSaves(user.toObject(), {
      omitRankingEscoIds: !saved && entityType === 'role' ? [canonicalId] : [],
    }),
    rankingSync,
    scheduleExploration: saveStartsExploration(existing, input),
  };
}

module.exports = {
  SAVE_ENTITY_TYPES,
  applyEscoEvaluation,
  listSaves,
  maxPuzzleJobOverviewCount,
  presentSaves,
  saveStartsExploration,
  setSave,
};
