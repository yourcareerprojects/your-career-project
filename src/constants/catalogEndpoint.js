const { LINK_ENTITY_TYPES } = require('./entityLinks');

/**
 * Puzzle categories that may carry each catalog endpoint.
 * Ids match the links collection: role → CareerPath.escoId, others → key.
 * @type {Record<string, string[]>}
 */
const PUZZLE_CATEGORIES_FOR_ENTITY = {
  role: ['occupation'],
  apprenticeship: ['apprenticeship'],
  schoolform: ['school', 'further_education'],
  studyProgram: ['university'],
};

function emptyPathEndpoint() {
  return { entityType: null, entityId: null };
}

/**
 * Both catalog fields are set, or both are empty.
 * @param {{ entityType?: unknown, entityId?: unknown }|null|undefined} doc
 * @returns {boolean}
 */
function endpointPairIsComplete(doc) {
  const hasType = Boolean(doc?.entityType);
  const hasId = typeof doc?.entityId === 'string' && doc.entityId.trim() !== '';
  return hasType === hasId;
}

/**
 * @param {{ entityType?: unknown, entityId?: unknown }|null|undefined} node
 * @returns {{ entityType: string|null, entityId: string|null }}
 */
function readPathEndpoint(node) {
  const entityType = typeof node?.entityType === 'string' ? node.entityType.trim() : '';
  const entityId = typeof node?.entityId === 'string' ? node.entityId.trim() : '';
  if (!LINK_ENTITY_TYPES.includes(entityType) || !entityId) return emptyPathEndpoint();
  return { entityType, entityId };
}

/**
 * @param {unknown} category
 * @param {unknown} entityType
 * @returns {boolean}
 */
function categoryAllowsEntity(category, entityType) {
  if (!entityType) return true;
  const allowed = PUZZLE_CATEGORIES_FOR_ENTITY[entityType];
  return Array.isArray(allowed) && allowed.includes(category);
}

/**
 * Catalog endpoint stored on a piece, or the role implied by an ESCO id.
 * @param {{ escoId?: unknown }|null|undefined} piece
 * @returns {{ entityType: string|null, entityId: string|null }}
 */
function endpointFromPiece(piece) {
  const stored = readPathEndpoint(piece);
  if (stored.entityType) return stored;
  const escoId = typeof piece?.escoId === 'string' ? piece.escoId.trim() : '';
  if (!escoId) return emptyPathEndpoint();
  return { entityType: 'role', entityId: escoId };
}

/**
 * @param {unknown} value `undefined` means leave the stored endpoint unchanged
 * @returns {{ entityType: string|null, entityId: string|null }|undefined}
 */
function normalizePathEndpoint(value) {
  if (value === undefined) return undefined;
  if (value === null) return emptyPathEndpoint();
  if (typeof value !== 'object' || Array.isArray(value)) {
    const err = new Error('endpoint must be an object with entityType and entityId, or null');
    err.status = 400;
    throw err;
  }

  const entityType = typeof value.entityType === 'string' ? value.entityType.trim() : '';
  const entityId = typeof value.entityId === 'string' ? value.entityId.trim() : '';
  if (!entityType && !entityId) return emptyPathEndpoint();
  if (!LINK_ENTITY_TYPES.includes(entityType) || !entityId) {
    const err = new Error('endpoint needs a catalog entityType and entityId');
    err.status = 400;
    throw err;
  }
  if (entityId.length > 512) {
    const err = new Error('endpoint.entityId must be at most 512 characters');
    err.status = 400;
    throw err;
  }
  return { entityType, entityId };
}

/**
 * Keep a stored endpoint when the patch does not replace it.
 * A category change that cannot carry the stored type clears it.
 * An explicit endpoint that does not match the category is rejected.
 *
 * @param {{
 *   current?: { entityType?: unknown, entityId?: unknown }|null,
 *   patchEndpoint: { entityType: string|null, entityId: string|null }|undefined,
 *   category?: string,
 * }} args
 * @returns {{ entityType: string|null, entityId: string|null }}
 */
function resolvePathEndpoint({ current, patchEndpoint, category }) {
  const explicit = patchEndpoint !== undefined;
  const next = explicit ? patchEndpoint : readPathEndpoint(current);
  if (!next.entityType) return emptyPathEndpoint();
  if (categoryAllowsEntity(category, next.entityType)) return next;
  if (explicit) {
    const err = new Error('This catalog item does not match the step category');
    err.status = 400;
    throw err;
  }
  return emptyPathEndpoint();
}

module.exports = {
  PUZZLE_CATEGORIES_FOR_ENTITY,
  emptyPathEndpoint,
  endpointPairIsComplete,
  readPathEndpoint,
  categoryAllowsEntity,
  endpointFromPiece,
  normalizePathEndpoint,
  resolvePathEndpoint,
};
