/**
 * Reviewed links for construction blasting and construction diving.
 * Weiterentwicklung is a directed advancement.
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
const { wildlifeResearchRoleLinks } = require('./wildlifeResearchRoleLinks');
const { vehicleReuseRoleLinks } = require('./vehicleReuseRoleLinks');
const { facilityCaretakerRoleLinks } = require('./facilityCaretakerRoleLinks');

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b',
    toId: 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Site leadership is a usual later post from blasting on tunnel, quarry, and civil projects. Bauleiter Tiefbau is not stored. The general Bauleiter is the closest title. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b',
    toId: 'de-ausbildung-spezialtiefbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Blasting and special-foundation work share underground construction sites. Tunnelbauer is not stored. Spezialtiefbauer is the closest title. The catalog ranks that role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b',
    toId: 'de-ausbildung-bergbautechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Blasting is a core process in mining and quarrying. The catalog ranks Bergbautechnolog as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b',
    toId: 'http://data.europa.eu/esco/occupation/fdc8adfb-1807-4146-98ae-3a26fbe19996',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Construction blasting and bomb disposal both handle explosives under a strict safety culture. Kampfmittelräumer is not stored. Sprengstofftechniker is the closest title. The catalog ranks that role lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347',
    toId: 'de-ausbildung-wasserbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Construction diving and water-construction work share the same sites. The water-construction role works at the surface. The catalog ranks Wasserbauer as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from regulated blasting into occupational safety. Fachkraft für Arbeitssicherheit is not stored. Sicherheitsingenieur is the closest occupational-safety title. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347',
    toId: 'http://data.europa.eu/esco/occupation/fdc8adfb-1807-4146-98ae-3a26fbe19996',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from construction diving into clearing munitions. Kampfmittelräumer is not stored. Sprengstofftechniker is the closest title. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347',
    toId: 'http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Surface welding is its own qualification. Underwater welding is part of construction diving, but working as a welder without diving is a change of occupation, not a promotion.',
  },
];

const blastingDivingRoleLinks = memoize(function blastingDivingRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
      ...roleRoleLinks(),
      ...neighboringSpecializationLinks(),
      ...managementRoleLinks(),
      ...unlinkedRoleLinks(),
      ...threeKindRoleLinks(),
      ...remainingUnlinkedRoleLinks(),
      ...wildlifeResearchRoleLinks(),
      ...vehicleReuseRoleLinks(),
      ...facilityCaretakerRoleLinks(),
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
      throw new Error(`Blasting and diving link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate blasting and diving link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedBlastingDivingRoleFilter() {
  return {
    $or: blastingDivingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  blastingDivingRoleLinks,
  generatedBlastingDivingRoleFilter,
};
