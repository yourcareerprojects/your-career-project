/**
 * Reviewed links for event management.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Veranstaltungsmanager is an alternate title of Eventmanager and is not linked separately.
 * The apprenticeship and the wedding planner already advance to that record.
 * The excluded venue director is not used.
 * Destination Manager is the later post of Tourismusmanager and is not a second target.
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
const { modelRoleLinks } = require('./modelRoleLinks');
const { financeSupervisionRoleLinks } = require('./financeSupervisionRoleLinks');
const { coffeeRoasterRoleLinks } = require('./coffeeRoasterRoleLinks');
const { healthcareRoleLinks } = require('./healthcareRoleLinks');

const LINKS = [
  {
    fromId: 'de-cleanup2026-eventmanager',
    toId: 'de-ausbildung-fachkraft-veranstaltungstechnik',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from organising events into the technical trade. Veranstaltungstechniker and Bühnentechniker are alternate titles of Fachkraft für Veranstaltungstechnik. The catalog ranks that role as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-eventmanager',
    toId: 'de-cleanup2026-hotelbetriebsleiter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Running a whole hotel is a change of occupation. The suggestion called this a promotion. Hoteldirektor and Hotelmanager are alternate titles of Hotelbetriebsleiter. Unterkunftsmanager already advances to that role, so it is the one hotel target. The catalog ranks the hotel manager higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-eventmanager',
    toId: 'de-cleanup2026-kulturveranstaltungsmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cultural events are neighboring work in another setting. The suggestion named Künstleragent and Kulturmanager. Künstleragent is not stored. Kulturmanager is already the later post of Kulturveranstaltungsmanager. Both event roles are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-eventmanager',
    toId: 'http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called this sideways. Event marketing is not stored. Marketingmanager is the marketing lead. Leiter Marketing already follows that role and is not a second target. The catalog ranks the marketing manager higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-eventmanager',
    toId: 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from producing events into tourism leadership. The suggestion called this a promotion and also named Destination Manager. Tourismusmanager already advances to Destination Manager, so that title is not a second target. The catalog ranks the tourism manager higher. It is not a promotion.',
  },
];

const eventManagerRoleLinks = memoize(function eventManagerRoleLinks() {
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
      ...modelRoleLinks(),
      ...financeSupervisionRoleLinks(),
      ...coffeeRoasterRoleLinks(),
      ...healthcareRoleLinks(),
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
      throw new Error(`Event manager link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate event manager link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedEventManagerRoleFilter() {
  return {
    $or: eventManagerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  eventManagerRoleLinks,
  generatedEventManagerRoleFilter,
};
