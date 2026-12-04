/**
 * Reviewed links for the building-materials merchant, workplace health manager,
 * guide-dog instructor, healthcare case manager, and chief actuary.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The gardening Baumpfleger is already linked and is not extended here.
 * Leiter betriebliches Gesundheitsmanagement sits on the workplace health manager.
 * Chief Risk Officer sits on Unternehmensrisikomanager.
 * Leitende Aktuar sits on Chefaktuar.
 * Case management and workplace health share one directed link.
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
const { mountainGuideParkRoleLinks } = require('./mountainGuideParkRoleLinks');
const { furnitureDesignerRoleLinks } = require('./furnitureDesignerRoleLinks');
const { agileMedicalBatteryConstructionRoleLinks } = require('./agileMedicalBatteryConstructionRoleLinks');

const MERCHANT = 'de-cleanup2026-baustoffhaendler';
const WHOLESALE = 'de-ausbildung-kaufmann-frau-gross-aussenhandel';
const FIELD = 'de-cleanup2026-aussendienstmitarbeiter';
const DISPATCH = 'http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf';
const BUYER = 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1';
const BGM = 'de-cleanup2026-betrieblicher-gesundheitsmanager';
const HR = 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb';
const LEARNING = 'de-cleanup2026-learning-development-manager';
const SAFETY = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const ERGONOMIST = 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5';
const CHANGE = 'de-cleanup2026-change-manager';
const HEALTH_ADVICE = 'http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3';
const CASE = 'de-cleanup2026-case-manager-gesundheitswesen';
const QUALITY = 'de-cleanup2026-qualitaetsmanager';
const HOSPITAL_SOCIAL = 'http://data.europa.eu/esco/occupation/738257d3-7e56-4745-9b2e-014e60d41d48';
const ECONOMIST = 'de-cleanup2026-gesundheitsoekonom';
const GUIDE = 'http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da';
const TRAINER = 'http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908';
const CHIEF = 'de-cleanup2026-chefaktuar';
const CRO = 'http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0';
const PRODUCT = 'http://data.europa.eu/esco/occupation/73856e9e-eca2-44c2-bb3c-aaedf4b25979';
const AUDITOR = 'http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const ANALYST = 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85';

const LINKS = [
  {
    fromId: MERCHANT,
    toId: WHOLESALE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wholesale and foreign trade is the broader commercial apprenticeship. A building-materials specialist and this clerk do the same kind of trading. The catalog ranks the apprenticeship lower. Neither is a promotion.',
  },
  {
    fromId: MERCHANT,
    toId: FIELD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Visiting customers is neighboring sales work. Gebietsverkaufsleiter sits on this field role. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: MERCHANT,
    toId: DISPATCH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Planning deliveries is neighboring commercial work. A building-materials dispatcher is not stored. This is the transport dispatcher. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: MERCHANT,
    toId: BUYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the procurement side. Einkaufsleiter sits on Einkäufer. The lead suggestion called this a promotion. The catalog ranks the buyer higher. It is not a promotion.',
  },
  {
    fromId: BGM,
    toId: HR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General HR leadership is neighboring people work. Personalleiter is not stored separately. HR-Direktor sits on Personalmanager. The suggestion called this a promotion. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: BGM,
    toId: LEARNING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'People development is neighboring work. Personalentwickler sits on Learning & Development Manager. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: BGM,
    toId: SAFETY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Statutory workplace safety is neighboring prevention. The catalog ranks the safety officer lower. Neither is a promotion.',
  },
  {
    fromId: BGM,
    toId: ERGONOMIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Designing healthy work is neighboring prevention. The catalog ranks the ergonomist lower. Neither is a promotion.',
  },
  {
    fromId: BGM,
    toId: CHANGE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Organisational change is neighboring work. Organisationsentwickler sits on Change Manager. Business Analyst also carries the title and is not a second target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: BGM,
    toId: HEALTH_ADVICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into prevention advice for individuals. A health-insurance adviser is not stored separately. This consultant covers nutrition, movement, and prevention. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: GUIDE,
    toId: TRAINER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General dog training is neighboring work. Hundetrainer and Hundeverhaltenstrainer sit on Tiertrainer. Assistenzhundetrainer is an alternate title of the guide-dog instructor. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: CASE,
    toId: HOSPITAL_SOCIAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Hospital social work is neighboring support. Sozialarbeiter für Krankenhausentlassungen is an alternate title. The catalog ranks the social worker lower. Neither is a promotion.',
  },
  {
    fromId: CASE,
    toId: QUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into quality systems beyond a single caseload. A healthcare-only quality manager is not stored. This is the general quality manager. The suggestion called this a promotion. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CASE,
    toId: BGM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from guiding individual cases into workplace health programmes. The workplace-health suggestion names this same pair. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CASE,
    toId: ECONOMIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from individual cases into analysing health systems. The catalog ranks the health economist lower. It is not a promotion.',
  },
  {
    fromId: CHIEF,
    toId: CRO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Enterprise risk leadership is neighboring work. Chief Risk Officer sits on Unternehmensrisikomanager. The actuarial consultant already advances to this risk lead. The suggestion called this a promotion. The catalog ranks the chief actuary higher. Neither is a promotion.',
  },
  {
    fromId: CHIEF,
    toId: PRODUCT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Insurance product leadership is neighboring work. A product developer is not stored. Leiter der Produktentwicklung für Versicherungen sits on Versicherungsproduktmanager, and Versicherungsmathematiker already advances to it. The catalog ranks the chief actuary higher. Neither is a promotion.',
  },
  {
    fromId: CHIEF,
    toId: AUDITOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Audit is neighboring assurance work. Wirtschaftsprüfer sits on Finanzprüfer. The business-valuer record with that German title is a different occupation. The catalog ranks the chief actuary higher. Neither is a promotion.',
  },
  {
    fromId: CHIEF,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising several insurers. An actuarial consultancy is not stored. This is the general business consultant. The actuarial consultant already moves into this role. The catalog ranks the chief actuary higher. It is not a promotion.',
  },
  {
    fromId: CHIEF,
    toId: SCIENTIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into applied statistics outside insurance. The actuarial consultant already sits sideways with Data Scientist. The catalog ranks the data scientist lower. It is not a promotion.',
  },
  {
    fromId: CHIEF,
    toId: ANALYST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from insurance liabilities into valuing investments. Versicherungsmathematiker already makes this change. The catalog ranks the chief actuary higher. It is not a promotion.',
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
    ...mountainGuideParkRoleLinks(),
    ...furnitureDesignerRoleLinks(),
    ...agileMedicalBatteryConstructionRoleLinks(),
  ];
}

const arboristMerchantHealthActuaryRoleLinks = memoize(function arboristMerchantHealthActuaryRoleLinks() {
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
      throw new Error(`Arborist merchant health actuary link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate arborist merchant health actuary link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedArboristMerchantHealthActuaryRoleFilter() {
  return {
    $or: arboristMerchantHealthActuaryRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  arboristMerchantHealthActuaryRoleLinks,
  generatedArboristMerchantHealthActuaryRoleFilter,
};
