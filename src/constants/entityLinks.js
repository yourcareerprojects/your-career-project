/**
 * Endpoint types and relation types for the `links` collection.
 * Add a relation type here. Cells set to '*' accept every current relation type.
 *
 * ALLOWED_LINK_MATRIX starts permissive: every entity type may connect to every
 * entity type. To reject a pathway, set that cell to an array of relation types,
 * or delete the cell.
 * Example: a school form does not advance into a role —
 *   ALLOWED_LINK_MATRIX.schoolform.role = ['leads_to', 'alternative'];
 *
 * LINK_ENTITY_TYPES is the canonical order for undirected links. Append new
 * types; do not reorder existing entries. Undirected endpoints are sorted by
 * this list, then by id string.
 *
 * Ids are each collection's stable id, not the display name and not MongoDB _id:
 * role -> CareerPath.escoId; apprenticeship and schoolform -> key;
 * studyProgram -> key for one degree, such as stud.informatik.bachelor.
 */

const LINK_ENTITY_TYPES = [
  'role',
  'apprenticeship',
  'schoolform',
  'studyProgram',
];

const LINK_RELATION_TYPES = [
  'advancement',
  'lateral',
  'adjacent',
  'leads_to',
  'alternative',
];

const LINK_SOURCES = [
  'manual',
  'suggested',
  'confirmed',
];

/** @type {Record<string, Record<string, '*' | string[]>>} */
const ALLOWED_LINK_MATRIX = {
  role: {
    role: '*',
    apprenticeship: '*',
    schoolform: '*',
    studyProgram: '*',
  },
  apprenticeship: {
    role: '*',
    apprenticeship: '*',
    schoolform: '*',
    studyProgram: '*',
  },
  schoolform: {
    role: '*',
    apprenticeship: '*',
    schoolform: '*',
    studyProgram: '*',
  },
  studyProgram: {
    role: '*',
    apprenticeship: '*',
    schoolform: '*',
    studyProgram: '*',
  },
};

/**
 * @param {{ fromType?: string, fromId?: unknown, toType?: string, toId?: unknown, directed?: boolean }} link
 * @returns {typeof link}
 */
function canonicalizeUndirectedLink(link) {
  if (!link || link.directed !== false) return link;

  const fromRank = LINK_ENTITY_TYPES.indexOf(link.fromType);
  const toRank = LINK_ENTITY_TYPES.indexOf(link.toType);
  if (fromRank < 0 || toRank < 0) return link;

  const fromId = String(link.fromId);
  const toId = String(link.toId);
  const outOfOrder = fromRank > toRank || (fromRank === toRank && fromId > toId);
  if (!outOfOrder) return link;

  const nextFromType = link.toType;
  const nextFromId = link.toId;
  link.toType = link.fromType;
  link.toId = link.fromId;
  link.fromType = nextFromType;
  link.fromId = nextFromId;
  return link;
}

/**
 * @param {{ fromType?: string, fromId?: unknown, toType?: string, toId?: unknown }} link
 * @returns {boolean}
 */
function isSelfLink(link) {
  if (!link) return false;
  return link.fromType === link.toType && String(link.fromId) === String(link.toId);
}

/**
 * @param {string} fromType
 * @param {string} toType
 * @param {string} relationType
 * @param {Record<string, Record<string, '*' | string[]>>} [matrix]
 * @returns {boolean}
 */
function isAllowedLinkCombination(fromType, toType, relationType, matrix = ALLOWED_LINK_MATRIX) {
  if (!LINK_RELATION_TYPES.includes(relationType)) return false;
  const targets = matrix && matrix[fromType];
  if (!targets || !Object.prototype.hasOwnProperty.call(targets, toType)) return false;
  const allowed = targets[toType];
  if (allowed === '*') return true;
  return Array.isArray(allowed) && allowed.includes(relationType);
}

module.exports = {
  LINK_ENTITY_TYPES,
  LINK_RELATION_TYPES,
  LINK_SOURCES,
  ALLOWED_LINK_MATRIX,
  canonicalizeUndirectedLink,
  isSelfLink,
  isAllowedLinkCombination,
};
