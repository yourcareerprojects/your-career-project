/**
 * Reviewed links for childhood pedagogy, plumbing, credit examination,
 * railway signalling, infrastructure line building, pathology, staffing
 * services, and textile product inspection.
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
const { kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks } = require('./kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks');

const {
  schadenGesundheitItJugendLaborPostLogistikLuftRoleLinks: earlierSchadenRoleLinks,
} = require('./schadenGesundheitItJugendLaborPostLogistikLuftRoleLinks');

const {
  materialphysikerMaurerMedienMtfMtvMusikerRoleLinks: earlierMaterialRoleLinks,
} = require('./materialphysikerMaurerMedienMtfMtvMusikerRoleLinks');

const {
  musikNeurologNotarNuklearOtaJugendPensionRoleLinks: earlierMusikRoleLinks,
} = require('./musikNeurologNotarNuklearOtaJugendPensionRoleLinks');


const {
  policyPrecisionEquityRadiologRecyclingSatellitSchauspielSchornsteinRoleLinks: earlierPolicyRoleLinks,
} = require('./policyPrecisionEquityRadiologRecyclingSatellitSchauspielSchornsteinRoleLinks');


const {
  windSoftwaretestSolarSozialassistenzProblemkreditSpezialtiefSportRoleLinks: earlierWindRoleLinks,
} = require('./windSoftwaretestSolarSozialassistenzProblemkreditSpezialtiefSportRoleLinks');

const {
  sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks: earlierSprengstoffRoleLinks,
} = require('./sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks');

const {
  tierwissenschaftTreuhaenderDekanPraesidentVergolderVerguetungWahlleiterRoleLinks: earlierTierRoleLinks,
} = require('./tierwissenschaftTreuhaenderDekanPraesidentVergolderVerguetungWahlleiterRoleLinks');

const {
  waeschereiWasserqualitaetWerbevertriebWinzerRoleLinks: earlierWaeschereiRoleLinks,
} = require('./waeschereiWasserqualitaetWerbevertriebWinzerRoleLinks');

const {
  konsulRoleLinks: earlierKonsulRoleLinks,
} = require('./konsulRoleLinks');

const {
  anaesthesistAnthropologBarkeeperBauelektrikerBestattungBrunnenbauerChirurgFamiRoleLinks: earlierAnaesthesistRoleLinks,
} = require('./anaesthesistAnthropologBarkeeperBauelektrikerBestattungBrunnenbauerChirurgFamiRoleLinks');

const {
  fluggeraetFormulierungGeruestHoerIndustrieInnenFondsItRoleLinks: earlierFlugRoleLinks,
} = require('./fluggeraetFormulierungGeruestHoerIndustrieInnenFondsItRoleLinks');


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
    ...kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks(),
    ...earlierSchadenRoleLinks(),
    ...earlierMaterialRoleLinks(),
    ...earlierMusikRoleLinks(),
    ...earlierPolicyRoleLinks(),
    ...earlierWindRoleLinks(),
    ...earlierSprengstoffRoleLinks(),
    ...earlierTierRoleLinks(),
    ...earlierWaeschereiRoleLinks(),
    ...earlierKonsulRoleLinks(),
    ...earlierAnaesthesistRoleLinks(),
    ...earlierFlugRoleLinks(),
  ];
}

const LINKS = [
  {
    "fromId": "de-cleanup2026-kindheitspaedagoge",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Primary teaching is neighboring education of children. Pädagog*in an der Grundschule sits on this teacher. Catalog level 2 is not a demotion."
  },
  {
    "fromId": "de-cleanup2026-kindheitspaedagoge",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Social pedagogy is neighboring pedagogical work. Sozialarbeiter*in sits on this pedagogue. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-kindheitspaedagoge",
    "toId": "de-cleanup2026-heilpaedagoge",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Curative education is neighboring pedagogical work. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-kindheitspaedagoge",
    "toId": "http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A family counsellor is not stored separately. Familienberatungsarbeiter*in sits on this social worker. Supporting families is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-kindheitspaedagoge",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Adult education is a different occupation. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a construction site is a different occupation. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-cleanup2026-fachplaner-tga",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning building services is a different occupation. Fachplaner*in Gebäudetechnik sits on this planner. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sanitary, heating, and air-conditioning installation is neighboring plumbing work. Installateur*in und Heizungsbauer*in sits on this mechanic. The sanitary and heating master is already the later post. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laying pipes is neighboring pipe work. Rohrverleger*in sits on this line builder. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-ausbildung-dachdecker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Roofing is neighboring sheet-metal roof work. Spengler*in sits on this plumber. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-cleanup2026-solartechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing solar equipment is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on building energy is a different occupation. Energieberater*in für Gebäude sits here. Energieberater*in für Unternehmen oder Kommunen is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-ausbildung-brunnenbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Well construction is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial risk management is a different occupation. Kreditrisikoanalyst*in sits on Kreditanalyst*in, a different record. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit analysis is neighboring credit examination. Both already advance to Kreditmanager*in. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Securities analysis is a different occupation. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "de-ausbildung-investmentfondskaufmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling and administering funds is a different occupation. Catalog level 0 is not a demotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a different occupation. Compliance-Beauftragte*r sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial controlling is a different occupation. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing accounts is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Property valuation is a different occupation. Hypothekenmakler*in already changes into this valuer. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running railway operations is a different occupation. Zugleiter*in and Stellwerksleiter*in sit on this operations lead. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Railway engineering is a different occupation. Ingenieur*in in Eisenbahnprojekten sits on this engineer. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant electrics are a different occupation. Elektroniker*in für Schienenfahrzeuge is already sideways. Catalog level 0 is not a demotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial automation is neighboring control technology. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "de-ausbildung-gleisbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Track construction is neighboring railway infrastructure. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "de-cleanup2026-fluglotse",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Controlling aircraft is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-leit-und-sicherungstechniker",
    "toId": "de-cleanup2026-netzwerktechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data networks are a different occupation. IT-Netzwerktechniker*in sits on this telecom technician. The software-domain IT-Netzwerktechniker*in is a different record. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a construction site is a different occupation. Bauleiter*in Tiefbau is the civil-engineering site lead and is not a second target. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A civil engineer for underground construction is not stored separately. Civil engineering is a different occupation. Bauleiter*in also sits on this engineer. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "de-ausbildung-spezialtiefbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Special foundations are neighboring ground work. Kanalbauer*in is already sideways with this specialist. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fiber networks are neighboring infrastructure work. Glasfasertechniker*in sits here. Glasfaserinstallateur*in is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "http://data.europa.eu/esco/occupation/269c47e7-9017-4aa6-bce8-49e89a696a64",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building electrical work is a different occupation. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-rohrleitungsbauer",
    "toId": "de-cleanup2026-windenergietechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Servicing wind turbines is a different occupation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-patholog",
    "toId": "http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Diagnostic imaging is neighboring medical diagnosis. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-patholog",
    "toId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A human geneticist is not stored separately. Genetic research is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-patholog",
    "toId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Laboratory microbiology is a different occupation. Histologe*in sits on this scientist. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-patholog",
    "toId": "de-cleanup2026-clinical-research-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing clinical studies is a different occupation. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-patholog",
    "toId": "http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drug science is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-personaldienstleistungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Recruiting advice is neighboring staffing work. A recruiting manager is not stored separately. Vermittler*in für Arbeitsplätze sits on this adviser. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-personaldienstleistungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Career coaching is a different occupation. Karrierecoach*in sits on this adviser. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-personaldienstleistungskaufmann",
    "toId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Public employment placement is neighboring staffing work. Arbeitsvermittler*in sits on this clerk. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-personaldienstleistungskaufmann",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running workplace learning is a different occupation. Leiter*in betriebliche Weiterbildung sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile engineering is a different occupation. Textilingenieur*in sits on this engineer. Bekleidungstechnologe*in also carries that title and is not a second target. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "de-cleanup2026-textiltechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile technology is neighboring textile testing. Textiltechnologe*in sits on this technician. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "de-ausbildung-textillaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laboratory textile testing is neighboring product inspection. Textilprüfer*in (Labor) sits on this laboratory role. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "de-ausbildung-produktgestalter-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A textile product developer is not stored separately. Textildesigner*in sits on this designer. Designing textiles is neighboring textile work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "de-cleanup2026-fashion-buyer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Buying fashion goods is a different occupation. Modeeinkäufer*in sits on this buyer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A textile sustainability manager is not stored separately. Sustainability management is a different occupation. Catalog level 4 is not a promotion."
  }
];

const kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks = memoize(function kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks() {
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
      throw new Error(`Reviewed role link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate reviewed role link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedKindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinksFilter() {
  return {
    $or: kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks,
  generatedKindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinksFilter,
};
