/**
 * Reviewed links for the picture-frame maker.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Rahmenbauer stays the picture-frame craft.
 * Tischlermeister lists the same word but supervises carpentry.
 * Restaurator im Handwerk is not stored. Conservation uses Kunstvermittler.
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

const FRAME = 'http://data.europa.eu/esco/occupation/2dc86f3d-a90e-4e7a-8a94-0bd728f22d7b';
const GILDER = 'de-ausbildung-vergolder';
const GLAZIER = 'de-ausbildung-glaser';
const DECORATOR = 'de-ausbildung-raumausstatter';
const MODEL = 'de-ausbildung-technischer-modellbauer';
const JOINER = 'de-ausbildung-tischler';
const RESTORER = 'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df';
const VISUAL = 'http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277';
const DESIGNER = 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775';

const LINKS = [
  {
    fromId: FRAME,
    toId: GILDER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Gilding is neighboring finish work on frames. The catalog ranks the frame maker higher. Neither is a promotion.',
  },
  {
    fromId: FRAME,
    toId: GLAZIER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cutting and fitting glass is neighboring frame work. Glasermeister*in is already the master qualification of this apprenticeship. The vehicle glazier is excluded. The catalog ranks the frame maker higher. Neither is a promotion.',
  },
  {
    fromId: FRAME,
    toId: DECORATOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Decorating homes is neighboring work for the same clients. Innenausstatter*in is an alternate title. The catalog ranks the frame maker higher. Neither is a promotion.',
  },
  {
    fromId: FRAME,
    toId: MODEL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Precise work in wood and small forms is neighboring making. The general model maker is excluded. Architekturmodellbauer*in builds architectural models and is not a second target. The catalog ranks the frame maker higher. Neither is a promotion.',
  },
  {
    fromId: FRAME,
    toId: JOINER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the broader woodworking trade. Schreiner*in is an alternate title. The ESCO cabinet maker is excluded. Tischlermeister*in lists Rahmenbauer*in but supervises carpentry and is already the master qualification of this apprenticeship. Möbelrestaurator*in is already the other later post. The suggestion called this a promotion. The catalog ranks the frame maker higher. It is not a promotion.',
  },
  {
    fromId: FRAME,
    toId: RESTORER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into conserving art objects. Restaurator*in im Handwerk is not stored. Kunstrestaurator*in and Restaurator*in are alternate titles of Kunstvermittler*in. Museumstechniker*in and Galerietechniker*in sit on this record too. The suggestion called this a promotion. The catalog ranks the frame maker higher. It is not a promotion.',
  },
  {
    fromId: FRAME,
    toId: VISUAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into presenting goods in shops. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: FRAME,
    toId: DESIGNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into designing products. A degree is its own profession. Produktdesigner*in is an alternate title of Industriedesigner*in. Möbeldesigner*in is already sideways with this designer and is not a second target. Technische*r Produktdesigner*in is the CAD apprenticeship. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const frameMakerRoleLinks = memoize(function frameMakerRoleLinks() {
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
      throw new Error(`Frame-maker link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate frame-maker link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedFrameMakerRoleFilter() {
  return {
    $or: frameMakerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  frameMakerRoleLinks,
  generatedFrameMakerRoleFilter,
};
