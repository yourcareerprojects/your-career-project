const CareerPuzzle = require('../../models/CareerPuzzle');
const PuzzlePiece = require('../../models/PuzzlePiece');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const User = require('../../models/User');
const {
  attainableQualifications,
  heldQualificationsFromNodes,
  offeredQualifications,
} = require('../../../constants/studyCredentials');
const {
  mapHighestDegreeToPieceKey,
  mapExperienceToPieceKey,
} = require('../../../constants/puzzleSeedMappings');
const {
  normalizePuzzleCategory,
  getNodeDisplayCategory,
} = require('../../../constants/puzzleCategories');
const { readPathEndpoint } = require('../../../constants/catalogEndpoint');
const { fieldContextForNodes } = require('../../../constants/apprenticeshipFields');
const { ensurePuzzleCatalogSeededOnce } = require('./puzzleCatalogService');
const {
  serializePiece,
  newId,
  MAX_USER_PATH_STEPS,
  MAX_LOCKED_PROFILE_STEPS,
  MIN_LOCKED_PROFILE_STEPS,
  countPlanningSteps,
  countLockedProfileSteps,
  canRemoveLockedProfileStep,
} = require('./puzzleGraphService');

/**
 * Build locked seed nodes from profile seniority.
 * @param {{ highestDegree?: string, mostSeniorWorkExperience?: string }} seniority
 * @param {'en'|'de'} language
 */
async function buildSeedNodes(seniority = {}, language = 'de') {
  await ensurePuzzleCatalogSeededOnce();

  const educationKey = mapHighestDegreeToPieceKey(seniority.highestDegree);
  const experienceKey = mapExperienceToPieceKey(seniority.mostSeniorWorkExperience);

  const pieces = await PuzzlePiece.find({
    key: { $in: [educationKey, experienceKey] },
    status: 'active',
  }).lean();

  const byKey = new Map(pieces.map((p) => [p.key, p]));
  const education = byKey.get(educationKey);
  const experience = byKey.get(experienceKey);

  if (!education) {
    throw new Error(`Missing puzzle seed piece for education key: ${educationKey}`);
  }
  if (!experience) {
    throw new Error(`Missing puzzle seed piece for experience key: ${experienceKey}`);
  }

  const educationInstanceId = newId();
  const experienceInstanceId = newId();

  return [
    {
      instanceId: educationInstanceId,
      pieceId: education._id,
      pieceKey: education.key,
      entityType: null,
      entityId: null,
      profileStepId: newId(),
      parentInstanceId: null,
      locked: true,
      source: 'profile',
      addedAt: new Date(),
      snapshot: {
        title: education.title,
        shortDescription: education.shortDescription,
        category: education.category,
      },
    },
    {
      instanceId: experienceInstanceId,
      pieceId: experience._id,
      pieceKey: experience.key,
      entityType: null,
      entityId: null,
      profileStepId: newId(),
      parentInstanceId: educationInstanceId,
      locked: true,
      source: 'profile',
      addedAt: new Date(),
      snapshot: {
        title: experience.title,
        shortDescription: experience.shortDescription,
        category: experience.category,
      },
    },
  ];
}

/**
 * Get or create the user's career puzzle workspace with locked profile seeds.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ language?: 'en'|'de' }} [options]
 */
async function getOrCreateWorkspace(userId, options = {}) {
  await ensurePuzzleCatalogSeededOnce();

  let puzzle = await CareerPuzzle.findOne({ userId });
  if (puzzle) {
    return puzzle;
  }

  const user = await User.findById(userId).select('profile.seniority').lean();
  const seniority = user?.profile?.seniority || {};
  const language = options.language === 'en' ? 'en' : 'de';
  const seedNodes = await buildSeedNodes(seniority, language);
  const pathId = newId();

  puzzle = await CareerPuzzle.create({
    userId,
    market: 'dach',
    language,
    activePathId: pathId,
    paths: [
      {
        pathId,
        title: null,
        isFavorite: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        nodes: seedNodes,
      },
    ],
    comparisonPathIds: [],
    uiMode: 'spine',
  });

  return puzzle;
}

/**
 * Linear spine tip = the unique leaf (node with no children).
 * @param {{ nodes?: Array<{ instanceId: string, parentInstanceId?: string|null }> }} path
 */
function getPathTip(path) {
  const nodes = path?.nodes || [];
  if (!nodes.length) return null;
  const childParents = new Set(
    nodes.map((n) => n.parentInstanceId).filter(Boolean)
  );
  const leaves = nodes.filter((n) => !childParents.has(n.instanceId));
  // Prefer a single leaf; if multiple (future branches), pick the most recently added
  if (leaves.length === 1) return leaves[0];
  if (!leaves.length) return nodes[nodes.length - 1];
  return leaves.sort(
    (a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0)
  )[0];
}

/**
 * Career stage for next-step chips/options from the displayed path tip.
 * For narrative `exp.none` tips, prefer the prior locked education-like step
 * (by spine order), including custom locked nodes whose snapshot category was edited.
 * @param {{ nodes?: Array }} path
 * @param {{ instanceId?: string, pieceKey?: string, snapshot?: object }|null|undefined} tip
 * @returns {string}
 */
function resolveStageCategoryForPath(path, tip) {
  if (!tip) return '';
  const tipCategory = getNodeDisplayCategory(tip);
  const tipKey = String(tip.pieceKey || '');
  const tipIsNarrativeNoExperience =
    tipKey === 'exp.none' && tipCategory === 'occupation';

  if (!tipIsNarrativeNoExperience) {
    return tipCategory;
  }

  const orderedLocked = orderSpineNodes(path).filter((n) => n.locked);
  const tipIdx = orderedLocked.findIndex((n) => n.instanceId === tip.instanceId);
  for (let i = tipIdx - 1; i >= 0; i -= 1) {
    const cat = getNodeDisplayCategory(orderedLocked[i]);
    if (cat && cat !== 'occupation') return cat;
  }

  const educationNode = (path.nodes || []).find(
    (n) => n.locked && String(n.pieceKey || '').startsWith('edu.')
  );
  if (educationNode) {
    return getNodeDisplayCategory(educationNode) || tipCategory;
  }

  return tipCategory;
}

function snapshotFingerprintText(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return `${value.en || ''}\u001f${value.de || ''}`;
}

/**
 * Identity of a path's steps, ignoring instance ids, so a working copy can be
 * compared with the saved path it was cloned from.
 * @param {{ nodes?: object[], gapBeforeInstanceId?: string|null, gapAfterInstanceId?: string|null }} path
 * @returns {string}
 */
function pathContentKey(path) {
  const ordered = orderSpineNodes(path);
  const gapBefore = path?.gapBeforeInstanceId
    ? ordered.findIndex((node) => node.instanceId === path.gapBeforeInstanceId)
    : -1;
  const gapAfter = path?.gapAfterInstanceId
    ? ordered.findIndex((node) => node.instanceId === path.gapAfterInstanceId)
    : -1;
  const nodes = ordered.map((node) => {
    const endpoint = readPathEndpoint(node);
    const snap = node.snapshot || {};
    const end = snap.endDate || {};
    return [
      node.locked ? '1' : '0',
      node.pieceKey || '',
      String(node.pieceId || ''),
      endpoint.entityType || '',
      endpoint.entityId || '',
      normalizePuzzleCategory(snap.category) || snap.category || '',
      snapshotFingerprintText(snap.title),
      snapshotFingerprintText(snap.shortDescription),
      end.month ?? '',
      end.year ?? '',
      snap.credential?.qualification || '',
      snap.credential?.orientation || '',
    ].join('\u001f');
  });
  return `${gapBefore}:${gapAfter}|${nodes.join('\u001e')}`;
}

/**
 * Ordered linear spine for V1 (root → … → tip) via parent links.
 */
function orderSpineNodes(path) {
  const nodes = path?.nodes || [];
  if (!nodes.length) return [];
  const byId = new Map(nodes.map((n) => [n.instanceId, n]));
  const roots = nodes.filter((n) => !n.parentInstanceId);
  const ordered = [];
  let current = roots[0] || nodes[0];
  const seen = new Set();
  while (current && !seen.has(current.instanceId)) {
    ordered.push(current);
    seen.add(current.instanceId);
    current = nodes.find((n) => n.parentInstanceId === current.instanceId);
  }
  // Append any orphans (should not happen in V1)
  for (const n of nodes) {
    if (!seen.has(n.instanceId)) ordered.push(n);
  }
  return ordered;
}

/**
 * Sort key for locked profile end dates (year-month). Missing dates sort last.
 * @param {{ snapshot?: { endDate?: { month?: number|null, year?: number|null }|null } }} node
 * @returns {number}
 */
function lockedEndDateSortKey(node) {
  const endDate = node?.snapshot?.endDate;
  const month = Number(endDate?.month);
  const year = Number(endDate?.year);
  if (
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    month < 1 ||
    month > 12 ||
    year < 1900 ||
    year > 2100
  ) {
    return Number.POSITIVE_INFINITY;
  }
  return year * 12 + month;
}

/**
 * Re-wire parent links so locked steps are chronological by end date.
 * Undated locked steps come last among locked steps, then unlocked future steps.
 * @param {{ nodes?: Array }} path
 * @returns {boolean} whether any parent link changed
 */
function reorderPathNodesByLockedEndDate(path) {
  const nodes = path?.nodes || [];
  if (nodes.length < 2) return false;

  const ordered = orderSpineNodes(path);
  const locked = ordered.filter((n) => n.locked);
  const unlocked = ordered.filter((n) => !n.locked);
  if (!locked.length) return false;

  const spineIndex = new Map(ordered.map((node, index) => [node.instanceId, index]));
  locked.sort((a, b) => {
    const keyA = lockedEndDateSortKey(a);
    const keyB = lockedEndDateSortKey(b);
    if (keyA !== keyB) return keyA - keyB;
    // Same date, including both undated: keep the path the user already built.
    return (spineIndex.get(a.instanceId) ?? 0) - (spineIndex.get(b.instanceId) ?? 0);
  });

  const newOrder = locked.concat(unlocked);
  let changed = false;
  for (let i = 0; i < newOrder.length; i += 1) {
    const desiredParent = i === 0 ? null : newOrder[i - 1].instanceId;
    if (newOrder[i].parentInstanceId !== desiredParent) {
      newOrder[i].parentInstanceId = desiredParent;
      changed = true;
    }
  }
  return changed;
}

/**
 * @param {import('mongoose').Document} puzzle
 */
async function serializeWorkspace(puzzle) {
  const obj = puzzle.toObject ? puzzle.toObject() : puzzle;
  const pieceIds = new Set();
  for (const path of obj.paths || []) {
    for (const node of path.nodes || []) {
      if (node.pieceId) pieceIds.add(String(node.pieceId));
    }
  }

  const pieces = await PuzzlePiece.find({
    _id: { $in: [...pieceIds] },
  }).lean();
  const pieceById = new Map(pieces.map((p) => [String(p._id), serializePiece(p)]));
  const studyProgramIds = new Set();
  const schoolFormIds = new Set();
  for (const path of obj.paths || []) {
    for (const node of path.nodes || []) {
      const endpoint = readPathEndpoint(node);
      if (endpoint.entityType === 'studyProgram' && endpoint.entityId) {
        studyProgramIds.add(endpoint.entityId);
      }
      if (endpoint.entityType === 'schoolform' && endpoint.entityId) {
        schoolFormIds.add(endpoint.entityId);
      }
    }
  }
  const [studyPrograms, schoolForms] = await Promise.all([
    studyProgramIds.size
      ? StudyProgram.find({ key: { $in: [...studyProgramIds] } })
        .select('key degreeLevel')
        .lean()
      : [],
    schoolFormIds.size
      ? SchoolForm.find({ key: { $in: [...schoolFormIds] } })
        .select('key qualifications')
        .lean()
      : [],
  ]);
  const degreeByProgram = new Map(
    studyPrograms.map((program) => [program.key, program.degreeLevel || null])
  );
  const qualificationsByForm = new Map(
    schoolForms.map((form) => [form.key, offeredQualifications(form.key, form.qualifications)])
  );
  const profileUser = await User.findById(obj.userId)
    .select('profile.seniority.highestDegree')
    .lean();
  const profileDegree = String(profileUser?.profile?.seniority?.highestDegree || '').trim();
  const qualificationsForForm = (formId) => qualificationsByForm.get(formId) || [];
  const attainableByPath = new Map();
  for (const path of obj.paths || []) {
    const byNode = new Map();
    let held = [];
    const prior = [];
    for (const node of orderSpineNodes(path)) {
      const endpoint = readPathEndpoint(node);
      const fieldContext = fieldContextForNodes(prior);
      if (endpoint.entityType === 'schoolform' && endpoint.entityId) {
        byNode.set(node.instanceId, attainableQualifications(
          qualificationsForForm(endpoint.entityId),
          held,
          node.snapshot?.credential?.qualification || '',
          { ...fieldContext, formId: endpoint.entityId }
        ));
      }
      prior.push(node);
      const contributed = heldQualificationsFromNodes(
        [{
          pieceKey: node.pieceKey,
          entityType: endpoint.entityType,
          entityId: endpoint.entityId,
          snapshot: node.snapshot,
        }],
        profileDegree,
        qualificationsForForm
      );
      held = [...new Set([...held, ...contributed])];
    }
    attainableByPath.set(path.pathId, byNode);
  }

  const contentKeyByPathId = new Map(
    (obj.paths || []).map((path) => [path.pathId, pathContentKey(path)])
  );

  const paths = (obj.paths || []).map((path) => {
    const tip = getPathTip(path);
    const userStepCount = countPlanningSteps(path);
    const lockedStepCount = countLockedProfileSteps(path);
    const editSourcePathId = path.editSourcePathId || null;
    const sourceKey = editSourcePathId ? contentKeyByPathId.get(editSourcePathId) : null;
    const hasUnsavedChanges = Boolean(
      editSourcePathId
      && sourceKey != null
      && sourceKey !== contentKeyByPathId.get(path.pathId)
    );
    return {
      pathId: path.pathId,
      title: path.title,
      isFavorite: Boolean(path.isFavorite),
      editSourcePathId,
      hasUnsavedChanges,
      createdAt: path.createdAt,
      updatedAt: path.updatedAt,
      tipInstanceId: tip?.instanceId || null,
      userStepCount,
      maxUserSteps: MAX_USER_PATH_STEPS,
      atStepLimit: userStepCount >= MAX_USER_PATH_STEPS,
      lockedStepCount,
      maxLockedSteps: MAX_LOCKED_PROFILE_STEPS,
      minLockedSteps: MIN_LOCKED_PROFILE_STEPS,
      atLockedStepLimit: lockedStepCount >= MAX_LOCKED_PROFILE_STEPS,
      canDeleteLockedStep: canRemoveLockedProfileStep(path),
      gapBeforeInstanceId: path.gapBeforeInstanceId || null,
      gapAfterInstanceId: path.gapAfterInstanceId || null,
      nodes: orderSpineNodes(path).map((node) => {
        const endpoint = readPathEndpoint(node);
        return {
          instanceId: node.instanceId,
          pieceId: String(node.pieceId),
          pieceKey: node.pieceKey,
          entityType: endpoint.entityType,
          entityId: endpoint.entityId,
          ...(endpoint.entityType === 'schoolform'
            ? {
              qualifications: qualificationsByForm.get(endpoint.entityId) || [],
              attainableQualifications: attainableByPath.get(path.pathId)?.get(node.instanceId) || [],
            }
            : {}),
          parentInstanceId: node.parentInstanceId,
          locked: Boolean(node.locked),
          source: node.source,
          addedAt: node.addedAt,
          snapshot: (() => {
            const snapshot = node.snapshot || {};
            const category =
              normalizePuzzleCategory(snapshot.category) || snapshot.category || '';
            return { ...snapshot, category };
          })(),
          piece: (() => {
            const piece = pieceById.get(String(node.pieceId)) || null;
            if (!piece || endpoint.entityType !== 'studyProgram') return piece;
            return {
              ...piece,
              degreeLevel: degreeByProgram.get(endpoint.entityId) || null,
            };
          })(),
        };
      }),
    };
  });

  const activePath =
    paths.find((p) => p.pathId === obj.activePathId) || paths[0] || null;

  return {
    id: String(obj._id),
    userId: String(obj.userId),
    market: obj.market,
    language: obj.language,
    activePathId: obj.activePathId,
    uiMode: obj.uiMode,
    comparisonPathIds: obj.comparisonPathIds || [],
    paths,
    activePath,
  };
}

module.exports = {
  buildSeedNodes,
  getOrCreateWorkspace,
  getPathTip,
  resolveStageCategoryForPath,
  orderSpineNodes,
  pathContentKey,
  lockedEndDateSortKey,
  reorderPathNodesByLockedEndDate,
  serializeWorkspace,
};
