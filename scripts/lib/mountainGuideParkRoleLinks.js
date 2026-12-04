/**
 * Reviewed links for the mountain guide and the amusement-park employee.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Ski, hiking, climbing, expedition, and outdoor-lead titles sit on the mountain guide.
 * The ride lead sits on the park employee.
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
const { astronautRoleLinks } = require('./astronautRoleLinks');
const { publicSectorRoleLinks } = require('./publicSectorRoleLinks');
const { publicOfficeRoleLinks } = require('./publicOfficeRoleLinks');
const { retailRoleLinks } = require('./retailRoleLinks');
const { timberTraderRoleLinks } = require('./timberTraderRoleLinks');
const { frameMakerRoleLinks } = require('./frameMakerRoleLinks');
const { demographyLiteratureRoleLinks } = require('./demographyLiteratureRoleLinks');
const { socialWorkCriminologyRoleLinks } = require('./socialWorkCriminologyRoleLinks');
const { technologyLeadershipRoleLinks } = require('./technologyLeadershipRoleLinks');
const { professionalAthleteRoleLinks } = require('./professionalAthleteRoleLinks');
const { biogasTechnicianRoleLinks } = require('./biogasTechnicianRoleLinks');

const GUIDE = 'http://data.europa.eu/esco/occupation/86e8e172-234d-4e85-b9ae-6a4aecc2c321';
const TRAVEL = 'http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950';
const TOURISM = 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2';
const CLIMATE = 'http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b';
const PARK = 'http://data.europa.eu/esco/occupation/39a59c5c-4338-4480-bdc8-96328a491907';
const CLERK = 'de-ausbildung-kaufmann-frau-tourismus-freizeit';
const STAGE = 'de-ausbildung-fachkraft-veranstaltungstechnik';
const FOOD = 'de-ausbildung-fachkraft-gastronomie';
const GUARD = 'de-ausbildung-fachkraft-schutz-sicherheit';
const HOST = 'http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05';
const EVENT = 'de-cleanup2026-eventmanager';
const MARKET = 'de-cleanup2026-tourismusmarketingmanager';

const LINKS = [
  {
    fromId: GUIDE,
    toId: TRAVEL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Group travel is neighboring guide work. Expeditionsführer*in is an alternate title of Bergführer*in. Touristenführer*in is already sideways with Reiseleiter*in and is not a second target. The catalog ranks the travel guide lower. Neither is a promotion.',
  },
  {
    fromId: GUIDE,
    toId: TOURISM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running tourism offers. Destination Manager*in is already the later post. Reiseleiter*in is a noisy alternate on this manager record. The guide itself is the separate link. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: GUIDE,
    toId: CLIMATE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into weather forecasting. An avalanche warning service is not stored. Meteorologe*in is an alternate title of Klimatologe*in. The aviation meteorologist is excluded. The catalog ranks the forecaster higher. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: HOST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Guest entertainment is neighboring guest work. Animateur*in is not stored. Unterhaltungsmitarbeiter*in and Urlaubsunterhalter*in are alternate titles. The guest-relations manager is already the later post. The catalog ranks the entertainer higher. Neither is a promotion.',
  },
  {
    fromId: PARK,
    toId: CLERK,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the commercial leisure apprenticeship. This apprenticeship already advances to Reiseberater*in. The suggestion called this sideways. The catalog ranks the apprenticeship lower. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: STAGE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into show technology. Veranstaltungstechniker*in and Bühnentechniker*in are alternate titles. The suggestion called this sideways. The catalog ranks the apprenticeship lower. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: FOOD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into guest service. Servicekraft Gastronomie is an alternate title. The suggestion called this sideways. The catalog ranks the apprenticeship lower. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: GUARD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the security trade. Servicekraft für Schutz und Sicherheit already advances to this apprenticeship. Mitarbeiter*in in der Veranstaltungssicherheit is the event-steward title and is not a second target. The suggestion called this sideways. The catalog ranks the apprenticeship lower. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: EVENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into organising events. The separate Veranstaltungsmanager*in record is the same occupation and is not a second target. Sporteventmanager*in is the sports title. The catalog ranks the event manager higher. It is not a promotion.',
  },
  {
    fromId: PARK,
    toId: MARKET,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into tourism marketing. Tourismusmanager*in is already the later post of this marketing role. Destination Manager*in follows that manager and is not a second target. The catalog ranks the marketing manager higher. It is not a promotion.',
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
    ...astronautRoleLinks(),
    ...publicSectorRoleLinks(),
    ...publicOfficeRoleLinks(),
    ...retailRoleLinks(),
    ...timberTraderRoleLinks(),
    ...frameMakerRoleLinks(),
    ...demographyLiteratureRoleLinks(),
    ...socialWorkCriminologyRoleLinks(),
    ...technologyLeadershipRoleLinks(),
    ...professionalAthleteRoleLinks(),
    ...biogasTechnicianRoleLinks(),
  ];
}

const mountainGuideParkRoleLinks = memoize(function mountainGuideParkRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    earlierRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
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
      throw new Error(`Mountain guide or park link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate mountain guide or park link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedMountainGuideParkRoleFilter() {
  return {
    $or: mountainGuideParkRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  mountainGuideParkRoleLinks,
  generatedMountainGuideParkRoleFilter,
};
