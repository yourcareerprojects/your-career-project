/**
 * Reviewed links for dermatology, geophysics, internal medicine, cardiology,
 * pediatrics, art history, oceanography, and philosophy.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Hautärzt*in sits on the dermatologist.
 * Explorationsgeophysiker*in and Feldseismologe*in sit on the geophysicist.
 * Fachärzt*in für Innere Medizin und Kardiologie sits on the cardiologist.
 * Kinder- und Jugendmediziner*in sits on the pediatrician.
 * Wissenschaftliche*r Mitarbeiter*in Kunstgeschichte sits on the art historian.
 * Kardiolog*in has no link of its own. The internist pair is stored once.
 * The philosopher link to Erwachsenenbildner*in was removed on review.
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
const { precisionToolTextileCeramicHuntingShutterRoleLinks: earlierPrecisionRoleLinks } = require('./precisionToolTextileCeramicHuntingShutterRoleLinks');
const { saddleryPestShippingSignSailRopeDialogDriverRoleLinks } = require('./saddleryPestShippingSignSailRopeDialogDriverRoleLinks');
const { airServiceToyRoadConfectioneryTextileSystemLabRoleLinks } = require('./airServiceToyRoadConfectioneryTextileSystemLabRoleLinks');
const { thermometerVetLivestockWatchEnvironmentPipeRoleLinks } = require('./thermometerVetLivestockWatchEnvironmentPipeRoleLinks');
const { coatingOpticsGlassStoneMetalMillSurveyRoleLinks } = require('./coatingOpticsGlassStoneMetalMillSurveyRoleLinks');
const { wineFireJewelryStonePluckedCycleRoleLinks: earlierWineRoleLinks } = require('./wineFireJewelryStonePluckedCycleRoleLinks');
const { modelerAsphaltLeasingBarberDrillRoleLinks: earlierModelerRoleLinks } = require('./modelerAsphaltLeasingBarberDrillRoleLinks');
const { stageChocolateDataArtistRailReceptionDemolitionRoleLinks: earlierStageRoleLinks } = require('./stageChocolateDataArtistRailReceptionDemolitionRoleLinks');


const { ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks: earlierNdtRoleLinks } = require('./ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks');
const { housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks: earlierHousekeepingRoleLinks } = require('./housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks');
const { recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks: earlierRecyclingRoleLinks } = require('./recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks');
const { insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks: earlierInsuranceRoleLinks } = require('./insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks');


const LINKS = [
  {
    "fromId": "de-cleanup2026-dermatolog",
    "toId": "de-cleanup2026-internist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Internal medicine is neighboring specialist care. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-dermatolog",
    "toId": "de-cleanup2026-patholog",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tissue diagnosis is neighboring specialist care. Dermatopathology is not stored separately. Fachärzt*in für Pathologie sits here. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-dermatolog",
    "toId": "http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drug research is a change from dermatology practice. A dermatology-only pharmacologist is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a change from geophysics. Projektgeophysiker*in sits on this scientist. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from geophysics. Professor*in sits here. The earth-science lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "de-cleanup2026-geologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geology is neighboring earth science. Geowissenschaftler*in sits here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Oceanography is neighboring earth science. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geotechnical engineering is neighboring earth science. Geotechnischer Ingenieur*in sits here. Geologie-Techniker*in also carries Geotechniker*in and is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "de-cleanup2026-geoinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geodata work is a change from geophysics. Geodatenanalyst*in sits here. The general data scientist is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geothermal engineering is a change from geophysics. A renewable-energy planner is not stored separately. This is the geothermal engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-internist",
    "toId": "de-cleanup2026-kardiolog",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cardiology is neighboring internal medicine. Fachärzt*in für Innere Medizin und Kardiologie sits here. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-internist",
    "toId": "http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General practice is neighboring medicine. Fachärzt*in für Innere Medizin also sits on this general practitioner, and the records stay separate. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-internist",
    "toId": "de-cleanup2026-arbeitsmediziner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Occupational medicine is a change from internal medicine. Betriebsärzt*in sits here. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-kinderarzt",
    "toId": "http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General practice is neighboring pediatrics. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-kinderarzt",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-health leadership is a change from pediatrics. A public-health-service medical lead is not stored separately. Leitung Gesundheitswesen sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Exhibition curation is neighboring museum scholarship. Kurator*in also sits on Sammlungsmanager*in, which is a different record. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a museum is a change from art-historical research. Museumsleitung sits here. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from art history. Professor*in sits here. The art-history lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Archives are neighboring cultural heritage work. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Library work is neighboring cultural heritage work. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Art education is neighboring museum work. The art-education officer record is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "de-cleanup2026-museumspaedagoge",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Museum education is neighboring museum work. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-kunsthistoriker",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural management is a change from art-historical research. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a change from oceanography. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from oceanography. Professor*in sits here. The earth-science lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Marine biology is neighboring ocean science. Meeresbiologe*in sits on this biologist. The technician record is excluded. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Climate science is neighboring ocean science. A meteorologist is not stored. This is the climatologist. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "de-cleanup2026-projektentwickler-windenergie",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Wind-energy planning is a change from oceanography. The offshore-renewables engineer is excluded. Projektentwickler*in erneuerbare Energien sits here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability advice is a change from oceanography. A blue-economy adviser is not stored. Nachhaltigkeitsberater*in sits on the housing energy adviser. This is the sustainability manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from philosophy. Professor*in sits here. The philosophy lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Ethics management is a change from philosophy. A leader of an ethics committee is not stored. Ethik-Manager*in sits here. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Editing is neighboring publishing work. The publishing lead is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Political science is neighboring scholarship. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sociology is neighboring scholarship. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Strategy consulting is a change from philosophy. Unternehmensstratege*in sits here. The corporate lawyer also carries Unternehmensberater*in and is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Communications management is a change from philosophy. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Copywriting is a change from philosophy. Texter*in sits here. The songwriter record also carries Texter*in and is a different record. Catalog level 3 is not a promotion."
  }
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
    ...earlierPrecisionRoleLinks(),
    ...saddleryPestShippingSignSailRopeDialogDriverRoleLinks(),
    ...airServiceToyRoadConfectioneryTextileSystemLabRoleLinks(),
    ...thermometerVetLivestockWatchEnvironmentPipeRoleLinks(),
    ...coatingOpticsGlassStoneMetalMillSurveyRoleLinks(),
    ...earlierWineRoleLinks(),
    ...earlierModelerRoleLinks(),
    ...earlierStageRoleLinks(),
    ...earlierNdtRoleLinks(),
    ...earlierHousekeepingRoleLinks(),
    ...earlierRecyclingRoleLinks(),
    ...earlierInsuranceRoleLinks(),
  ];
}

const dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks = memoize(
  function dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks() {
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
        throw new Error(`Dermatology geophysics medicine art ocean philosophy link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate dermatology geophysics medicine art ocean philosophy link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedDermatologyGeophysicsMedicineArtOceanPhilosophyRoleFilter() {
  return {
    $or: dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks,
  generatedDermatologyGeophysicsMedicineArtOceanPhilosophyRoleFilter,
};
