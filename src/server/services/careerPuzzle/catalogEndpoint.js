const CareerPath = require('../../models/CareerPath');
const Apprenticeship = require('../../models/Apprenticeship');
const SchoolForm = require('../../models/SchoolForm');
const StudyProgram = require('../../models/StudyProgram');
const {
  normalizePathEndpoint,
  resolvePathEndpoint,
} = require('../../../constants/catalogEndpoint');

/** Same stable ids as the links collection. */
const CATALOG_SPECS = {
  role: { model: CareerPath, idField: 'escoId' },
  apprenticeship: { model: Apprenticeship, idField: 'key' },
  schoolform: { model: SchoolForm, idField: 'key' },
  studyProgram: { model: StudyProgram, idField: 'key' },
};

/**
 * @param {{ entityType?: string|null, entityId?: string|null }} endpoint
 */
async function assertCatalogEndpointExists(endpoint) {
  if (!endpoint?.entityType || !endpoint?.entityId) return;
  const spec = CATALOG_SPECS[endpoint.entityType];
  if (!spec) {
    const err = new Error('endpoint.entityType is not a catalog type');
    err.status = 400;
    throw err;
  }
  const found = await spec.model.exists({ [spec.idField]: endpoint.entityId });
  if (!found) {
    const err = new Error(
      `No ${endpoint.entityType} exists for id "${endpoint.entityId}"`
    );
    err.status = 400;
    throw err;
  }
}

/**
 * Normalize a client endpoint, keep or clear it against the step category,
 * and require the catalog document when an id is set.
 *
 * @param {{
 *   current?: object|null,
 *   patchEndpoint: unknown,
 *   category?: string,
 * }} args
 * @returns {Promise<{ entityType: string|null, entityId: string|null }>}
 */
async function resolveStoredEndpoint({ current, patchEndpoint, category }) {
  const normalized =
    patchEndpoint === undefined ? undefined : normalizePathEndpoint(patchEndpoint);
  const next = resolvePathEndpoint({
    current,
    patchEndpoint: normalized,
    category,
  });
  await assertCatalogEndpointExists(next);
  return next;
}

/**
 * @param {object} node
 * @param {{ entityType: string|null, entityId: string|null }} endpoint
 */
function assignPathEndpoint(node, endpoint) {
  node.entityType = endpoint.entityType;
  node.entityId = endpoint.entityId;
}

module.exports = {
  assertCatalogEndpointExists,
  resolveStoredEndpoint,
  assignPathEndpoint,
};
