/**
 * Reviewed links for the documentalist, company and municipal energy advisor,
 * energy technology engineer, and parenting counsellor.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The kept Dramaturg is already linked and is not extended here.
 * The deprecated ESCO copy is the same occupation.
 * Wissensmanager sits on Informationsmanager.
 * Renewable-energy and grid-planning titles sit on Elektroingenieur für Energietechnik.
 * Ehe- und Familientherapeut sits on Eheberater.
 * Advice and energy engineering share one directed link.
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
const { arboristMerchantHealthActuaryRoleLinks } = require('./arboristMerchantHealthActuaryRoleLinks');

const DOK = 'de-cleanup2026-dokumentar';
const INFO = 'de-cleanup2026-informationsmanager';
const ARCHIVIST = 'http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234';
const LIBRARIAN = 'http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1';
const FAMI = 'de-ausbildung-fachkraft-medien-informationsdienste';
const TECH_WRITER = 'http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c';
const CONTENT = 'http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027';
const EDITOR = 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26';
const ADVISOR = 'de-cleanup2026-energieberater-unternehmen-kommunen';
const ENERGY_MGR = 'http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b';
const CLIMATE = 'de-cleanup2026-klimaschutzmanager';
const CSR = 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce';
const HOUSEHOLD = 'http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd';
const GRANTS = 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16';
const ENGINEER = 'de-cleanup2026-energietechnikingenieur';
const ENVIRONMENT = 'de-cleanup2026-umweltmanager';
const ELECTRICAL = 'http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f';
const POWER = 'de-cleanup2026-elektroingenieur-energietechnik';
const TGA = 'de-cleanup2026-fachplaner-tga';
const SALES = 'de-cleanup2026-technischer-vertriebsmitarbeiter';
const PARENT = 'de-cleanup2026-erziehungsberater';
const MARRIAGE = 'http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f';
const SUPERVISOR = 'de-cleanup2026-supervisor-soziale-arbeit';
const THERAPIST = 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d';
const PEDAGOGUE = 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400';
const SCHOOL_SOCIAL = 'de-cleanup2026-schulsozialarbeiter';
const PSYCHOLOGIST = 'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd';
const FAMILY_HELP = 'de-cleanup2026-familienhelfer';
const ADULT_ED = 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a';

const LINKS = [
  {
    fromId: DOK,
    toId: INFO,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for an organisation\'s information is a usual later post from documenting collections. Wissensmanager sits on Informationsmanager. Leiter Wissensmanagement is not stored, and Chief Data Officer is already the later post of this manager. The catalog ranks the manager higher. It is not the only path.',
  },
  {
    fromId: DOK,
    toId: ARCHIVIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Long-term archives are neighboring documentation work. The catalog ranks the archivist higher. Neither is a promotion.',
  },
  {
    fromId: DOK,
    toId: LIBRARIAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Describing and providing information is neighboring work. This record leads library services. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: DOK,
    toId: FAMI,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Media and information services is the apprenticeship in this field. Bibliotheksfachkraft sits on this apprenticeship. The catalog ranks it lower. Neither is a promotion.',
  },
  {
    fromId: DOK,
    toId: TECH_WRITER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Product documentation is neighboring information work. Technische*r Redakteur*in sits on Technische*r Kommunikator*in. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DOK,
    toId: CONTENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into keeping digital content for an audience. The catalog ranks the content manager higher. It is not a promotion.',
  },
  {
    fromId: DOK,
    toId: EDITOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into editing texts. Research and checking carry over. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: ENERGY_MGR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from project advice into the in-house energy post. The suggestion called this a promotion. The catalog ranks the energy manager lower. It is not a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: CLIMATE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into municipal climate strategy. Klimaschutzbeauftragte*r already advances to this manager. The suggestion called this a promotion. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: HOUSEHOLD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Household energy advice is the same method for another client group. The building-energy consultant is already the later post of this household advisor, so that consultant is not a second target. The catalog ranks the household advisor lower. Neither is a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: CSR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Corporate sustainability is neighboring work and covers more than energy. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: GRANTS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Public funding is the financing side of energy projects. Fördermittelmanager*in administers grants inside an organisation and is a different occupation. The catalog ranks the funding advisor lower. Neither is a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning energy plant and equipment. That step usually needs a degree. The engineering suggestion names this same pair. The catalog ranks the engineer lower. It is not a promotion.',
  },
  {
    fromId: ADVISOR,
    toId: ENVIRONMENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into environmental management beyond energy. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: ENGINEER,
    toId: ELECTRICAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General electrical engineering is the broader neighboring field. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENGINEER,
    toId: POWER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Electrical power systems are neighboring energy engineering. Ingenieur*in für erneuerbare Energiesysteme and Netzplanungsingenieur*in sit on this record. The grid-only engineer is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENGINEER,
    toId: TGA,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Building services are neighboring plant engineering. Ingenieur*in für technische Gebäudeausrüstung sits on Fachplaner TGA. Fachplaner*in für Energie- und Gebäudetechnik also carries a building-services title and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENGINEER,
    toId: SALES,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into technical sales. Vertriebsingenieur*in sits on this sales role. The catalog ranks it lower. It is not a promotion.',
  },
  {
    fromId: PARENT,
    toId: MARRIAGE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Couple and family therapy is neighboring counselling. Ehe- und Familientherapeut*in sits on Eheberater*in. The suggestion called this a promotion. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: PARENT,
    toId: SUPERVISOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from advising families to supervising practitioners. The suggestion called this a promotion. A business coach is a different occupation. The catalog ranks the supervisor higher. It is not a promotion.',
  },
  {
    fromId: PARENT,
    toId: THERAPIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into licensed psychotherapy. That step needs a psychology degree. The suggestion called this a promotion. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: PARENT,
    toId: PEDAGOGUE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Social pedagogy is the broader neighboring field. The catalog ranks the pedagogue higher. Neither is a promotion.',
  },
  {
    fromId: PARENT,
    toId: SCHOOL_SOCIAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Counselling in school is neighboring support. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: PARENT,
    toId: PSYCHOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'School diagnostics and counselling are neighboring support. Schulpsychologe*in sits on this psychologist. The catalog ranks the psychologist higher. Neither is a promotion.',
  },
  {
    fromId: PARENT,
    toId: FAMILY_HELP,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Home-based family support is neighboring work. Sozialpädagogische Familienhilfe sits on Familienhelfer*in. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: PARENT,
    toId: ADULT_ED,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from individual counselling into teaching adults. The catalog ranks the adult educator higher. It is not a promotion.',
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
    ...arboristMerchantHealthActuaryRoleLinks(),
  ];
}

const documentalistDramaturgyEnergyParentingRoleLinks = memoize(function documentalistDramaturgyEnergyParentingRoleLinks() {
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
      throw new Error(`Documentalist energy parenting link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate documentalist energy parenting link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedDocumentalistDramaturgyEnergyParentingRoleFilter() {
  return {
    $or: documentalistDramaturgyEnergyParentingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  documentalistDramaturgyEnergyParentingRoleLinks,
  generatedDocumentalistDramaturgyEnergyParentingRoleFilter,
};
