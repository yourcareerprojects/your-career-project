/**
 * Reviewed links for power generation, insolvency, maintenance leadership,
 * investment banking, investor relations, IoT development, network
 * administration, and jewellery sales.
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

const { languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks } = require('./languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks');

const { militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks } = require('./militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks');

const { nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks } = require('./nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks');

const { moderatorTeacherProductionPropertyProcurementTransitRoleLinks } = require('./moderatorTeacherProductionPropertyProcurementTransitRoleLinks');

const { stampingRadiotherapyPropertyRetailSensorRoleLinks } = require('./stampingRadiotherapyPropertyRetailSensorRoleLinks');

const { violenceSignSocialSpaSpecialSportRoleLinks } = require('./violenceSignSocialSpaSpecialSportRoleLinks');

const { sportEventStageGastronomyTextileTourismRoleLinks } = require('./sportEventStageGastronomyTextileTourismRoleLinks');

const { treasuryUxWaterWeddingWindWoodYouthRoleLinks } = require('./treasuryUxWaterWeddingWindWoodYouthRoleLinks');

const { agricultureEyeAutomationAuthorBankBaristaRoleLinks } = require('./agricultureEyeAutomationAuthorBankBaristaRoleLinks');
const { nurseryContractorBimGuideConcreteEnergyEducationRoleLinks } = require('./nurseryContractorBimGuideConcreteEnergyEducationRoleLinks');
const { biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks } = require('./biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks');
const { drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks } = require('./drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks');
const { portCourierFosterCateringDrivingFireFinanceFloristRoleLinks } = require('./portCourierFosterCateringDrivingFireFinanceFloristRoleLinks');
const { airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks } = require('./airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks');
const { hochbauHochvoltWoodImportIndustrialGridRoleLinks } = require('./hochbauHochvoltWoodImportIndustrialGridRoleLinks');

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Substation engineering is neighboring power-generation engineering. Ingenieur*in für Energienetze is already sideways with both. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "de-cleanup2026-windenergietechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Servicing wind turbines is a different occupation. Servicetechniker*in für Windenergieanlagen sits on this technician and is not a second target. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running energy plants is a different occupation. Ingenieur*in für Energienetze already changes into this manager. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a solar plant is a different occupation. This record operates solar plants. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy infrastructure is neighboring power-generation engineering. Ingenieur*in für Energienetze is already sideways with both. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing energy efficiency is a different occupation. The maintenance-leadership pair is separate. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Trading energy is a different occupation. The investment-banking pair is separate."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate treasury is a different finance occupation. The investment-banking and investor-relations pairs are separate. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing financial datasets is a different occupation. Finanzanalyst*in is already sideways with Investor Relations Manager*in and is not this analyst. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b",
    "toId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on corporate transactions is a different occupation. The same pair was suggested as sideways from Investmentbanker*in. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running energy plants is a different occupation. The power-generation pair is separate. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Operating buildings is a different occupation. The real-estate facility manager is a different record and is unused. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "de-cleanup2026-industrial-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial engineering is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Networked production is a different occupation. Industrial Engineer is already sideways with this specialist. The IoT pair is separate. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Commissioning plants is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fire-protection engineering is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing energy efficiency is a different occupation. The power-generation pair is separate."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungsleiter",
    "toId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainable manufacturing is a different occupation. Industrial Engineer is already sideways with this engineer."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate treasury is a different finance occupation. The insolvency and investor-relations pairs are separate. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Speaking for a company to its investors is a different occupation. The same pair was suggested as sideways from Investor Relations Manager*in. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing financial datasets is a different occupation. The insolvency and investor-relations pairs are separate. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Trading energy is a different occupation. The power-generation pair is separate. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Trading commodities is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "toId": "http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Acquiring property is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate treasury is a different finance occupation. The insolvency and investment-banking pairs are separate. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing financial datasets is a different occupation. Finanzanalyst*in is already sideways. The insolvency and investment-banking pairs are separate. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing sensors is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analysing software requirements is neighboring software work. Softwareentwickler*in is already sideways. The network-technician pair is separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on smart cities is a different occupation. The network-technician pair is separate. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Networked production is a different occupation. Industrial IoT Engineer is already sideways. The maintenance-leadership pair is separate. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/24135b84-cbdd-4d42-9ed2-02fd982d15b2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building blockchain systems is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing telecommunication networks is a different occupation. The network-technician pair is separate. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing cybersecurity risk is a different occupation. The network-technician pair is separate. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing telecommunication networks is a different occupation. The IoT pair is separate. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Developing connected-device software is a different occupation. The same pair was suggested as sideways from IoT-Entwickler*in. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing cybersecurity risk is a different occupation. The IoT pair is separate. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital forensics is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "de-cleanup2026-ki-sicherheitsspezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Protecting AI systems is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing software requirements is a different occupation. The IoT pair is neighboring software work and stays separate. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital public administration is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "de-cleanup2026-industrial-iot-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial connected systems are a different occupation. IoT-Entwickler*in is already sideways with this engineer. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on smart cities is a different occupation. The IoT pair is separate. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "toId": "de-ausbildung-verkaeufer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General retail selling is neighboring sales work. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "toId": "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning a shop is a different occupation. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "toId": "http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on personal style is a different occupation. This stylist also advises on jewelry. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "toId": "de-cleanup2026-online-shop-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an online shop is a different occupation. This record carries Manager*in Online-Vertrieb, so the e-commerce channel manager is not a second target. Catalog level 4 is not a promotion."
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
    ...languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks(),
    ...militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks(),
    ...nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks(),
    ...moderatorTeacherProductionPropertyProcurementTransitRoleLinks(),
    ...stampingRadiotherapyPropertyRetailSensorRoleLinks(),
    ...violenceSignSocialSpaSpecialSportRoleLinks(),
    ...sportEventStageGastronomyTextileTourismRoleLinks(),
    ...treasuryUxWaterWeddingWindWoodYouthRoleLinks(),
    ...agricultureEyeAutomationAuthorBankBaristaRoleLinks(),
    ...nurseryContractorBimGuideConcreteEnergyEducationRoleLinks(),
    ...biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks(),
    ...drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks(),
    ...portCourierFosterCateringDrivingFireFinanceFloristRoleLinks(),
    ...airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks(),
    ...hochbauHochvoltWoodImportIndustrialGridRoleLinks(),
  ];
}

const stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks = memoize(function stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks() {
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
      throw new Error(`Strom link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate strom link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedStromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinksFilter() {
  return {
    $or: stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks,
  generatedStromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinksFilter,
};
