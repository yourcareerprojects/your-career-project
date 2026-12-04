/**
 * Reviewed management-role links.
 * General management may continue toward the deputy or Geschäftsführer.
 * A functional manager stays inside that operation.
 * Every link is a directed advancement of strength 2.
 */

const { roleRoleLinks } = require('./roleRoleLinks');
const { memoize } = require('./memoize');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/94e0bedd-e56e-42be-a5a4-b74a260f437c',
    toId: 'http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Running a department is a usual route into the deputy role. The direct step to Geschäftsführer is already stored, so this is not the only path.',
  },
  {
    fromId: 'de-cleanup2026-operations-manager',
    toId: 'http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Operations leadership is general management of how the company runs. The deputy is the matching later post. It is not a step every operations manager takes.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268',
    toId: 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'A plant manager runs the whole site, not one function. General management is a usual later step in a producing company, and it is not automatic.',
  },
  {
    fromId: 'de-cleanup2026-produktionsleiter',
    toId: 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Production leadership is a usual route into running the plant. The production manager is not linked to Geschäftsführer.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457',
    toId: 'http://data.europa.eu/esco/occupation/3a4c4e33-ee34-4abe-ba5c-26f9037d292f',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The usual next line post after running a store. It stays in retail and does not continue to Geschäftsführer.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c',
    toId: 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The generalist marketing manager can head the function. Specialist routes into this post are already stored. Heading marketing does not continue to Geschäftsführer.',
  },
  {
    fromId: 'de-cleanup2026-food-beverage-manager',
    toId: 'de-cleanup2026-hotelbetriebsleiter',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Food and beverage is one hotel department. Moving into hotel operations is a usual later post. Guest relations already has the other route. It does not continue to Geschäftsführer.',
  },
  {
    fromId: 'de-cleanup2026-airport-operations-manager',
    toId: 'http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: "The next post is the airport's own chief executive. This is not the generic Geschäftsführer role.",
  },
];

const managementRoleLinks = memoize(function managementRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [...roleRoleLinks(), ...neighboringSpecializationLinks()]
      .map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
    if (link.relationType !== 'advancement') {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement`);
    }
    if (link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: a management link is directed`);
    }
    if (link.strength !== 2) {
      throw new Error(`${link.fromId}|${link.toId}: strength must be 2`);
    }
    if (typeof link.reason !== 'string' || link.reason.trim() === '' || link.reason.length > 500) {
      throw new Error(`${link.fromId}|${link.toId}: reason must be 1 to 500 characters`);
    }
    if (link.fromId === link.toId) {
      throw new Error(`A role link cannot connect ${link.fromId} to itself`);
    }
    const pairKey = [link.fromId, link.toId].sort().join('|');
    if (stored.has(pairKey)) {
      throw new Error(`Management link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${link.fromId}|${link.toId}|${link.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate management link: ${key}`);
    seen.add(key);
    return {
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
      directed: true,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    };
  });
});

function generatedManagementRoleFilter() {
  return {
    $or: managementRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  managementRoleLinks,
  generatedManagementRoleFilter,
};
