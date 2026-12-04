/**
 * Reviewed links for legal and notary assistance, recycling engineering,
 * tour operation, robotics maintenance, shipbuilding, naval architecture,
 * ship brokerage, and sports assistance.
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
  ];
}

const LINKS = [
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-notarfachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Notary clerical work is neighboring law-office clerical work. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-rechtsanwaltsfachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Law-firm clerical work is neighboring combined law and notary clerical work. ReFa sits on this assistant. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-justizfachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Court clerical work is neighboring law-office clerical work. Gerichtsfachangestellte*r sits on this clerk. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a different occupation. Compliance-Beauftragte*r sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data protection is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-rechtsanwalts-und-notarfachangestellter",
    "toId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Insurance clerical work is a different occupation. Versicherungskaufmann/frau sits on this clerk. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a different occupation. A recycling-specific sustainability manager is not stored. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "de-cleanup2026-umweltmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental management is a different occupation. Leiter*in Umweltmanagement sits on this manager. Catalog level 4 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental engineering is neighboring recycling engineering. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring recycling process work. Verfahrensingenieur*in Recycling sits on this recycling engineer. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "de-cleanup2026-chemieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Chemical engineering is neighboring process work for material recovery. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy-efficiency management is a different occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingingenieur",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a different occupation. Same catalog level."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "http://data.europa.eu/esco/occupation/9358775a-3769-4327-bf25-6c0d9d69d192",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a travel agency is a different occupation. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Heading tourism is a different occupation. Leiter*in der Reiseveranstalter sits on this manager. Reiseleiter*in also sits here, and the guide record is the separate link. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "de-ausbildung-tourismuskaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Selling travel is neighboring tour operation. Reiseverkehrskaufmann/frau sits on this clerk. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Guiding travelers is neighboring tour operation. Catalog level 2 is not a demotion."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Producing events is a different occupation. Sporteventmanager*in is the sports record and is not this target. Catalog level 4 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hotel service is a different occupation. Catalog level 0 is not a demotion. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-reiseveranstalter",
    "toId": "de-cleanup2026-tourismusmarketingmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism marketing is a different occupation. Marketingmanager*in Touristik sits on this manager. The general marketing manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering is a different occupation. The automotive and logistics robotics technicians already change into this engineer. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Automation engineering is a different occupation. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Heading maintenance is a different occupation. Leiter*in Instandhaltung sits on this manager. Instandhaltungstechniker*in für Roboteranlagen sits on this technician. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial automation is neighboring robotics maintenance. Same catalog level. The automotive robotics technician is already sideways with this technician."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Embedded electronics is a different occupation. The software embedded-systems engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotiktechniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a different occupation. Vertriebsingenieur*in sits on this salesperson. The e-commerce sales record is a different occupation. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Designing ships is neighboring shipbuilding. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "de-cleanup2026-schiffbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Shipbuilding engineering is a different occupation. Schiffsarchitekt*in is the design link. Same catalog level. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal construction is neighboring shipyard metalwork. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Welding is neighboring shipyard metalwork. Marine-Schweißer*in sits on this welder. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial mechanics is neighboring shipyard fitting. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality management is a different occupation. This is the manufacturing quality manager. The economy quality manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    "toId": "de-ausbildung-fachkraft-hafenlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Port cargo handling is a different occupation. Hafenlogistiker*in sits on this specialist. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mechanical engineering is neighboring ship design. Konstruktionsingenieur*in Maschinenbau sits on this engineer. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Aerospace engineering is a different occupation. Same catalog level. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product design is a different occupation. Technische*r Produktdesigner*in is the apprenticeship and is not a second target. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Freight forwarding is neighboring shipping commerce. Speditionskaufmann/frau sits on this clerk. Catalog level 0 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running logistics is a different occupation. Leiter*in Logistik sits on this manager. Catalog level 5 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customs control is a different occupation. Zollagent*in sits on this officer. Catalog level 2 is not a demotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "toId": "de-cleanup2026-aussendienstmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Field sales is a different occupation. Handelsvertreter*in sits on this salesperson. Same catalog level."
  },
  {
    "fromId": "de-ausbildung-sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a sports facility is a different occupation. Manager*in für Sportstätten sits on this manager. Catalog level 5 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "de-ausbildung-sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sports therapy is neighboring sports work. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical physiotherapy is a different occupation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-sportfachmann",
    "toId": "de-cleanup2026-sporteventmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sports event management is a different occupation. The general event manager is the tour-operator link and is not a second target. Catalog level 4 is not a promotion."
  }
];

const rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks = memoize(function rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks() {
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

function generatedRechtRecyclingReiseRobotikSchiffMaklerSportRoleLinksFilter() {
  return {
    $or: rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks,
  generatedRechtRecyclingReiseRobotikSchiffMaklerSportRoleLinksFilter,
};
