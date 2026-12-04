/**
 * Reviewed links for drugstore retail, e-government, microelectronics,
 * energy-efficiency management, product development, screed laying,
 * agricultural service, and employment services.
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

const LINKS = [
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pharmacy commercial work is a different occupation. Drogeriemarktleiter*in is already the later post. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning a retail shop is a different occupation. Drogeriemarktleiter*in is already the later post. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Formulating cosmetics is a different occupation. Beauty-Berater*in is already a change of occupation and is not this chemist. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "de-ausbildung-verkaeufer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General retail sales is neighboring drugstore work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "de-cleanup2026-online-shop-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an online shop is a different occupation. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public procurement is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analysing software requirements is neighboring digital work. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Investigating how people use a digital service is neighboring digital work. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cybersecurity risk management is a different occupation. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "de-cleanup2026-ki-berater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising organisations on artificial intelligence is a different occupation. Digital Transformation Manager*in is already a change of occupation and is not this consultant. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Space systems engineering is a different occupation. Same catalog level. The suggestion called this a promotion. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Power electronics is neighboring electronics design. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sensor design is neighboring electronics work. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product development engineering is neighboring design work. The same pair was suggested from both sides. The excluded aerospace design engineer is unused. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "de-cleanup2026-ingenieur-fuer-physik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Applied physics engineering is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "toId": "de-cleanup2026-industrial-iot-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Connecting industrial machines is a different occupation. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-ressourcenmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Managing natural-resource use is neighboring sustainability work. The economy resource manager is unused. Same catalog level. The suggestion called this a promotion. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing energy infrastructure is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a different occupation. Same catalog level. The suggestion called this a promotion. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction sustainability management is a different occupation. Fachplaner*in für Energie- und Gebäudetechnik is already sideways and is not this manager. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Operating energy plants is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainable manufacturing engineering is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-energieeffizienzmanager",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "City-technology consulting is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Space systems engineering is a different occupation. The microelectronics pair is separate. Same catalog level. The suggestion called this a promotion. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "toId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle homologation is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "toId": "de-cleanup2026-validierungsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Validating products and processes is neighboring development work. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a different occupation. This record advises on vehicles. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-estrichleger",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Civil engineering technician work is a different occupation. Catalog level 2 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-estrichleger",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Reinforced-concrete construction is neighboring site work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-estrichleger",
    "toId": "de-cleanup2026-fachkraft-wdvs",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing external insulation is a different trade. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural technician work is a different occupation. Landwirt*in is already the later post. Catalog level 2 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural engineering is a different occupation. Landwirt*in is already the later post. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "http://data.europa.eu/esco/occupation/534d18fe-eae4-4a02-af4d-f78e92faa5d5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Irrigation work is neighboring field equipment. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on crop protection is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "de-cleanup2026-agrarrobotik-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural robotics is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Migration advice is a different occupation. Berufsberater*in is already the later post. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Youth information work is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "toId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crisis social work is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital public services are a different occupation. The same pair was suggested from both sides. Catalog level 3 is not a promotion."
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
  ];
}

const drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks = memoize(function drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks() {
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
      throw new Error(`Drogist link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate drogist link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedDrogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinksFilter() {
  return {
    $or: drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks,
  generatedDrogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinksFilter,
};
