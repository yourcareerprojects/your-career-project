/**
 * Reviewed links for cartography, cadastral mapping, credit management,
 * circular-economy management, criminal investigation, client relations,
 * visual art, and funeral-business leadership.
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
const { stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks } = require('./stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks');

const LINKS = [
  {
    "fromId": "de-cleanup2026-kartograf",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Deciding land use is a different occupation. The cadastral pair is separate. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-kartograf",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Illustration is a different occupation. The artist pair is neighboring visual art and stays separate. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Earth-observation imagery is neighboring cadastral mapping. Kartograf*in is already sideways with this technician. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Deciding land use is a different occupation. The cartographer pair is separate. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Acquiring property is a different occupation. Immobilienverwalter*in is already a change of occupation. The credit-manager pair is separate. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "de-cleanup2026-projektmanager-immobilien",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing property projects is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Civil-engineering technician work is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital public administration is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "de-cleanup2026-bankfilialleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a bank branch is a different occupation. Kreditanalyst*in and Kreditprüfer*in already advance to this manager. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate treasury is a different finance occupation. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing financial datasets is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Administering insolvency is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on corporate transactions is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing client relationships is a different occupation. This record is e-commerce. The same pair was suggested as sideways from Kundenbeziehungsmanager*in. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Acquiring property is a different occupation. The cadastral pair is separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing sales accounts is a different occupation. This record is e-commerce sales. The client-relations pair is neighboring customer work and stays separate. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food sustainability is a different occupation. Ressourcenmanager*in is already sideways with this manager. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction sustainability is a different occupation. Ressourcenmanager*in is already sideways with this manager. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "http://data.europa.eu/esco/occupation/cb3432f8-bad7-4703-ba66-dc980a4ce4f7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Processing scrap metal is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainable manufacturing is a different occupation. Ressourcenmanager*in is already sideways with this engineer. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing energy efficiency is a different occupation. Ressourcenmanager*in is already sideways. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a different occupation. Ressourcenmanager*in already changes into this officer. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Trading commodities is a different occupation."
  },
  {
    "fromId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "toId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Developing food packaging is a different occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital forensics is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Investigating insurance fraud is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Investigating deaths is a different occupation. This record is the coroner. The funeral-leadership pair is separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Inspecting animal welfare is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Inspecting environmental hygiene is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing organisational cybersecurity risk is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/b9dd2ee7-5fea-46f8-b226-ddae9501f728",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Counselling after sexual violence is a different occupation. This counsellor already advances to Leitung Sozialdienste."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "toId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crisis social work is a different occupation. This social worker already advances to Leitung Sozialdienste. The funeral-leadership pair is separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Managing sales accounts is neighboring customer work. The credit-manager pair is a change of occupation and stays separate. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "toId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Preparing bids is a different occupation. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "toId": "http://data.europa.eu/esco/occupation/1dd7c3cb-2d58-4dad-ae15-c9081174ab7e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing online sales channels is a different occupation. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Studying how people use digital products is a different occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "toId": "http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Speaking for a company to its investors is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Illustration is neighboring visual art. This artist is a painter and draughtsperson. Cartoonist*in sits on this artist and is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Graphic design is neighboring visual work. Illustrator*in is already sideways with this designer. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing software interfaces is a different occupation. User Interface Designer sits on UI/UX Designer*in; there is no separate record. Digital Artist*in and Illustrator*in already change into this designer. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "de-ausbildung-buehnenmaler-plastiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Painting stage scenery is a different occupation. The excluded scenic painter is unused. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Art therapy is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "de-cleanup2026-taetowierer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tattooing is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing vehicles is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Writing is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/480d2853-db07-43d4-847f-7ffdd8d368f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Photojournalism is a different occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "de-cleanup2026-palliativpflegefachkraft",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Palliative nursing is a different occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crisis social work is a different occupation. This social worker already advances to Leitung Sozialdienste. The criminal-investigation pair is separate."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "de-ausbildung-florist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Arranging flowers is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning weddings is a different occupation. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "de-cleanup2026-cateringmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing catering is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "toId": "http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Investigating deaths is a different occupation. This record is the coroner. The criminal-investigation pair is separate."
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
    ...stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks(),
  ];
}

const kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks = memoize(function kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks() {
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
      throw new Error(`Kartograf link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate kartograf link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedKartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinksFilter() {
  return {
    $or: kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks,
  generatedKartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinksFilter,
};
