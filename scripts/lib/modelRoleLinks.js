/**
 * Reviewed links for Model.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Model-Agent is an alternate of the excluded talent agent and is not linked.
 * The excluded photographer is the same occupation as the apprenticeship and is not linked.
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
const { blastingDivingRoleLinks } = require('./blastingDivingRoleLinks');
const { dramaturgyRoleLinks } = require('./dramaturgyRoleLinks');
const { militaryOrdnanceRoleLinks } = require('./militaryOrdnanceRoleLinks');
const { consultingDevelopmentRoleLinks } = require('./consultingDevelopmentRoleLinks');
const { educationRoleLinks } = require('./educationRoleLinks');
const { energyTechnologyRoleLinks } = require('./energyTechnologyRoleLinks');
const { treeCareWaterTreatmentRoleLinks } = require('./treeCareWaterTreatmentRoleLinks');

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'On-camera appearance is neighboring work. One presents products through look and body language, the other speaks to an audience. The catalog ranks the presenter higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'On-camera performance is neighboring work. One presents products, the other portrays roles. The catalog ranks the actor higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from wearing looks into putting outfits together. The stored role advises clients on their wardrobe. A stylist who only dresses shoots and campaigns is not a separate title. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'de-ausbildung-fotograf',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from standing in front of the camera into taking the photographs. That step needs its own training. The active Fotograf is the apprenticeship. The level-3 photographer is the same occupation and is excluded, so it is not used. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from presenting collections into designing textile products and clothing. The suggestion says that step needs its own training. The catalog ranks the designer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9af5fd79-d76e-4343-bc13-ff2d172aec62',
    toId: 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from presenting a look into coaching other people through training. Both are catalog level 2. Nutrition counseling is not a separate stored step. It is not a promotion.',
  },
];

const modelRoleLinks = memoize(function modelRoleLinks() {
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
      ...blastingDivingRoleLinks(),
      ...dramaturgyRoleLinks(),
      ...militaryOrdnanceRoleLinks(),
      ...consultingDevelopmentRoleLinks(),
      ...educationRoleLinks(),
      ...energyTechnologyRoleLinks(),
      ...treeCareWaterTreatmentRoleLinks(),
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
      throw new Error(`Model link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate model link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedModelRoleFilter() {
  return {
    $or: modelRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  modelRoleLinks,
  generatedModelRoleFilter,
};
