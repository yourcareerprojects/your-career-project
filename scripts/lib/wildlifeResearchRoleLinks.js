/**
 * Reviewed links for animal-behavior research and wildlife management.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');
const { managementRoleLinks } = require('./managementRoleLinks');
const { unlinkedRoleLinks } = require('./unlinkedRoleLinks');
const { threeKindRoleLinks } = require('./threeKindRoleLinks');
const { remainingUnlinkedRoleLinks } = require('./remainingUnlinkedRoleLinks');

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b',
    toId: 'http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Zoolog is not stored. Biology is the closest broader science title in the same field. Behavior research is a specialization of that science. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b',
    toId: 'http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Behavioral research and wildlife management are neighboring roles. Field data feeds protection and management. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513',
    toId: 'http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Zoolog is not stored. Biology is the closest research title beside wildlife management. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513',
    toId: 'de-cleanup2026-foerster',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wildlife management and forestry are neighboring roles in woodland and wildlife. The catalog ranks the forester higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b',
    toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from field-research analysis into data science. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513',
    toId: 'de-cleanup2026-landschaftsarchitekt',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from wildlife stocks into planning habitats and landscape change. Landschaftsplaner is not stored; landscape architect is the closest planning title. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513',
    toId: 'de-cleanup2026-umweltberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from wildlife management into environmental consulting, including advice for impact assessments. It is not a promotion.',
  },
];

const wildlifeResearchRoleLinks = memoize(function wildlifeResearchRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
      ...roleRoleLinks(),
      ...neighboringSpecializationLinks(),
      ...managementRoleLinks(),
      ...unlinkedRoleLinks(),
      ...threeKindRoleLinks(),
      ...remainingUnlinkedRoleLinks(),
    ].map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
    if (!['advancement', 'lateral', 'adjacent'].includes(link.relationType)) {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement, lateral, or adjacent`);
    }
    if (link.relationType === 'lateral' && link.directed !== false) {
      throw new Error(`${link.fromId}|${link.toId}: a sideways link is undirected`);
    }
    if (link.relationType !== 'lateral' && link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: this link is directed`);
    }
    if (link.strength !== 2) {
      throw new Error(`${link.fromId}|${link.toId}: strength must be 2`);
    }
    if (typeof link.reason !== 'string' || link.reason.trim() === '' || link.reason.length > 500) {
      throw new Error(`${link.fromId}|${link.toId}: reason must be 1 to 500 characters`);
    }
    const storedLink = canonicalizeUndirectedLink({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
      directed: link.directed,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    });
    if (storedLink.fromId === storedLink.toId) {
      throw new Error(`A role link cannot connect ${storedLink.fromId} to itself`);
    }
    const pairKey = [storedLink.fromId, storedLink.toId].sort().join('|');
    if (stored.has(pairKey)) {
      throw new Error(`Wildlife research link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate wildlife research link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedWildlifeResearchRoleFilter() {
  return {
    $or: wildlifeResearchRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  wildlifeResearchRoleLinks,
  generatedWildlifeResearchRoleFilter,
};
