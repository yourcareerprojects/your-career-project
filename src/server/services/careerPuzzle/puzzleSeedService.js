const CareerPuzzle = require('../../models/CareerPuzzle');
const CareerPath = require('../../models/CareerPath');
const PuzzlePiece = require('../../models/PuzzlePiece');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const Apprenticeship = require('../../models/Apprenticeship');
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
const { HIGHEST_DEGREE_ALLOWED } = require('../../../constants/highestDegree');
const { MOST_SENIOR_ALLOWED } = require('../../../constants/senioritySelectOptions');
const {
  normalizePuzzleCategory,
  getNodeDisplayCategory,
} = require('../../../constants/puzzleCategories');
const { readPathEndpoint } = require('../../../constants/catalogEndpoint');
const { fieldContextForNodes } = require('../../../constants/apprenticeshipFields');
const { ensurePuzzleCatalogSeededOnce } = require('./puzzleCatalogService');
const {
  getCachedCvExtractedText,
  resolveCvDocumentPlainText,
} = require('../documents/cvExtractedTextCacheService');
const {
  catalogSnapshotForEndpoint,
} = require('./catalogItemService');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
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

function draftProfilePath(puzzle) {
  return (puzzle?.paths || []).find((path) => !path.isFavorite && !path.editSourcePathId) || null;
}

/**
 * Profile-path state after onboarding progress is discarded.
 * Saved favorite paths stay. A puzzle that only holds the onboarding draft is removed.
 * @param {object|null|undefined} puzzle
 * @returns {{ paths: object[], activePathId: string }|null}
 */
function retainPuzzlePathsAfterOnboardingDiscard(puzzle) {
  const paths = Array.isArray(puzzle?.paths) ? puzzle.paths : [];
  const kept = paths.filter((path) => path.isFavorite || path.editSourcePathId);
  if (kept.length === 0) return null;
  const activeStillKept = kept.some((path) => path.pathId === puzzle.activePathId);
  return {
    paths: kept,
    activePathId: activeStillKept ? puzzle.activePathId : kept[0].pathId,
  };
}

/**
 * Remove the profile path created while onboarding is still in progress.
 * @param {string|import('mongoose').Types.ObjectId} userId
 */
async function clearOnboardingProfilePath(userId) {
  const puzzle = await CareerPuzzle.findOne({ userId });
  if (!puzzle) return { deleted: false };
  const next = retainPuzzlePathsAfterOnboardingDiscard(puzzle);
  if (!next) {
    await CareerPuzzle.deleteOne({ _id: puzzle._id });
    return { deleted: true };
  }
  puzzle.paths = next.paths;
  puzzle.activePathId = next.activePathId;
  puzzle.markModified('paths');
  await puzzle.save();
  return { deleted: false };
}

function isUntouchedNarrativeSeed(path) {
  if (!path || path.profileStepsUserEdited) return false;
  const nodes = path.nodes || [];
  if (!nodes.length) return true;
  if (nodes.some((node) => !node.locked)) return false;
  return nodes.every((node) => /^(edu|exp)\./.test(String(node.pieceKey || '')));
}

const CV_QUERY_NOISE = new Set([
  'senior', 'junior', 'lead', 'head', 'chief', 'principal', 'staff', 'intern', 'internship',
  'praktikant', 'praktikantin', 'praktikum', 'werkstudent', 'werkstudentin',
  'bei', 'at', 'und', 'and', 'der', 'die', 'das', 'den', 'dem', 'von', 'vom',
  'für', 'fuer', 'for', 'in', 'im', 'am', 'an', 'zur', 'zum', 'the', 'of',
  'gmbh', 'ag', 'kg', 'se', 'inc', 'ltd', 'llc', 'co', 'company',
  'm', 'w', 'd', 'f', 'x', 'divers',
  'bachelor', 'bachelors', 'master', 'masters', 'bsc', 'msc', 'ba', 'ma', 'phd', 'dr',
  'science', 'arts', 'engineering',
]);

/**
 * Search phrases from a CV line. Longest specific phrase first, so
 * "Senior Softwareentwickler (m/w/d) bei ACME" can hit "Softwareentwickler".
 * @param {unknown} text
 * @returns {string[]}
 */
function catalogQueriesFromCvText(text) {
  const raw = String(text || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (raw.length < 3) return [];
  const withoutCompany = raw.split(/\s+(?:bei|at|@)\s+/i)[0].trim();
  const tokens = withoutCompany
    .split(/[\s,;/|–—\-]+/)
    .map((token) => token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter((token) => (
      token.length >= 4
      && !/^\d+$/.test(token)
      && !CV_QUERY_NOISE.has(token.toLowerCase())
    ));
  const phrases = [withoutCompany];
  if (tokens.length) phrases.push(tokens.join(' '));
  for (let size = Math.min(3, tokens.length); size >= 1; size -= 1) {
    for (let i = 0; i <= tokens.length - size; i += 1) {
      phrases.push(tokens.slice(i, i + size).join(' '));
    }
  }
  const seen = new Set();
  const queries = [];
  for (const phrase of phrases) {
    const cleaned = String(phrase || '').replace(/\s+/g, ' ').trim();
    const key = cleaned.toLowerCase();
    if (cleaned.length < 4 || seen.has(key)) continue;
    seen.add(key);
    queries.push(cleaned);
    if (queries.length >= 6) break;
  }
  return queries;
}

/**
 * Catalog collections to try for a CV education row, most specific degree first.
 * @param {string} [highestDegree]
 * @returns {Array<'studyProgram'|'apprenticeship'|'schoolform'>}
 */
function educationEntityTypesForDegree(highestDegree) {
  const pieceKey = mapHighestDegreeToPieceKey(highestDegree);
  if (['edu.ausbildung', 'edu.associate', 'edu.professional'].includes(pieceKey)) {
    return ['apprenticeship', 'studyProgram', 'schoolform'];
  }
  if (['edu.bachelors', 'edu.masters', 'edu.phd', 'edu.staatsexamen'].includes(pieceKey)) {
    return ['studyProgram', 'apprenticeship'];
  }
  return ['schoolform', 'apprenticeship', 'studyProgram'];
}

function compactCatalogLabel(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[*/]in\b/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

function levenshteinDistance(left, right) {
  if (Math.abs(left.length - right.length) > 3) return 99;
  const rows = Array.from({ length: left.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= right.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost
      );
    }
  }
  return rows[left.length][right.length];
}

/**
 * How close a catalog label is to a CV phrase.
 * 0 is exact. null means the label is a different, longer occupation or subject.
 * @param {string} label
 * @param {string} query
 * @returns {number|null}
 */
function catalogLabelFitCompact(left, right) {
  if (left.length < 4 || right.length < 4) return null;
  if (left === right) return 0;
  const longer = left.length >= right.length ? left : right;
  const shorter = left.length >= right.length ? right : left;
  const extra = longer.length - shorter.length;
  if (longer.startsWith(shorter) && extra <= 2) return 10 + extra;
  if (longer.endsWith(shorter) && extra >= 2) return null;
  if (extra > 2) return null;
  const distance = levenshteinDistance(left, right);
  let shared = 0;
  const comparable = Math.min(left.length, right.length);
  while (shared < comparable && left[shared] === right[shared]) shared += 1;
  if (distance <= 2 && shared >= 4) return 20 + distance;
  return null;
}

function catalogLabelFit(label, query) {
  return catalogLabelFitCompact(compactCatalogLabel(label), compactCatalogLabel(query));
}

const ACTIVE_CATALOG_FILTER = { status: { $ne: 'deprecated' } };
const MAX_SEED_EDUCATION_ROWS = 8;
const MAX_SEED_JOB_ROWS = 8;
const MAX_SEED_SKILL_DOMAIN_ROWS = 6;

function pushCatalogLabel(buckets, entry) {
  const compact = entry?.compact;
  if (!compact || compact.length < 4) return;
  const key = `${compact.length}:${compact.slice(0, 4)}`;
  const bucket = buckets.get(key);
  if (bucket) bucket.push(entry);
  else buckets.set(key, [entry]);
}

/**
 * Closest catalog label in length-and-prefix buckets.
 * A lower fit is better. `accept` drops entries that cannot be used.
 * @param {Map<string, object[]>} buckets
 * @param {string} compactQuery
 * @param {(entry: object) => boolean} [accept]
 * @returns {{ entry: object, fit: number }|null}
 */
function bestCatalogBucketHit(buckets, compactQuery, accept) {
  if (!buckets || compactQuery.length < 4) return null;
  const prefix = compactQuery.slice(0, 4);
  let best = null;
  for (let length = compactQuery.length - 2; length <= compactQuery.length + 2; length += 1) {
    const bucket = buckets.get(`${length}:${prefix}`);
    if (!bucket) continue;
    for (const entry of bucket) {
      if (accept && !accept(entry)) continue;
      const fit = catalogLabelFitCompact(entry.compact, compactQuery);
      if (fit == null) continue;
      if (
        !best
        || fit < best.fit
        || (fit === best.fit && entry.labelLength < best.labelLength)
      ) {
        best = { entry, fit };
      }
    }
  }
  return best;
}

function bucketsForCatalogDocs(entityType, docs) {
  const buckets = new Map();
  for (const doc of Array.isArray(docs) ? docs : []) {
    if (!doc?.key) continue;
    const labels = [doc.title?.en, doc.title?.de];
    const seenCompact = new Set();
    for (const label of labels) {
      if (typeof label !== 'string' || !label.trim()) continue;
      const compact = compactCatalogLabel(label);
      if (!compact || seenCompact.has(compact)) continue;
      seenCompact.add(compact);
      pushCatalogLabel(buckets, {
        entityId: doc.key,
        compact,
        labelLength: label.length,
        degreeLevel: entityType === 'studyProgram' ? doc.degreeLevel || null : null,
      });
    }
  }
  return buckets;
}

let educationCatalogIndexPromise = null;

function loadEducationCatalogIndex() {
  if (!educationCatalogIndexPromise) {
    educationCatalogIndexPromise = Promise.all([
      SchoolForm.find(ACTIVE_CATALOG_FILTER).select('key title').lean(),
      Apprenticeship.find(ACTIVE_CATALOG_FILTER).select('key title').lean(),
      StudyProgram.find(ACTIVE_CATALOG_FILTER).select('key title degreeLevel').lean(),
    ]).then(([schoolforms, apprenticeships, studyPrograms]) => ({
      schoolform: bucketsForCatalogDocs('schoolform', schoolforms),
      apprenticeship: bucketsForCatalogDocs('apprenticeship', apprenticeships),
      studyProgram: bucketsForCatalogDocs('studyProgram', studyPrograms),
    })).catch((err) => {
      educationCatalogIndexPromise = null;
      throw err;
    });
  }
  return educationCatalogIndexPromise;
}

let profileCustomPiecePromise = null;

function loadProfileCustomPiece() {
  if (!profileCustomPiecePromise) {
    profileCustomPiecePromise = PuzzlePiece.findOne({ key: 'profile.custom', status: 'active' })
      .lean()
      .catch((err) => {
        profileCustomPiecePromise = null;
        throw err;
      });
  }
  return profileCustomPiecePromise;
}

/**
 * Load the profile-path catalogs once per process.
 * Safe to call before the onboarding step so the first seed does not wait on them.
 */
function warmProfilePathCatalog() {
  const pending = Promise.all([
    loadEducationCatalogIndex(),
    loadRoleLabelIndex(),
    loadProfileCustomPiece(),
  ]);
  pending.catch(() => {});
  return pending;
}

const CV_PATH_SLUGS = new Set([
  ...HIGHEST_DEGREE_ALLOWED,
  ...MOST_SENIOR_ALLOWED,
]);

function meaningfulCvText(value) {
  const text = String(value || '').trim();
  if (text.length < 3 || CV_PATH_SLUGS.has(text)) return '';
  return text;
}

function semanticFieldTexts(field) {
  if (!field) return [];
  if (typeof field === 'string') {
    const text = meaningfulCvText(field);
    return text ? [text] : [];
  }
  const value = meaningfulCvText(field.value);
  const evidence = (Array.isArray(field.evidence) ? field.evidence : [])
    .map(meaningfulCvText)
    .filter(Boolean);
  return [...(value ? [value] : []), ...evidence];
}

function educationRowsFromList(list) {
  return (Array.isArray(list) ? list : [])
    .map((row) => ({
      institution: String(row?.institution || '').trim(),
      degree: String(row?.degree || row?.name || '').trim(),
      field: String(row?.field || row?.fieldOfStudy || '').trim(),
    }))
    .filter((row) => meaningfulCvText(row.institution) || meaningfulCvText(row.degree) || meaningfulCvText(row.field));
}

function jobTitlesFromList(list) {
  return (Array.isArray(list) ? list : [])
    .map((row) => meaningfulCvText(typeof row === 'string' ? row : (row?.title || row?.name)))
    .filter(Boolean);
}

function namedList(list) {
  return (Array.isArray(list) ? list : [])
    .map((item) => meaningfulCvText(typeof item === 'string' ? item : item?.name))
    .filter((name) => name.length >= 4);
}

/**
 * CV lines worth matching to catalog records. Seniority slugs such as
 * "masters" and "mid_level" are not titles, so they are left out.
 * @param {object} input
 * @param {object|null} [doc]
 */
function collectCvPathSignals(input = {}, doc = null) {
  const profile = doc?.extractedProfileData || {};
  const semanticSeniority = doc?.semanticInterpretation?.seniority || {};
  const education = [
    ...educationRowsFromList(input.education),
    ...educationRowsFromList(profile?.structuredUserInfo?.education),
    ...semanticFieldTexts(semanticSeniority.highestDegree).map((degree) => ({
      institution: '',
      degree,
      field: '',
    })),
  ];
  const seenEducation = new Set();
  const uniqueEducation = education.filter((row) => {
    const key = `${row.field}|${row.degree}|${row.institution}`.toLowerCase();
    if (seenEducation.has(key)) return false;
    seenEducation.add(key);
    return true;
  });

  const titles = [
    ...jobTitlesFromList(input.workExperience),
    ...jobTitlesFromList(profile?.structuredUserInfo?.workExperience),
    ...semanticFieldTexts(semanticSeniority.mostSeniorRole),
  ];
  const seenTitles = new Set();
  const workExperience = [];
  for (const title of titles) {
    const key = title.toLowerCase();
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);
    workExperience.push({ title });
  }

  const skillDomains = namedList(
    input.skillDomains || profile?.structuredUserInfo?.skillDomains
  ).filter((name) => !seenTitles.has(name.toLowerCase()));

  return {
    seniority: {
      ...(profile.seniority || {}),
      ...(input.seniority || {}),
    },
    education: uniqueEducation,
    workExperience,
    skillDomains,
  };
}

const CV_EXPERIENCE_HEADER = /^(berufserfahrung|berufliche tätigkeit|berufliche taetigkeit|work experience|professional experience|employment history|beruflicher werdegang)$/i;
const CV_EDUCATION_HEADER = /^(ausbildung und studium|ausbildung|bildung|schulbildung|studium|education|academic background)$/i;
const CV_OTHER_HEADER = /^(kenntnisse|fähigkeiten|faehigkeiten|skills|weiterbildung|projekte|projects|ehrenamt|interessen|hobbys|sprachen|zertifikate|certifications)$/i;

/**
 * Lines under a CV section heading. German and English headings are both recognized.
 * @param {string} text
 * @param {'experience'|'education'} kind
 * @returns {string[]}
 */
function cvSectionLines(text, kind) {
  const header = kind === 'education' ? CV_EDUCATION_HEADER : CV_EXPERIENCE_HEADER;
  const lines = String(text || '').split(/\r?\n/);
  let active = false;
  const collected = [];
  for (const raw of lines) {
    const line = raw.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    const label = line.replace(/:\s*$/, '');
    if (header.test(label)) {
      active = true;
      continue;
    }
    if (active && (CV_EXPERIENCE_HEADER.test(label) || CV_EDUCATION_HEADER.test(label) || CV_OTHER_HEADER.test(label))) {
      break;
    }
    if (!active) continue;
    if (line.length < 4 || line.length > 90) continue;
    if (/^[\d\s./\-–—]+$/.test(line)) continue;
    collected.push(line);
    if (collected.length >= 16) break;
  }
  return collected;
}

const CV_JOB_DATE = /\d{2}\/\d{4}\s*[-–—]\s*(?:\d{2}\/\d{4}|now|heute|present|aktuell|today)/gi;
const CV_DEGREE = /\b((?:bachelor|master)(?:\s+of\s+[a-z]+)?|diplom|staatsexamen|doktor|phd|b\.?\s?sc\.?|m\.?\s?sc\.?|b\.?\s?a\.?|m\.?\s?a\.?)(?![a-z])/gi;
const CV_ROLE_HINT = /\b(manager|consultant|berater|advisor|engineer|entwickler|analyst|leiter|specialist|koordinator|director|architect|designer|scientist|forscher|lehrer|teacher|developer|programmer|programmierer|officer|lead)\b/i;

function degreeLevelFromText(text) {
  const value = String(text || '').toLowerCase();
  if (/\b(phd|doktor|promotion)\b/.test(value)) return 'phd';
  if (/\b(master|m\.?\s?sc|m\.?\s?a|msc)\b/.test(value)) return 'master';
  if (/\b(bachelor|b\.?\s?sc|b\.?\s?a|bsc)\b/.test(value)) return 'bachelor';
  if (/\b(ausbildung|apprenticeship)\b/.test(value)) return 'apprenticeship';
  return null;
}

function cleanCvPhrase(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s|,:;-]+|[\s|,:;-]+$/g, '')
    .trim();
}

/**
 * Degree subjects from CV text, including PDF text that lost its line breaks.
 * @param {string} text
 * @returns {Array<{ institution: string, degree: string, field: string, degreeLevel: string|null, year: number|null }>}
 */
function educationEntriesFromPlainText(text) {
  const source = String(text || '').replace(/\s+/g, ' ');
  const entries = [];
  for (const match of source.matchAll(CV_DEGREE)) {
    const degree = cleanCvPhrase(match[1]);
    if (!degree) continue;
    const before = source.slice(Math.max(0, match.index - 16), match.index).toLowerCase();
    if (/\bscrum\s+$/.test(before)) continue;
    const rest = source.slice(match.index + match[0].length, match.index + match[0].length + 48);
    const piped = rest.match(/^\s*\|\s*([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß &/-]{1,40}?)(?=\d|[|.,]|$)/);
    const field = cleanCvPhrase(piped?.[1] || '');
    if (!field && !/\bof\b/i.test(degree) && !/\d{4}/.test(rest.slice(0, 8))) continue;
    const after = source.slice(match.index, match.index + 80);
    const yearMatch = after.match(/\d{4}/);
    entries.push({
      institution: '',
      degree: field ? `${degree} | ${field}` : degree,
      field: field || degree,
      degreeLevel: degreeLevelFromText(degree),
      year: yearMatch ? Number(yearMatch[0]) : null,
    });
    if (entries.length >= 4) break;
  }
  return entries.sort((a, b) => (a.year || 9999) - (b.year || 9999));
}

const CV_ROLE_MODIFIER = /^(senior|junior|lead|chief|head|strategic|program|programme|project|it|technical|principal|staff|associate|managing|key|account|product|scrum)$/i;
const CV_GENERIC_ROLE = /^(manager|consultant|lead|director|officer|analyst|specialist|developer|engineer|berater|leiter)$/i;

function phraseEndingAtRole(value) {
  const words = cleanCvPhrase(String(value || '').replace(/\d{2}\/\d{4}/g, ' ')).split(' ').filter(Boolean);
  let roleAt = -1;
  words.forEach((word, index) => {
    if (CV_ROLE_HINT.test(word)) roleAt = index;
  });
  if (roleAt < 0) return '';
  let start = roleAt;
  while (start > 0 && roleAt - start < 3 && CV_ROLE_MODIFIER.test(words[start - 1].replace(/[^A-Za-zÄÖÜäöüß]/g, ''))) {
    start -= 1;
  }
  const phrase = cleanCvPhrase(words.slice(start, roleAt + 1).join(' '));
  if (!phrase || CV_GENERIC_ROLE.test(phrase)) return '';
  return phrase;
}

function rolePhrasesFromChunk(chunk, fromEnd) {
  const text = cleanCvPhrase(String(chunk || '').replace(/\d{2}\/\d{4}/g, ' '));
  if (!text) return [];
  const parts = text.split('|').map((part) => cleanCvPhrase(part));
  const ordered = fromEnd ? [...parts].reverse() : parts;
  for (const part of ordered) {
    const focused = fromEnd
      ? (part.split(/[.•]|\s-\s/).pop() || part)
      : (part.split(/\s-\s|[.]/)[0] || part);
    const phrase = phraseEndingAtRole(focused.replace(/,.*$/, ''));
    if (phrase) return [phrase];
  }
  return [];
}

/**
 * Job titles sitting next to a start/end date. PDF text often glues the title to the date.
 * @param {string} text
 * @returns {Array<{ title: string, year: number|null }>}
 */
function jobTitlesFromPlainText(text) {
  const source = String(text || '').replace(/\s+/g, ' ');
  const dates = [...source.matchAll(CV_JOB_DATE)];
  const jobs = [];
  const seen = new Set();
  for (let index = 0; index < dates.length; index += 1) {
    const date = dates[index];
    const at = date.index;
    const before = source.slice(Math.max(0, at - 90), at);
    const nextAt = dates[index + 1] ? dates[index + 1].index : at + date[0].length + 70;
    const after = source.slice(at + date[0].length, nextAt);
    const yearMatch = date[0].match(/\d{4}/);
    const year = yearMatch ? Number(yearMatch[0]) : null;
    for (const title of [...rolePhrasesFromChunk(before, true), ...rolePhrasesFromChunk(after, false)]) {
      const key = title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      jobs.push({ title, year });
    }
  }
  return jobs.sort((a, b) => (a.year || 9999) - (b.year || 9999));
}

/**
 * Add section lines and plain-text titles when structured rows did not keep the original wording.
 * Experience is oldest-first so the latest role sits at the end of the path.
 * @param {ReturnType<typeof collectCvPathSignals>} signals
 * @param {string} text
 */
function mergeCvTextIntoSignals(signals, text) {
  const education = [...(signals.education || [])];
  const seenEducation = new Set(
    education.map((row) => `${row.field}|${row.degree}|${row.institution}`.toLowerCase())
  );
  const educationLines = [
    ...cvSectionLines(text, 'education').slice(0, 4).map((line) => ({
      institution: '',
      degree: line,
      field: line,
      degreeLevel: degreeLevelFromText(line),
      year: null,
    })),
    ...educationEntriesFromPlainText(text),
  ];
  for (const row of educationLines) {
    const key = `${row.field}|${row.degree}|${row.institution}`.toLowerCase();
    if (seenEducation.has(key)) continue;
    seenEducation.add(key);
    education.push(row);
  }
  education.sort((a, b) => (a.year || 9999) - (b.year || 9999));

  const workExperience = [...(signals.workExperience || [])];
  const seen = new Set(workExperience.map((job) => String(job.title || '').toLowerCase()));
  const titles = [
    ...cvSectionLines(text, 'experience').slice(0, 8).reverse().map((title) => ({ title, year: null })),
    ...jobTitlesFromPlainText(text),
  ];
  for (const job of titles) {
    const key = job.title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    workExperience.push(job);
  }
  return { ...signals, education, workExperience };
}

async function cvPlainTextForSeed(userId, doc) {
  if (!doc?._id && !doc?.id) return '';
  const documentId = doc._id || doc.id;
  try {
    const cached = await getCachedCvExtractedText(userId, documentId);
    if (cached?.text) return cached.text;
  } catch {
    // Cache is optional. The file parse below is the fallback.
  }
  if (!doc.path) return '';
  try {
    const resolved = await resolveCvDocumentPlainText({
      userId,
      documentId,
      filePath: doc.path,
    });
    return resolved?.text || '';
  } catch {
    return '';
  }
}

async function loadCvDocumentForSeed(userId, documentId) {
  const user = await User.findById(userId).select('profile.documents').lean();
  const documents = user?.profile?.documents || [];
  const wanted = String(documentId || '').trim();
  if (wanted) {
    const match = documents.find((doc) => String(doc?._id || doc?.id || '') === wanted);
    if (match) return match;
  }
  return [...documents].reverse().find((doc) => (
    doc
    && (doc.type === 'cv' || doc.type === 'resume')
    && (doc.extractedProfileData || doc.semanticInterpretation)
  )) || null;
}

async function catalogProfileNode(endpoint) {
  const custom = await loadProfileCustomPiece();
  if (!custom) {
    throw new Error('Missing puzzle piece profile.custom');
  }
  const snapshot = await catalogSnapshotForEndpoint(endpoint);
  return {
    instanceId: newId(),
    pieceId: custom._id,
    pieceKey: custom.key,
    entityType: endpoint.entityType,
    entityId: endpoint.entityId,
    profileStepId: newId(),
    parentInstanceId: null,
    locked: true,
    source: 'profile',
    addedAt: new Date(),
    snapshot: {
      title: snapshot.title,
      shortDescription: snapshot.shortDescription,
      category: snapshot.category,
      endDate: null,
      credential: null,
    },
  };
}

function linkSpine(nodes) {
  nodes.forEach((node, index) => {
    node.parentInstanceId = index === 0 ? null : nodes[index - 1].instanceId;
  });
  return nodes;
}

async function catalogNodeForHit(hit) {
  if (!hit?.entityType || !hit?.entityId) return null;
  try {
    return await catalogProfileNode({
      entityType: hit.entityType,
      entityId: hit.entityId,
    });
  } catch {
    return null;
  }
}

/**
 * One database education record for a CV row. Field, then degree, then school name.
 * @param {{ institution?: string, degree?: string, field?: string }} row
 * @param {Array<'studyProgram'|'apprenticeship'|'schoolform'>} entityTypes
 * @param {'en'|'de'} language
 * @param {Set<string>} seen
 */
/**
 * Catalog record for one CV education row, using the in-memory title index.
 * Field, then degree, then school name. Study programs keep the row's degree level.
 * @param {object} index
 * @param {{ institution?: string, degree?: string, field?: string, degreeLevel?: string|null }} row
 * @param {Array<'studyProgram'|'apprenticeship'|'schoolform'>} entityTypes
 * @param {Set<string>} seen
 * @returns {{ entityType: string, entityId: string }|null}
 */
function findEducationCatalogHit(index, row, entityTypes, seen) {
  const sources = [
    { text: row?.field, types: entityTypes },
    { text: row?.degree, types: entityTypes },
    { text: row?.institution, types: entityTypes.filter((type) => type === 'schoolform') },
  ];
  const level = row?.degreeLevel || null;
  for (const source of sources) {
    for (const query of catalogQueriesFromCvText(source.text)) {
      const compactQuery = compactCatalogLabel(query);
      for (const entityType of source.types) {
        const found = bestCatalogBucketHit(index?.[entityType], compactQuery, (entry) => {
          if (!entry.entityId || seen.has(`${entityType}:${entry.entityId}`)) return false;
          if (
            level
            && entityType === 'studyProgram'
            && entry.degreeLevel
            && entry.degreeLevel !== level
          ) return false;
          return true;
        });
        if (!found) continue;
        const entityId = found.entry.entityId;
        seen.add(`${entityType}:${entityId}`);
        return { entityType, entityId };
      }
    }
  }
  return null;
}

/**
 * One database occupation for a CV job title.
 * @param {string} title
 * @param {'en'|'de'} language
 * @param {Set<string>} seen
 */
let roleLabelIndexPromise = null;

function loadRoleLabelIndex() {
  if (!roleLabelIndexPromise) {
    roleLabelIndexPromise = CareerPath.find(mergeSimulationPoolFilter({}))
      .select('escoId title altTitles altTitlesDe')
      .lean()
      .then((docs) => {
        const buckets = new Map();
        for (const doc of docs) {
          if (!doc.escoId) continue;
          const labels = [
            doc.title?.en,
            doc.title?.de,
            ...(Array.isArray(doc.altTitles) ? doc.altTitles : []),
            ...(Array.isArray(doc.altTitlesDe) ? doc.altTitlesDe : []),
          ];
          const seenCompact = new Set();
          for (const label of labels) {
            if (typeof label !== 'string' || !label.trim()) continue;
            const compact = compactCatalogLabel(label);
            if (compact.length < 6 || seenCompact.has(compact)) continue;
            seenCompact.add(compact);
            pushCatalogLabel(buckets, {
              entityId: doc.escoId,
              compact,
              labelLength: label.length,
            });
          }
        }
        return buckets;
      })
      .catch((err) => {
        roleLabelIndexPromise = null;
        throw err;
      });
  }
  return roleLabelIndexPromise;
}

async function matchRoleCatalogNode(title, _language, seen, { exactOnly = false } = {}) {
  const buckets = await loadRoleLabelIndex();
  let best = null;
  for (const query of catalogQueriesFromCvText(title)) {
    const compactQuery = compactCatalogLabel(query);
    if (CV_GENERIC_ROLE.test(query) || compactQuery.length < 8) continue;
    const found = bestCatalogBucketHit(buckets, compactQuery, (entry) => (
      Boolean(entry.entityId) && !seen.has(`role:${entry.entityId}`)
    ));
    if (!found || (exactOnly && found.fit !== 0)) continue;
    if (
      !best
      || found.fit < best.fit
      || (found.fit === best.fit && found.entry.labelLength < best.labelLength)
    ) {
      best = {
        entityId: found.entry.entityId,
        fit: found.fit,
        labelLength: found.entry.labelLength,
      };
    }
    if (best.fit === 0) break;
  }
  if (!best) return null;
  seen.add(`role:${best.entityId}`);
  return { entityType: 'role', entityId: best.entityId };
}

/**
 * Locked profile steps from CV education and jobs, each pointing at a catalog record.
 * Generic seniority pieces are used only when there is no CV text to match.
 * @param {{
 *   seniority?: object,
 *   education?: Array<{ institution?: string, degree?: string, field?: string }>,
 *   workExperience?: Array<{ title?: string }>,
 * }} input
 * @param {'en'|'de'} language
 */
async function buildExtractedProfileNodes(input = {}, language = 'de') {
  const seniority = input.seniority || {};
  const educationRows = (Array.isArray(input.education) ? input.education : []).slice(0, MAX_SEED_EDUCATION_ROWS);
  const jobs = (Array.isArray(input.workExperience) ? input.workExperience : []).slice(0, MAX_SEED_JOB_ROWS);
  const skillDomains = (Array.isArray(input.skillDomains) ? input.skillDomains : []).slice(0, MAX_SEED_SKILL_DOMAIN_ROWS);
  if (!educationRows.length && !jobs.length && !skillDomains.length) {
    if (input.preferCatalogOnly) return [];
    return buildSeedNodes(seniority, language);
  }
  const entityTypes = educationEntityTypesForDegree(seniority.highestDegree);
  const [educationIndex] = await Promise.all([
    loadEducationCatalogIndex(),
    loadRoleLabelIndex(),
    loadProfileCustomPiece(),
  ]);
  const seen = new Set();
  const hits = [];

  for (const row of educationRows) {
    if (hits.length >= MAX_LOCKED_PROFILE_STEPS) break;
    const hit = findEducationCatalogHit(educationIndex, row, entityTypes, seen);
    if (hit) hits.push(hit);
  }

  for (const job of jobs) {
    if (hits.length >= MAX_LOCKED_PROFILE_STEPS) break;
    const hit = await matchRoleCatalogNode(job?.title, language, seen);
    if (hit) hits.push(hit);
  }

  if (!hits.some((hit) => hit.entityType === 'role')) {
    for (const name of skillDomains) {
      if (hits.length >= MAX_LOCKED_PROFILE_STEPS) break;
      const hit = await matchRoleCatalogNode(name, language, seen, { exactOnly: true });
      if (hit) hits.push(hit);
    }
  }

  const built = await Promise.all(hits.map((hit) => catalogNodeForHit(hit)));
  const nodes = built.filter(Boolean);

  if (!nodes.length && !input.preferCatalogOnly) {
    return buildSeedNodes(seniority, language);
  }
  return linkSpine(nodes.slice(0, MAX_LOCKED_PROFILE_STEPS));
}

/**
 * Replace the automatic education/experience seed with CV-matched profile steps.
 * Leaves a path alone once the user has edited it, or once it already holds catalog steps.
 * @param {string|import('mongoose').Types.ObjectId} userId
 * @param {{ seniority?: object, education?: object[], workExperience?: object[] }} input
 * @param {{ language?: 'en'|'de' }} [options]
 */
async function seedProfileStepsFromExtraction(userId, input = {}, options = {}) {
  const language = options.language === 'en' ? 'en' : 'de';
  const puzzle = await getOrCreateWorkspace(userId, { language });
  const path = draftProfilePath(puzzle);
  if (!path || !isUntouchedNarrativeSeed(path)) return puzzle;

  const doc = await loadCvDocumentForSeed(userId, input.documentId);
  let signals = collectCvPathSignals(input, doc);
  // Structured education and jobs are enough. Reading the CV file again is the slow path.
  const needsPlainText = Boolean(doc)
    && (signals.education.length === 0 || signals.workExperience.length === 0);
  const mightMatch = signals.education.length > 0
    || signals.workExperience.length > 0
    || (Array.isArray(signals.skillDomains) && signals.skillDomains.length > 0)
    || needsPlainText;
  const [cvText] = await Promise.all([
    needsPlainText ? cvPlainTextForSeed(userId, doc) : Promise.resolve(''),
    mightMatch ? warmProfilePathCatalog() : Promise.resolve(),
  ]);
  if (cvText) signals = mergeCvTextIntoSignals(signals, cvText);
  const hasCvSignals = signals.education.length > 0 || signals.workExperience.length > 0;
  const nodes = await buildExtractedProfileNodes({
    ...signals,
    preferCatalogOnly: hasCvSignals || String(cvText || '').trim().length > 80,
  }, language);
  const fresh = await CareerPuzzle.findOne({ userId: puzzle.userId });
  const freshPath = draftProfilePath(fresh);
  if (!fresh || !freshPath || !isUntouchedNarrativeSeed(freshPath)) return fresh || puzzle;

  freshPath.nodes = nodes;
  freshPath.updatedAt = new Date();
  fresh.markModified('paths');
  await fresh.save();
  return fresh;
}

module.exports = {
  buildSeedNodes,
  buildExtractedProfileNodes,
  catalogQueriesFromCvText,
  collectCvPathSignals,
  cvSectionLines,
  catalogLabelFit,
  educationEntriesFromPlainText,
  jobTitlesFromPlainText,
  mergeCvTextIntoSignals,
  educationEntityTypesForDegree,
  seedProfileStepsFromExtraction,
  warmProfilePathCatalog,
  bestCatalogBucketHit,
  isUntouchedNarrativeSeed,
  retainPuzzlePathsAfterOnboardingDiscard,
  clearOnboardingProfilePath,
  getOrCreateWorkspace,
  getPathTip,
  resolveStageCategoryForPath,
  orderSpineNodes,
  pathContentKey,
  lockedEndDateSortKey,
  reorderPathNodesByLockedEndDate,
  serializeWorkspace,
};
