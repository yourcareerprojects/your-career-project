/**
 * Reviewed links for the asphalt builder, the mineral-processing mechanic,
 * the vending specialist, the baker, the building-materials tester,
 * and the construction drafter.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The civil worker already advances to the road builder and the pipe builder.
 * The plant operator already advances to the industrial mechanic.
 * The civil-engineering technician already changes into the civil engineer.
 * That engineer already advances to the site manager and the structural engineer.
 * Baumaschinenführer sits on the construction-machine operator.
 * Geotechniker sits on the geology technician.
 * Lebensmitteltechniker sits on the food-production apprenticeship.
 * BIM-Koordinator sits on the BIM manager. Tragwerksplaner sits on the structural engineer.
 * Bauzeichner is this construction drafter.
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
const { patentPharmacistProductInspectionCourtRoasteryRoleLinks } = require('./patentPharmacistProductInspectionCourtRoasteryRoleLinks');
const { shipPlayerSportPsychologyFounderFoundationTramRoleLinks } = require('./shipPlayerSportPsychologyFounderFoundationTramRoleLinks');
const { studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks } = require('./studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks');
const { guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks } = require('./guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks');

const ASPHALT = 'de-ausbildung-asphaltbauer';
const ROAD = 'de-ausbildung-strassenbauer';
const TRACK = 'de-ausbildung-gleisbauer';
const MAINTAIN = 'de-ausbildung-strassenwaerter';
const MACHINE = 'de-ausbildung-baugeraetefuehrer';
const TESTER = 'de-ausbildung-baustoffpruefer';
const ENGINEER = 'http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617';
const SURVEY = 'de-ausbildung-vermessungstechniker';
const PROCESS = 'de-ausbildung-aufbereitungsmechaniker';
const STONE = 'de-ausbildung-verfahrensmechaniker-steine-erdenindustrie';
const MINING = 'de-ausbildung-bergbautechnologe';
const OPERATOR = 'de-ausbildung-maschinen-und-anlagenfuehrer';
const MECHATRONIC = 'de-ausbildung-mechatroniker';
const PROCESS_ENGINEER = 'de-cleanup2026-verfahrensingenieur';
const CHEMICAL = 'de-ausbildung-chemikant';
const WASTE = 'http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905';
const VENDING = 'de-ausbildung-automatenfachmann';
const SHOP = 'de-ausbildung-kaufmann-frau-einzelhandel';
const WHOLESALE = 'de-ausbildung-kaufmann-frau-gross-aussenhandel';
const DEVICES = 'de-ausbildung-elektroniker-geraete-systeme';
const IT = 'de-ausbildung-it-system-elektroniker';
const SALES = 'de-cleanup2026-technischer-vertriebsmitarbeiter';
const OFFICE = 'de-ausbildung-kaufmann-frau-bueromanagement';
const BAKER = 'de-ausbildung-baecker';
const PASTRY = 'de-ausbildung-konditor';
const COUNTER = 'de-ausbildung-fachverkaeufer-lebensmittelhandwerk';
const SWEETS = 'de-ausbildung-suesswarentechnologe';
const MILL = 'de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft';
const FOOD_TECH = 'de-ausbildung-fachkraft-lebensmitteltechnik';
const FOOD_TECHNOLOGIST = 'de-cleanup2026-lebensmitteltechnologe';
const COOK = 'de-ausbildung-koch';
const FOOD_QUALITY = 'de-cleanup2026-qualitaetsmanager-lebensmittel';
const MATERIALS = 'de-ausbildung-werkstoffpruefer';
const GEOLOGY = 'http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779';
const TECHNICIAN = 'http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a';
const SITE = 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f';
const LAB = 'de-ausbildung-chemielaborant';
const DRAFTER = 'de-ausbildung-bauzeichner';
const SYSTEMS = 'de-ausbildung-technischer-systemplaner';
const INTERIOR = 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d';
const BIM = 'de-cleanup2026-bim-manager';
const STRUCTURAL = 'de-cleanup2026-statiker';
const ARCHITECT = 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b';

const LINKS = [
  {
    fromId: ASPHALT,
    toId: ROAD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Road building is the nearest neighboring trade on the same sites. Asphaltbauer*in is also an alternate title of this road builder. The occupation record is excluded. Both apprenticeships are catalog level 0. Neither is a promotion. Tiefbaufacharbeiter*in already advances to this road builder, so that broader worker is not a second target.',
  },
  {
    fromId: ASPHALT,
    toId: TRACK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Track construction is neighboring transport-infrastructure work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: ASPHALT,
    toId: MAINTAIN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Road maintenance is neighboring work on the finished road. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: ASPHALT,
    toId: MACHINE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Machine operation on the same sites is neighboring work. Baumaschinenführer*in sits on this operator. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion. This operator already advances to Techniker*in für Baumaschinen, so that technician is not a second target.',
  },
  {
    fromId: ASPHALT,
    toId: TESTER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Testing the mix is neighboring materials work. Asphaltbauer*in suggested this as a promotion. Baustoffprüfer*in suggested the same pair as sideways. Both are catalog level 0. The pair is stored once. It is not a promotion.',
  },
  {
    fromId: ASPHALT,
    toId: ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A civil-engineering degree is a change of occupation into planning. The suggestion called this a promotion. The other civil-engineer record is excluded. This engineer already advances to Bauleiter*in and Statiker*in, so those posts are not second targets. The catalog ranks the engineer at 3. It is not a promotion.',
  },
  {
    fromId: ASPHALT,
    toId: SURVEY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into measuring the site instead of building it. The occupation record is excluded. This apprenticeship is the active surveyor. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: PROCESS,
    toId: STONE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Processing stone and earth is the same raw-material work on another plant. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: PROCESS,
    toId: MINING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Extraction is neighboring mining work, ahead of processing. Both are catalog level 0. Neither is a promotion. This technologist already advances to Bergbauleiter*in, so that lead is not a second target.',
  },
  {
    fromId: PROCESS,
    toId: OPERATOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a plant in another industry is neighboring operation work. Both are catalog level 0. Neither is a promotion. This operator already advances to Industriemechaniker*in, so that mechanic is not a second target.',
  },
  {
    fromId: PROCESS,
    toId: MECHATRONIC,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into mechanical, electrical, and control maintenance. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. This mechatronic tradesperson already advances to Industriemeister*in, so that master is not a second target.',
  },
  {
    fromId: PROCESS,
    toId: TESTER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into testing the material instead of producing it. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: PROCESS,
    toId: PROCESS_ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A process-engineering degree is a change of occupation into plant design. The suggestion called this a promotion. The catalog ranks the engineer at 3. It is not a promotion.',
  },
  {
    fromId: PROCESS,
    toId: CHEMICAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into chemical process operation. Verfahrenstechniker*in Chemie sits on this operator. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: PROCESS,
    toId: WASTE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into processing secondary raw materials. Umwelttechnolog*in für Kreislauf- und Abfallwirtschaft is the current apprenticeship for this work and is not a second target. This specialist already advances to Kreislaufwirtschaftsmanager*in. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: VENDING,
    toId: SHOP,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into shop sales and merchandise. The suggestion called this sideways. Verkäufer*in already advances to this clerk, so that seller is not a second target. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: VENDING,
    toId: WHOLESALE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the merchant side, buying and selling. The suggestion called this sideways. This clerk already advances to Import-Export-Manager*in, so that manager is not a second target. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: VENDING,
    toId: DEVICES,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Device electronics is the neighboring technical trade. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: VENDING,
    toId: MECHATRONIC,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Maintaining complex machines is neighboring technical work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: VENDING,
    toId: IT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into networked systems and payment equipment. The suggestion called this sideways. The occupation record is excluded. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: VENDING,
    toId: SALES,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into technical sales. The suggestion called this a promotion. The catalog ranks this salesperson at 2. It is not a promotion.',
  },
  {
    fromId: VENDING,
    toId: OFFICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into office organization. This clerk already advances to Büroleiter*in, so that lead is not a second target. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: BAKER,
    toId: PASTRY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Pastry is the nearest neighboring bake craft. The occupation record is excluded. Süßwarenbäcker*in sits on this pastry cook. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: BAKER,
    toId: COUNTER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling the same products. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: BAKER,
    toId: SWEETS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial confectionery is neighboring sweet production. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: BAKER,
    toId: MILL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Milling is the neighboring upstream grain trade. Müller*in sits on the excluded miller. This apprenticeship is the active record. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: BAKER,
    toId: FOOD_TECH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial food production is neighboring production work. Lebensmitteltechniker*in sits on this apprenticeship, so that title is not a second target. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: BAKER,
    toId: FOOD_TECHNOLOGIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of occupation into food-process development and quality. The suggestion named Lebensmitteltechniker*in as a promotion. That title sits on Fachkraft für Lebensmitteltechnik. This technologist is the stored qualification. The catalog ranks it at 3. It is not a promotion.',
  },
  {
    fromId: BAKER,
    toId: COOK,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into another kitchen craft. The occupation record is excluded. Fachkraft Küche already advances to this cook, so that assistant is not a second target. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: BAKER,
    toId: FOOD_QUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into food-quality control. The catalog ranks this manager at 4. It is not a promotion. Lebensmittelprüfer*in and Lebensmittelsensoriker*in already advance to this manager.',
  },
  {
    fromId: TESTER,
    toId: MATERIALS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same test methods on other materials. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: TESTER,
    toId: GEOLOGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Soil and rock testing is neighboring ground investigation. Geotechniker*in sits on this geology technician. The catalog ranks the technician at 2. Neither is a promotion. This technician already changes into Geolog*in, so that geologist is not a second target.',
  },
  {
    fromId: TESTER,
    toId: TECHNICIAN,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of occupation into planning and site execution. The suggestion named Bautechniker*in as a promotion. That title is not stored separately. This civil-engineering technician is the stored qualification. The catalog ranks it at 2. It is not a promotion. This technician already changes into Bauingenieur*in, so that engineer is not a second target.',
  },
  {
    fromId: TESTER,
    toId: SITE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from the laboratory into site responsibility. The suggestion called this a promotion. Bauingenieur*in already advances to this site manager. The catalog ranks the site manager at 4. It is not a promotion.',
  },
  {
    fromId: TESTER,
    toId: LAB,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into laboratory work outside construction. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: SYSTEMS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'System planning is the same drawing work in another discipline. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: INTERIOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of occupation into interior design. The suggestion called this sideways. The catalog ranks the interior architect at 3. It is not a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: TECHNICIAN,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A technician qualification is a change of occupation into planning and site management. The suggestion called this a promotion. Bautechniker*in is not stored separately. The catalog ranks this technician at 2. It is not a promotion. This technician already changes into Bauingenieur*in, so that engineer is not a second target.',
  },
  {
    fromId: DRAFTER,
    toId: BIM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into coordinating digital building models. The suggestion called this a promotion. BIM-Koordinator*in sits on this manager. The BIM adviser already advances to this manager, so that adviser is not a second target. The catalog ranks the manager at 4. It is not a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: STRUCTURAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of occupation into structural engineering. The suggestion called this a promotion. Tragwerksplaner*in sits on this structural engineer. Bauingenieur*in already advances to this engineer, so that civil engineer is not a second target. The catalog ranks it at 3. It is not a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: SITE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from drawing into running the site. The suggestion called this a promotion. The catalog ranks the site manager at 4. It is not a promotion.',
  },
  {
    fromId: DRAFTER,
    toId: ARCHITECT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'An architecture degree is a change of occupation into design responsibility. The suggestion called this a promotion. The catalog ranks the architect at 4. It is not a promotion.',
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
    ...patentPharmacistProductInspectionCourtRoasteryRoleLinks(),
    ...shipPlayerSportPsychologyFounderFoundationTramRoleLinks(),
    ...studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks(),
    ...guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks(),
  ];
}

const asphaltProcessingVendingBakerTesterDrafterRoleLinks = memoize(
  function asphaltProcessingVendingBakerTesterDrafterRoleLinks() {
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
        throw new Error(`Asphalt processing vending baker tester drafter link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate asphalt processing vending baker tester drafter link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAsphaltProcessingVendingBakerTesterDrafterRoleFilter() {
  return {
    $or: asphaltProcessingVendingBakerTesterDrafterRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  asphaltProcessingVendingBakerTesterDrafterRoleLinks,
  generatedAsphaltProcessingVendingBakerTesterDrafterRoleFilter,
};
