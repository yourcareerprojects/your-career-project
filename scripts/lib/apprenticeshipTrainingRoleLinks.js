/**
 * One directed leads_to link from an apprenticeship to its own training occupation.
 * The occupation is the de-ausbildung- id stored on relatedEscoIds. No other roles.
 * Deprecated apprenticeships are skipped. Their occupations are no longer relevant.
 */

const TRAINING_ROLE_PREFIX = 'de-ausbildung-';

const TRAINING_ROLE_REASON = 'This apprenticeship is the training occupation recorded on this role.';

function trainingRoleId(relatedEscoIds, apprenticeshipKey) {
  const ids = (Array.isArray(relatedEscoIds) ? relatedEscoIds : [])
    .map((id) => (typeof id === 'string' ? id.trim() : ''))
    .filter(Boolean);
  const training = ids.filter((id) => id.startsWith(TRAINING_ROLE_PREFIX));
  if (training.length > 1) {
    throw new Error(`${apprenticeshipKey} points at more than one training occupation: ${training.join(', ')}`);
  }
  return training[0] || null;
}

/**
 * @param {Array<{ key: string, status?: string, relatedEscoIds?: string[] }>} apprenticeships
 * @param {Iterable<string>} roleIds CareerPath.escoId values that exist
 */
function apprenticeshipTrainingRoleLinks(apprenticeships, roleIds) {
  const known = new Set(roleIds);
  const links = [];
  const skipped = [];
  const seenRoles = new Map();

  for (const apprenticeship of apprenticeships) {
    if (!apprenticeship.key) throw new Error('An apprenticeship is missing its key');
    if (apprenticeship.status === 'deprecated') {
      skipped.push(apprenticeship.key);
      continue;
    }
    const roleId = trainingRoleId(apprenticeship.relatedEscoIds, apprenticeship.key);
    if (!roleId) {
      skipped.push(apprenticeship.key);
      continue;
    }
    if (!known.has(roleId)) {
      throw new Error(`No role exists for id "${roleId}"`);
    }
    const previous = seenRoles.get(roleId);
    if (previous) {
      throw new Error(`${apprenticeship.key} and ${previous} both point at ${roleId}`);
    }
    seenRoles.set(roleId, apprenticeship.key);
    links.push({
      fromType: 'apprenticeship',
      fromId: apprenticeship.key,
      toType: 'role',
      toId: roleId,
      relationType: 'leads_to',
      directed: true,
      source: 'suggested',
      strength: 3,
      reason: TRAINING_ROLE_REASON,
    });
  }

  return { links, skipped };
}

function generatedTrainingRoleFilter() {
  return {
    fromType: 'apprenticeship',
    toType: 'role',
    relationType: 'leads_to',
    source: 'suggested',
    reason: TRAINING_ROLE_REASON,
  };
}

module.exports = {
  TRAINING_ROLE_PREFIX,
  TRAINING_ROLE_REASON,
  trainingRoleId,
  apprenticeshipTrainingRoleLinks,
  generatedTrainingRoleFilter,
};
