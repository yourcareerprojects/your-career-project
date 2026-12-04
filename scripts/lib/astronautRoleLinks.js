/**
 * Reviewed links for Astronaut.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Kommandant, Shuttle-Kommandant, and Wissenschaftsoffizier are alternate titles of Astronaut.
 * Luft- und Raumfahrtingenieur is already sideways from Raumfahrtingenieur.
 * Pilot der Luftwaffe is already sideways from Pilot, which already advances to Fluglehrer.
 * The space-science lecturer and the physics lecturer are excluded.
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
const { eventManagerRoleLinks } = require('./eventManagerRoleLinks');
const { insuranceActuaryRoleLinks } = require('./insuranceActuaryRoleLinks');
const { legalServicesRoleLinks } = require('./legalServicesRoleLinks');
const { manufacturingRoleLinks } = require('./manufacturingRoleLinks');
const { stageAndSoundRoleLinks } = require('./stageAndSoundRoleLinks');
const { solderingAndSmithingRoleLinks } = require('./solderingAndSmithingRoleLinks');
const { transportRoleLinks } = require('./transportRoleLinks');
const { naturalSciencesRoleLinks } = require('./naturalSciencesRoleLinks');
const { nonprofitRoleLinks } = require('./nonprofitRoleLinks');
const { pharmaceuticalRoleLinks } = require('./pharmaceuticalRoleLinks');

const ASTRONAUT = 'http://data.europa.eu/esco/occupation/d4edb527-2e5d-440c-9f8c-cd5caa9cc4d6';

const LINKS = [
  {
    fromId: ASTRONAUT,
    toId: 'de-cleanup2026-raumfahrtingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Designing spacecraft is neighboring technical work. Luft- und Raumfahrtingenieur*in is already sideways from this space engineer. Techniker*in für Luft- und Raumfahrt already changes direction into that aerospace engineer. The catalog ranks the space engineer higher. Neither is a promotion.',
  },
  {
    fromId: ASTRONAUT,
    toId: 'http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Airline flying is the neighboring pilot qualification. A test pilot is not stored. Flugtestingenieur*in is the test engineer. Pilot*in der Luftwaffe is already sideways from this pilot, which already advances to Fluglehrer*in. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: ASTRONAUT,
    toId: 'http://data.europa.eu/esco/occupation/57a12047-4f1e-40ed-add5-9736923f231b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Astronomy and astrophysics are this one research role. Astronom*in is an alternate title. Kosmologe*in is excluded. The catalog ranks the astronomer higher. Neither is a promotion.',
  },
  {
    fromId: ASTRONAUT,
    toId: 'http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into explaining technical subjects. Wissenschaftliche*r Kommunikator*in is an alternate title. A keynote speaker is not stored. The catalog ranks the communicator higher. It is not a promotion.',
  },
  {
    fromId: ASTRONAUT,
    toId: 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. The space-science lecturer and the physics lecturer are excluded. Professor*in is an alternate title of this lecturer. It already advances to a later university post. Both are catalog level 2. It is not a promotion.',
  },
];

function earlierRoleLinks() {
  return [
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
    ...eventManagerRoleLinks(),
    ...insuranceActuaryRoleLinks(),
    ...legalServicesRoleLinks(),
    ...manufacturingRoleLinks(),
    ...stageAndSoundRoleLinks(),
    ...solderingAndSmithingRoleLinks(),
    ...transportRoleLinks(),
    ...naturalSciencesRoleLinks(),
    ...nonprofitRoleLinks(),
    ...pharmaceuticalRoleLinks(),
  ];
}

const astronautRoleLinks = memoize(function astronautRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    earlierRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Astronaut link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate astronaut link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedAstronautRoleFilter() {
  return {
    $or: astronautRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  astronautRoleLinks,
  generatedAstronautRoleFilter,
};
