const SAVE_ENTITY_TYPES = ['role', 'studyProgram', 'apprenticeship', 'schoolform'];
const MANUAL_PROFILE_PIECE_KEY = 'profile.custom';

/** A step the user typed in as something they already completed. */
export function isManualProfileStep(source) {
  if (!source || typeof source !== 'object') return false;
  const pieceKey = source.pieceKey || source.piece?.key || source.key || '';
  return pieceKey === MANUAL_PROFILE_PIECE_KEY;
}

export function isCoolEvaluation(value) {
  const key = String(value || '').trim().toLowerCase();
  return key === 'keep' || key === 'cool';
}

export function puzzleSaveKey(entityType, entityId) {
  const id = entityType === 'role'
    ? String(entityId || '').trim().toLowerCase()
    : String(entityId || '').trim();
  return `${entityType}:${id}`;
}

/**
 * Identity of a path piece, path node, or catalog endpoint that can be marked Cool.
 * @param {object|null|undefined} source
 * @returns {{ entityType: string, entityId: string }|null}
 */
export function puzzleSaveTarget(source) {
  if (!source || typeof source !== 'object') return null;
  const piece = source.piece && typeof source.piece === 'object' ? source.piece : null;
  let entityType = source.entityType || piece?.entityType || null;
  let entityId = source.entityId || piece?.entityId || null;
  const escoId = source.escoId || piece?.escoId || null;
  if (!entityType && escoId) entityType = 'role';
  if ((!entityId || entityType === 'role') && escoId) entityId = entityId || escoId;
  if (!SAVE_ENTITY_TYPES.includes(entityType) || !entityId) return null;
  // Completed profile steps are entered by hand. Cool is for next-step picks.
  if (source.locked === true || source.source === 'profile') return null;
  if (isManualProfileStep(source) || isManualProfileStep(piece)) return null;
  return {
    entityType,
    entityId: String(entityId).trim(),
  };
}

/**
 * Path updates return a workspace without the Cool list. Keep the list the
 * screen already has so removing a piece does not clear Cool.
 * An explicit `saves` array on the incoming workspace wins.
 * @param {object|null|undefined} puzzle
 * @param {object[]|null|undefined} currentSaves
 * @param {object[]|null|undefined} storedSaves
 */
export function puzzleWorkspaceWithSaves(puzzle, currentSaves, storedSaves) {
  if (!puzzle || typeof puzzle !== 'object') return puzzle;
  if (Array.isArray(puzzle.saves)) return puzzle;
  const saves = Array.isArray(currentSaves)
    ? currentSaves
    : (Array.isArray(storedSaves) ? storedSaves : []);
  return { ...puzzle, saves };
}

export function isPuzzleItemSaved(saves, source) {
  const target = source?.entityType ? source : puzzleSaveTarget(source);
  if (!target) return false;
  const key = puzzleSaveKey(target.entityType, target.entityId);
  return (saves || []).some((row) => {
    if (puzzleSaveKey(row?.entityType, row?.entityId) !== key) return false;
    if (row?.userEvaluation == null || row.userEvaluation === '') return true;
    return isCoolEvaluation(row.userEvaluation);
  });
}

/** Ranking column for a study program, apprenticeship, or school form. */
export function catalogRankingEvaluation(row) {
  const key = String(row?.userEvaluation || 'keep').trim().toLowerCase();
  if (key === 'skip' || key === 'dislike') return key;
  return 'keep';
}

function addEscoEvaluation(map, role) {
  if (!role || typeof role !== 'object') return;
  const escoId = String(role.escoId || role.step?.escoId || '').trim();
  if (!escoId) return;
  map.set(escoId.toLowerCase(), {
    escoId,
    evaluation: role.userEvaluation ?? role.step?.userEvaluation ?? null,
    careerPathId: role.careerPathId || role.step?.careerPathId || null,
    title: role.title || role.step?.title || null,
  });
}

/**
 * @param {object|null|undefined} flow
 * @returns {Map<string, { escoId: string, evaluation: unknown, careerPathId: unknown, title: unknown }>}
 */
export function collectEscoEvaluations(flow) {
  const map = new Map();
  const roles = Array.isArray(flow?.roles) ? flow.roles : [];
  if (roles.length) {
    roles.forEach((role) => addEscoEvaluation(map, role));
    return map;
  }
  for (const category of ['nextSteps', 'outsideTheBox']) {
    const list = Array.isArray(flow?.[category]) ? flow[category] : [];
    list.forEach((role) => addEscoEvaluation(map, role));
    const ranked = Array.isArray(flow?.ranked?.[category]) ? flow.ranked[category] : [];
    ranked.forEach((row) => addEscoEvaluation(map, row?.step || row));
  }
  return map;
}

/**
 * Roles whose Cool state changed between two evaluation flows.
 * @returns {Array<{ entityType: 'role', entityId: string, careerPathId: unknown, title: unknown, category: 'occupation', saved: boolean, syncRanking: false }>}
 */
export function coolSaveChanges(previous, next) {
  const before = previous || new Map();
  const after = next || new Map();
  const changes = [];
  const keys = new Set([...before.keys(), ...after.keys()]);
  for (const key of keys) {
    const prior = before.get(key);
    const current = after.get(key);
    if (!current) continue;
    const wasCool = isCoolEvaluation(prior?.evaluation);
    const nowCool = isCoolEvaluation(current.evaluation);
    if (wasCool === nowCool) continue;
    changes.push({
      entityType: 'role',
      entityId: current.escoId,
      careerPathId: current.careerPathId || null,
      title: current.title || null,
      category: 'occupation',
      saved: nowCool,
      syncRanking: false,
      fromRanking: true,
    });
  }
  return changes;
}

function titleSnapshot(title) {
  if (typeof title === 'string') return { en: title, de: null };
  if (title && typeof title === 'object') {
    return {
      en: typeof title.en === 'string' ? title.en : '',
      de: typeof title.de === 'string' ? title.de : null,
    };
  }
  return { en: '', de: null };
}

/**
 * Saved rows for PuzzleJOB. A role's evaluation in the open simulation wins
 * over a save list that has not caught up yet.
 * @param {object[]|null|undefined} serverSaves
 * @param {object|null|undefined} flow
 */
export function displayPuzzleJobSaves(serverSaves, flow) {
  const evaluations = collectEscoEvaluations(flow);
  const rows = [];
  for (const save of serverSaves || []) {
    if (!save?.entityType || !save.entityId) continue;
    if (save.entityType === 'role') {
      const current = evaluations.get(String(save.entityId).toLowerCase());
      if (current && !isCoolEvaluation(current.evaluation)) continue;
    }
    rows.push(save);
  }
  for (const [key, current] of evaluations) {
    if (!isCoolEvaluation(current.evaluation)) continue;
    const already = rows.some((row) => (
      row.entityType === 'role' && String(row.entityId).toLowerCase() === key
    ));
    if (already) continue;
    rows.push({
      entityType: 'role',
      entityId: current.escoId,
      careerPathId: current.careerPathId || null,
      title: titleSnapshot(current.title),
      category: 'occupation',
      degreeLevel: null,
      savedAt: null,
    });
  }
  return rows;
}

const CATALOG_COOL_TYPES = ['studyProgram', 'apprenticeship', 'schoolform'];

/**
 * Cool study programs, apprenticeships, and school forms for the ranking overview.
 * @param {object[]|null|undefined} serverSaves
 * @param {object|null|undefined} flow
 */
export function catalogCoolSaves(serverSaves, flow) {
  const order = new Map(CATALOG_COOL_TYPES.map((type, index) => [type, index]));
  return displayPuzzleJobSaves(serverSaves, flow)
    .filter((row) => order.has(row?.entityType))
    .sort((a, b) => order.get(a.entityType) - order.get(b.entityType));
}

export function isManualPuzzleSave(row) {
  return row?.origin === 'manual';
}

/** ESCO id for a ranked simulation role, lowercased. */
export function roleEscoFromRankedRow(row) {
  return String(row?.step?.escoId || row?.escoId || '').trim().toLowerCase();
}

/**
 * A manually added role keeps the group the person chose, even when a later
 * simulation also suggests that role.
 * @param {object[]|null|undefined} rankedRows
 * @param {object[]|null|undefined} saves
 */
export function applyManualRoleGroups(rankedRows, saves) {
  const manual = new Map();
  for (const save of saves || []) {
    if (!isManualPuzzleSave(save) || save.entityType !== 'role' || !save.entityId) continue;
    manual.set(String(save.entityId).toLowerCase(), catalogRankingEvaluation(save));
  }
  if (!manual.size) return rankedRows || [];
  return (rankedRows || []).map((row) => {
    const esco = roleEscoFromRankedRow(row);
    if (!esco || !manual.has(esco)) return row;
    const userEvaluation = manual.get(esco);
    return {
      ...row,
      userEvaluation,
      addedByUser: true,
      step: { ...(row.step || {}), userEvaluation },
    };
  });
}

/**
 * Manual roles that are not already a card in the simulation ranking.
 * @param {object[]|null|undefined} saves
 * @param {object[]|null|undefined} rankedRows
 */
export function manualRoleOverviewRows(saves, rankedRows) {
  const present = new Set(
    (rankedRows || []).map(roleEscoFromRankedRow).filter(Boolean)
  );
  return (saves || []).filter((row) => (
    isManualPuzzleSave(row)
    && row.entityType === 'role'
    && row.entityId
    && !present.has(String(row.entityId).toLowerCase())
  ));
}

/**
 * Items already visible on the PuzzleJOB overview.
 * Ranked simulation roles count only once the overview itself is open.
 * @param {{ saves?: object[]|null, rankedRows?: object[]|null, includeRanked?: boolean }} args
 * @returns {Map<string, { group: string, source: 'save'|'ranked' }>}
 */
export function puzzleJobBoardMembership({ saves, rankedRows, includeRanked = false }) {
  const map = new Map();
  if (includeRanked) {
    for (const row of rankedRows || []) {
      const esco = roleEscoFromRankedRow(row);
      if (!esco || !row.userEvaluation) continue;
      map.set(puzzleSaveKey('role', esco), {
        group: catalogRankingEvaluation({ userEvaluation: row.userEvaluation }),
        source: row.addedByUser ? 'save' : 'ranked',
      });
    }
  }
  for (const row of catalogCoolSaves(saves, null)) {
    map.set(puzzleSaveKey(row.entityType, row.entityId), {
      group: catalogRankingEvaluation(row),
      source: 'save',
    });
  }
  for (const row of saves || []) {
    if (!isManualPuzzleSave(row) || row.entityType !== 'role' || !row.entityId) continue;
    map.set(puzzleSaveKey('role', row.entityId), {
      group: catalogRankingEvaluation(row),
      source: 'save',
    });
  }
  return map;
}
