/**
 * Reviewed links for soldering and blacksmithing.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The metalworking solderer is the record under review.
 * The wave-soldering machine operator is excluded.
 * The active welder is used. The excluded welder record is a brazier.
 * The welding coordinator is already the later post of the active welder.
 * Industriemeister Metall is an alternate title of Industriemeister.
 * Goldschmied and Silberschmied are alternate titles of one apprenticeship.
 * Kunstschmied and Metallgestalter are alternate titles of Metallbildner.
 * Gunsmith and the gunsmith apprenticeship are excluded.
 * Schmied*in no longer sits sideways with Industriemechaniker*in.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-industriemechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial mechanics is the recognized trade that includes soldering as one task. The suggestion called that trade a later step. This is the industrial-mechanic apprenticeship. It already advances to Industriemeister*in. The catalog ranks the solderer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-metallbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Metal fabrication is neighboring joining and metal work. Stahlbauer*in and Metallkonstrukteur*in are alternate titles. The catalog ranks the solderer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Welding is the neighboring joining process. Fachkraft für Schweißtechnik is this welder. The excluded Schweißer record is a brazier. Schweißkoordinator*in is already the later post. The catalog ranks the welder higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-elektroniker-geraete-systeme',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Electronics manufacturing is neighboring work where soldering is part of assembly. The catalog ranks the solderer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-mechatroniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Mechatronics joins mechanics, electronics, and control. The suggestion called that a later step. The ESCO mechatronics technician is excluded. This apprenticeship already advances to Industriemeister*in. The catalog ranks the solderer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-feinwerkmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Precision work on small parts is neighboring. Feinmechaniker*in is an alternate title. The catalog ranks the solderer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-gold-silberschmied',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into soldering in jewellery. Goldschmied*in and Silberschmied*in are alternate titles of this one apprenticeship. The catalog ranks the solderer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-anlagenmechaniker-shk',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into brazing pipework. Installateur*in und Heizungsbauer*in is an alternate title. Installateur- und Heizungsbauermeister*in is already the later post. The catalog ranks the solderer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/17b29190-6746-4b81-a1d1-8053a5bbc0e9',
    toId: 'de-ausbildung-zahntechniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into dental laboratory work, including soldering and welding there. The equine dental technician is excluded. The catalog ranks the solderer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3',
    toId: 'de-ausbildung-metallbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Steel and metal construction is neighboring fabrication. Stahlbauer*in and Metallkonstrukteur*in are alternate titles. The artistic metal apprenticeship is a separate link. The catalog ranks the blacksmith higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3',
    toId: 'http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Horse shoeing is the neighboring specialization. Hufbeschlagspezialist*in is an alternate title. The blacksmith record also lists Hufschmied*in beside foundry and sheet-metal titles. This agriculture record is the farrier. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3',
    toId: 'de-ausbildung-werkzeugmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Tool and mould making is neighboring precision metalwork. The ESCO toolmaker records are excluded. Fachkraft für Metalltechnik already advances to this apprenticeship, and the apprenticeship advances to Industriemeister*in. The catalog ranks the blacksmith higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3',
    toId: 'http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Welding is neighboring joining work. The excluded Schweißer record is a brazier. Schweißkoordinator*in is already the later post of this welder. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3',
    toId: 'de-ausbildung-metallbildner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Artistic metalwork is neighboring smithing. The suggestion called it a later specialization. Kunstschmied*in and Metallgestalter*in are alternate titles. The ornamental metal worker is excluded. The catalog ranks the blacksmith higher. Neither is a promotion.',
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
  ];
}

const solderingAndSmithingRoleLinks = memoize(function solderingAndSmithingRoleLinks() {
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
      throw new Error(`Soldering and smithing link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate soldering and smithing link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedSolderingAndSmithingRoleFilter() {
  return {
    $or: solderingAndSmithingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  solderingAndSmithingRoleLinks,
  generatedSolderingAndSmithingRoleFilter,
};
