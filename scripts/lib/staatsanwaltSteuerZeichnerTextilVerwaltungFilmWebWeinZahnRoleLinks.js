/**
 * Reviewed links for prosecution, tax clerical work, technical product design,
 * textile printing, administration assistance, film editing, web design,
 * viticulture advice, and dental practice assistance.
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

const {
  kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks: earlierKindheitRoleLinks,
} = require('./kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks');
const {
  rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks: earlierRechtRoleLinks,
} = require('./rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks');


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
    ...earlierKindheitRoleLinks(),
    ...earlierRechtRoleLinks(),
  ];
}

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be",
    "toId": "http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Judging is neighboring court work. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53",
    "toId": "http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Advocacy is neighboring legal work. Rechtsanwält*in also sits on this prosecutor. The lawyer record is separate. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a different occupation. Compliance-Beauftragte*r sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4",
    "toId": "http://data.europa.eu/esco/occupation/0611f232-b30e-46c7-9c26-2d59b1448e79",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Criminological research is a different occupation. The criminological expert witness is a different record. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bookkeeping is neighboring accounting work. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/ade351da-7bda-424e-8682-bbdcab2a25be",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Payroll accounting is neighboring accounting work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing accounts is a different occupation. Steuerberater*in is already the later professional title. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial controlling is a different occupation. Finanzcontroller*in also sits on Finanzmanager*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Securities analysis is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-bauzeichner",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction drawing is neighboring technical drawing. Technische*r Zeichner*in Bau sits on this constructor. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "de-ausbildung-vermessungstechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Land surveying is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "de-cleanup2026-kartograf",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Map making is a different occupation. Kartograf*in (technisch) sits on Geomatiker*in, which is a different record. Catalog level 3 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Mechatronics assembly is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial design is a different occupation. Spezialist*in für 3D-CAD-Design sits on this designer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Media modeling is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-produktdesigner",
    "toId": "http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Architecture is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile engineering is a different occupation. Textilingenieur*in sits on this engineer. Bekleidungstechnologe*in also carries that title and is not a second target. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-textiltechniker",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile technology is neighboring textile printing. Textiltechnologe*in sits on this technician. The same title also sits on the textile engineer, which is the engineering link. Catalog level 2 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Graphic media design is a different occupation. Catalog level 0 is not a demotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile inspection is neighboring textile printing. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Graphic design is a different occupation. Druckgrafiker*in is printmaking and is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fashion design is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "toId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sign and advertising making is a different occupation. Werbetechniker*in sits on this maker. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "toId": "http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an office is a different occupation. Exekutivassistent*in already advances to this office lead. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "toId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Executive support is neighboring office work. Sekretär*in sits on this assistant. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "toId": "http://data.europa.eu/esco/occupation/d8ed1703-9c03-4ea0-83cc-b6169bc54ffd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Personnel administration is a different occupation. A personnel clerk is not stored separately. Catalog level 1 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Producing events is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Heading a newsroom is a different occupation. Redaktionsleiter*in sits on this editor-in-chief. Leitung Postproduktion is already the later editing post. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Producing film is a different occupation. Filmproduzent*in sits on this producer. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-mediengestalter-bild-und-ton",
    "toId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Image and sound design is neighboring film editing. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing digital content is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social media management is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Copywriting is a different occupation. Texter*in sits on this copywriter. The songwriter record is different. Catalog level 3 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a different occupation. Art Director sits on this director. A separate creative director is not stored. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Graphic design is neighboring web design. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "toId": "de-cleanup2026-product-owner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning a product backlog is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Performance marketing is a different occupation. Online-Marketing-Manager*in sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "toId": "http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Search optimization is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "toId": "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural engineering is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144",
    "toId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Oenology is neighboring wine work. Weinkellermeister*in sits on this oenologist. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-winzer",
    "toId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Growing vines is neighboring viticulture advice. This is the dedicated grower. Winzer*in also sits on Önologe*in, which is the oenology link. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Restaurant wine service is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Crop-protection advice is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-medizinischer-fachangestellter",
    "toId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Medical practice assistance is neighboring dental practice assistance. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "toId": "de-ausbildung-zahntechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dental laboratory work is neighboring dental practice assistance. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "toId": "de-cleanup2026-medizinproduktberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on medical devices is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "toId": "de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pharmacy commercial work is a different occupation. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Nursing is a different occupation. Pflegefachkraft is the nursing professional. Gesundheits- und Krankenpfleger*in also sits on Pflegeassistent*in, which is a different record. Catalog level 3 is not a promotion."
  }
];

const staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks = memoize(function staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks() {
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

function generatedStaatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinksFilter() {
  return {
    $or: staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks,
  generatedStaatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinksFilter,
};
