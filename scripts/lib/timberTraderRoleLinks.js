/**
 * Reviewed links for the timber trader.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Einkaufsleiter is an alternate title of Einkäufer.
 * Key-account work stays the later post of field sales.
 * A wholesaler and a building-materials merchant are not stored.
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

const TRADER = 'http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea';
const FIELD = 'de-cleanup2026-aussendienstmitarbeiter';
const BUYER = 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1';
const TECHNICAL = 'de-cleanup2026-technischer-vertriebsmitarbeiter';
const LOGISTICS = 'de-cleanup2026-logistikmanager';
const JOINER = 'de-ausbildung-tischler';
const FOREST = 'de-ausbildung-forstwirt';
const ENGINEER = 'http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436';

const LINKS = [
  {
    fromId: TRADER,
    toId: FIELD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Visiting customers and selling timber are neighboring work. Handelsvertreter*in is an alternate title. Key Account Manager*in is already the later post of field sales. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: TRADER,
    toId: BUYER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Buying timber and buying for an organisation are neighboring commercial work. Einkaufsleiter*in is an alternate title of Einkäufer*in, so it is not a higher post. Kategoriemanager*in is already the later post of this buyer. The suggestion called this a promotion. The catalog ranks the buyer higher. Neither is a promotion.',
  },
  {
    fromId: TRADER,
    toId: TECHNICAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advising customers with product knowledge is neighboring sales work. Vertriebsingenieur*in is an alternate title. Vertriebstechniker*in is already the later post and sells vehicles, so it is not a second target. The catalog ranks the timber trader higher. Neither is a promotion.',
  },
  {
    fromId: TRADER,
    toId: LOGISTICS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running warehouse, transport, and delivery. Supply Chain Manager*in already advances to Logistikmanager*in and is not a second target. The suggestion called this sideways. The catalog ranks the logistics manager higher. It is not a promotion.',
  },
  {
    fromId: TRADER,
    toId: JOINER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into making with wood. Schreiner*in is an alternate title. The ESCO cabinet maker is excluded. Tischlermeister*in is already the master qualification of this apprenticeship. The catalog ranks the trader higher. It is not a promotion.',
  },
  {
    fromId: TRADER,
    toId: FOREST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into tending and harvesting forest. A separate forester degree is not this apprenticeship. Forstmaschinenführer*in is already the later post. The catalog ranks the trader higher. It is not a promotion.',
  },
  {
    fromId: TRADER,
    toId: ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing wood materials. A degree is its own profession. Holztechnologe*in is an alternate title and the separate technologist is the exit of the wood-fiber master. Forst- und Holzingenieur*in is the exit of forest and wood-economy degrees. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const timberTraderRoleLinks = memoize(function timberTraderRoleLinks() {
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
      throw new Error(`Timber-trader link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate timber-trader link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedTimberTraderRoleFilter() {
  return {
    $or: timberTraderRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  timberTraderRoleLinks,
  generatedTimberTraderRoleFilter,
};
