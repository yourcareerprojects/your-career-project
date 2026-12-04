/**
 * Reviewed links for the patent officer, the licensed pharmacist,
 * the product designer, the inspection engineer, the court officer,
 * and the roastery lead.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The ESCO record titled Pharmazeut is the pharmacy technician.
 * The licensed pharmacist is Apotheker.
 * The lawyer already advances to the company lawyer.
 * The furniture designer already advances to the creative director.
 * The roaster already advances to the production lead.
 * The sensory specialist already advances to the food quality manager.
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
const { documentalistDramaturgyEnergyParentingRoleLinks } = require('./documentalistDramaturgyEnergyParentingRoleLinks');
const { safetyCivicsVehicleFinanceFranchiseRoleLinks } = require('./safetyCivicsVehicleFinanceFranchiseRoleLinks');
const { gamesHospitalityPartyHealthWholesaleRoleLinks } = require('./gamesHospitalityPartyHealthWholesaleRoleLinks');
const { curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks } = require('./curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks');
const { justiceSocialPoliticsCrimeArtistRoleLinks } = require('./justiceSocialPoliticsCrimeArtistRoleLinks');
const { landratLandscapeFoodAccessBatteryStatsRoleLinks } = require('./landratLandscapeFoodAccessBatteryStatsRoleLinks');
const { guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks } = require('./guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks');
const { medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks } = require('./medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks');

const PATENT = 'de-cleanup2026-patentreferent';
const ATTORNEY = 'http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d';
const LAWYER = 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53';
const LICENCE = 'http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8';
const INNOVATION = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';
const PHARMACIST = 'de-cleanup2026-apotheker';
const PHARMA_QUALITY = 'http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9';
const DESIGNER = 'de-cleanup2026-produktdesigner';
const INDUSTRIAL = 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775';
const DRAFTER = 'de-ausbildung-technischer-produktdesigner';
const INTERFACE = 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const INTERIOR = 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d';
const INSPECTOR = 'de-cleanup2026-pruefingenieur';
const QUALITY_LEAD = 'de-cleanup2026-qualitaetsmanager';
const VEHICLE_EXPERT = 'de-cleanup2026-kfz-sachverstaendiger';
const QUALITY_ENGINEER = 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273';
const STRUCTURAL = 'de-cleanup2026-statiker';
const SAFETY_ENGINEER = 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab';
const SAFETY_OFFICER = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const COURT = 'de-cleanup2026-rechtspfleger';
const JUDGE = 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be';
const NOTARY = 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548';
const OFFICER = 'http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c';
const BAILIFF = 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6';
const CLERK = 'de-ausbildung-rechtsanwalts-und-notarfachangestellter';
const ADMINISTRATOR = 'de-cleanup2026-verwaltungswirt';
const ROASTER = 'de-cleanup2026-kaffeeroester';
const ROASTERY = 'de-cleanup2026-roestereileiter';
const FOOD_TECH = 'de-cleanup2026-lebensmitteltechnologe';
const SENSORY = 'de-cleanup2026-lebensmittelsensoriker';
const BUYER = 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1';
const BARISTA = 'http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61';
const FOOD_DEVELOPER = 'de-cleanup2026-produktentwickler-lebensmittel';

const LINKS = [
  {
    fromId: PATENT,
    toId: ATTORNEY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The patent-attorney exam is its own professional qualification. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: PATENT,
    toId: LICENCE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Licensing technology is neighboring intellectual-property work. A technology-transfer manager is not stored. Trainee Markenlizenzmanager*in sits on this manager. The catalog ranks the manager higher. Neither is a promotion.',
  },
  {
    fromId: PATENT,
    toId: LAWYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into legal practice. A lawyer limited to industrial property is not stored separately. Unternehmensjurist*in is already the later post of this lawyer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: PATENT,
    toId: INNOVATION,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into bringing new products in. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: PHARMACIST,
    toId: PHARMA_QUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into pharmaceutical quality control. Qualitätsmanager*in für Pharmazeutika sits on this specialist. A pharmacy-technician title also sits there. Herstellungsleiter*in is not stored. The suggestion called this a promotion. The catalog ranks the specialist higher. It is not a promotion.',
  },
  {
    fromId: DESIGNER,
    toId: INDUSTRIAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial design is neighboring product design. Industriedesigner*in für Möbel sits on the furniture designer, who is already sideways. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DESIGNER,
    toId: DRAFTER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Technical drawing is neighboring design work. Konstrukteur*in (CAD) sits on this apprenticeship. The catalog ranks it as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: DESIGNER,
    toId: INTERFACE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Interface design is neighboring product design. UX-Designer*in also sits on Web-Designer*in. This record is the interface designer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DESIGNER,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning the product in the market. The catalog ranks the product manager higher. It is not a promotion.',
  },
  {
    fromId: DESIGNER,
    toId: INTERIOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into designing rooms. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECTOR,
    toId: QUALITY_LEAD,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading the quality system is a later post of official inspection. Leiter*in Qualitätsmanagement sits on this manager. The manufacturing quality manager is a separate record. The catalog ranks this manager higher. It is not the only path.',
  },
  {
    fromId: INSPECTOR,
    toId: VEHICLE_EXPERT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into opinions on damage and value. The suggestion called the publicly appointed expert a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECTOR,
    toId: QUALITY_ENGINEER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Quality engineering is neighboring inspection work. Qualitätsingenieur*in Automobil is the vehicle record and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: INSPECTOR,
    toId: STRUCTURAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Checking a structure is neighboring inspection engineering. Tragwerksplaner*in sits on this engineer. Bauingenieur*in runs the site and is not this proof engineer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: INSPECTOR,
    toId: SAFETY_ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into safety engineering. Fachkraft für Arbeitssicherheit is the statutory officer and is a separate link. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECTOR,
    toId: SAFETY_OFFICER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the statutory safety-officer profession. The suggestion named it with the safety engineer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: COURT,
    toId: JUDGE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A law degree and appointment to the bench are a change of occupation. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: COURT,
    toId: NOTARY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'An independent notarial office is neighboring legal work. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: COURT,
    toId: OFFICER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Legal work in an authority is neighboring public law. The catalog ranks the officer higher. Neither is a promotion.',
  },
  {
    fromId: COURT,
    toId: BAILIFF,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Enforcement is neighboring court work. The catalog ranks the bailiff lower. Neither is a promotion.',
  },
  {
    fromId: COURT,
    toId: CLERK,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the clerical work of a law office. The employed clerk record is excluded. The catalog ranks this assistant as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: COURT,
    toId: ADMINISTRATOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into general public administration. Verwaltungsfachwirt*in is not stored. Diplom-Verwaltungswirt*in sits on this officer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ROASTER,
    toId: ROASTERY,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'This lead is the later post of roasting. Röstmeister*in sits on the roaster. The suggestion called the roaster sideways. The catalog ranks the lead higher. It is not the only path.',
  },
  {
    fromId: ROASTERY,
    toId: FOOD_TECH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Food process work is neighboring roastery leadership. The catalog ranks the technologist lower. Neither is a promotion.',
  },
  {
    fromId: ROASTERY,
    toId: SENSORY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Judging flavour is neighboring roastery work. This specialist already advances to the food quality manager, so that manager is not a second target. The catalog ranks the specialist lower. Neither is a promotion.',
  },
  {
    fromId: ROASTERY,
    toId: BUYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into buying raw materials. Grünkaffee-Einkäufer*in is excluded. The suggestion called this sideways. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: ROASTERY,
    toId: BARISTA,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing coffee for guests. A café owner is not stored. The catalog ranks the barista lower. It is not a promotion.',
  },
  {
    fromId: ROASTERY,
    toId: FOOD_DEVELOPER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing food products. The catalog ranks the developer lower. It is not a promotion.',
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
    ...documentalistDramaturgyEnergyParentingRoleLinks(),
    ...safetyCivicsVehicleFinanceFranchiseRoleLinks(),
    ...gamesHospitalityPartyHealthWholesaleRoleLinks(),
    ...curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks(),
    ...justiceSocialPoliticsCrimeArtistRoleLinks(),
    ...landratLandscapeFoodAccessBatteryStatsRoleLinks(),
    ...guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks(),
    ...medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks(),
  ];
}

const patentPharmacistProductInspectionCourtRoasteryRoleLinks = memoize(
  function patentPharmacistProductInspectionCourtRoasteryRoleLinks() {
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
        throw new Error(`Patent pharmacist product inspection court roastery link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate patent pharmacist product inspection court roastery link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPatentPharmacistProductInspectionCourtRoasteryRoleFilter() {
  return {
    $or: patentPharmacistProductInspectionCourtRoasteryRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  patentPharmacistProductInspectionCourtRoasteryRoleLinks,
  generatedPatentPharmacistProductInspectionCourtRoasteryRoleFilter,
};
