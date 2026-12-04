/**
 * Reviewed links for predictive maintenance, retail pricing, producing,
 * vocational examining, lower-secondary teaching, recycling,
 * editorial assistance, and labour-market policy.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Each reviewed role already has its later post stored, so this batch
 * adds no advancement. Four suggested promotions are adjacent moves.
 * The Realschule teacher link to Erwachsenenbildner*in was removed on review.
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
const { veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks: earlierVeterinaryRoleLinks } = require('./veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks');
const { employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks: earlierEmployerBrandingRoleLinks } = require('./employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks');
const { fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks: earlierFundraisingRoleLinks } = require('./fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks');
const { climateTrialProofreaderCostCultureFoodRoleLinks: earlierClimateRoleLinks } = require('./climateTrialProofreaderCostCultureFoodRoleLinks');

const { maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks: earlierMaRoleLinks } = require('./maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks');


const LINKS = [
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digitising the whole factory is a change from predicting equipment failures. Smart-Factory-Spezialist*in sits here. The advancement to Instandhaltungsleiter*in is already stored. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hands-on maintenance is neighboring work without the data focus. Industriemechaniker*in is the mechanic apprenticeship, a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mechanics, electronics, and control are neighboring plant work. This is the mechatronics apprenticeship. Automatisierungstechniker*in also sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Control and plant automation are neighboring technical work. The title also sits on the mechatronics apprenticeship. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Improving production flows is neighboring plant work. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Preventing defects is neighboring work from the quality side. This is the manufacturing quality manager. The economy quality manager is a different record. The industrial quality manager is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-industrial-data-scientist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building models from plant data is a change from maintenance prediction. Datenanalyst*in and Data Scientist are different records. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-industrial-iot-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Connected machines and sensors are a change from predicting failures. IoT-Entwickler*in is software development, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Buying is the neighboring place where retail prices are set. Einkaufsleiter*in sits here. A separate retail purchasing lead is not stored. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dynamic pricing in hospitality is neighboring price work. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Margins and internal costing are neighboring commercial number work. A separate controller is not stored. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "de-cleanup2026-online-shop-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Prices in an online shop are neighboring retail pricing. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing price and market data is a change from setting prices. Preisanalyst*in sits on this pricing specialist. Data Scientist is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Revenue responsibility is a change from setting prices. Vertriebsleiter*in sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Developing editorial content is neighboring media work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running an event is neighboring project control in another format. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "toId": "de-cleanup2026-kuenstleragent",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Representing creatives is a change from producing a project. A talent manager is not stored separately. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "toId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Raising project funding is a change from producing. A film-funding officer is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "de-cleanup2026-berufsausbilder",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Delivering the training is a change from examining it. Ausbilder*in sits here. The advancement to Ausbildungsleiter*in is already stored. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Teaching in a vocational school is a change from examining apprentices. Subject-specific vocational teachers are excluded. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Teaching adults is neighboring vocational education. Dozent*in für Erwachsenenbildung sits here. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Company learning is a change from examining apprentices. Personalentwickler*in sits here. Unternehmens-Trainer*in is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Guidance before training is a change from examining a qualification. The title also sits on an excluded integration adviser. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-realschullehrer",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supporting pupils is a change from teaching them. The title also sits on Fachkraft für Jugendinformation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-realschullehrer",
    "toId": "de-cleanup2026-instructional-designer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Learning materials are a change from teaching. E-Learning-Designer*in sits here. A textbook author is not stored. Didaktische*r Designer*in is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-realschullehrer",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Company learning is a change from school teaching. Personalentwickler*in sits here. Unternehmens-Trainer*in is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Operating plant is neighboring site work. This is the machine-operator apprenticeship. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wastewater technology is neighboring environmental plant work. This is that apprenticeship. Abwassertechniker*in is excluded. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Warehouse flow is neighboring material handling. This is the warehouse apprenticeship. Lagerlogistiker*in also sits on Gabelstaplerfahrer*in. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-ausbildung-strassenwaerter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Municipal outdoor services are neighboring public-works. A street-cleaning specialist is not stored. This is the road-maintenance apprenticeship. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Maintaining industrial plant is a change from sorting and preparing recyclables. This is the industrial-mechanic apprenticeship. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental compliance is a change from recycling work on site. Umweltschutzbeauftragte*r sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Writing texts is neighboring editorial work. Texter*in sits here. The record titled Texter*in is a lyricist, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Looking after digital content is neighboring editorial work. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "de-ausbildung-medienkaufmann-digital-und-print",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commercial production work is neighboring publishing. This is the digital-and-print apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social-channel content is a change from supporting a newsroom. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organising events is a change from supporting a newsroom. Veranstaltungskaufmann/frau is the events apprenticeship, a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising political decision makers is a change from labour-market policy work. Politikberater*in sits here. The advancement to Leitung öffentlicher Arbeitsverwaltung is already stored. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "toId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Placing people in work is a change from writing labour-market policy. Arbeitsvermittler*in and Jobcenter-Fachkraft sit here. This is that apprenticeship. The employment-agent record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Guidance for one person is a change from labour-market policy. Catalog level 2 is not a promotion."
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
    ...earlierVeterinaryRoleLinks(),
    ...earlierEmployerBrandingRoleLinks(),
    ...earlierFundraisingRoleLinks(),
    ...earlierClimateRoleLinks(),
    ...earlierMaRoleLinks(),
  ];
}





const maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks = memoize(
  function maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks() {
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
        throw new Error(`Maintenance pricing producer examiner teacher recycling editorial labour link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate maintenance pricing producer examiner teacher recycling editorial labour link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedMaintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinksFilter() {
  return {
    $or: maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks,
  generatedMaintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinksFilter,
};
