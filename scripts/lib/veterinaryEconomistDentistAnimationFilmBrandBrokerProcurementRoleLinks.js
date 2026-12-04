/**
 * Reviewed links for veterinary medicine, economics, dentistry, 3D animation,
 * assistant directing, brand management, brokerage, and procurement.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Specialized veterinary titles and wildlife medicine sit on the veterinarian.
 * Fachzahnarzt*ärztin sits on the dentist.
 * Senior Brandmanager*in sits on the brand manager.
 * Wertpapierhändler*in sits on the broker.
 * Senior Einkäufer*in and Einkaufsleiter*in sit on the buyer.
 * The veterinarian links to the food inspector and the general practitioner were removed on review.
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
const { dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks: earlierDermatologyRoleLinks } = require('./dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks');


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029",
    "toId": "http://data.europa.eu/esco/occupation/557f9ccc-4e46-4bb2-8d20-272cd978b152",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Veterinary research is a change from clinical practice. Veterinärmedizinische*r Forscher*in sits here. The veterinary lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from veterinary practice. Professor*in sits here. The veterinary lecturer is excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029",
    "toId": "http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Animal-behaviour work is a change from clinical veterinary practice. Therapeut*in für Tierverhalten sits here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029",
    "toId": "de-cleanup2026-tierschutzbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Animal-welfare duty is a change from clinical veterinary practice. Tierschutzinspektor*in is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from economics. Professor*in sits here. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Strategy consulting is neighboring economics. Unternehmensstratege*in sits here. The corporate lawyer also carries Unternehmensberater*in and is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Securities analysis is neighboring economics. Leiter*in der Wertpapierforschung sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial control is neighboring economics. This is the finance controller. A generic controller title is not stored separately. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Market research is neighboring economics. Marktforscher*in sits here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial data analysis is a change from economics research. Business-Intelligence-Analyst*in im Finanzbereich sits here. The general data analyst is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Economic-policy work in public bodies is a change from economics research. Wirtschaftspolitik-Referent*in sits here. A policy researcher also sits on this economist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Project management is a change from economics. Projektmanager*in sits here. The information-technology project manager is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from dentistry. Professor*in für Zahnmedizin sits on the excluded dental lecturer. Professor*in sits here. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba",
    "toId": "de-ausbildung-zahntechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dental laboratory work is neighboring dentistry. The dental-technician occupation is excluded. Zahntechnikermeister*in is not stored separately. This is the dental-technician apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba",
    "toId": "http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General practice is neighboring dentistry. A general human-physician record is not stored. This is the general practitioner. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Practice management is a change from clinical dentistry. Praxismanager*in sits here. A healthcare-strategy consultant is not stored separately. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a change from animation. The art-director record is excluded. This is the creative director. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-cleanup2026-vfx-artist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Visual effects are neighboring animation. VFX-Compositor*in sits here. The special-effects artist is excluded. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-cleanup2026-motion-designer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Motion design is neighboring animation. Animationsdesigner*in sits on both records, and the records stay separate. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Game art is neighboring animation. Digital Games Artist*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-cleanup2026-digital-games-designer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Game design is neighboring animation. Game Designer*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-ausbildung-mediengestalter-bild-und-ton",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Image and sound media work is neighboring animation. This is the media-design apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-ausbildung-gestalter-immersive-medien",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "XR design is a change from 3D animation. An XR developer is not stored separately. VR/AR-Gestalter*in sits on this immersive-media apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Architectural visualization is a change from character animation. 3D-Architekturvisualisierer*in sits here. A product visualizer is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "toId": "http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a production is a change from assistant directing. Produktionsleiter*in für Film sits here. The industrial production lead is excluded. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Producing is a change from assistant directing. Videoproduzent*in and Filmproduzent*in sit here. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Event production is a change from assistant directing. Veranstaltungsmanager*in sits here. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product management is neighboring brand work. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Category management is neighboring brand work. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Communications and public relations are neighboring brand work. Manager*in für Öffentlichkeitsarbeit sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Content work is neighboring brand work. Social-Media-Manager*in sits on the communications manager. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Market research is neighboring brand work. Marktforscher*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Strategy consulting is a change from in-house brand management. Unternehmensstratege*in sits here. The corporate lawyer also carries Unternehmensberater*in and is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agency account work is a change from in-house brand management. Advertising Account Executive*in sits here. Key Account Manager*in is also a separate record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "de-cleanup2026-fondsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fund management is a change from brokerage. Portfoliomanager*in sits here. The investment analyst also carries Portfoliomanager*in and is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Securities analysis is neighboring brokerage. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Personal financial advice is neighboring brokerage. Vermögensberater*in sits here. Anlageberater*in sits on Finanzberater*in, and that adviser title also sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Investment banking is neighboring brokerage. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/a198de8c-24b1-4002-982f-a57ae6d6c19c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insurance brokerage is neighboring securities brokerage. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a change from brokerage. Compliance-Risikomanager*in sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial risk management is a change from brokerage. Risikomanager*in in Banken sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Real-estate brokerage is a change from securities brokerage. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Operative buying is neighboring category procurement. Senior Einkäufer*in and Einkaufsleiter*in sit here. A chief procurement officer is not stored separately. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Supply-chain management is neighboring procurement. Manager*in für Beschaffung in der Supply Chain sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Key-account work is neighboring procurement. The sales-manager record is excluded. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial control is neighboring procurement. This is the finance controller. A generic controller title is not stored separately. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a change from procurement. Both are catalog level 4."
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
    ...earlierDermatologyRoleLinks(),
  ];
}

const veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks = memoize(
  function veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks() {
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
        throw new Error(`Veterinary economist dentist animation film brand broker procurement link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate veterinary economist dentist animation film brand broker procurement link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedVeterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleFilter() {
  return {
    $or: veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks,
  generatedVeterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleFilter,
};
