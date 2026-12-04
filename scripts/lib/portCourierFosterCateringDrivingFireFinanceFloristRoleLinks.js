/**
 * Reviewed links for port logistics, courier services, foster care,
 * restaurant and event catering, professional-driver instruction,
 * firefighter instruction, financial data analysis, and floristry.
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

const LINKS = [
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing railway operations is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "de-cleanup2026-logistik-datenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing supply-chain data is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "de-ausbildung-fachkraft-kurier-express-post",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Courier and postal handling is neighboring goods movement. The same pair was suggested as a promotion from the courier side. Same catalog level. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "de-ausbildung-fachkraft-fahrbetrieb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-transport operations are a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "de-cleanup2026-logistik-automatisierungstechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Maintaining warehouse automation is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-hafenlogistik",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing traffic and fleet data is a different occupation. Logistik-Datenanalyst*in is the supply-chain record and is a separate link. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-kurier-express-post",
    "toId": "de-cleanup2026-logistik-datenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing supply-chain data is a different occupation. The port-logistics pair is separate. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-kurier-express-post",
    "toId": "de-ausbildung-fachkraft-fahrbetrieb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Public-transport operations are neighboring transport work. The port-logistics pair is separate. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-fachkraft-kurier-express-post",
    "toId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Maintaining logistics robots is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-kurier-express-post",
    "toId": "http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Flying drones is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading social services is a different occupation. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/b73f4ce5-13fa-43a0-bbf6-01d7315849b8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising social-work practice is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crisis social work is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/b9dd2ee7-5fea-46f8-b226-ddae9501f728",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Counselling after sexual violence is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Special-needs teaching is a different occupation. Förderschullehrer*in is the classroom record and is not a second target. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Youth information work is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading youth programmes is a different occupation. Pädagogische Fachkraft in der stationären Jugendhilfe is already sideways and is not this director. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Migration advice is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "de-cleanup2026-cateringmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing catering is a different occupation. Oberkellner*in is already the later post. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "de-cleanup2026-sporteventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organising sports events is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning weddings is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Preparing coffee is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56",
    "toId": "http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Teaching firefighting is a different occupation. The same pair was suggested from the firefighter instructor. Berufskraftfahrer*in already advances to this instructor. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56",
    "toId": "de-ausbildung-fachkraft-fahrbetrieb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-transport operations are a different occupation. Straßenbahnfahrer*in is already a change of occupation and is the driver, not this operations role. Catalog level 0 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fire-protection engineering is a different occupation. Feuerwehrleiter*in is already the later post. Same catalog level. The suggestion called this a promotion. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-financial-data-analyst",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing treasury is a different occupation. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-financial-data-analyst",
    "toId": "de-cleanup2026-industrial-data-scientist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing manufacturing data is a different occupation. Datenanalyst*in is already sideways and is the general analysis record. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-financial-data-analyst",
    "toId": "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Investigating insurance fraud is a different occupation. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-financial-data-analyst",
    "toId": "de-cleanup2026-ki-berater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising organisations on artificial intelligence is a different occupation. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-florist",
    "toId": "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning a retail shop is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-florist",
    "toId": "http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning weddings is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-florist",
    "toId": "de-cleanup2026-baumschulgaertner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Growing woody plants is a different occupation. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-florist",
    "toId": "de-ausbildung-verkaeufer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General retail sales is neighboring shop work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-florist",
    "toId": "de-cleanup2026-online-shop-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an online shop is a different occupation. Catalog level 4 is not a promotion."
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
  ];
}

const portCourierFosterCateringDrivingFireFinanceFloristRoleLinks = memoize(function portCourierFosterCateringDrivingFireFinanceFloristRoleLinks() {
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
      throw new Error(`Port link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate port link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedPortCourierFosterCateringDrivingFireFinanceFloristRoleLinksFilter() {
  return {
    $or: portCourierFosterCateringDrivingFireFinanceFloristRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  portCourierFosterCateringDrivingFireFinanceFloristRoleLinks,
  generatedPortCourierFosterCateringDrivingFireFinanceFloristRoleLinksFilter,
};
