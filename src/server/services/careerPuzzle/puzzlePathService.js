const CareerPuzzle = require('../../models/CareerPuzzle');
const CareerPath = require('../../models/CareerPath');
const PuzzlePiece = require('../../models/PuzzlePiece');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const Apprenticeship = require('../../models/Apprenticeship');
const Link = require('../../models/Link');
const {
  getOrCreateWorkspace,
  getPathTip,
  resolveStageCategoryForPath,
  serializeWorkspace,
  buildSeedNodes,
  orderSpineNodes,
  reorderPathNodesByLockedEndDate,
} = require('./puzzleSeedService');
const {
  serializePiece,
  newId,
  NEXT_STEPS_PER_CATEGORY,
  NEXT_STEPS_POOL_PER_CATEGORY,
  MAX_USER_PATH_STEPS,
  MAX_LOCKED_PROFILE_STEPS,
  MIN_LOCKED_PROFILE_STEPS,
  countPlanningSteps,
  countLockedProfileSteps,
  isAtUserStepLimit,
  isAtLockedProfileStepLimit,
  canRemoveLockedProfileStep,
} = require('./puzzleGraphService');
const { ensurePuzzleCatalogSeededOnce } = require('./puzzleCatalogService');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
const {
  listOccupationDomainFilterValues,
  normalizeOccupationDomain,
} = require('../../../constants/industries');
const { classifyOccupationSearchMatch } = require('../../utils/occupationSearchMatch');
const {
  FIRST_DEGREE_LEVELS,
  attainableQualifications,
  catalogDocMatchesCredentials,
  categoriesWithApprenticeship,
  offeredQualifications,
  orientationChoices,
  validateCredential,
} = require('../../../constants/studyCredentials');
const {
  catalogTargetIsOpen,
  ensureCatalogPiece,
  generateLinkSteps,
  attainableSchoolOpensTarget,
  continuationsThatFillGap,
  firstDegreeCredentialDecision,
  generateCredentialContinuations,
  heldQualificationsForNodes,
  fieldContextForSpine,
  hasCatalogLink,
  isCredentialContinuation,
  isEntrySchoolChoice,
  listCoolEscoIds,
  matchesSeedChoice,
  puzzleCategoryForCatalog,
  resolveLinkSources,
  readExplicitCredentials,
  generateBridgeSteps,
  forwardReachFromSources,
  endpointsThatReachTarget,
  reachesCatalogTarget,
  schoolFormSuppressesFurtherApprenticeship,
} = require('./puzzleLinkWalk');
const {
  PUZZLE_CATEGORIES,
  isPuzzleCategory,
  normalizePuzzleCategory,
  getAllowedNextCategories,
  getNodeDisplayCategory,
  filterStepsByAllowedCategories,
} = require('../../../constants/puzzleCategories');
const {
  categoryAllowsEntity,
  endpointFromPiece,
  normalizePathEndpoint,
  readPathEndpoint,
} = require('../../../constants/catalogEndpoint');
const {
  assignPathEndpoint,
  resolveStoredEndpoint,
} = require('./catalogEndpoint');
const {
  catalogSnapshotForEndpoint,
  searchCatalogItems,
  searchRoleCatalogItems,
} = require('./catalogItemService');
const User = require('../../models/User');

/**
 * Degree and industry preferences used to order study and apprenticeship choices.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @returns {Promise<{ degree: string, domains: string[] }>}
 */
function rawDomainItems(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && Array.isArray(value.raw_items)) return value.raw_items;
  return [];
}

async function profileSignalsFor(userId) {
  if (!userId) return { degree: '', domains: [] };
  const user = await User.findById(userId)
    .select(
      'profile.seniority.highestDegree profile.careerPreferences.domains profile.structuredUserInfo.domains profile.careerSimulationInputs.structuredUserInfo.domains'
    )
    .lean();
  const degree = String(user?.profile?.seniority?.highestDegree || '').trim();
  const domains = [
    ...rawDomainItems(user?.profile?.careerPreferences?.domains),
    ...rawDomainItems(user?.profile?.structuredUserInfo?.domains),
    ...rawDomainItems(user?.profile?.careerSimulationInputs?.structuredUserInfo?.domains),
  ].map((value) => String(value || '').trim()).filter(Boolean);
  return { degree, domains };
}

/** Canonical industry labels from a profile, without duplicates. */
function canonicalProfileDomains(domains) {
  const seen = new Set();
  const list = [];
  for (const raw of domains || []) {
    const canonical = normalizeOccupationDomain(raw, { allowUnassigned: false });
    if (!canonical || seen.has(canonical)) continue;
    seen.add(canonical);
    list.push(canonical);
  }
  return list;
}

const CUSTOM_PROFILE_PIECE_KEY = 'profile.custom';

async function getCustomProfilePiece() {
  await ensurePuzzleCatalogSeededOnce();
  let piece = await PuzzlePiece.findOne({
    key: CUSTOM_PROFILE_PIECE_KEY,
    status: 'active',
  }).lean();
  if (!piece) {
    const { ensurePuzzleCatalogSeeded } = require('./puzzleCatalogService');
    await ensurePuzzleCatalogSeeded();
    piece = await PuzzlePiece.findOne({
      key: CUSTOM_PROFILE_PIECE_KEY,
      status: 'active',
    }).lean();
  }
  if (!piece) {
    const err = new Error('Custom profile puzzle piece is not available');
    err.status = 500;
    throw err;
  }
  return piece;
}

function normalizeLocalizedText(value, fallback = {}) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const en = typeof value.en === 'string' ? value.en.trim() : '';
    const deRaw = value.de;
    const de =
      deRaw === null || deRaw === undefined
        ? null
        : typeof deRaw === 'string'
          ? deRaw.trim()
          : '';
    return { en, de };
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return { en: trimmed, de: trimmed || null };
  }
  return {
    en: typeof fallback.en === 'string' ? fallback.en : '',
    de:
      fallback.de === null || fallback.de === undefined
        ? null
        : typeof fallback.de === 'string'
          ? fallback.de
          : null,
  };
}

function normalizeEndDate(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'object' || Array.isArray(value)) {
    const err = new Error('endDate must be an object with month and year, or null');
    err.status = 400;
    throw err;
  }

  const hasMonth = value.month !== null && value.month !== undefined && value.month !== '';
  const hasYear = value.year !== null && value.year !== undefined && value.year !== '';
  if (!hasMonth && !hasYear) return null;
  if (!hasMonth || !hasYear) {
    const err = new Error('endDate requires both month and year, or neither');
    err.status = 400;
    throw err;
  }

  const month = Number(value.month);
  const year = Number(value.year);
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    const err = new Error('endDate.month must be an integer between 1 and 12');
    err.status = 400;
    throw err;
  }
  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    const err = new Error('endDate.year must be an integer between 1900 and 2100');
    err.status = 400;
    throw err;
  }
  return { month, year };
}

function cloneSnapshot(snapshot) {
  if (!snapshot) return {};
  const cloned = {
    category:
      normalizePuzzleCategory(snapshot.category) || snapshot.category || '',
  };
  if (snapshot.title) {
    cloned.title = {
      en: snapshot.title.en || '',
      de: snapshot.title.de ?? null,
    };
  }
  if (snapshot.shortDescription) {
    cloned.shortDescription = {
      en: snapshot.shortDescription.en || '',
      de: snapshot.shortDescription.de ?? null,
    };
  }
  if (snapshot.endDate && (snapshot.endDate.month || snapshot.endDate.year)) {
    cloned.endDate = {
      month: snapshot.endDate.month ?? null,
      year: snapshot.endDate.year ?? null,
    };
  } else {
    cloned.endDate = null;
  }
  if (snapshot.credential?.qualification) {
    cloned.credential = {
      qualification: String(snapshot.credential.qualification),
      orientation: snapshot.credential.orientation
        ? String(snapshot.credential.orientation)
        : null,
    };
    if (snapshot.credential.includesFachabitur) cloned.credential.includesFachabitur = true;
    if (snapshot.credential.directEntry) cloned.credential.directEntry = true;
  } else {
    cloned.credential = null;
  }
  return cloned;
}

/**
 * A school step records the certificate the person left with.
 * Other catalog steps do not.
 * @param {{ entityType?: string|null, entityId?: string|null }} endpoint
 * @param {unknown} raw
 */
async function normalizeStepCredential(endpoint, raw, fieldContext) {
  if (endpoint?.entityType !== 'schoolform' || !endpoint.entityId) {
    if (raw && (raw.qualification || raw.orientation)) {
      const err = new Error('Only a school step can record a leaving certificate');
      err.status = 400;
      throw err;
    }
    return null;
  }
  const form = await SchoolForm.findOne({ key: endpoint.entityId })
    .select('qualifications')
    .lean();
  const result = validateCredential(
    endpoint.entityId,
    raw,
    form?.qualifications,
    fieldContext ? { ...fieldContext, formId: endpoint.entityId } : null
  );
  if (result.error) {
    const err = new Error(result.error);
    err.status = 400;
    throw err;
  }
  return result.credential;
}

/**
 * Store a school certificate the path can still add.
 * One remaining certificate with no Fachrichtung is stored when the caller
 * does not name one.
 * @param {{ entityType?: string|null, entityId?: string|null }} endpoint
 * @param {unknown} raw
 * @param {string[]} held
 * @param {string} [keep]
 * @param {object} [fieldContext]
 */
async function resolveAttainableCredential(endpoint, raw, held, keep, fieldContext) {
  const form = endpoint?.entityId
    ? await SchoolForm.findOne({ key: endpoint.entityId }).select('qualifications').lean()
    : null;
  const offered = offeredQualifications(endpoint?.entityId, form?.qualifications);
  if (!offered.length) return null;
  const scoped = fieldContext ? { ...fieldContext, formId: endpoint.entityId } : null;
  const attainable = attainableQualifications(offered, held, keep, scoped);
  if (!attainable.length) {
    const err = new Error('Selected piece is not a valid next step from the current tip');
    err.status = 400;
    throw err;
  }
  let qualification = String(raw?.qualification || '').trim();
  if (!qualification && attainable.length === 1 && !orientationChoices(endpoint.entityId, attainable[0], scoped).length) {
    qualification = attainable[0];
  }
  if (!qualification) {
    const err = new Error('Choose the leaving certificate for this school');
    err.status = 400;
    throw err;
  }
  if (!attainable.includes(qualification)) {
    const err = new Error('Choose a certificate this step can still add');
    err.status = 400;
    throw err;
  }
  return normalizeStepCredential(endpoint, {
    qualification,
    orientation: raw?.orientation || null,
    includesFachabitur: raw?.includesFachabitur,
  }, fieldContext);
}

function sameStoredCredential(left, right) {
  return (left?.qualification || '') === (right?.qualification || '')
    && (left?.orientation || null) === (right?.orientation || null)
    && Boolean(left?.includesFachabitur) === Boolean(right?.includesFachabitur)
    && Boolean(left?.directEntry) === Boolean(right?.directEntry);
}

/**
 * Store a new leaving certificate on a planned school step.
 * Steps chosen after the previous certificate are removed only when the caller confirms.
 * @param {object} path
 * @param {object} node
 * @param {{ credential?: unknown, removeFollowing?: boolean }} patch
 */
async function applyUnlockedCredentialChange(path, node, patch, profileDegree) {
  const endpoint = readPathEndpoint(node);
  const ordered = orderSpineNodes(path);
  const index = ordered.findIndex((item) => item.instanceId === node.instanceId);
  const priorNodes = ordered.slice(0, Math.max(index, 0));
  const held = await heldQualificationsForNodes(priorNodes, profileDegree);
  const fieldContext = await fieldContextForSpine(priorNodes);
  const previous = node.snapshot?.credential || null;
  const next = await resolveAttainableCredential(
    endpoint,
    patch.credential,
    held,
    previous?.qualification || '',
    fieldContext
  );
  if (!sameStoredCredential(previous, next)) {
    const following = index === -1 ? [] : ordered.slice(index + 1);
    if (following.length) {
      if (following.some((item) => item.locked)) {
        const err = new Error('A profile step after this school cannot be removed from here');
        err.status = 400;
        throw err;
      }
      if (patch.removeFollowing !== true) {
        const err = new Error('Changing this certificate removes the steps planned after it');
        err.status = 409;
        throw err;
      }
      const removeIds = new Set(following.map((item) => item.instanceId));
      path.nodes = (path.nodes || []).filter((item) => !removeIds.has(item.instanceId));
      if (
        removeIds.has(path.gapBeforeInstanceId)
        || removeIds.has(path.gapAfterInstanceId)
      ) {
        clearPathGap(path);
      }
    }
  }
  node.snapshot.credential = next;
}

/**
 * A locked profile step must name a real catalog item. Title, description, and
 * puzzle category are taken from that item.
 * @param {object} node
 * @param {{ category?: string, endpoint?: unknown }} patch
 */
async function applyRequiredCatalogStep(node, patch) {
  let endpoint = readPathEndpoint(node);
  if (patch.endpoint !== undefined) {
    const normalized = normalizePathEndpoint(patch.endpoint);
    if (!normalized.entityType) {
      const err = new Error('Select a matching item from the catalog');
      err.status = 400;
      throw err;
    }
    endpoint = normalized;
  }
  if (!endpoint.entityType) {
    const err = new Error('Select a matching item from the catalog');
    err.status = 400;
    throw err;
  }

  const snapshot = await catalogSnapshotForEndpoint(endpoint);
  if (patch.category !== undefined) {
    const category = String(patch.category || '').trim();
    if (!isPuzzleCategory(category) || category !== snapshot.category) {
      const err = new Error('This catalog item does not match the step category');
      err.status = 400;
      throw err;
    }
  }

  if (!node.snapshot) node.snapshot = {};
  assignPathEndpoint(node, endpoint);
  node.snapshot.category = snapshot.category;
  node.snapshot.title = snapshot.title;
  node.snapshot.shortDescription = snapshot.shortDescription;
}

/**
 * A catalog item can appear only once on this path, including profile steps
 * the user edited and steps they added by hand.
 * @param {object} path
 * @param {{ entityType?: string|null, entityId?: string|null }} endpoint
 * @param {string} [exceptInstanceId] The step being edited keeps its own item.
 */
function assertUniqueManualCatalogStep(path, endpoint, exceptInstanceId) {
  if (!endpoint?.entityType || !endpoint?.entityId) return;
  const taken = (path.nodes || []).some((node) => {
    if (exceptInstanceId && node.instanceId === exceptInstanceId) return false;
    const existing = readPathEndpoint(node);
    return existing.entityType === endpoint.entityType
      && existing.entityId === endpoint.entityId;
  });
  if (!taken) return;
  const err = new Error('This item is already on this path');
  err.status = 400;
  throw err;
}

function serializeNodeRef(node, extras = {}) {
  if (!node) return null;
  const endpoint = readPathEndpoint(node);
  return {
    instanceId: node.instanceId,
    pieceId: String(node.pieceId),
    pieceKey: node.pieceKey,
    entityType: endpoint.entityType,
    entityId: endpoint.entityId,
    ...extras,
  };
}

function gapTargetNode(path) {
  if (!path?.gapBeforeInstanceId) return null;
  return (path.nodes || []).find((node) => node.instanceId === path.gapBeforeInstanceId) || null;
}

function clearPathGap(path) {
  path.gapBeforeInstanceId = null;
  path.gapAfterInstanceId = null;
}

function healMissingGap(path) {
  if (!path?.gapBeforeInstanceId) return false;
  if (gapTargetNode(path)) return false;
  clearPathGap(path);
  return true;
}

/**
 * The fixed step after an open hole, and the step new pieces attach to.
 * @param {{ nodes?: object[], gapBeforeInstanceId?: string|null }} path
 * @returns {{ target: object, fromNode: object|null }|null}
 */
function openGap(path) {
  const target = gapTargetNode(path);
  if (!target) return null;
  const fromNode = target.parentInstanceId
    ? (path.nodes || []).find((node) => node.instanceId === target.parentInstanceId) || null
    : null;
  return { target, fromNode };
}

/**
 * Same acceptance rule as adding a step: `toNode` may follow `fromNode`.
 * @param {{ path: object, fromNode: object|null, toNode: object, profileDegree?: string }} args
 * @returns {Promise<boolean>}
 */
async function catalogStepAllowedFrom({
  path,
  fromNode,
  toNode,
  profileDegree,
  coolEscoIds,
  profileDomains,
}) {
  if (!fromNode || !toNode) return false;
  const toEndpoint = readPathEndpoint(toNode);
  const toCategory = getNodeDisplayCategory(toNode);
  if (!toEndpoint.entityType || !toCategory) return false;
  if (!(await catalogTargetIsOpen(toEndpoint))) return false;

  const { sources, anchorKey, seedChoice } = await resolveLinkSources({
    path,
    tip: fromNode,
    profileDegree,
  });
  const stageCategory = resolveStageCategoryForPath(path, fromNode);
  let allowed = await hasCatalogLink(sources, toEndpoint);
  if (!allowed && !sources.length) {
    allowed = await isEntrySchoolChoice(anchorKey, toEndpoint);
  }
  if (!allowed && seedChoice) {
    allowed = await matchesSeedChoice(seedChoice, toEndpoint);
  }
  let viaContinuation = false;
  if (!allowed) {
    viaContinuation = await isCredentialContinuation({
      path,
      tip: fromNode,
      profileDegree,
      stageCategory,
      target: toEndpoint,
      coolEscoIds,
      profileDomains,
    });
    allowed = viaContinuation;
  }
  const credentialDecision = await firstDegreeCredentialDecision(path, fromNode, toEndpoint);
  if (credentialDecision === 'deny') return false;
  if (!allowed && credentialDecision === 'allow') {
    allowed = true;
    viaContinuation = true;
  }
  if (!allowed) return false;

  if (!viaContinuation) {
    const allowedCategories = getAllowedNextCategories(stageCategory);
    if (allowedCategories.length && !allowedCategories.includes(toCategory)) return false;
  }
  return categoryAllowsEntity(toCategory, toEndpoint.entityType);
}

/**
 * A profile step is inserted in front of any planned steps, which can put it
 * directly before an open hole. Close the hole when that step may lead to the
 * step the hole was keeping.
 * @param {object} path
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @returns {Promise<boolean>}
 */
async function closeOpenGapIfReached(path, userId) {
  const gap = openGap(path);
  if (!gap?.target) return false;
  const ordered = orderSpineNodes(path);
  const index = ordered.findIndex((node) => node.instanceId === gap.target.instanceId);
  const fromNode = index > 0 ? ordered[index - 1] : null;
  if (!fromNode) return false;

  const {
    degree: profileDegree,
    domains: profileDomains,
  } = await profileSignalsFor(userId);
  const coolEscoIds = await listCoolEscoIds(userId);
  const closes = await catalogStepAllowedFrom({
    path,
    fromNode,
    toNode: gap.target,
    profileDegree,
    coolEscoIds,
    profileDomains,
  });
  if (!closes) return false;
  clearPathGap(path);
  return true;
}

function findActivePath(puzzle, pathId) {
  const id = pathId || puzzle.activePathId;
  const path = (puzzle.paths || []).find((p) => p.pathId === id);
  if (!path) {
    const err = new Error('Path not found');
    err.status = 404;
    throw err;
  }
  return path;
}

/**
 * Saved paths are not written by piece edits. Those edits go to a working copy.
 * @param {{ isFavorite?: boolean }} path
 */
function rejectDirectFavoriteEdit(path) {
  if (path?.isFavorite) {
    const err = new Error('This saved career path changes only when you save');
    err.status = 409;
    throw err;
  }
}

function findEditSession(puzzle, sourcePathId) {
  return (puzzle.paths || []).find((path) => path.editSourcePathId === sourcePathId) || null;
}

function removeEditSessionsFor(puzzle, sourcePathId) {
  for (let index = puzzle.paths.length - 1; index >= 0; index -= 1) {
    if (puzzle.paths[index].editSourcePathId === sourcePathId) {
      puzzle.paths.splice(index, 1);
    }
  }
}

/**
 * Deep-copy spine nodes with new instance ids.
 * @param {{ nodes?: object[], gapBeforeInstanceId?: string|null, gapAfterInstanceId?: string|null }} source
 */
function clonePathContent(source) {
  return {
    nodes: (source.nodes || []).map((node) => {
      const endpoint = readPathEndpoint(node);
      return {
        instanceId: node.instanceId,
        pieceId: node.pieceId,
        pieceKey: node.pieceKey,
        entityType: endpoint.entityType,
        entityId: endpoint.entityId,
        profileStepId: node.profileStepId || null,
        parentInstanceId: node.parentInstanceId || null,
        locked: Boolean(node.locked),
        source: node.source || 'user',
        addedAt: node.addedAt || new Date(),
        snapshot: cloneSnapshot(node.snapshot),
      };
    }),
    gapBeforeInstanceId: source.gapBeforeInstanceId || null,
    gapAfterInstanceId: source.gapAfterInstanceId || null,
  };
}

function applyPathContent(target, source) {
  const cloned = clonePathContent(source);
  target.nodes = cloned.nodes;
  target.gapBeforeInstanceId = cloned.gapBeforeInstanceId;
  target.gapAfterInstanceId = cloned.gapAfterInstanceId;
  target.updatedAt = new Date();
  if (typeof target.markModified === 'function') {
    target.markModified('nodes');
  }
}

const editSessionTail = new Map();

function withEditSessionLock(key, fn) {
  const previous = editSessionTail.get(key) || Promise.resolve();
  const run = previous.catch(() => {}).then(fn);
  editSessionTail.set(
    key,
    run.then(
      () => {},
      () => {}
    )
  );
  return run;
}

/**
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ language?: 'en'|'de', pathId?: string }} [options]
 */
/**
 * The live profile path: the draft the profile page and PuzzlePATH both edit.
 * @param {{ paths?: object[] }} puzzle
 */
function findDraftPath(puzzle) {
  return (puzzle.paths || []).find((path) => !path.isFavorite && !path.editSourcePathId) || null;
}

/**
 * One id per locked step, shared by every career path.
 * @param {object} path
 * @returns {boolean}
 */
function ensureProfileStepIds(path) {
  let changed = false;
  for (const node of orderSpineNodes(path)) {
    if (!node.locked || node.profileStepId) continue;
    node.profileStepId = newId();
    changed = true;
  }
  return changed;
}

/**
 * Identity of the locked profile steps, ignoring path-local instance ids.
 * @param {object} path
 */
function lockedSpineKey(path) {
  return orderSpineNodes(path)
    .filter((node) => node.locked)
    .map((node) => {
      const endpoint = readPathEndpoint(node);
      const snap = node.snapshot || {};
      const end = snap.endDate || {};
      const credential = snap.credential || {};
      return [
        node.profileStepId || '',
        node.pieceKey || '',
        String(node.pieceId || ''),
        endpoint.entityType || '',
        endpoint.entityId || '',
        snap.category || '',
        snap.title?.en || '',
        snap.title?.de || '',
        snap.shortDescription?.en || '',
        snap.shortDescription?.de || '',
        end.month ?? '',
        end.year ?? '',
        credential.qualification || '',
        credential.orientation || '',
        credential.includesFachabitur ? '1' : '',
        credential.directEntry ? '1' : '',
      ].join('\u001f');
    })
    .join('\u001e');
}

function copyLockedStep(target, source) {
  const endpoint = readPathEndpoint(source);
  target.profileStepId = source.profileStepId;
  target.pieceId = source.pieceId;
  target.pieceKey = source.pieceKey;
  target.entityType = endpoint.entityType;
  target.entityId = endpoint.entityId;
  target.locked = true;
  target.source = source.source || 'profile';
  target.snapshot = cloneSnapshot(source.snapshot);
}

/**
 * Replace one path's locked prefix with the shared profile steps.
 * Planned steps stay, attached to the last profile step.
 * @param {object} path
 * @param {object[]} sourceLocked
 * @returns {boolean}
 */
function applyLockedSpine(path, sourceLocked) {
  const ordered = orderSpineNodes(path);
  const existingLocked = ordered.filter((node) => node.locked);
  const future = ordered.filter((node) => !node.locked);
  const byProfileId = new Map(
    existingLocked
      .filter((node) => node.profileStepId)
      .map((node) => [node.profileStepId, node])
  );
  const matchedById = sourceLocked.filter(
    (node) => node.profileStepId && byProfileId.has(node.profileStepId)
  ).length;
  const zipByIndex = matchedById === 0 && existingLocked.length === sourceLocked.length;

  const nextLocked = sourceLocked.map((source, index) => {
    const existing = (source.profileStepId && byProfileId.get(source.profileStepId))
      || (zipByIndex ? existingLocked[index] : null);
    if (existing) {
      copyLockedStep(existing, source);
      return existing;
    }
    const endpoint = readPathEndpoint(source);
    return {
      instanceId: newId(),
      profileStepId: source.profileStepId,
      pieceId: source.pieceId,
      pieceKey: source.pieceKey,
      entityType: endpoint.entityType,
      entityId: endpoint.entityId,
      parentInstanceId: null,
      locked: true,
      source: source.source || 'profile',
      addedAt: new Date(),
      snapshot: cloneSnapshot(source.snapshot),
    };
  });

  nextLocked.forEach((node, index) => {
    node.parentInstanceId = index === 0 ? null : nextLocked[index - 1].instanceId;
  });

  const keptIds = new Set(nextLocked.map((node) => node.instanceId));
  const removedIds = new Set(
    existingLocked
      .filter((node) => !keptIds.has(node.instanceId))
      .map((node) => node.instanceId)
  );
  const previousLockedIds = new Set(existingLocked.map((node) => node.instanceId));
  const lastLockedId = nextLocked.length ? nextLocked[nextLocked.length - 1].instanceId : null;
  const lockedEndpoints = new Set(
    nextLocked
      .map((node) => {
        const endpoint = readPathEndpoint(node);
        return endpoint.entityType && endpoint.entityId
          ? `${endpoint.entityType}:${endpoint.entityId}`
          : '';
      })
      .filter(Boolean)
  );

  const keptFuture = [];
  for (const node of future) {
    const endpoint = readPathEndpoint(node);
    const endpointKey = endpoint.entityType && endpoint.entityId
      ? `${endpoint.entityType}:${endpoint.entityId}`
      : '';
    if (endpointKey && lockedEndpoints.has(endpointKey)) {
      removedIds.add(node.instanceId);
      continue;
    }
    keptFuture.push(node);
  }

  if (keptFuture.length) {
    const first = keptFuture[0];
    if (
      !first.parentInstanceId
      || previousLockedIds.has(first.parentInstanceId)
      || removedIds.has(first.parentInstanceId)
    ) {
      first.parentInstanceId = lastLockedId;
    }
  }
  for (const node of keptFuture) {
    if (node.parentInstanceId && removedIds.has(node.parentInstanceId)) {
      node.parentInstanceId = lastLockedId;
    }
  }

  if (path.gapAfterInstanceId && removedIds.has(path.gapAfterInstanceId)) {
    path.gapAfterInstanceId = lastLockedId;
  }
  if (path.gapBeforeInstanceId && removedIds.has(path.gapBeforeInstanceId)) {
    path.gapBeforeInstanceId = null;
    path.gapAfterInstanceId = null;
  }

  path.nodes = [...nextLocked, ...keptFuture];
  reorderPathNodesByLockedEndDate(path);
  healMissingGap(path);
  return true;
}

/**
 * Copy the edited profile steps onto every other career path.
 * @param {import('mongoose').Document} puzzle
 * @param {object} sourcePath
 * @returns {Promise<boolean>}
 */
async function mirrorLockedProfileSpine(puzzle, sourcePath) {
  if (!sourcePath) return false;
  let dirty = ensureProfileStepIds(sourcePath);
  const sourceLocked = orderSpineNodes(sourcePath).filter((node) => node.locked);
  if (!sourceLocked.length) return dirty;
  const sourceKey = lockedSpineKey(sourcePath);
  for (const path of puzzle.paths || []) {
    if (path.pathId === sourcePath.pathId) continue;
    if (lockedSpineKey(path) === sourceKey) continue;
    applyLockedSpine(path, sourceLocked);
    dirty = true;
  }
  if (dirty) puzzle.markModified('paths');
  return dirty;
}

/**
 * Put every path in the shape the canvas and the next-step tiles both use.
 * Closing a hole is reserved for loading and editing the path. Listing tiles
 * must not drop a hole the user still has to fill.
 * @param {import('mongoose').Document} puzzle
 * @param {{ closeGaps?: boolean, mirrorProfile?: boolean }} [options]
 */
async function settlePathShape(puzzle, options = {}) {
  let dirty = false;
  if (options.mirrorProfile) {
    const draft = findDraftPath(puzzle);
    if (draft && await mirrorLockedProfileSpine(puzzle, draft)) dirty = true;
  }
  for (const path of puzzle.paths || []) {
    if (reorderPathNodesByLockedEndDate(path)) dirty = true;
    if (healMissingGap(path)) dirty = true;
    if (options.closeGaps && await closeOpenGapIfReached(path, puzzle.userId)) dirty = true;
  }
  if (dirty) await puzzle.save();
  return puzzle;
}

async function getWorkspace(userId, options = {}) {
  const puzzle = await getOrCreateWorkspace(userId, options);
  await settlePathShape(puzzle, { closeGaps: true, mirrorProfile: true });
  return serializeWorkspace(puzzle);
}

/**
 * Offsets into the ranked pool, keyed by puzzle category.
 * @param {Record<string, number>|null|undefined} pages
 * @returns {Record<string, number>}
 */
function readNextStepPages(pages) {
  const out = {};
  if (!pages || typeof pages !== 'object') return out;
  const maxOffset = Math.max(0, NEXT_STEPS_POOL_PER_CATEGORY - NEXT_STEPS_PER_CATEGORY);
  for (const [rawCategory, rawOffset] of Object.entries(pages)) {
    const category = normalizePuzzleCategory(rawCategory);
    if (!category) continue;
    const offset = Math.floor(Number(rawOffset) || 0);
    if (offset <= 0) continue;
    out[category] = Math.min(offset, maxOffset);
  }
  return out;
}

/**
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pathId?: string, pages?: Record<string, number> }} [options]
 */
async function getNextSteps(userId, options = {}) {
  await ensurePuzzleCatalogSeededOnce();
  const puzzle = await settlePathShape(await getOrCreateWorkspace(userId));
  const path = findActivePath(puzzle, options.pathId);
  const tip = getPathTip(path);
  const gap = openGap(path);
  const userStepCount = countPlanningSteps(path);
  const freeSlots = Math.max(0, MAX_USER_PATH_STEPS - userStepCount);
  const gapPayload = gap
    ? {
        targetInstanceId: gap.target.instanceId,
        fromInstanceId: gap.fromNode?.instanceId || path.gapAfterInstanceId || null,
      }
    : null;

  if (!tip && !gap) {
    return {
      tip: null,
      graphFrom: null,
      stageCategory: '',
      allowedCategories: getAllowedNextCategories(''),
      steps: [],
      optionCounts: {},
      atStepLimit: false,
      userStepCount,
      maxUserSteps: MAX_USER_PATH_STEPS,
      gap: null,
    };
  }

  const attachTo = gap ? gap.fromNode : tip;
  if (!gap && isAtUserStepLimit(path)) {
    const stageCategory = resolveStageCategoryForPath(path, tip);
    return {
      tip: serializeNodeRef(tip, { locked: Boolean(tip.locked) }),
      graphFrom: null,
      stageCategory,
      allowedCategories: getAllowedNextCategories(stageCategory),
      steps: [],
      optionCounts: {},
      atStepLimit: true,
      userStepCount,
      maxUserSteps: MAX_USER_PATH_STEPS,
      gap: null,
    };
  }

  if (gap && (!attachTo || freeSlots <= 0)) {
    const stageCategory = attachTo ? resolveStageCategoryForPath(path, attachTo) : '';
    return {
      tip: tip ? serializeNodeRef(tip, { locked: Boolean(tip.locked) }) : null,
      graphFrom: attachTo ? serializeNodeRef(attachTo) : null,
      stageCategory,
      allowedCategories: getAllowedNextCategories(stageCategory),
      steps: [],
      optionCounts: {},
      atStepLimit: freeSlots <= 0,
      userStepCount,
      maxUserSteps: MAX_USER_PATH_STEPS,
      gap: gapPayload,
    };
  }

  const stageCategory = resolveStageCategoryForPath(path, attachTo);
  const credentialsForCategories = readExplicitCredentials(path, attachTo);
  const allowedCategories = categoriesWithApprenticeship(
    getAllowedNextCategories(stageCategory),
    stageCategory,
    credentialsForCategories
  );
  const linkCategories = schoolFormSuppressesFurtherApprenticeship(path, attachTo)
    ? allowedCategories.filter((category) => category !== 'apprenticeship')
    : allowedCategories;
  const { degree: profileDegree, domains: profileDomainSignals } = await profileSignalsFor(userId);
  const profileDomains = canonicalProfileDomains(profileDomainSignals);
  const { sources, anchorKey, seedChoice } = await resolveLinkSources({
    path,
    tip: attachTo,
    profileDegree,
  });

  const excludeKeys = new Set();
  for (const node of path.nodes || []) {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType) {
      excludeKeys.add(`${endpoint.entityType}:${endpoint.entityId}`);
    }
  }
  const pathPieceIds = (path.nodes || []).map((node) => node.pieceId).filter(Boolean);
  if (pathPieceIds.length) {
    const pathPieceDocs = await PuzzlePiece.find({ _id: { $in: pathPieceIds } })
      .select('escoId entityType entityId')
      .lean();
    for (const doc of pathPieceDocs) {
      const endpoint = endpointFromPiece(doc);
      if (endpoint.entityType) {
        excludeKeys.add(`${endpoint.entityType}:${endpoint.entityId}`);
      }
    }
  }

  const coolEscoIds = await listCoolEscoIds(userId);
  const credentials = credentialsForCategories;
  const orderedSpine = orderSpineNodes(path);
  const attachIndex = orderedSpine.findIndex((node) => node.instanceId === attachTo.instanceId);
  const priorNodes = attachIndex === -1 ? orderedSpine : orderedSpine.slice(0, attachIndex + 1);
  const heldQualifications = await heldQualificationsForNodes(priorNodes, profileDegree);
  const fieldContext = await fieldContextForSpine(priorNodes);
  const pageByCategory = readNextStepPages(options.pages);
  const pageOptions = {
    perCategory: NEXT_STEPS_POOL_PER_CATEGORY,
    pageLimit: NEXT_STEPS_PER_CATEGORY,
    pageByCategory,
  };
  const linkedSteps = gap
    ? await generateBridgeSteps({
        sources,
        anchorKey,
        allowedCategories: linkCategories,
        excludeKeys,
        coolEscoIds,
        profileDomains,
        stageCategory,
        seedChoice,
        credentials,
        heldQualifications,
        fieldContext,
        ...pageOptions,
        target: readPathEndpoint(gap.target),
        targetCategory: getNodeDisplayCategory(gap.target),
        maxHops: freeSlots,
      })
    : await generateLinkSteps({
        sources,
        anchorKey,
        allowedCategories: linkCategories,
        excludeKeys,
        coolEscoIds,
        profileDomains,
        stageCategory,
        seedChoice,
        credentials,
        heldQualifications,
        fieldContext,
        ...pageOptions,
      });
  const optionCounts = { ...(linkedSteps.optionCounts || {}) };
  for (const category of Object.keys(optionCounts)) {
    if (!linkCategories.includes(category)) delete optionCounts[category];
  }
  const steps = filterStepsByAllowedCategories(linkedSteps, linkCategories);
  const continuations = await generateCredentialContinuations({
    path,
    tip: attachTo,
    profileDegree,
    stageCategory,
    excludeKeys,
    coolEscoIds,
    profileDomains,
    heldQualifications,
    fieldContext,
  });
  const gapContinuations = gap
    ? await continuationsThatFillGap(
      continuations,
      readPathEndpoint(gap.target),
      getNodeDisplayCategory(gap.target),
      fieldContext
    )
    : continuations;
  const seen = new Set();
  for (const step of steps) {
    if (step?.piece?.entityType && step?.piece?.entityId) {
      seen.add(`${step.piece.entityType}:${step.piece.entityId}`);
    }
  }
  for (const step of gapContinuations) {
    const key = `${step.piece?.entityType}:${step.piece?.entityId}`;
    if (!step?.piece?.entityType || seen.has(key)) continue;
    seen.add(key);
    steps.push(step);
  }

  return {
    tip: tip ? serializeNodeRef(tip, { locked: Boolean(tip.locked) }) : null,
    graphFrom: serializeNodeRef(attachTo),
    stageCategory,
    allowedCategories,
    seedChoice,
    steps,
    optionCounts,
    atStepLimit: false,
    userStepCount,
    maxUserSteps: MAX_USER_PATH_STEPS,
    gap: gapPayload,
    profileDomains,
  };
}

function httpError(message, status, code) {
  const err = new Error(message);
  err.status = status;
  if (code) err.code = code;
  return err;
}

/**
 * How a searched piece sits on the path the person is building.
 * `direct` appends it. `gap` places it with an open hole in front of it.
 * @param {{
 *   already?: boolean,
 *   closed?: boolean,
 *   qualification?: boolean,
 *   freeSlots?: number,
 *   openGap?: boolean,
 *   direct?: boolean,
 *   bridgeWithinBudget?: boolean,
 * }} input
 * @returns {{ placement: 'direct'|'gap'|'blocked', reason: string|null }}
 */
function placementForFit({
  already = false,
  closed = false,
  qualification = false,
  freeSlots = 0,
  openGap: gapOpen = false,
  direct = false,
  bridgeWithinBudget = false,
} = {}) {
  if (already) return { placement: 'blocked', reason: 'already_on_path' };
  if (freeSlots <= 0) return { placement: 'blocked', reason: 'step_limit' };
  if (closed) return { placement: 'blocked', reason: 'closed' };
  if (qualification) return { placement: 'blocked', reason: 'qualification' };
  if (gapOpen) {
    return direct
      ? { placement: 'direct', reason: null }
      : { placement: 'blocked', reason: 'no_route' };
  }
  if (direct) return { placement: 'direct', reason: null };
  if (bridgeWithinBudget) return { placement: 'gap', reason: null };
  return { placement: 'blocked', reason: 'no_route' };
}


/**
 * Load the working path and the catalog piece an add is about to use.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pieceId?: string, pathId?: string }} body
 */
async function loadActivePiece(userId, body = {}) {
  await ensurePuzzleCatalogSeededOnce();
  const pieceId = body.pieceId;
  if (!pieceId) throw httpError('pieceId is required', 400);

  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, body.pathId);
  rejectDirectFavoriteEdit(path);

  if (isAtUserStepLimit(path)) {
    throw httpError(
      `You can plan up to ${MAX_USER_PATH_STEPS} steps ahead on this path`,
      400,
      'step_limit'
    );
  }

  const tip = getPathTip(path);
  const gap = openGap(path);
  const attachTo = gap ? gap.fromNode : tip;
  if (!attachTo) {
    throw httpError(
      gap ? 'The open step has no starting point' : 'Path has no tip',
      400,
      'no_attach'
    );
  }

  const selectedPiece = await PuzzlePiece.findOne({
    _id: pieceId,
    status: 'active',
  }).lean();
  if (!selectedPiece) throw httpError('Puzzle piece not found', 404);
  return { puzzle, path, selectedPiece };
}

const HIGHER_EDUCATION_PROFILE_DEGREES = new Set([
  'bachelors',
  'masters',
  'phd',
  'staatsexamen',
]);

const DEGREE_PIECE_KEYS = new Set([
  'edu.bachelors',
  'edu.masters',
  'edu.phd',
  'edu.staatsexamen',
]);

/**
 * Nodes from the start of the path through `attachTo`.
 * @param {object} path
 * @param {object|null|undefined} attachTo
 */
function spineThroughAttach(path, attachTo) {
  const ordered = orderSpineNodes(path);
  if (!attachTo?.instanceId) return ordered;
  const index = ordered.findIndex((node) => node.instanceId === attachTo.instanceId);
  if (index === -1) return ordered;
  return ordered.slice(0, index + 1);
}

/**
 * A bachelor, master's, PhD, or Staatsexamen is already completed or planned.
 * @param {object} path
 * @param {object|null|undefined} attachTo
 * @param {string} [profileDegree]
 */
function pathHoldsHigherEducation(path, attachTo, profileDegree) {
  if (HIGHER_EDUCATION_PROFILE_DEGREES.has(String(profileDegree || '').trim())) return true;
  return spineThroughAttach(path, attachTo).some((node) => {
    if (readPathEndpoint(node).entityType === 'studyProgram') return true;
    return DEGREE_PIECE_KEYS.has(String(node.pieceKey || ''));
  });
}

/**
 * Someone who already holds a degree may start another first degree or an
 * apprenticeship. That is not a usual next step, so the suggestion list omits
 * it. Search can still add it, because the degree shows the entrance
 * qualification is already met.
 * @param {object} path
 * @param {object|null|undefined} attachTo
 * @param {{ entityType?: string, entityId?: string }} target
 * @param {string} [profileDegree]
 * @returns {Promise<boolean>}
 */
async function degreeHolderMayAddLateral(path, attachTo, target, profileDegree) {
  if (!pathHoldsHigherEducation(path, attachTo, profileDegree)) return false;
  if (!(await catalogTargetIsOpen(target))) return false;
  if (target.entityType === 'apprenticeship') return true;
  if (target.entityType !== 'studyProgram' || !target.entityId) return false;
  const doc = await StudyProgram.findOne({ key: target.entityId })
    .select('degreeLevel status')
    .lean();
  return Boolean(doc && doc.status !== 'deprecated' && FIRST_DEGREE_LEVELS.has(doc.degreeLevel));
}

/**
 * Same acceptance rules as appending a step, without writing the path.
 * A school that still needs an apprenticeship (Berufsoberschule) is not a
 * direct add: the caller can still place it behind a gap.
 * A degree holder may also add another first degree or an apprenticeship
 * directly. Those stay out of the suggested next steps.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {object} path
 * @param {object} selectedPiece
 */
async function evaluateDirectAppend(userId, path, selectedPiece) {
  const tip = getPathTip(path);
  const gap = openGap(path);
  const attachTo = gap ? gap.fromNode : tip;
  const stageCategory = attachTo ? resolveStageCategoryForPath(path, attachTo) : '';
  const target = endpointFromPiece(selectedPiece);
  const { degree: profileDegree, domains: profileDomains } = await profileSignalsFor(userId);
  const coolEscoIds = await listCoolEscoIds(userId);
  const { sources, anchorKey, seedChoice } = attachTo
    ? await resolveLinkSources({ path, tip: attachTo, profileDegree })
    : { sources: [], anchorKey: '', seedChoice: null };

  let stepContext = null;
  const contextBeforeAttach = async () => {
    if (stepContext) return stepContext;
    const spine = orderSpineNodes(path);
    const attachIndex = attachTo
      ? spine.findIndex((item) => item.instanceId === attachTo.instanceId)
      : -1;
    const priorNodes = attachIndex === -1 ? spine : spine.slice(0, attachIndex + 1);
    stepContext = {
      held: await heldQualificationsForNodes(priorNodes, profileDegree),
      fieldContext: await fieldContextForSpine(priorNodes),
    };
    return stepContext;
  };

  const base = {
    attachTo,
    gap,
    stageCategory,
    target,
    selectedPiece,
    profileDegree,
    profileDomains,
    coolEscoIds,
    contextBeforeAttach,
  };
  const fail = (code, message, status = 400) => ({
    ok: false,
    code,
    message,
    status,
    ...base,
  });

  if (!attachTo) {
    return fail(
      'no_attach',
      gap ? 'The open step has no starting point' : 'Path has no tip'
    );
  }

  const catalogOpen = await catalogTargetIsOpen(target);
  const secondApprenticeship = (
    target.entityType === 'apprenticeship'
    && schoolFormSuppressesFurtherApprenticeship(path, attachTo)
  );
  let allowed = false;
  let viaContinuation = false;
  if (catalogOpen && !secondApprenticeship) {
    allowed = await hasCatalogLink(sources, target);
    if (!allowed && !sources.length) {
      allowed = await isEntrySchoolChoice(anchorKey, target);
    }
    if (!allowed && seedChoice) {
      allowed = await matchesSeedChoice(seedChoice, target);
    }
    if (!allowed) {
      viaContinuation = await isCredentialContinuation({
        path,
        tip: attachTo,
        profileDegree,
        stageCategory,
        target,
        coolEscoIds,
        profileDomains,
      });
      if (viaContinuation && gap) {
        const gapTarget = readPathEndpoint(gap.target);
        const gapCategory = getNodeDisplayCategory(gap.target);
        if (target.entityType === 'schoolform') {
          const { held, fieldContext } = await contextBeforeAttach();
          viaContinuation = await attainableSchoolOpensTarget(
            target,
            gapTarget,
            held,
            fieldContext
          );
        } else {
          viaContinuation = await reachesCatalogTarget({
            start: target,
            target: gapTarget,
            targetCategory: gapCategory,
            maxHops: 1,
          });
        }
      }
      allowed = viaContinuation;
    }
  }
  const credentials = readExplicitCredentials(path, attachTo);
  if (
    credentials.length
    && (target.entityType === 'studyProgram'
      || target.entityType === 'apprenticeship'
      || target.entityType === 'schoolform')
  ) {
    const model = {
      studyProgram: StudyProgram,
      apprenticeship: Apprenticeship,
      schoolform: SchoolForm,
    }[target.entityType];
    const doc = await model.findOne({ key: target.entityId })
      .select('key degreeLevel routes entryLevel status')
      .lean();
    const matches = catalogDocMatchesCredentials(target.entityType, doc, credentials);
    if (!matches) {
      allowed = false;
    } else if (
      !allowed
      && !secondApprenticeship
      && (target.entityType === 'studyProgram' || target.entityType === 'apprenticeship')
    ) {
      allowed = true;
      viaContinuation = true;
    }
  }
  if (!allowed && !gap && await degreeHolderMayAddLateral(
    path,
    attachTo,
    target,
    profileDegree
  )) {
    allowed = true;
    viaContinuation = true;
  }
  if (!allowed) {
    return fail('not_next', 'Selected piece is not a valid next step from the current tip');
  }

  const endpointAlreadyOnPath = (path.nodes || []).some((node) => {
    const existing = readPathEndpoint(node);
    return existing.entityType === target.entityType
      && existing.entityId === target.entityId;
  });
  if (endpointAlreadyOnPath) {
    return fail('already', 'Piece is already on this path');
  }

  const allowedCategories = categoriesWithApprenticeship(
    getAllowedNextCategories(stageCategory),
    stageCategory,
    credentials
  );
  const selectedCategory =
    normalizePuzzleCategory(selectedPiece.category) || selectedPiece.category;
  if (
    !viaContinuation &&
    allowedCategories.length &&
    selectedCategory &&
    !allowedCategories.includes(selectedCategory)
  ) {
    return fail(
      'category',
      'Selected piece is not a valid next-step category from the current path stage'
    );
  }

  const alreadyOnPath = (path.nodes || []).some(
    (node) => String(node.pieceId) === String(selectedPiece._id)
  );
  if (alreadyOnPath) return fail('already', 'Piece is already on this path');

  if (!categoryAllowsEntity(selectedCategory, target.entityType)) {
    return fail(
      'category',
      'Selected piece is not a valid next-step category from the current path stage'
    );
  }

  if (gap) {
    const freeSlots = Math.max(0, MAX_USER_PATH_STEPS - countPlanningSteps(path));
    const gapTarget = readPathEndpoint(gap.target);
    let reaches = await reachesCatalogTarget({
      start: target,
      target: gapTarget,
      targetCategory: getNodeDisplayCategory(gap.target),
      maxHops: freeSlots,
    });
    if (!reaches && target.entityType === 'schoolform') {
      const { held, fieldContext } = await contextBeforeAttach();
      reaches = await attainableSchoolOpensTarget(target, gapTarget, held, fieldContext);
    }
    if (!reaches) {
      return fail('gap_reach', 'Selected piece does not reach the step after the open place');
    }
  }

  if (target.entityType === 'schoolform' && target.entityId === 'school.berufsoberschule') {
    const { fieldContext } = await contextBeforeAttach();
    if (!fieldContext.hasApprenticeship) {
      return fail('bos', 'Selected piece is not a valid next step from the current tip');
    }
  }

  return { ok: true, code: null, message: '', status: 200, viaContinuation, ...base };
}

/**
 * Leaving certificate for a school step. Direct adds keep the Berufsoberschule
 * rule. A gap target can be placed before that apprenticeship is on the path.
 * @param {object} decision
 * @param {unknown} credential
 * @param {{ enforceBos?: boolean }} [options]
 */
async function schoolCredentialFor(decision, credential, { enforceBos = true } = {}) {
  const target = decision.target;
  if (target.entityType !== 'schoolform') return null;
  const { held, fieldContext } = await decision.contextBeforeAttach();
  if (
    enforceBos
    && target.entityId === 'school.berufsoberschule'
    && !fieldContext.hasApprenticeship
  ) {
    throw httpError('Selected piece is not a valid next step from the current tip', 400, 'bos');
  }
  return resolveAttainableCredential(target, credential, held, '', fieldContext);
}

function buildUserNode(decision, schoolCredential) {
  const { selectedPiece, target, attachTo } = decision;
  return {
    instanceId: newId(),
    pieceId: selectedPiece._id,
    pieceKey: selectedPiece.key,
    entityType: target.entityType,
    entityId: target.entityId,
    parentInstanceId: attachTo.instanceId,
    locked: false,
    source: 'user',
    addedAt: new Date(),
    snapshot: {
      title: selectedPiece.title,
      shortDescription: selectedPiece.shortDescription,
      category: selectedPiece.category,
      credential: schoolCredential,
    },
  };
}

async function commitDirectPiece(puzzle, path, decision, credential) {
  const schoolCredential = await schoolCredentialFor(decision, credential, { enforceBos: true });
  const node = buildUserNode(decision, schoolCredential);
  const gap = decision.gap;
  if (gap) {
    gap.target.parentInstanceId = node.instanceId;
    const closes = await catalogStepAllowedFrom({
      path,
      fromNode: node,
      toNode: gap.target,
      profileDegree: decision.profileDegree,
      coolEscoIds: decision.coolEscoIds,
      profileDomains: decision.profileDomains,
    });
    if (closes) clearPathGap(path);
  }
  path.nodes.push(node);
  path.updatedAt = new Date();
  puzzle.activePathId = path.pathId;
  puzzle.markModified('paths');
  await puzzle.save();
  return serializeWorkspace(puzzle);
}

/**
 * Place the piece on the spine and leave the open hole in front of it.
 * @param {object} puzzle
 * @param {object} path
 * @param {object} decision
 * @param {unknown} credential
 */
async function commitGapPiece(puzzle, path, decision, credential) {
  const schoolCredential = await schoolCredentialFor(decision, credential, { enforceBos: false });
  const node = buildUserNode(decision, schoolCredential);
  path.gapBeforeInstanceId = node.instanceId;
  path.gapAfterInstanceId = decision.attachTo.instanceId;
  path.nodes.push(node);
  path.updatedAt = new Date();
  puzzle.activePathId = path.pathId;
  puzzle.markModified('paths');
  await puzzle.save();
  return serializeWorkspace(puzzle);
}

/**
 * Append a catalog piece to the active tip (linear spine).
 * The piece must be the target of a catalog link from the current step,
 * a continuation of a credential the path still holds, an entry school form when
 * the profile has no certificate, or the apprenticeship or study program that
 * names an otherwise generic education seed.
 * Inside an open hole, a continuation is accepted only when it directly opens
 * the fixed later step: a school whose attainable certificate opens that first
 * degree, or any other continuation one catalog link away.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pieceId: string, pathId?: string, credential?: unknown }} body
 */
async function appendPiece(userId, body = {}) {
  const { puzzle, path, selectedPiece } = await loadActivePiece(userId, body);
  const decision = await evaluateDirectAppend(userId, path, selectedPiece);
  if (!decision.ok) throw httpError(decision.message, decision.status, decision.code);
  return commitDirectPiece(puzzle, path, decision, body.credential);
}

async function endpointKeysOnPath(path) {
  const excludeKeys = new Set();
  for (const node of path.nodes || []) {
    const endpoint = readPathEndpoint(node);
    if (endpoint.entityType) {
      excludeKeys.add(`${endpoint.entityType}:${endpoint.entityId}`);
    }
  }
  const pathPieceIds = (path.nodes || []).map((node) => node.pieceId).filter(Boolean);
  if (pathPieceIds.length) {
    const pathPieceDocs = await PuzzlePiece.find({ _id: { $in: pathPieceIds } })
      .select('escoId entityType entityId')
      .lean();
    for (const doc of pathPieceDocs) {
      const endpoint = endpointFromPiece(doc);
      if (endpoint.entityType) {
        excludeKeys.add(`${endpoint.entityType}:${endpoint.entityId}`);
      }
    }
  }
  return excludeKeys;
}

/**
 * Held qualifications and the step new pieces attach to.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {object} path
 */
async function pathStepContext(userId, path) {
  const tip = getPathTip(path);
  const gap = openGap(path);
  const attachTo = gap ? gap.fromNode : tip;
  const { degree: profileDegree, domains: profileDomains } = await profileSignalsFor(userId);
  const ordered = orderSpineNodes(path);
  const attachIndex = attachTo
    ? ordered.findIndex((node) => node.instanceId === attachTo.instanceId)
    : -1;
  const priorNodes = attachIndex === -1 ? ordered : ordered.slice(0, attachIndex + 1);
  const heldQualifications = await heldQualificationsForNodes(priorNodes, profileDegree);
  const fieldContext = await fieldContextForSpine(priorNodes);
  const stageCategory = attachTo ? resolveStageCategoryForPath(path, attachTo) : '';
  return {
    tip,
    gap,
    attachTo,
    profileDegree,
    profileDomains,
    heldQualifications,
    fieldContext,
    stageCategory,
  };
}

/**
 * True when the next-step list can still offer something that reaches `target`
 * within `maxHops` additions.
 */
async function gapCanBeFilled(userId, path, stepContext, target, targetCategory, maxHops) {
  if (!stepContext?.attachTo || !target?.entityType || !target?.entityId || maxHops < 1) {
    return false;
  }
  const credentials = readExplicitCredentials(path, stepContext.attachTo);
  const allowedCategories = categoriesWithApprenticeship(
    getAllowedNextCategories(stepContext.stageCategory),
    stepContext.stageCategory,
    credentials
  );
  const linkCategories = schoolFormSuppressesFurtherApprenticeship(path, stepContext.attachTo)
    ? allowedCategories.filter((category) => category !== 'apprenticeship')
    : allowedCategories;
  const { sources, anchorKey, seedChoice } = await resolveLinkSources({
    path,
    tip: stepContext.attachTo,
    profileDegree: stepContext.profileDegree,
  });
  const excludeKeys = await endpointKeysOnPath(path);
  const coolEscoIds = await listCoolEscoIds(userId);
  const bridges = await generateBridgeSteps({
    sources,
    anchorKey,
    allowedCategories: linkCategories,
    excludeKeys,
    coolEscoIds,
    profileDomains: stepContext.profileDomains,
    stageCategory: stepContext.stageCategory,
    seedChoice,
    credentials,
    heldQualifications: stepContext.heldQualifications,
    fieldContext: stepContext.fieldContext,
    perCategory: 1,
    returnTargets: true,
    target,
    targetCategory,
    maxHops,
  });
  if (Array.isArray(bridges) && bridges.length > 0) return true;
  const continuations = await generateCredentialContinuations({
    path,
    tip: stepContext.attachTo,
    profileDegree: stepContext.profileDegree,
    stageCategory: stepContext.stageCategory,
    excludeKeys,
    coolEscoIds,
    profileDomains: stepContext.profileDomains,
    heldQualifications: stepContext.heldQualifications,
    fieldContext: stepContext.fieldContext,
  });
  const filling = await continuationsThatFillGap(
    continuations,
    target,
    targetCategory,
    stepContext.fieldContext
  );
  return filling.length > 0;
}

async function catalogDocsFor(entityType, ids) {
  if (!ids.length || entityType === 'role') return new Map();
  const model = {
    apprenticeship: Apprenticeship,
    schoolform: SchoolForm,
    studyProgram: StudyProgram,
  }[entityType];
  if (!model) return new Map();
  const docs = await model.find({ key: { $in: ids } }).lean();
  return new Map(docs.map((doc) => [doc.key, doc]));
}

/**
 * Catalog matches for one puzzle category, in search rank order.
 * School forms use the category this path stage would give them.
 */
async function searchCategoryHits({ category, query, lang, stageCategory }) {
  if (category === 'occupation') {
    const hits = await searchRoleCatalogItems({ query, lang, limit: 0 });
    return hits.map((hit) => ({
      entityType: 'role',
      entityId: hit.entityId,
      category: 'occupation',
      doc: hit.doc,
      degreeLevel: null,
    }));
  }
  const entityType = category === 'university'
    ? 'studyProgram'
    : category === 'apprenticeship'
      ? 'apprenticeship'
      : 'schoolform';
  const hits = await searchCatalogItems({
    entityType,
    query,
    lang,
    limit: 0,
  });
  if (entityType !== 'schoolform') {
    const pieceCategory = entityType === 'studyProgram' ? 'university' : 'apprenticeship';
    return hits.map((hit) => ({
      entityType,
      entityId: hit.entityId,
      category: pieceCategory,
      doc: null,
      degreeLevel: hit.degreeLevel || null,
    }));
  }
  const docs = await catalogDocsFor(entityType, hits.map((hit) => hit.entityId));
  const rows = [];
  for (const hit of hits) {
    const doc = docs.get(hit.entityId);
    if (!doc) continue;
    const pieceCategory = puzzleCategoryForCatalog(entityType, doc, stageCategory);
    if (pieceCategory !== category) continue;
    rows.push({
      entityType,
      entityId: hit.entityId,
      category: pieceCategory,
      doc,
      degreeLevel: entityType === 'studyProgram' ? (doc.degreeLevel || null) : null,
    });
  }
  return rows;
}

/**
 * Puzzle categories that have at least one catalog title for this query.
 * School and further education share the school-form search, then split by
 * the category this path stage would show.
 * @param {{ query: string, lang: string, stageCategory: string }} args
 * @returns {Promise<string[]>}
 */
async function categoriesMatchingQuery({ query, lang, stageCategory }) {
  const [schoolHits, apprenticeships, programs, roles] = await Promise.all([
    searchCatalogItems({ entityType: 'schoolform', query, lang, limit: 0 }),
    searchCatalogItems({ entityType: 'apprenticeship', query, lang, limit: 1 }),
    searchCatalogItems({ entityType: 'studyProgram', query, lang, limit: 1 }),
    searchRoleCatalogItems({ query, lang, limit: 1 }),
  ]);
  const present = new Set();
  if (apprenticeships.length) present.add('apprenticeship');
  if (programs.length) present.add('university');
  if (roles.length) present.add('occupation');
  if (schoolHits.length) {
    const docs = await catalogDocsFor(
      'schoolform',
      schoolHits.map((hit) => hit.entityId)
    );
    for (const hit of schoolHits) {
      const doc = docs.get(hit.entityId);
      if (!doc) continue;
      const pieceCategory = puzzleCategoryForCatalog('schoolform', doc, stageCategory);
      if (pieceCategory) present.add(pieceCategory);
    }
  }
  return PUZZLE_CATEGORIES.filter((category) => present.has(category));
}

function pathHasEndpoint(path, target) {
  return (path.nodes || []).some((node) => {
    const existing = readPathEndpoint(node);
    return existing.entityType === target.entityType
      && existing.entityId === target.entityId;
  });
}

const FORWARD_LINK_RELATIONS = ['leads_to', 'advancement'];
const DOMAIN_ROLE_CAP = 400;
const DOMAIN_LINK_CAP = 400;
const DOMAIN_PREP_TTL_MS = 20000;
const DOMAIN_PREP_CACHE_MAX = 24;
const domainPrepCache = new Map();

function localizedCatalogTitle(title, lang) {
  if (!title) return '';
  if (typeof title === 'string') return title;
  const preferred = lang === 'en' ? title.en : title.de;
  return String(preferred || title.en || title.de || '').trim();
}

function catalogTitleMatch(doc, query, lang) {
  const title = localizedCatalogTitle(doc?.title, lang);
  const altTitles = lang === 'de'
    ? (Array.isArray(doc?.altTitlesDe) && doc.altTitlesDe.length ? doc.altTitlesDe : doc?.altTitles)
    : doc?.altTitles;
  const match = classifyOccupationSearchMatch(
    doc,
    { title, altTitles: Array.isArray(altTitles) ? altTitles : [] },
    query
  );
  return {
    title,
    matchQuality: match.matchQuality,
    matched: match.matchQuality < 2,
  };
}

/**
 * How one catalog hit sits on the path.
 * @returns {Promise<{ placement: string, reason: string|null, piece: object, matchQuality: number, sortTitle: string }|null>}
 */
async function classifySearchHit(userId, path, stepContext, freeSlots, hit) {
  const target = { entityType: hit.entityType, entityId: hit.entityId };
  let pieceDoc = null;
  try {
    pieceDoc = await ensureCatalogPiece({
      entityType: hit.entityType,
      entityId: hit.entityId,
      category: hit.category,
      doc: hit.doc,
    });
  } catch (err) {
    return null;
  }
  const serialized = serializePiece(pieceDoc);
  if (hit.degreeLevel) serialized.degreeLevel = hit.degreeLevel;

  let qualification = false;
  if (hit.entityType === 'schoolform') {
    const offered = offeredQualifications(hit.entityId, hit.doc?.qualifications);
    const attainable = attainableQualifications(
      offered,
      stepContext.heldQualifications,
      '',
      stepContext.fieldContext
        ? { ...stepContext.fieldContext, formId: hit.entityId }
        : null
    );
    if (offered.length && !attainable.length) qualification = true;
    else if (attainable.length) serialized.qualifications = attainable;
  }

  const already = pathHasEndpoint(path, target)
    || (path.nodes || []).some((node) => String(node.pieceId) === String(pieceDoc._id));
  const closed = !(await catalogTargetIsOpen(target));
  let direct = false;
  let bridgeWithinBudget = false;
  const needsFit = !already && !closed && !qualification && freeSlots > 0 && stepContext.attachTo;
  if (needsFit) {
    const decision = await evaluateDirectAppend(userId, path, pieceDoc);
    direct = Boolean(decision.ok);
    const gapOpen = Boolean(stepContext.gap);
    if (!direct && !gapOpen && decision.code !== 'no_attach') {
      bridgeWithinBudget = await gapCanBeFilled(
        userId,
        path,
        stepContext,
        target,
        hit.category,
        freeSlots
      );
    }
    if (
      !direct
      && decision.code === 'bos'
      && !stepContext.gap
      && !bridgeWithinBudget
    ) {
      qualification = true;
    }
  }

  const fit = placementForFit({
    already,
    closed,
    qualification,
    freeSlots,
    openGap: Boolean(stepContext.gap),
    direct,
    bridgeWithinBudget,
  });
  return {
    placement: fit.placement,
    reason: fit.reason,
    piece: serialized,
    matchQuality: Number.isFinite(hit.matchQuality) ? hit.matchQuality : 1,
    sortTitle: hit.sortTitle || localizedCatalogTitle(hit.doc?.title || serialized.title, 'en'),
  };
}

async function roleDocsInDomain(domain) {
  const values = listOccupationDomainFilterValues(domain);
  if (!values.length) return [];
  return CareerPath.find(mergeSimulationPoolFilter({ domain: { $in: values } }))
    .select('escoId title altTitles altTitlesDe')
    .limit(DOMAIN_ROLE_CAP)
    .lean();
}

/**
 * Apprenticeships or study programs with a forward link toward a role,
 * including one catalog step in between.
 */
async function idsLeadingTowardRoles(roleIds, entityType) {
  const ids = [...new Set(roleIds.map((id) => String(id || '').trim()).filter(Boolean))].slice(0, DOMAIN_ROLE_CAP);
  if (!ids.length) return [];
  const direct = await Link.find({
    toType: 'role',
    toId: { $in: ids },
    fromType: entityType,
    relationType: { $in: FORWARD_LINK_RELATIONS },
    directed: { $ne: false },
  }).select('fromId').limit(DOMAIN_LINK_CAP).lean();
  const first = [...new Set(direct.map((link) => link.fromId).filter(Boolean))];
  if (!first.length) return first;
  const second = await Link.find({
    toType: entityType,
    toId: { $in: first.slice(0, 80) },
    fromType: entityType,
    relationType: { $in: FORWARD_LINK_RELATIONS },
    directed: { $ne: false },
  }).select('fromId').limit(DOMAIN_LINK_CAP).lean();
  return [...new Set([...first, ...second.map((link) => link.fromId).filter(Boolean)])];
}

function readDomainPrep(key) {
  const entry = domainPrepCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.at > DOMAIN_PREP_TTL_MS) {
    domainPrepCache.delete(key);
    return null;
  }
  return entry.value;
}

function writeDomainPrep(key, value) {
  domainPrepCache.set(key, { at: Date.now(), value });
  if (domainPrepCache.size <= DOMAIN_PREP_CACHE_MAX) return;
  const oldest = domainPrepCache.keys().next().value;
  domainPrepCache.delete(oldest);
}

function domainPrepKey(userId, path, stepContext, domain, freeSlots) {
  const attach = stepContext.attachTo;
  const endpoint = attach ? readPathEndpoint(attach) : {};
  const updated = path.updatedAt instanceof Date
    ? path.updatedAt.getTime()
    : String(path.updatedAt || '');
  return [
    String(userId),
    String(path._id || ''),
    updated,
    String((path.nodes || []).length),
    endpoint.entityType || '',
    endpoint.entityId || '',
    stepContext.stageCategory || '',
    stepContext.gap ? String(stepContext.gap.target?.instanceId || 'gap') : '',
    domain,
    freeSlots,
    String(stepContext.profileDegree || ''),
  ].join('|');
}

/**
 * Shared domain graph: which occupations belong to the industry, which
 * training leads toward them, and which catalog steps the path can reach.
 * Paging and category changes reuse this for a short time.
 */
async function prepareDomainSearch(userId, path, stepContext, domain, freeSlots) {
  const cacheKey = domainPrepKey(userId, path, stepContext, domain, freeSlots);
  const cached = readDomainPrep(cacheKey);
  if (cached) return cached;

  const gapOpen = Boolean(stepContext.gap);
  const credentials = stepContext.attachTo
    ? readExplicitCredentials(path, stepContext.attachTo)
    : [];
  const allowedCategories = stepContext.attachTo
    ? categoriesWithApprenticeship(
      getAllowedNextCategories(stepContext.stageCategory),
      stepContext.stageCategory,
      credentials
    )
    : [];
  const suppressApprenticeship = stepContext.attachTo
    ? schoolFormSuppressesFurtherApprenticeship(path, stepContext.attachTo)
    : false;
  const linkCategories = suppressApprenticeship
    ? allowedCategories.filter((category) => category !== 'apprenticeship')
    : allowedCategories;

  const [roleDocs, linkSources, excludeKeys] = await Promise.all([
    roleDocsInDomain(domain),
    stepContext.attachTo
      ? resolveLinkSources({
        path,
        tip: stepContext.attachTo,
        profileDegree: stepContext.profileDegree,
      })
      : Promise.resolve({ sources: [], anchorKey: '', seedChoice: null }),
    endpointKeysOnPath(path),
  ]);
  const roleIds = roleDocs.map((doc) => doc.escoId).filter(Boolean);
  const sources = linkSources.sources || [];
  const interestKeys = new Set(roleIds.map((id) => `role:${id}`));

  const [apprenticeshipIds, programIds] = await Promise.all([
    idsLeadingTowardRoles(roleIds, 'apprenticeship'),
    idsLeadingTowardRoles(roleIds, 'studyProgram'),
  ]);
  for (const id of apprenticeshipIds) interestKeys.add(`apprenticeship:${id}`);
  for (const id of programIds) interestKeys.add(`studyProgram:${id}`);

  const gapTarget = gapOpen ? readPathEndpoint(stepContext.gap.target) : null;
  const [reach, gapReach] = await Promise.all([
    forwardReachFromSources({
      sources,
      stageCategory: stepContext.stageCategory,
      maxDistance: gapOpen ? 1 : Math.max(1, freeSlots + 1),
      excludeKeys,
      allowedCategories: linkCategories,
      credentials,
      heldQualifications: stepContext.heldQualifications,
      fieldContext: stepContext.fieldContext,
      interestKeys,
    }),
    gapOpen && freeSlots > 0 && gapTarget?.entityType
      ? endpointsThatReachTarget(
        gapTarget,
        getNodeDisplayCategory(stepContext.gap.target),
        freeSlots
      )
      : Promise.resolve(null),
  ]);

  const entrySchool = !gapOpen && !sources.length && linkSources.anchorKey === 'edu.none';
  if (entrySchool) {
    const forms = await SchoolForm.find({ status: 'active', entryLevel: 'none' })
      .select('key')
      .limit(40)
      .lean();
    for (const form of forms) {
      const key = `schoolform:${form.key}`;
      if (!form.key || excludeKeys.has(key) || reach.has(key)) continue;
      reach.set(key, {
        distance: 1,
        category: 'school',
        entityType: 'schoolform',
        entityId: form.key,
      });
    }
  }

  const extraSchoolFillers = new Set();
  if (gapReach && gapTarget?.entityType) {
    const pending = [];
    for (const [key, info] of reach) {
      if (info.entityType !== 'schoolform' || info.distance !== 1 || gapReach.has(key)) continue;
      pending.push({ key, entityId: info.entityId });
    }
    await Promise.all(pending.map(async (school) => {
      const opens = await attainableSchoolOpensTarget(
        { entityType: 'schoolform', entityId: school.entityId },
        gapTarget,
        stepContext.heldQualifications,
        stepContext.fieldContext
      );
      if (opens) extraSchoolFillers.add(school.key);
    }));
  }

  const prepared = {
    roleDocs,
    apprenticeshipIds,
    programIds,
    reach,
    gapReach,
    extraSchoolFillers,
    credentials,
    holdsDegree: !gapOpen && pathHoldsHigherEducation(
      path,
      stepContext.attachTo,
      stepContext.profileDegree
    ),
    seedChoice: linkSources.seedChoice || null,
    entrySchool,
    suppressApprenticeship,
    freeSlots,
    fieldContext: stepContext.fieldContext,
    heldQualifications: stepContext.heldQualifications,
    stageCategory: stepContext.stageCategory,
    gapOpen,
  };
  writeDomainPrep(cacheKey, prepared);
  return prepared;
}

function domainMemberHit(entityType, entityId, category, doc, degreeLevel, matchQuality, sortTitle) {
  return {
    entityType,
    entityId,
    category,
    doc,
    degreeLevel: degreeLevel || null,
    matchQuality,
    sortTitle,
  };
}

/**
 * Direct, gap, or blocked from the shared reach map. This does not walk the
 * catalog again, so a whole industry can be ordered before the page is cut.
 */
function placeDomainHit(hit, prep, path) {
  const key = `${hit.entityType}:${hit.entityId}`;
  const reached = prep.reach.get(key);
  const credentials = prep.credentials || [];
  const credentialChecked = hit.entityType === 'studyProgram'
    || hit.entityType === 'apprenticeship'
    || hit.entityType === 'schoolform';
  const credMatch = !credentials.length
    || !credentialChecked
    || catalogDocMatchesCredentials(hit.entityType, hit.doc, credentials);
  const suppressed = hit.entityType === 'apprenticeship' && prep.suppressApprenticeship;
  let direct = Boolean(reached?.distance === 1 && credMatch && !suppressed);
  if (
    credMatch
    && credentials.length
    && !suppressed
    && (hit.entityType === 'studyProgram' || hit.entityType === 'apprenticeship')
  ) {
    direct = true;
  }
  if (prep.holdsDegree && hit.entityType === 'apprenticeship') direct = true;
  if (
    prep.holdsDegree
    && hit.entityType === 'studyProgram'
    && FIRST_DEGREE_LEVELS.has(hit.degreeLevel || hit.doc?.degreeLevel)
  ) {
    direct = true;
  }
  if (prep.seedChoice?.entityType === hit.entityType) {
    if (hit.entityType === 'apprenticeship' && !suppressed) direct = true;
    if (
      hit.entityType === 'studyProgram'
      && prep.seedChoice.degreeLevel
      && (hit.degreeLevel || hit.doc?.degreeLevel) === prep.seedChoice.degreeLevel
    ) {
      direct = true;
    }
  }
  if (prep.entrySchool && hit.entityType === 'schoolform' && hit.doc?.entryLevel === 'none') {
    direct = true;
  }
  const bosBlocked = hit.entityId === 'school.berufsoberschule'
    && !prep.fieldContext?.hasApprenticeship;
  if (bosBlocked) direct = false;
  if (prep.gapOpen) {
    const fills = Boolean(prep.gapReach?.has(key) || prep.extraSchoolFillers.has(key));
    direct = direct && fills;
  }

  const bridge = !prep.gapOpen
    && !direct
    && Boolean(reached)
    && reached.distance >= 2
    && reached.distance <= prep.freeSlots + 1;

  let qualification = false;
  let qualifications = null;
  if (hit.entityType === 'schoolform') {
    const offered = offeredQualifications(hit.entityId, hit.doc?.qualifications);
    const attainable = attainableQualifications(
      offered,
      prep.heldQualifications,
      '',
      prep.fieldContext ? { ...prep.fieldContext, formId: hit.entityId } : null
    );
    if (offered.length && !attainable.length) qualification = true;
    else if (attainable.length) qualifications = attainable;
  }
  if (bosBlocked && !direct && !bridge && !prep.gapOpen) qualification = true;

  const fit = placementForFit({
    already: pathHasEndpoint(path, hit),
    closed: false,
    qualification,
    freeSlots: prep.freeSlots,
    openGap: prep.gapOpen,
    direct,
    bridgeWithinBudget: bridge,
  });
  return {
    ...hit,
    placement: fit.placement,
    reason: fit.reason,
    qualifications,
  };
}

async function loadMemberHits(entityType, category, ids, { query, lang, browsing }) {
  if (!ids.length) return [];
  const docs = await catalogDocsFor(entityType, ids);
  const hits = [];
  for (const id of ids) {
    const doc = docs.get(id);
    if (!doc || doc.status === 'deprecated') continue;
    const title = localizedCatalogTitle(doc.title, lang);
    let matchQuality = 0;
    if (!browsing) {
      const match = catalogTitleMatch(doc, query, lang);
      if (!match.matched) continue;
      matchQuality = match.matchQuality;
    }
    hits.push(domainMemberHit(
      entityType,
      id,
      category,
      doc,
      entityType === 'studyProgram' ? doc.degreeLevel : null,
      matchQuality,
      title
    ));
  }
  return hits;
}

async function schoolHitsFromReach(prep, lang) {
  const ids = [];
  for (const info of prep.reach.values()) {
    if (info.entityType === 'schoolform' && info.entityId && info.distance === 1) ids.push(info.entityId);
  }
  if (!ids.length) return [];
  const docs = await catalogDocsFor('schoolform', ids);
  const hits = [];
  for (const info of prep.reach.values()) {
    if (info.entityType !== 'schoolform' || info.distance !== 1) continue;
    const doc = docs.get(info.entityId);
    if (!doc || doc.status === 'deprecated') continue;
    const category = info.category || puzzleCategoryForCatalog('schoolform', doc, prep.stageCategory);
    if (!category) continue;
    hits.push(domainMemberHit(
      'schoolform',
      info.entityId,
      category,
      doc,
      null,
      0,
      localizedCatalogTitle(doc.title, lang)
    ));
  }
  return hits;
}

async function schoolHitsForQuery(query, lang, stageCategory) {
  const found = await searchCatalogItems({
    entityType: 'schoolform',
    query,
    lang,
    limit: 0,
  });
  const docs = await catalogDocsFor('schoolform', found.map((hit) => hit.entityId));
  const hits = [];
  for (const foundHit of found) {
    const doc = docs.get(foundHit.entityId);
    if (!doc || doc.status === 'deprecated') continue;
    const category = puzzleCategoryForCatalog('schoolform', doc, stageCategory);
    if (!category) continue;
    const match = catalogTitleMatch(doc, query, lang);
    hits.push(domainMemberHit(
      'schoolform',
      foundHit.entityId,
      category,
      doc,
      null,
      match.matchQuality,
      match.title || localizedCatalogTitle(doc.title, lang)
    ));
  }
  return hits;
}

async function materializeDomainPage(path, rows) {
  const roleIds = rows
    .filter((row) => row.entityType === 'role')
    .map((row) => row.entityId);
  const fullRoles = roleIds.length
    ? await CareerPath.find({ escoId: { $in: roleIds } })
      .select('escoId title description seniority')
      .lean()
    : [];
  const rolesById = new Map(fullRoles.map((doc) => [doc.escoId, doc]));
  const results = [];
  for (const row of rows) {
    const doc = row.entityType === 'role'
      ? (rolesById.get(row.entityId) || row.doc)
      : row.doc;
    let pieceDoc = null;
    try {
      pieceDoc = await ensureCatalogPiece({
        entityType: row.entityType,
        entityId: row.entityId,
        category: row.category,
        doc,
      });
    } catch (err) {
      continue;
    }
    const serialized = serializePiece(pieceDoc);
    if (row.degreeLevel) serialized.degreeLevel = row.degreeLevel;
    if (row.qualifications?.length) serialized.qualifications = row.qualifications;
    let placement = row.placement;
    let reason = row.reason;
    const pieceAlready = (path.nodes || []).some(
      (node) => String(node.pieceId) === String(pieceDoc._id)
    );
    if (pieceAlready) {
      placement = 'blocked';
      reason = 'already_on_path';
    }
    results.push({ placement, reason, piece: serialized });
  }
  return results;
}

/**
 * Search the catalog for a step to add to this path.
 * Each result says whether it can be added directly, added behind a gap,
 * or shown without an add action.
 * A domain browses that industry and still includes school forms the path can use.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ q?: string, category?: string, pathId?: string, lang?: string, domain?: string, offset?: number }} [options]
 */
async function searchPathPieces(userId, options = {}) {
  const requestedDomain = String(options.domain || '').trim();
  const domain = requestedDomain
    ? (normalizeOccupationDomain(requestedDomain, { allowUnassigned: false }) || '')
    : '';
  if (requestedDomain && !domain) throw httpError('domain is not a known industry', 400);
  if (domain) return searchPiecesInDomain(userId, { ...options, domain });

  const query = String(options.q || '').trim();
  const category = normalizePuzzleCategory(options.category);
  const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
  if (!category || !PUZZLE_CATEGORIES.includes(category)) {
    throw httpError('category is required', 400);
  }
  if (query.length < 2) return { query, category, categories: [], results: [], total: 0, offset };

  await ensurePuzzleCatalogSeededOnce();
  const puzzle = await settlePathShape(await getOrCreateWorkspace(userId));
  const path = findActivePath(puzzle, options.pathId);
  const stepContext = await pathStepContext(userId, path);
  const freeSlots = Math.max(0, MAX_USER_PATH_STEPS - countPlanningSteps(path));
  const lang = options.lang === 'en' ? 'en' : 'de';
  const categories = await categoriesMatchingQuery({
    query,
    lang,
    stageCategory: stepContext.stageCategory,
  });
  const activeCategory = categories.includes(category)
    ? category
    : (categories[0] || '');
  if (!activeCategory) return { query, category, categories, results: [], total: 0, offset };
  const hits = await searchCategoryHits({
    category: activeCategory,
    query,
    lang,
    stageCategory: stepContext.stageCategory,
  });
  const page = hits.slice(offset, offset + NEXT_STEPS_PER_CATEGORY);
  const missingDocs = page.filter((hit) => hit.entityType !== 'role' && !hit.doc);
  if (missingDocs.length) {
    const docs = await catalogDocsFor(
      missingDocs[0].entityType,
      missingDocs.map((hit) => hit.entityId)
    );
    for (const hit of missingDocs) hit.doc = docs.get(hit.entityId) || null;
  }
  const results = [];
  for (const hit of page) {
    if (!hit.doc) continue;
    const row = await classifySearchHit(userId, path, stepContext, freeSlots, hit);
    if (!row) continue;
    results.push({
      placement: row.placement,
      reason: row.reason,
      piece: row.piece,
    });
  }

  return {
    query,
    category: activeCategory,
    categories,
    results,
    total: hits.length,
    offset,
  };
}

const DOMAIN_CATEGORY_PREFERENCE = [
  'occupation',
  'apprenticeship',
  'university',
  'further_education',
  'school',
];

function compareDomainRows(left, right, { query, lang }) {
  const rank = { direct: 0, gap: 1, blocked: 2 };
  const byPlacement = (rank[left.placement] ?? 9) - (rank[right.placement] ?? 9);
  if (byPlacement) return byPlacement;
  if (query) {
    const byMatch = left.matchQuality - right.matchQuality;
    if (byMatch) return byMatch;
  }
  return left.sortTitle.localeCompare(right.sortTitle, lang === 'en' ? 'en' : 'de');
}

/**
 * Browse or search one industry. School forms stay available when the path
 * can use them. Other steps belong to the industry directly or by a catalog
 * link toward one of its occupations. Results are paged three at a time.
 */
async function searchPiecesInDomain(userId, options) {
  const query = String(options.q || '').trim();
  const domain = options.domain;
  const requested = normalizePuzzleCategory(options.category);
  const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
  if (query.length === 1) {
    return { query, domain, category: requested, categories: [], results: [], total: 0, offset };
  }

  await ensurePuzzleCatalogSeededOnce();
  const puzzle = await settlePathShape(await getOrCreateWorkspace(userId));
  const path = findActivePath(puzzle, options.pathId);
  const stepContext = await pathStepContext(userId, path);
  const freeSlots = Math.max(0, MAX_USER_PATH_STEPS - countPlanningSteps(path));
  const lang = options.lang === 'en' ? 'en' : 'de';
  const browsing = query.length < 2;
  const prep = await prepareDomainSearch(userId, path, stepContext, domain, freeSlots);

  const occupationHits = [];
  for (const doc of prep.roleDocs) {
    if (!doc.escoId) continue;
    const title = localizedCatalogTitle(doc.title, lang);
    let matchQuality = 0;
    if (!browsing) {
      const match = catalogTitleMatch(doc, query, lang);
      if (!match.matched) continue;
      matchQuality = match.matchQuality;
    }
    occupationHits.push(domainMemberHit('role', doc.escoId, 'occupation', doc, null, matchQuality, title));
  }

  const schoolHits = browsing
    ? await schoolHitsFromReach(prep, lang)
    : await schoolHitsForQuery(query, lang, stepContext.stageCategory);

  const rough = new Set();
  if (occupationHits.length) rough.add('occupation');
  if (browsing && prep.apprenticeshipIds.length) rough.add('apprenticeship');
  if (browsing && prep.programIds.length) rough.add('university');
  for (const hit of schoolHits) {
    if (hit.category) rough.add(hit.category);
  }
  const roughCategories = PUZZLE_CATEGORIES.filter((category) => rough.has(category));
  const roughActive = roughCategories.includes(requested)
    ? requested
    : (DOMAIN_CATEGORY_PREFERENCE.find((category) => roughCategories.includes(category)) || '');
  const loadTraining = !browsing || prep.gapOpen;
  const [apprenticeshipHits, programHits] = await Promise.all([
    (loadTraining || roughActive === 'apprenticeship')
      ? loadMemberHits('apprenticeship', 'apprenticeship', prep.apprenticeshipIds, { query, lang, browsing })
      : Promise.resolve(null),
    (loadTraining || roughActive === 'university')
      ? loadMemberHits('studyProgram', 'university', prep.programIds, { query, lang, browsing })
      : Promise.resolve(null),
  ]);

  const hitsByCategory = {
    occupation: occupationHits,
    apprenticeship: apprenticeshipHits || [],
    university: programHits || [],
    school: schoolHits.filter((hit) => hit.category === 'school'),
    further_education: schoolHits.filter((hit) => hit.category === 'further_education'),
  };

  const placedByCategory = {};
  if (prep.gapOpen && browsing) {
    for (const category of PUZZLE_CATEGORIES) {
      placedByCategory[category] = hitsByCategory[category]
        .map((hit) => placeDomainHit(hit, prep, path))
        .filter((row) => row.placement === 'direct');
    }
  }

  const present = new Set();
  for (const category of PUZZLE_CATEGORIES) {
    if (prep.gapOpen && browsing) {
      if (placedByCategory[category].length) present.add(category);
      continue;
    }
    if (hitsByCategory[category].length) {
      present.add(category);
      continue;
    }
    if (!browsing) continue;
    if (category === 'apprenticeship' && apprenticeshipHits === null && prep.apprenticeshipIds.length) {
      present.add(category);
    }
    if (category === 'university' && programHits === null && prep.programIds.length) {
      present.add(category);
    }
  }
  const categories = PUZZLE_CATEGORIES.filter((category) => present.has(category));
  let activeCategory = categories.includes(requested)
    ? requested
    : (DOMAIN_CATEGORY_PREFERENCE.find((category) => categories.includes(category)) || '');
  if (
    activeCategory
    && !prep.gapOpen
    && (
      (activeCategory === 'apprenticeship' && apprenticeshipHits === null)
      || (activeCategory === 'university' && programHits === null)
    )
  ) {
    const loaded = activeCategory === 'apprenticeship'
      ? await loadMemberHits('apprenticeship', 'apprenticeship', prep.apprenticeshipIds, { query, lang, browsing })
      : await loadMemberHits('studyProgram', 'university', prep.programIds, { query, lang, browsing });
    hitsByCategory[activeCategory] = loaded;
    if (!loaded.length) {
      return { query, domain, category: requested, categories: categories.filter((category) => category !== activeCategory), results: [], total: 0, offset };
    }
  }
  if (!activeCategory) {
    return { query, domain, category: requested, categories, results: [], total: 0, offset };
  }

  let classified = prep.gapOpen && browsing
    ? placedByCategory[activeCategory]
    : hitsByCategory[activeCategory].map((hit) => placeDomainHit(hit, prep, path));
  classified.sort((left, right) => compareDomainRows(left, right, { query: browsing ? '' : query, lang }));
  const page = await materializeDomainPage(
    path,
    classified.slice(offset, offset + NEXT_STEPS_PER_CATEGORY)
  );
  return {
    query,
    domain,
    category: activeCategory,
    categories,
    results: page,
    total: classified.length,
    offset,
  };
}

/**
 * Add a searched piece. A direct fit is appended. A gap fit is placed on the
 * path with the hole in front of it. The decision is checked again here.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pieceId: string, pathId?: string, credential?: unknown }} body
 */
async function placeSearchedPiece(userId, body = {}) {
  const { puzzle, path, selectedPiece } = await loadActivePiece(userId, body);
  const decision = await evaluateDirectAppend(userId, path, selectedPiece);
  if (decision.ok) return commitDirectPiece(puzzle, path, decision, body.credential);
  if (decision.code === 'already' || decision.code === 'no_attach' || decision.code === 'gap_reach') {
    throw httpError(decision.message, decision.status, decision.code);
  }
  if (openGap(path)) throw httpError(decision.message, decision.status, decision.code);
  if (!(await catalogTargetIsOpen(decision.target))) {
    throw httpError('This step is no longer in the catalog', 400, 'closed');
  }

  const freeSlots = Math.max(0, MAX_USER_PATH_STEPS - countPlanningSteps(path));
  const stepContext = await pathStepContext(userId, path);
  const targetCategory = normalizePuzzleCategory(selectedPiece.category) || selectedPiece.category;
  if (freeSlots < 1) {
    throw httpError(
      `You can plan up to ${MAX_USER_PATH_STEPS} steps ahead on this path`,
      400,
      'step_limit'
    );
  }

  const canFill = await gapCanBeFilled(
    userId,
    path,
    stepContext,
    decision.target,
    targetCategory,
    freeSlots
  );
  if (!canFill) {
    throw httpError(
      decision.code === 'bos'
        ? 'Selected piece is not a valid next step from the current tip'
        : 'Nothing from the current step reaches this inside the steps left to plan',
      400,
      decision.code === 'bos' ? 'qualification' : 'no_route'
    );
  }
  return commitGapPiece(puzzle, path, decision, body.credential);
}


function finishPathEdit(puzzle, path) {
  path.updatedAt = new Date();
  puzzle.markModified('paths');
  return puzzle.save().then(() => serializeWorkspace(puzzle));
}

/**
 * Remove one spine node. A planned step whose follower would no longer be a
 * valid next step leaves a hole instead of joining the two neighbors.
 * @param {import('mongoose').Document} puzzle
 * @param {object} path
 * @param {string} instanceId
 */
async function removeSpineNode(puzzle, path, instanceId) {
  const node = (path.nodes || []).find((n) => n.instanceId === instanceId);
  if (!node) {
    const err = new Error('Path node not found');
    err.status = 404;
    throw err;
  }

  const gap = openGap(path);
  if (gap) {
    const bridge = gap.fromNode;
    const takingBridge = Boolean(
      bridge
      && bridge.instanceId === node.instanceId
      && bridge.instanceId !== path.gapAfterInstanceId
      && !bridge.locked
    );
    if (takingBridge) {
      gap.target.parentInstanceId = bridge.parentInstanceId || null;
      path.nodes = (path.nodes || []).filter((n) => n.instanceId !== node.instanceId);
      return finishPathEdit(puzzle, path);
    }
    if (node.instanceId === gap.target.instanceId) {
      clearPathGap(path);
    } else if (path.gapAfterInstanceId === node.instanceId) {
      path.gapAfterInstanceId = node.parentInstanceId || null;
    }
  }

  const successors = (path.nodes || []).filter((n) => n.parentInstanceId === node.instanceId);
  const successor = successors.length === 1 ? successors[0] : null;
  if (successor && !successor.locked) {
    const fromNode = node.parentInstanceId
      ? (path.nodes || []).find((n) => n.instanceId === node.parentInstanceId) || null
      : null;
    const {
      degree: profileDegree,
      domains: profileDomains,
    } = await profileSignalsFor(puzzle.userId);
    const coolEscoIds = await listCoolEscoIds(puzzle.userId);
    const allowed = await catalogStepAllowedFrom({
      path,
      fromNode,
      toNode: successor,
      profileDegree,
      coolEscoIds,
      profileDomains,
    });
    if (!allowed) {
      successor.parentInstanceId = node.parentInstanceId || null;
      if (!path.gapBeforeInstanceId) {
        path.gapBeforeInstanceId = successor.instanceId;
        path.gapAfterInstanceId = node.parentInstanceId || null;
      }
      path.nodes = (path.nodes || []).filter((n) => n.instanceId !== node.instanceId);
      if (node.locked) {
        reorderPathNodesByLockedEndDate(path);
        await mirrorLockedProfileSpine(puzzle, path);
      }
      return finishPathEdit(puzzle, path);
    }
  }

  const parentInstanceId = node.parentInstanceId || null;
  path.nodes = (path.nodes || []).filter((n) => n.instanceId !== node.instanceId);
  for (const remaining of path.nodes) {
    if (remaining.parentInstanceId === node.instanceId) {
      remaining.parentInstanceId = parentInstanceId;
    }
  }
  if (node.locked) {
    reorderPathNodesByLockedEndDate(path);
    await mirrorLockedProfileSpine(puzzle, path);
  }
  return finishPathEdit(puzzle, path);
}

/**
 * Remove the last non-locked tip piece (undo).
 * While a hole is open, undo takes back the latest bridge piece, then peels
 * steps after the goal, then removes the goal itself.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pathId?: string }} [options]
 */
async function undoTip(userId, options = {}) {
  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, options.pathId);
  rejectDirectFavoriteEdit(path);
  const gap = openGap(path);
  if (gap) {
    const bridge = gap.fromNode;
    if (
      bridge
      && !bridge.locked
      && bridge.instanceId !== path.gapAfterInstanceId
    ) {
      return removeSpineNode(puzzle, path, bridge.instanceId);
    }
    const tip = getPathTip(path);
    if (!tip || tip.locked) {
      const err = new Error('Close the open step before changing the rest of this path');
      err.status = 400;
      throw err;
    }
    return removeSpineNode(puzzle, path, tip.instanceId);
  }

  const tip = getPathTip(path);
  if (!tip) {
    const err = new Error('Nothing to undo');
    err.status = 400;
    throw err;
  }
  if (tip.locked) {
    const err = new Error('Cannot remove locked profile seed pieces');
    err.status = 400;
    throw err;
  }

  return removeSpineNode(puzzle, path, tip.instanceId);
}

/**
 * Clone locked profile seed nodes into a fresh spine with new instance ids.
 * @param {Array} nodes
 */
function cloneLockedSeedNodes(nodes = []) {
  const locked = nodes.filter((n) => n.locked);
  const instanceIdMap = new Map();

  const cloned = locked.map((node) => {
    const instanceId = newId();
    instanceIdMap.set(node.instanceId, instanceId);
    const endpoint = readPathEndpoint(node);
    return {
      instanceId,
      pieceId: node.pieceId,
      pieceKey: node.pieceKey,
      entityType: endpoint.entityType,
      entityId: endpoint.entityId,
      profileStepId: node.profileStepId || null,
      parentInstanceId: null,
      locked: true,
      source: node.source || 'profile',
      addedAt: new Date(),
      snapshot: cloneSnapshot(node.snapshot),
    };
  });

  locked.forEach((original, index) => {
    if (original.parentInstanceId) {
      cloned[index].parentInstanceId =
        instanceIdMap.get(original.parentInstanceId) || null;
    }
  });

  reorderPathNodesByLockedEndDate({ nodes: cloned });
  return cloned;
}

/**
 * Save the current path (name + favorite), then start a fresh path with only locked seeds.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ pathId?: string, title: string }} body
 */
async function savePathAndReset(userId, body = {}) {
  const title = typeof body.title === 'string' ? body.title.trim().slice(0, 120) : '';
  if (!title) {
    const err = new Error('title is required');
    err.status = 400;
    throw err;
  }

  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, body.pathId);
  if (path.editSourcePathId) {
    const err = new Error('Save or discard this editing session first');
    err.status = 409;
    throw err;
  }

  path.title = title;
  path.isFavorite = true;
  path.updatedAt = new Date();

  let freshNodes = cloneLockedSeedNodes(path.nodes || []);
  if (!freshNodes.length) {
    const user = await User.findById(userId).select('profile.seniority').lean();
    freshNodes = await buildSeedNodes(user?.profile?.seniority || {}, puzzle.language);
  }

  const newPathId = newId();
  puzzle.paths.push({
    pathId: newPathId,
    title: null,
    isFavorite: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: freshNodes,
  });
  puzzle.activePathId = newPathId;
  await puzzle.save();

  return serializeWorkspace(puzzle);
}

/**
 * Ensure the active path is a non-favorite draft. If active is saved, switch to an
 * existing draft or create a fresh locked-seed path.
 * @param {string|import('mongoose').Types.ObjectId} userId
 */
async function ensureDraftPath(userId) {
  const puzzle = await getOrCreateWorkspace(userId);
  const active = findActivePath(puzzle, puzzle.activePathId);

  if (!active.isFavorite && !active.editSourcePathId) {
    return serializeWorkspace(puzzle);
  }

  const existingDraft = (puzzle.paths || []).find((p) => !p.isFavorite && !p.editSourcePathId);
  if (existingDraft) {
    puzzle.activePathId = existingDraft.pathId;
    await puzzle.save();
    return serializeWorkspace(puzzle);
  }

  let freshNodes = cloneLockedSeedNodes(active.nodes || []);
  if (!freshNodes.length) {
    const user = await User.findById(userId).select('profile.seniority').lean();
    freshNodes = await buildSeedNodes(user?.profile?.seniority || {}, puzzle.language);
  }

  const newPathId = newId();
  puzzle.paths.push({
    pathId: newPathId,
    title: null,
    isFavorite: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: freshNodes,
  });
  puzzle.activePathId = newPathId;
  await puzzle.save();

  return serializeWorkspace(puzzle);
}

/**
 * Rename / favorite a path.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} pathId
 * @param {{ title?: string, isFavorite?: boolean, setActive?: boolean }} patch
 */
async function updatePath(userId, pathId, patch = {}) {
  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, pathId);

  if (typeof patch.title === 'string') {
    path.title = patch.title.trim().slice(0, 120) || null;
  }
  if (typeof patch.isFavorite === 'boolean') {
    path.isFavorite = patch.isFavorite;
    if (patch.isFavorite === false) {
      removeEditSessionsFor(puzzle, path.pathId);
    }
  }
  if (patch.setActive === true) {
    puzzle.activePathId = path.pathId;
  }
  path.updatedAt = new Date();
  await puzzle.save();

  return serializeWorkspace(puzzle);
}

/**
 * Update display fields on a path node snapshot.
 * Does not change pieceId/pieceKey. A locked profile step must keep a catalog
 * item; its title, description, and category are copied from that item.
 * An unlocked step may set or clear `endpoint`. A category change drops an
 * endpoint that no longer fits.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} pathId
 * @param {string} instanceId
 * @param {{
 *   category?: string,
 *   title?: string|{en?: string, de?: string|null},
 *   shortDescription?: string|{en?: string, de?: string|null},
 *   endDate?: {month?: number|null, year?: number|null}|null,
 *   endpoint?: { entityType?: string, entityId?: string }|null,
 * }} patch
 */
async function updatePathNode(userId, pathId, instanceId, patch = {}) {
  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, pathId);
  rejectDirectFavoriteEdit(path);
  const node = (path.nodes || []).find((n) => n.instanceId === instanceId);
  if (!node) {
    const err = new Error('Path node not found');
    err.status = 404;
    throw err;
  }

  if (!node.snapshot) {
    node.snapshot = {};
  }

  if (patch.endDate !== undefined) {
    node.snapshot.endDate = normalizeEndDate(patch.endDate);
  }

  const applyCredential = async (endpoint, endpointChanged) => {
    const ordered = orderSpineNodes(path);
    const index = ordered.findIndex((item) => item.instanceId === node.instanceId);
    const fieldContext = await fieldContextForSpine(ordered.slice(0, Math.max(index, 0)));
    if (patch.credential !== undefined) {
      node.snapshot.credential = await normalizeStepCredential(endpoint, patch.credential, fieldContext);
      return;
    }
    if (endpointChanged) {
      node.snapshot.credential = await normalizeStepCredential(endpoint, null, fieldContext);
    }
  };

  if (node.locked) {
    const previousEndpoint = readPathEndpoint(node);
    await applyRequiredCatalogStep(node, patch);
    const nextEndpoint = readPathEndpoint(node);
    const endpointChanged = previousEndpoint.entityType !== nextEndpoint.entityType
      || previousEndpoint.entityId !== nextEndpoint.entityId;
    if (endpointChanged) {
      assertUniqueManualCatalogStep(path, nextEndpoint, node.instanceId);
    }
    await applyCredential(nextEndpoint, endpointChanged);
    reorderPathNodesByLockedEndDate(path);
    await closeOpenGapIfReached(path, puzzle.userId);
    await mirrorLockedProfileSpine(puzzle, path);
    path.updatedAt = new Date();
    await puzzle.save();
    return serializeWorkspace(puzzle);
  }

  if (patch.category !== undefined) {
    const category = String(patch.category || '').trim();
    if (!isPuzzleCategory(category)) {
      const err = new Error('Invalid puzzle category');
      err.status = 400;
      throw err;
    }
    node.snapshot.category = category;
  }

  if (patch.title !== undefined) {
    const title = normalizeLocalizedText(patch.title, node.snapshot.title);
    if (!title.en && !title.de) {
      const err = new Error('title is required');
      err.status = 400;
      throw err;
    }
    if ((title.en && title.en.length > 200) || (title.de && title.de.length > 200)) {
      const err = new Error('title must be at most 200 characters');
      err.status = 400;
      throw err;
    }
    node.snapshot.title = title;
  }

  if (patch.shortDescription !== undefined) {
    const shortDescription = normalizeLocalizedText(
      patch.shortDescription,
      node.snapshot.shortDescription
    );
    if (
      (shortDescription.en && shortDescription.en.length > 1000) ||
      (shortDescription.de && shortDescription.de.length > 1000)
    ) {
      const err = new Error('description must be at most 1000 characters');
      err.status = 400;
      throw err;
    }
    node.snapshot.shortDescription = shortDescription;
  }

  if (patch.endpoint !== undefined || patch.category !== undefined) {
    const previousEndpoint = readPathEndpoint(node);
    const nextCategory =
      normalizePuzzleCategory(node.snapshot?.category) ||
      String(node.snapshot?.category || '').trim();
    const endpoint = await resolveStoredEndpoint({
      current: node,
      patchEndpoint: patch.endpoint,
      category: nextCategory,
    });
    assignPathEndpoint(node, endpoint);
    const endpointChanged = previousEndpoint.entityType !== endpoint.entityType
      || previousEndpoint.entityId !== endpoint.entityId;
    await applyCredential(endpoint, endpointChanged);
  } else if (patch.credential !== undefined) {
    const { degree: profileDegree } = await profileSignalsFor(puzzle.userId);
    await applyUnlockedCredentialChange(path, node, patch, profileDegree);
    puzzle.markModified('paths');
  }

  path.updatedAt = new Date();
  await puzzle.save();

  return serializeWorkspace(puzzle);
}

/**
 * Remove a path node.
 * - Locked profile steps: only when more than {@link MIN_LOCKED_PROFILE_STEPS} remain,
 *   except a step the user added (`profile.custom`), which can be removed while another profile step stays.
 * - An unlocked step whose follower would not be a valid next step leaves a hole.
 * - While a hole is open, only the latest bridge piece, the goal when it is the tip,
 *   or the path tip after the goal can be removed.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} pathId
 * @param {string} instanceId
 */
async function deleteLockedProfileNode(userId, pathId, instanceId) {
  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, pathId);
  rejectDirectFavoriteEdit(path);
  const node = (path.nodes || []).find((n) => n.instanceId === instanceId);
  if (!node) {
    const err = new Error('Path node not found');
    err.status = 404;
    throw err;
  }
  const manualProfileStep = node.pieceKey === CUSTOM_PROFILE_PIECE_KEY;
  const lockedCount = countLockedProfileSteps(path);
  if (node.locked && !canRemoveLockedProfileStep(path)) {
    if (!(manualProfileStep && lockedCount > 1)) {
      const err = new Error(
        `Keep at least ${MIN_LOCKED_PROFILE_STEPS} profile steps on this path`
      );
      err.status = 400;
      throw err;
    }
  }

  return removeSpineNode(puzzle, path, instanceId);
}

/**
 * Append a locked profile step (max {@link MAX_LOCKED_PROFILE_STEPS}).
 * The step must be a catalog item. Title, description, and category are copied
 * from that item. Inserts after the last locked node and before future steps.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} pathId
 * @param {{
 *   category: string,
 *   title: string|{en?: string, de?: string|null},
 *   shortDescription?: string|{en?: string, de?: string|null},
 *   endDate?: {month?: number|null, year?: number|null}|null,
 *   endpoint?: { entityType?: string, entityId?: string }|null,
 * }} body
 */
async function appendLockedProfileNode(userId, pathId, body = {}) {
  const puzzle = await getOrCreateWorkspace(userId);
  const path = findActivePath(puzzle, pathId);
  rejectDirectFavoriteEdit(path);

  if (isAtLockedProfileStepLimit(path)) {
    const err = new Error(
      `You can have at most ${MAX_LOCKED_PROFILE_STEPS} profile steps on this path`
    );
    err.status = 400;
    throw err;
  }

  const endDate = normalizeEndDate(
    body.endDate === undefined ? null : body.endDate
  );

  const customPiece = await getCustomProfilePiece();
  const instanceId = newId();
  const newNode = {
    instanceId,
    pieceId: customPiece._id,
    pieceKey: customPiece.key,
    entityType: null,
    entityId: null,
    profileStepId: newId(),
    parentInstanceId: null,
    locked: true,
    source: 'profile',
    addedAt: new Date(),
    snapshot: {
      title: { en: '', de: null },
      shortDescription: { en: '', de: null },
      category: '',
      endDate,
    },
  };
  await applyRequiredCatalogStep(newNode, {
    category: body.category,
    endpoint: body.endpoint === undefined ? null : body.endpoint,
  });
  newNode.snapshot.credential = await normalizeStepCredential(
    readPathEndpoint(newNode),
    body.credential === undefined ? null : body.credential,
    await fieldContextForSpine(orderSpineNodes(path))
  );
  assertUniqueManualCatalogStep(path, readPathEndpoint(newNode));

  path.nodes.push(newNode);
  reorderPathNodesByLockedEndDate(path);
  await closeOpenGapIfReached(path, puzzle.userId);
  await mirrorLockedProfileSpine(puzzle, path);
  path.updatedAt = new Date();
  await puzzle.save();

  return serializeWorkspace(puzzle);
}

/**
 * Piece detail with optional CareerPath / ESCO enrichment.
 * @param {string} pieceId
 */
async function getPieceDetail(pieceId) {
  await ensurePuzzleCatalogSeededOnce();
  const piece = await PuzzlePiece.findById(pieceId).lean();
  if (!piece || piece.status === 'deprecated') {
    const err = new Error('Puzzle piece not found');
    err.status = 404;
    throw err;
  }

  const result = {
    piece: serializePiece(piece),
    careerPath: null,
  };

  if (piece.careerPathId || piece.escoId) {
    try {
      const CareerPath = require('../../models/CareerPath');
      let careerPath = null;
      if (piece.careerPathId) {
        careerPath = await CareerPath.findById(piece.careerPathId)
          .select('title description escoId skillModel seniority')
          .lean();
      }
      if (!careerPath && piece.escoId) {
        careerPath = await CareerPath.findOne({ escoId: piece.escoId })
          .select('title description escoId skillModel seniority')
          .lean();
      }
      if (careerPath) {
        result.careerPath = {
          id: String(careerPath._id),
          escoId: careerPath.escoId,
          title: careerPath.title || null,
          description: careerPath.description || null,
          skillModel: careerPath.skillModel || null,
          seniority: careerPath.seniority || null,
        };
      }
    } catch (err) {
      console.warn('[careerPuzzle] CareerPath enrichment skipped:', err.message);
    }
  }

  return result;
}

/**
 * Open (or reuse) a working copy of a saved path. The saved path itself is not changed.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} sourcePathId
 */
async function beginEditSession(userId, sourcePathId) {
  return withEditSessionLock(`${userId}:${sourcePathId}`, async () => {
    const puzzle = await getOrCreateWorkspace(userId);
    const source = findActivePath(puzzle, sourcePathId);
    if (!source.isFavorite || source.editSourcePathId) {
      const err = new Error('Only a saved career path can be edited this way');
      err.status = 400;
      throw err;
    }

    let session = findEditSession(puzzle, source.pathId);
    if (!session) {
      const cloned = clonePathContent(source);
      const sessionPathId = newId();
      puzzle.paths.push({
        pathId: sessionPathId,
        title: source.title,
        isFavorite: false,
        editSourcePathId: source.pathId,
        createdAt: new Date(),
        updatedAt: new Date(),
        gapBeforeInstanceId: cloned.gapBeforeInstanceId,
        gapAfterInstanceId: cloned.gapAfterInstanceId,
        nodes: cloned.nodes,
      });
      await puzzle.save();
    }

    return serializeWorkspace(puzzle);
  });
}

/**
 * Write a working copy back onto the saved path, or store it as a new saved path.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} sourcePathId
 * @param {{ mode?: 'overwrite'|'copy', title?: string }} body
 * @returns {Promise<{ puzzle: object, savedPathId: string }>}
 */
async function commitEditSession(userId, sourcePathId, body = {}) {
  return withEditSessionLock(`${userId}:${sourcePathId}`, async () => {
  const mode = body.mode === 'copy' ? 'copy' : 'overwrite';
  const puzzle = await getOrCreateWorkspace(userId);
  const source = findActivePath(puzzle, sourcePathId);
  if (!source.isFavorite || source.editSourcePathId) {
    const err = new Error('Only a saved career path can be edited this way');
    err.status = 400;
    throw err;
  }
  const session = findEditSession(puzzle, source.pathId);
  if (!session) {
    const err = new Error('No edits to save');
    err.status = 400;
    throw err;
  }

  if (mode === 'copy') {
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 120) : '';
    if (!title) {
      const err = new Error('title is required');
      err.status = 400;
      throw err;
    }
    session.title = title;
    session.isFavorite = true;
    session.editSourcePathId = null;
    session.updatedAt = new Date();
    puzzle.markModified('paths');
    await puzzle.save();
    return {
      puzzle: await serializeWorkspace(puzzle),
      savedPathId: session.pathId,
    };
  }

  applyPathContent(source, session);
  applyPathContent(session, source);
  puzzle.markModified('paths');
  await puzzle.save();
  return {
    puzzle: await serializeWorkspace(puzzle),
    savedPathId: source.pathId,
  };
  });
}

/**
 * Drop the working copy and leave the saved path unchanged.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {string} sourcePathId
 */
async function discardEditSession(userId, sourcePathId) {
  return withEditSessionLock(`${userId}:${sourcePathId}`, async () => {
  const puzzle = await getOrCreateWorkspace(userId);
  const removedIds = new Set(
    (puzzle.paths || [])
      .filter((path) => path.editSourcePathId === sourcePathId)
      .map((path) => path.pathId)
  );
  removeEditSessionsFor(puzzle, sourcePathId);
  if (removedIds.has(puzzle.activePathId)) {
    const draft = (puzzle.paths || []).find((path) => !path.isFavorite && !path.editSourcePathId);
    if (draft) puzzle.activePathId = draft.pathId;
  }
  if (removedIds.size) {
    await puzzle.save();
  }
  return serializeWorkspace(puzzle);
  });
}

module.exports = {
  getWorkspace,
  getNextSteps,
  appendPiece,
  searchPathPieces,
  placeSearchedPiece,
  placementForFit,
  undoTip,
  savePathAndReset,
  ensureDraftPath,
  updatePath,
  updatePathNode,
  deleteLockedProfileNode,
  appendLockedProfileNode,
  getPieceDetail,
  beginEditSession,
  commitEditSession,
  discardEditSession,
};
