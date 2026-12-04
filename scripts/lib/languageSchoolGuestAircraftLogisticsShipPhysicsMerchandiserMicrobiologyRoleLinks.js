/**
 * Reviewed links for language-school teaching, guest activities, light-aircraft
 * building, logistics engineering, marine mechanics, medical physics,
 * merchandising, and microbiology.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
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
const { salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks: earlierSalesRoleLinks } = require('./salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks');
const { tattooWaterLyricistAnimalWelfareBreedingTransportRoleLinks: earlierTattooRoleLinks } = require('./tattooWaterLyricistAnimalWelfareBreedingTransportRoleLinks');
const { propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks: earlierPropulsionRoleLinks } = require('./propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks');
const { contractLashGearAgricultureBatteryCivilBlockchainDroneRoleLinks: earlierContractRoleLinks } = require('./contractLashGearAgricultureBatteryCivilBlockchainDroneRoleLinks');
const { environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks: earlierEducationRoleLinks } = require('./environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks');
const { shipMechanicAerospaceProductDevelopmentProductionDataRoleLinks: earlierShipMechanicRoleLinks } = require('./shipMechanicAerospaceProductDevelopmentProductionDataRoleLinks');

const {
  agriculturePolicyIrrigationFireTelecomArtWinePodiatrySportRoleLinks: earlierAgricultureRoleLinks,
} = require('./agriculturePolicyIrrigationFireTelecomArtWinePodiatrySportRoleLinks');

const { localPoliticianRoleLinks: earlierLocalPoliticianRoleLinks } = require('./localPoliticianRoleLinks');

const { industrialInsulatorRoleLinks: earlierIndustrialInsulatorRoleLinks } = require('./industrialInsulatorRoleLinks');

const { photoMediaSpecialistRoleLinks: earlierPhotoMediaSpecialistRoleLinks } = require('./photoMediaSpecialistRoleLinks');
const { woodBuildingProtectionRoleLinks } = require('./woodBuildingProtectionRoleLinks');
const { hospitalityAviationMarketingRoleLinks } = require('./hospitalityAviationMarketingRoleLinks');
const { anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks } = require('./anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks');
const { buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks } = require('./buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks');
const { cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks } = require('./cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks');
const { dataCenterDeanDemandDepartmentDrainageGamesPrinterTheatreRoleLinks: earlierDataCenterRoleLinks } = require('./dataCenterDeanDemandDepartmentDrainageGamesPrinterTheatreRoleLinks');
const { droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks: earlierDroneCommerceRoleLinks } = require('./droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks');
const { securityFiberFoodShoeForestForwardingChimneyRoleLinks: earlierSecurityFiberRoleLinks } = require('./securityFiberFoodShoeForestForwardingChimneyRoleLinks');

const { gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks } = require('./gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks');

const { safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks } = require('./safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks');

const { inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks } = require('./inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks');

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A head of a language school is not stored. Running a school is a different occupation. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Spoken interpreting is a different occupation. Übersetzer is already a change of occupation. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "toId": "de-cleanup2026-instructional-designer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Didaktische*r Designer*in is a second record for this work and is not a second target. Designing learning materials is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The suggestion named Texter. The lyricist writes songs. Writing commercial language is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advice for people with a migration history is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning events is a different occupation. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "de-ausbildung-kaufmann-frau-hotelmanagement",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Commercial hotel work is a different occupation. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Accompanying guests on a journey is neighboring guest care. Touristenführer is not a second target. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "de-ausbildung-fachkraft-gastronomie",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The suggestion named Fachkraft im Gastgewerbe. Guest service is a different occupation. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Individual fitness coaching is a different occupation. Fitnesstrainer is not a second target. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Teaching Pilates is a different occupation. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advice for young people is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Therapeutic movement is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism strategy is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "de-cleanup2026-flugzeugbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Luft- und Raumfahrtingenieur is a broader aerospace engineer and is not a second target. Designing aircraft structures is a different profession. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Maintaining aircraft is neighboring aircraft work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "de-cleanup2026-avionikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Avioniker sits on Fluggerätelektroniker and is not this engineer. Avionics engineering is a different occupation. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Testing aircraft is a different occupation. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Flying unmanned aircraft is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "de-cleanup2026-satellitentechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Satelliteningenieur designs satellites and is not a second target. Building and servicing satellites is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Logistikleiter and Supply-Chain-Logistikmanager sit on this logistics manager. Responsibility for logistics is the later post of logistics engineering. The separate Supply Chain Manager is not a second target. Catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-logistik-datenanalyst",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analysing logistics data is neighboring logistics engineering. Logistikanalyst is a different record and is not a second target. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analysing transport data is neighboring logistics work. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-logistik-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Installing logistics automation is neighboring logistics work. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-robotik-automatisierungstechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General robotics is a different occupation. Robotiktechniker is a third record and is not a second target. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food and drink packaging is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digitising production is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "de-cleanup2026-radverkehrsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning bicycle traffic is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "toId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Trading commodities is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-ausbildung-binnenschifffahrtskapitaen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Commanding an inland vessel is a different occupation. The onboard ship mechanic is a second record and already has this link. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bridge navigation is a different occupation. The onboard ship mechanic is a second record. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle mechatronics is neighboring mechanical work. The onboard ship mechanic already has this sideways link and is a second record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft maintenance is neighboring vehicle mechanics. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-cleanup2026-windenergietechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The offshore wind technician sits on an excluded record. This technician maintains wind turbines. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-ausbildung-anlagenmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial plant mechanics is a different occupation. The sanitary plant mechanic is building services and is not a second target. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running buildings and technical services is a different occupation. The onboard ship mechanic already has this link and is a second record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a",
    "toId": "de-cleanup2026-photonikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Photonics engineering is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Optical engineering is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A research post in medical physics is not stored. General physics is a different occupation. The cleanup medical physicist is a second record. The suggestion called this a promotion. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a",
    "toId": "de-cleanup2026-validierungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Validation in regulated production is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Responsibility for an assortment is the later post of merchandising. Fashion Merchandiser already advances here and is a separate record. Catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Buying goods is neighboring assortment work. The fashion buyer is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "de-cleanup2026-fashion-merchandiser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fashion assortment planning is neighboring merchandising. The records stay separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Presenting goods is neighboring merchandising. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "de-cleanup2026-online-shop-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running an online shop is neighboring assortment work. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/1dd7c3cb-2d58-4dad-ae15-c9081174ab7e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Steering several sales channels is a different occupation. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Account sales is a different occupation. The suggestion called this sideways. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Marktforscher sits on this market-research analyst. Studying buying behaviour is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading marketing is a different occupation. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a",
    "toId": "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running one's own shop is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Applying microorganisms is neighboring microbiology. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Genetics is neighboring molecular life science. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "de-cleanup2026-umweltchemiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental analysis is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leiter*in Labor is not stored. Leading a research group is the later post of this scientific work. Catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Qualitätsmanager für Pharmazeutika sits on this pharmaceutical quality specialist. The general quality manager is not a second target. The suggestion called this a promotion. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "de-cleanup2026-lebensmittelsicherheitsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food-safety management is a different occupation. The food microbiologist already advances here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pharmaceutical production engineering is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial pharmacy is a different occupation. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Formulating cosmetics is a different occupation. Same catalog level. It is not a promotion."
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
    ...earlierSalesRoleLinks(),
    ...earlierTattooRoleLinks(),
    ...earlierPropulsionRoleLinks(),
    ...earlierContractRoleLinks(),
    ...earlierEducationRoleLinks(),
    ...earlierShipMechanicRoleLinks(),
    ...earlierAgricultureRoleLinks(),
    ...earlierLocalPoliticianRoleLinks(),
    ...earlierIndustrialInsulatorRoleLinks(),
    ...earlierPhotoMediaSpecialistRoleLinks(),
    ...woodBuildingProtectionRoleLinks(),
    ...hospitalityAviationMarketingRoleLinks(),
    ...anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks(),
    ...buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks(),
    ...cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks(),
    ...earlierDataCenterRoleLinks(),
    ...earlierDroneCommerceRoleLinks(),
    ...earlierSecurityFiberRoleLinks(),
    ...gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks(),
    ...safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks(),
    ...inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks(),
  ];
}



const languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks = memoize(function languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks() {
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
      throw new Error(`Language school link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate language school link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedLanguageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinksFilter() {
  return {
    $or: languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks,
  generatedLanguageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinksFilter,
};
