/**
 * Reviewed links for e-commerce account management, sensor engineering,
 * smart-city consulting, software analysis, autonomous driving,
 * sustainable manufacturing, and dance.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Later posts are sales leadership and choreography.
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

const { choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks: earlierChoirRoleLinks } = require('./choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks');

const { railEnergyYouthReprocessingEticsFacilityRoleLinks: earlierRailRoleLinks } = require('./railEnergyYouthReprocessingEticsFacilityRoleLinks');

const { factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks: earlierFactRoleLinks } = require('./factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks');

const { aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks: earlierAircraftRoleLinks } = require('./aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks');

const { timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks: earlierTimberRoleLinks } = require('./timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks');

const { industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks: earlierIndustrialRoleLinks } = require('./industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks');

const { aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks: earlierAiRoleLinks } = require('./aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks');

const { foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks: earlierFoodRoleLinks } = require('./foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks');

const { migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks: earlierMigrationRoleLinks } = require('./migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks');
const { officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks: earlierOfficerRoleLinks } = require('./officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks');
const { plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks: earlierPlantRoleLinks } = require('./plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks');
const { automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks: earlierAutomotiveRoleLinks } = require('./automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks');


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Sales leadership is a later post of account management. Vertriebsleiter*in sits on this manager. A head of e-commerce sales is not stored separately. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "E-commerce management is neighboring account management. The same title also sits on the online sales channel manager and the online shop manager, different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sales representation is neighboring account management. A marketplace seller is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "de-cleanup2026-customer-success-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Customer success is neighboring account management. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Performance marketing is a change from account management. Online-Marketing-Manager*in sits on this manager. The online marketer is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Purchasing is a change from account management. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Category management is a change from account management. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Management consulting is a change from account management. A retail or digital consultant is not stored. Management consultant sits on this analyst. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software architecture is a change from sensor engineering. A head of sensor technology is not stored. ICT-Systemarchitekt*in sits on the chief ICT security officer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Embedded software is neighboring sensor engineering. Entwickler*in für eingebettete Software sits on this engineer. The electrical embedded-systems engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Autonomous driving is neighboring sensor engineering. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Robotics engineering is neighboring sensor engineering. The robotics technician is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Electrical engineering is neighboring sensor engineering. Elektronikingenieur*in, außer Computer, sits on the power-electronics engineer, a different record. A mechatronics engineer is excluded. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data science is a change from sensor engineering. The industrial data scientist and the industrial IoT engineer are different records. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Medical-device engineering is a change from sensor engineering. Medizintechnikingenieur*in im Gesundheitswesen sits on the clinical engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "de-cleanup2026-photonikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Photonics is a change from sensor engineering. Optikingenieur*in also sits on this engineer. The optics engineer is a separate link in this review. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Optics is a change from sensor engineering. Photonikingenieur*in also sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Urban planning is neighboring smart-city consulting. Stadtplaner*in also sits on the land planner, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mobility advice is neighboring smart-city consulting. The cycling planner is already linked. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Climate protection is neighboring smart-city consulting. The same title also sits on the climate officer, a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from smart-city consulting. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-geoinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geographic information is a change from smart-city consulting. Geodatenanalyst*in sits on this specialist. The geographic-information specialist and the environmental data analyst are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Municipal and company energy advice is a change from smart-city consulting. The domestic energy assessor also carries Energieberater*in, a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy management is a change from smart-city consulting. The same title also sits on the domestic energy assessor, a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "de-cleanup2026-product-owner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product ownership is a change from software analysis. A head of business analysis is excluded. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a change from software analysis. A head of product is not stored. The chief product officer is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Business analysis is neighboring software analysis. Management consultant sits on this analyst. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/a28dff76-74df-46ee-929f-d1fffbb63cd7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Test management is neighboring software analysis. ICT Testmanager*in sits on this manager. A QA analyst is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Software architecture is neighboring software analysis. ICT-Systemarchitekt*in sits on the chief ICT security officer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "de-cleanup2026-scrum-master",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Scrum facilitation is a change from software analysis. Agile Coach sits on this scrum master. Scrum Master*in also sits on the IT project manager. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "de-cleanup2026-agile-coach",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agile coaching is a change from software analysis. The same title also sits on the scrum master. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT project management is a change from software analysis. Scrum Master*in sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data analysis is a change from software analysis. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT consulting is a change from software analysis. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Robotics engineering is neighboring autonomous driving. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Embedded software is neighboring autonomous driving. Entwickler*in für eingebettete Software sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Computer vision is neighboring autonomous driving. KI-Entwickler*in für Bildverarbeitung sits on this engineer. The other computer-vision engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Machine-learning development is neighboring autonomous driving. KI-Entwickler*in mit Schwerpunkt Machine Learning sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Space-systems engineering is a change from autonomous driving. The other space engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Transport planning is a change from autonomous driving. The same title also sits on the transport engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Mobility advice is a change from autonomous driving. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle homologation is a change from autonomous driving. Functional safety is not stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Manufacturing engineering is neighboring sustainable manufacturing. A production engineer is not stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy management is neighboring sustainable manufacturing. The same title also sits on the domestic energy assessor, a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality engineering is neighboring sustainable manufacturing. The automotive quality engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-ressourcenmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainability resource management is neighboring sustainable manufacturing. The economy resource manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction sustainability is a change from sustainable manufacturing. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism sustainability is a change from sustainable manufacturing. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food sustainability is a change from sustainable manufacturing. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a change from sustainable manufacturing. Umweltgutachter*in sits on this consultant. An auditor is not stored as one role. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain management is a change from sustainable manufacturing. The logistics manager is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Choreography is a later post of dance rehearsal. Assistenzchoreograf*in sits on this répétiteur. A ballet master is not stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dance teaching is neighboring rehearsal work. Tanzlehrer*in also sits on this répétiteur. Tanzpädagog*in sits on this instructor. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Performance is neighboring dance rehearsal. Tänzer*in also sits on the dance therapist, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dance therapy is a change from rehearsal work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pilates teaching is a change from dance rehearsal. A yoga teacher is not stored. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural management is a change from dance rehearsal. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural events are a change from dance rehearsal. The hospitality event manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Directing assistance is a change from dance rehearsal. The other assistant-director record is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "toId": "de-cleanup2026-dramaturg",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dramaturgy is a change from dance rehearsal. Theaterdramaturg*in and Filmdramaturg*in sit on this dramaturg. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Art therapy is neighboring dance therapy. The music therapist is already sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/f9395e4d-d66f-49ce-a8f5-721991139e79",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Occupational therapy is neighboring dance therapy. The other ergotherapist record is excluded. Ergotherapeut*in also sits on the physiotherapist. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Psychotherapy is neighboring dance therapy. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Social pedagogy is neighboring dance therapy. A general social worker is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dance teaching is a change from dance therapy. Tanzpädagog*in sits on this instructor. Tanzlehrer*in also sits on the dance répétiteur. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Physiotherapy is a change from dance therapy. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Health advice is a change from dance therapy. A coach is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "toId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crisis-line work is a change from dance therapy. A psychosocial adviser is not stored. Catalog level 2 is not a promotion."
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
    ...earlierChoirRoleLinks(),
    ...earlierRailRoleLinks(),
    ...earlierFactRoleLinks(),
    ...earlierAircraftRoleLinks(),
    ...earlierTimberRoleLinks(),
    ...earlierIndustrialRoleLinks(),
    ...earlierAiRoleLinks(),
    ...earlierFoodRoleLinks(),
    ...earlierMigrationRoleLinks(),
    ...earlierOfficerRoleLinks(),
    ...earlierPlantRoleLinks(),
    ...earlierAutomotiveRoleLinks(),
  ];
}

const salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks = memoize(
  function salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks() {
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
        throw new Error(`Sales sensor smart city software autonomous manufacturing dance link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate sales sensor smart city software autonomous manufacturing dance link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedSalesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinksFilter() {
  return {
    $or: salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks,
  generatedSalesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinksFilter,
};
