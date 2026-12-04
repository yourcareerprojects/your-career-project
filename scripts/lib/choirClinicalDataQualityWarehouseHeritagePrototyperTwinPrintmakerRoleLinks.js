/**
 * Reviewed links for choir conducting, clinical data management, data quality,
 * warehouse design, heritage conservation, digital prototyping, digital twins,
 * and printmaking.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No new later post. The suggested promotions sit on a role, are already stored, or are a different occupation.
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

const { maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks: earlierMaintenanceRoleLinks } = require('./maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks');

const { travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks: earlierTravelRoleLinks } = require('./travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks');
const { aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks: earlierAftersalesRoleLinks } = require('./aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks');
const { copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks: earlierCopywriterRoleLinks } = require('./copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks');
const { bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks: earlierBimRoleLinks } = require('./bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks');
const { enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks: earlierEnterpriseRoleLinks } = require('./enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks');
const { fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks: earlierFleetRoleLinks } = require('./fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks');
const { itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks: earlierItQualityRoleLinks } = require('./itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks');
const { prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks: earlierPrisonRoleLinks } = require('./prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks');
const { plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks: earlierPlumbingRoleLinks } = require('./plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks');
const { mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks: earlierMediaRoleLinks } = require('./mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks');
const { shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks: earlierShipRoleLinks } = require('./shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks');
const { joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks: earlierJoineryRoleLinks } = require('./joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks');
const { agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks: earlierAgrarRoleLinks } = require('./agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks');
const { treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks: earlierTreasuryRoleLinks } = require('./treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks');
const { biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks: earlierBiochemRoleLinks } = require('./biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks');

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Performing music is neighboring choir conducting. An organist is not stored separately. Organist*in sits on this musician. The organ builder already changes occupation into this musician. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "toId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Music therapy is a change from choir conducting. The art therapist is already sideways from this music therapist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Arts management is a change from choir conducting. Kurator*in sits on this culture manager and is not the exhibition curator. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-clinical-data-manager",
    "toId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data quality is neighboring clinical data management. The suggestion placed this in software. The same pair was also suggested from the data quality specialist. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-clinical-data-manager",
    "toId": "de-cleanup2026-pharmakovigilanz-spezialist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Drug safety is neighboring clinical data management. The clinical trial manager already changes occupation into this pharmacovigilance specialist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-clinical-data-manager",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs is a change from clinical data management. Regulatory-Affairs-Manager*in is this specialist. The stored role is in healthcare. The clinical trial manager already changes into this specialist. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-clinical-data-manager",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data science is a change from clinical data management. This is the software data scientist. The industrial data scientist is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "toId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data engineering is neighboring data quality. The data analyst already changes occupation into this data engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "toId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Warehouse design is neighboring data quality. The data analyst is already sideways from both. The same pair was also suggested from the warehouse designer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Business analysis is neighboring data quality. Managementberater*in sits on this business analyst. The business-economics researcher also carries business analyst and is not a second target. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data protection is a change from data quality. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "toId": "http://data.europa.eu/esco/occupation/cdd3d773-75a4-4f35-bd1d-1ac720afcf9d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT audit is a change from data quality. This auditor already advances to the compliance manager. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "toId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data engineering is neighboring warehouse design. This data engineer is already sideways from the database administrator. The data quality specialist in this review is also sideways from this data engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "toId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Database administration is neighboring warehouse design. Datenmanager*in sits on this administrator and is not a data-management lead. The data engineer is already sideways from this administrator. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data science is a change from warehouse design. The data engineer and the database administrator already change into this data scientist. The clinical data manager in this review also changes into this data scientist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT consulting is a change from warehouse design. The database administrator already changes into this consultant. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-denkmalpfleger",
    "toId": "de-cleanup2026-kunsthistoriker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Art history is neighboring heritage conservation. The suggestion placed this in culture. This art historian is already sideways from the exhibition curator. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-denkmalpfleger",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Spatial planning is neighboring heritage conservation. A city planner is not stored separately. Stadtplaner*in sits on this land planner. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-denkmalpfleger",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Exhibition curating is a change from heritage conservation. Museum curator and art gallery curator sit here. Kurator*in also sits on the culture manager, which is not a second target. The art historian is already sideways from this curator. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-denkmalpfleger",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building-energy advice is a change from heritage conservation. The suggestion placed this in construction. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fashion design is neighboring digital prototyping. The 3D pattern designer is already sideways from both. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "3D art is a change from digital fashion prototyping. 3D artist sits on this modeller. The 3D pattern designer already changes into this modeller. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial design is a change from digital fashion prototyping. This modeller already changes into the industrial designer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interface design is a change from digital fashion prototyping. The suggestion placed this in software. The web designer also carries UX designer and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industry 4.0 work is neighboring digital-twin engineering. An Industry 4.0 manager is not stored. This is the specialist. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Calculation engineering is neighboring digital-twin engineering. Simulationsberechnungsingenieur*in sits on this calculation engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automation technology is neighboring digital-twin engineering. The automation engineer is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "de-cleanup2026-industrial-iot-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial IoT engineering is neighboring digital-twin engineering. An IoT engineer is not stored separately. This is the industrial IoT engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data science is a change from digital-twin engineering. This is the software data scientist. The industrial data scientist is already sideways and is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Exhibition curating is a change from printmaking. The suggestion called this a promotion. The sculptor already changes into this curator. The heritage specialist in this review also changes into this curator. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sculpture is neighboring printmaking. The artist is already sideways from both. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Illustration is neighboring printmaking. Illustrator*in & Druckgrafiker*in sits on this printmaker. The artist also carries an illustrator title and is already sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Graphic design is neighboring printmaking. The suggestion placed this in media. The media designer already advances to this graphic designer. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Print and digital media design is a change from printmaking. This is the apprenticeship. The screen-print media technologist already changes into this printmaker and is sideways from this media designer. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "toId": "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Art therapy is a change from printmaking. The sculptor already changes into this art therapist. The music therapist is already sideways from this art therapist. Both are catalog level 3."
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
    ...earlierMaintenanceRoleLinks(),
    ...earlierTravelRoleLinks(),
    ...earlierAftersalesRoleLinks(),
    ...earlierCopywriterRoleLinks(),
    ...earlierBimRoleLinks(),
    ...earlierEnterpriseRoleLinks(),
    ...earlierFleetRoleLinks(),
    ...earlierItQualityRoleLinks(),
    ...earlierPrisonRoleLinks(),
    ...earlierPlumbingRoleLinks(),
    ...earlierMediaRoleLinks(),
    ...earlierShipRoleLinks(),
    ...earlierJoineryRoleLinks(),
    ...earlierAgrarRoleLinks(),
    ...earlierTreasuryRoleLinks(),
    ...earlierBiochemRoleLinks(),
  ];
}

const choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks = memoize(
  function choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks() {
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
        throw new Error(`choir clinical data quality warehouse heritage prototyper twin printmaker link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate choir clinical data quality warehouse heritage prototyper twin printmaker link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedChoirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinksFilter() {
  return {
    $or: choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks,
  generatedChoirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinksFilter,
};
