/**
 * Reviewed links for the precision tool mechanic, the textile product designer,
 * the textile production mechanic, the textile finisher, the ceramic tester,
 * the district hunter, and the shutter and sun-protection mechatronic.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Feinwerkmechaniker*in (nah verwandt) sits on the precision tool mechanic.
 * Textildesigner*in sits on the textile product designer and on the fashion designer.
 * Sonnenschutztechniker*in sits on the shutter mechanic.
 * Forstbetriebsleiter*in sits on the forester.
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
const { asphaltProcessingVendingBakerTesterDrafterRoleLinks } = require('./asphaltProcessingVendingBakerTesterDrafterRoleLinks');
const { sealerVesselPrecastFloorBowBoatCooperRoleLinks } = require('./sealerVesselPrecastFloorBowBoatCooperRoleLinks');
const { burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks } = require('./burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks');
const { electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks } = require('./electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks');
const { furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks } = require('./furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks');
const { polisherCeramicFigureFlatGlassWickerButcherRoleLinks } = require('./polisherCeramicFigureFlatGlassWickerButcherRoleLinks');
const { violinGeomaticsVisualMarketingFoundryGlassRoleLinks } = require('./violinGeomaticsVisualMarketingFoundryGlassRoleLinks');
const { engraverHarborAccordionWoodSculptorWoodwindRoleLinks } = require('./engraverHarborAccordionWoodSculptorWoodwindRoleLinks');
const { toyImmersiveInsulationClerkCeramicsItRoleLinks } = require('./toyImmersiveInsulationClerkCeramicsItRoleLinks');
const { audiovisualDialogDigitizationCourierMarketingHealthRoleLinks } = require('./audiovisualDialogDigitizationCourierMarketingHealthRoleLinks');
const { candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks: earlierCandleRoleLinks } = require('./candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks');
const { mathSoftwareTireRefrigerationMediaPrintRoleLinks: earlierMathRoleLinks } = require('./mathSoftwareTireRefrigerationMediaPrintRoleLinks');
const { bellBrassMicroDairyMillinerMusicShopRoleLinks: earlierBellRoleLinks } = require('./bellBrassMicroDairyMillinerMusicShopRoleLinks');
const { stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks: earlierStoneRoleLinks } = require('./stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks');
const { paperParquetPatentPlantPhysicsUpholsteryRoleLinks: earlierPaperRoleLinks } = require('./paperParquetPatentPlantPhysicsUpholsteryRoleLinks');

const LINKS = [
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The mechanical-engineering technician is a further qualification. The suggestion called this a promotion. Catalog level 2 is not a promotion. Fertigungsingenieur*in is the manufacturing engineer and is not this technician.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-cleanup2026-maschinenbauingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mechanical engineering is a degree. A precision-engineering degree is not stored. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A tool-shop team lead is not stored. Fertigungsleiter*in sits on this production lead. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this production lead.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Measurement of tools is a change of occupation. Messtechniker*in sits on this calibration technician. The manufacturing quality manager is a different occupation and is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-ausbildung-werkzeugmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Toolmaking is neighboring precision work. Werkzeugbauer*in and Feinwerkmechaniker*in (Werkzeugtechnik) sit on this mechanic. Feinwerkmechaniker*in (nah verwandt) sits on the precision tool mechanic. Both records stay. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring work. Präzisionsmechaniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is neighboring machine work. Maschinenbauer*in (Industrie) sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-ausbildung-zerspanungsmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Machining is neighboring toolmaking. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in. Maschinen- und Anlagenführer*in already advances to this mechanic.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "CNC programming is a change of occupation. CNC-Programmierer*in sits on this specialist. The words CNC-Fachkraft also sit on Zerspanungsmechaniker*in, which is the sideways machining link. Fertigungsplaner*in sits on Produktionsplaner*in and is not a second target. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of tools and machines is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-praezisionswerkzeugmechaniker",
    toId: "de-cleanup2026-medizintechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Medical-device technology is a change of occupation. Chirurgieinstrumentenbauer*in sits on Chirurgiemechaniker*in, who already changes into this technician, so that instrument maker is not a second target. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-cleanup2026-textiltechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The textile technician is a further qualification. Techniker*in für Textiltechnik sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-cleanup2026-textil-bekleidungsingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile engineering is a degree. Textilingenieur*in sits on this engineer. Textildesigner*in sits on this apprenticeship and on Modedesigner*in, which is the design link. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-ausbildung-produktionsmechaniker-textil",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile production is neighboring making of textile products. Textilmaschinenführer*in sits on this mechanic. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-ausbildung-produktveredler-textil",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile finishing is neighboring work on the cloth. Textilveredler*in sits on this finisher. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-ausbildung-textilgestalter-handwerk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Craft textile design is neighboring handwork. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "de-ausbildung-massschneider",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bespoke tailoring is neighboring textile work. Both are catalog level 0. Neither is a promotion. Änderungsschneider*in already advances to this tailor.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fashion design is a change of occupation. Textildesigner*in sits on this designer and also on the textile product designer. Textilproduktentwickler*in sits here, so a separate textile product developer is not a second target. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktgestalter-textil",
    toId: "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile conservation is a change of occupation. A textile restorer is not stored. Restaurator*in sits on this art educator. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-cleanup2026-textiltechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The textile technician is a further qualification. Techniker*in für Textiltechnik sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading textile production is a change of occupation. A textile-only production lead is not stored. Fertigungsleiter*in sits on this production lead. The suggestion called this a promotion. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile quality management is a change of occupation. A textile-only quality manager is not stored. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-cleanup2026-textil-bekleidungsingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile engineering is a degree. Textilingenieur*in sits on this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-ausbildung-produktveredler-textil",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile finishing is neighboring production work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Maintenance of textile machines is not stored separately. This is the industrial mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Mechatronics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechatronic technician already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of textile machines is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-produktionsmechaniker-textil",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse work is a change from running textile machines. Both are catalog level 0. This specialist already advances to Warehouse Manager*in.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-cleanup2026-textiltechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The textile technician is a further qualification. A finishing-only technician is not stored separately. Techniker*in für Textiltechnik sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading textile finishing is a change of occupation. A finishing-only production lead is not stored. This is the manufacturing production lead. The suggestion called this a promotion. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-cleanup2026-textil-bekleidungsingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile engineering is a degree. Textilingenieur*in sits on this engineer. A textile-chemistry engineer is not stored. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-ausbildung-oberflaechenbeschichter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Metal surface coating is a different occupation from textile finishing. Galvaniseur*in sits on this coater. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-ausbildung-chemikant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical plant operation is neighboring process work. Verfahrenstechniker*in Chemie sits on this operator. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A textile sustainability officer is not stored. Nachhaltigkeitsmanager*in is general sustainability and is a different occupation. This line is stored as the manufacturing quality manager. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-produktveredler-textil",
    toId: "de-ausbildung-textillaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Textile laboratory work is a change from finishing cloth. Textilprüfer*in (Labor) sits on this laboratory assistant. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Materials engineering is a degree. Fachkraft für Werkstofftechnik sits on this engineer, so the technician suggestion is the same role. A ceramic technician is not stored. Industriekeramiktechniker*in sits on Industriekeramiker*in. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A ceramics laboratory lead is not stored. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A ceramics production lead is not stored. This is the manufacturing production lead. The suggestion called this a promotion. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-ausbildung-industriekeramiker-anlagentechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial ceramics is neighboring plant work. Industriekeramiktechniker*in sits on this ceramicist. Both are catalog level 0. Neither is a promotion. This ceramicist is already sideways from Keramiker*in.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Studio ceramics is neighboring ceramic work. Töpfer*in sits on this ceramicist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-ausbildung-werkstoffpruefer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Materials testing is neighboring laboratory work. Werkstoffprüfer*in Keramik sits on this ceramic tester. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-ausbildung-chemielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical laboratory work is neighboring testing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-ausbildung-physiklaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Physics laboratory work is neighboring measurement. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-prueftechnologe-keramik",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of technical ceramics is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-cleanup2026-foerster",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Forestry study and district leadership are a change of occupation. Revierförster*in and Forstbetriebsleiter*in sit on this forester. Förster*in also sits on Naturschutzwissenschaftler*in, which is the conservation link. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "http://data.europa.eu/esco/occupation/a491c5c1-e126-4414-9ac9-3625a4a79513",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Wildlife management is a change of occupation. Wildhüter*in sits on this manager and also on the hunter. Wildbiologe*in sits on Biolog*in and is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion. This manager is already sideways from Förster*in.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-ausbildung-forstwirt",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forest work is neighboring land work. Waldarbeiter*in sits on this forest worker. Both are catalog level 0. Neither is a promotion. This forest worker already advances to Forstmaschinenführer*in.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-ausbildung-fischwirt",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fish farming is a different occupation from hunting. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. This fish farmer already advances to the fisher occupation.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-ausbildung-landwirt",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Farm work is neighboring land use. Both are catalog level 0. Neither is a promotion. This farmer already advances to Agrartechniker*in and to Betriebsleiter*in Landwirtschaft.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-ausbildung-gaertner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Landscaping is a different occupation from hunting. Landschaftsgärtner*in sits on this landscaper. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A nature-reserve ranger is not stored separately. Parkranger*in and Wald-Ranger*in sit on this conservation scientist. Catalog level 3 is not a promotion. Area stewardship is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Forest education is not stored separately. Umweltpädagoge*in sits on this environmental educator. Catalog level 2 is not a promotion. Teaching is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-revierjaeger",
    toId: "de-ausbildung-tierpfleger",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Zoo and wildlife-park care is a change from professional hunting. Zoo-Tierpfleger*in sits on this keeper. Both are catalog level 0. It is not a promotion. This keeper already advances to Tierheimleiter*in.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-cleanup2026-techniker-gebaeudesystemtechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building-systems technology is a further qualification. Techniker*in für Gebäudeautomation sits on this technician. Techniker*in für Bau sits on Bauingenieurtechniker*in and is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building electrics is neighboring installation work. The catalog ranks this electrician at 4. Neither is a promotion. Elektroniker*in für Gebäudesystemintegration is a separate apprenticeship.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-ausbildung-metallbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Metal construction is neighboring fitting work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Joinery is neighboring fitting of wood surrounds. Both are catalog level 0. Neither is a promotion. This joiner already advances to the master qualification and to Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-ausbildung-glaser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Glazing is neighboring work on windows. Fenstermonteur*in (Glas) sits on this glazier. Both are catalog level 0. Neither is a promotion. This glazier already advances to Glasermeister*in.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interior decoration is neighboring finishing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Energy advice for buildings is a change of occupation. Energieberater*in für Gebäude sits on this advisor. Energieberater*in für Wohngebäude is a different advisor. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of windows and sun protection is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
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
    ...asphaltProcessingVendingBakerTesterDrafterRoleLinks(),
    ...sealerVesselPrecastFloorBowBoatCooperRoleLinks(),
    ...burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks(),
    ...electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks(),
    ...furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks(),
    ...polisherCeramicFigureFlatGlassWickerButcherRoleLinks(),
    ...violinGeomaticsVisualMarketingFoundryGlassRoleLinks(),
    ...engraverHarborAccordionWoodSculptorWoodwindRoleLinks(),
    ...toyImmersiveInsulationClerkCeramicsItRoleLinks(),
    ...audiovisualDialogDigitizationCourierMarketingHealthRoleLinks(),
    ...earlierCandleRoleLinks(),
    ...earlierMathRoleLinks(),
    ...earlierBellRoleLinks(),
    ...earlierStoneRoleLinks(),
    ...earlierPaperRoleLinks(),
  ];
}

const precisionToolTextileCeramicHuntingShutterRoleLinks = memoize(
  function precisionToolTextileCeramicHuntingShutterRoleLinks() {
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
        throw new Error(`Precision tool textile ceramic hunting shutter link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate precision tool textile ceramic hunting shutter link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPrecisionToolTextileCeramicHuntingShutterRoleFilter() {
  return {
    $or: precisionToolTextileCeramicHuntingShutterRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  precisionToolTextileCeramicHuntingShutterRoleLinks,
  generatedPrecisionToolTextileCeramicHuntingShutterRoleFilter,
};
