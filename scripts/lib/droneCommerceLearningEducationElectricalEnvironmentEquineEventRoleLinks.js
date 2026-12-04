/**
 * Reviewed links for a drone engineer, an e-commerce clerk, an e-learning
 * developer, a school administrator, an electrical installer, an environmental
 * scientist, a horse-yard manager, and an event manager.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Schulleiter*in leads into Bildungsmanager*in. The reverse is not stored.
 * Werbetexter*in and Illustrator*in were removed from the e-learning developer.
 * Gymnasiallehrer*in and Realschullehrer*in lead into that developer, as the primary teacher does.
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

const LINKS = [
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "de-cleanup2026-avionikingenieur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aircraft electronics, navigation, and flight control are neighboring aerospace engineering. Fluggerätelektroniker is the apprenticeship and is a different record. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Flight test of aircraft and spacecraft is neighboring aerospace work. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Designing sensors is a different occupation from building unmanned aircraft. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Road-vehicle autonomy is a different occupation. Shared navigation and perception work does not make it the same job. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "de-cleanup2026-robotik-automatisierungstechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Installing and servicing industrial robots is a different occupation. Robotikingenieur and the manufacturing automation technician are other records. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "de-cleanup2026-ki-forschungswissenschaftler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "AI research is a different occupation from aircraft engineering. Ingenieur für künstliche Intelligenz is already sideways with this researcher and is not a second target. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Collecting earth-observation data with drones, aircraft, and satellites is a different occupation. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-drohneningenieur",
    toId: "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Urban consulting is a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Owning a retail business is a different occupation from employed online-shop work. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Account sales is a different occupation from shop operations. Key Account Manager sits on this record. The suggestion called this sideways. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "de-cleanup2026-fashion-merchandiser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Assortment and presentation in fashion is neighboring retail work. Merchandiser and Visual Merchandiser are the general retail records and are not second targets. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital marketing is a different occupation from shop operations. Marketingmanager is the general marketing lead and is not a second target. The suggestion called this sideways. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Product-portfolio responsibility is a different occupation. The fashion, IT, travel, and insurance product managers are other records. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "de-cleanup2026-logistik-datenanalyst",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Supply-chain analysis is a different occupation. Logistikanalyst is the planning analyst and is not a second target. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Texter. Texter in this catalog writes song lyrics. Werbetexter carries that title and writes advertising copy. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-e-commerce",
    toId: "de-cleanup2026-customer-success-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record supports customers of software and long-term contracts. That is a different occupation from online retail. Customer Experience Manager and Leiter Kundenbetreuung are other records. The suggestion called this sideways. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    toId: "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Teaching adults is neighboring education work. Dozent and Lehrer for adult education sit on this record. Lehrer für Weiterbildung is excluded. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-gymnasiallehrer",
    toId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building online courses is a different occupation from Gymnasium teaching. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-realschullehrer",
    toId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building online courses is a different occupation from Realschule teaching. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    toId: "de-cleanup2026-motion-designer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Animation and motion graphics are a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    toId: "de-cleanup2026-frontend-entwickler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Frontend software is a different occupation. Webentwickler sits on the e-learning developer, so a general web developer is not a second target. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    toId: "http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Communication research is a different occupation from building courses. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    toId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "One direction only: a school head can move into this school-administration role. The reverse, from the administrator to Schulleiter*in, is not stored. Leading a school is a different occupation. The suggestion called that reverse a promotion. Catalog level 5 to level 2.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building digital courses is a different occupation from school administration. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Career guidance is neighboring education support. Same catalog level.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Youth information is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Organising events is a different occupation from school administration. Eventmanager is a second record for the same work and is not a second target. The suggestion called this sideways. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "de-cleanup2026-migrations-integrationsberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Migration counselling is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    toId: "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Projektmanager. Projektleiter sits on Programmmanager. General project leadership is a different occupation. The IT and real-estate project managers are other records. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Installing electrical systems in buildings is neighboring electrical work. Elektroniker für Gebäudesystemintegration sits on this record. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Commissioning is the later stage of the same industrial installation work. Elektroingenieur sits on this record. The commissioning technician record is radiation protection and is not a second target. Catalog level 4.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Substation engineering is a different occupation in power systems. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "An electrical site manager is not stored. This record leads a construction site, which is a different occupation. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-ladeinfrastruktur-techniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Installing vehicle charging equipment is neighboring electrical installation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-photovoltaik-techniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion named Solarteur and PV-Monteur. Solartechniker carries Photovoltaikmonteur and is the same work, so it is not a second target. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-automatisierungstechniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial automation is neighboring installation work. The automation apprenticeship and the excluded duplicate are not second targets. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-facility-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running a building is a different occupation from electrical installation. The ESCO facility manager is a second record for the same work and is not a second target. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroanlagenmonteur",
    toId: "de-cleanup2026-sicherheitstechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Electronic security systems are a different occupation. Brandschutzingenieur and Brandschutzbeauftragter are the fire-safety records and are not second targets. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainability management is a different occupation from environmental research. The construction, food, tourism, and real-estate managers are branch records and are not second targets. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainability policy is a different occupation. Referent for sustainability policy sits on this record. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "de-cleanup2026-umweltberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Umweltgutachter and Umweltberater. Umweltgutachter sits on this adviser. Advice is a different occupation from research. Umweltingenieur also carries the adviser title and is not a second target. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "de-cleanup2026-umweltchemiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental chemistry is neighboring analysis. Umweltingenieur also carries this title and is not a second target. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Soil and groundwater geology is neighboring environmental science. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "de-cleanup2026-hydrologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The water cycle is neighboring environmental science. Wasserwirtschaftler is a different water record and is not a second target. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Inspection and enforcement are a different occupation from research. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental teaching is a different occupation from research. The agriculture vocational teacher is excluded. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "de-cleanup2026-foerster",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Forest management is a different occupation. Forstwirt is the forestry apprenticeship and is not a second target. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-umweltwissenschaftler",
    toId: "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Urban consulting is a different occupation from environmental research. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "http://data.europa.eu/esco/occupation/93dfef83-579c-4bef-b0ba-d41ee9cbda85",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "This record leads a zoo or aquarium. That is broader leadership of an animal facility. Catalog level 5.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record studies soil, crops, and agricultural production. That is a different occupation from running a yard. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Farriery is neighboring equine work. Schmied is the general smith and is not a second target. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "de-cleanup2026-tierzuchttechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running breeding programmes is a different occupation from running a yard. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Feed advice is neighboring animal work. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "de-cleanup2026-tierschutzbeauftragter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Animal-welfare responsibility inside an organisation is a different occupation from running a yard. Tierheimleiter also carries a welfare title and is not a second target. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Inspecting animal welfare is a different occupation from running a yard. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    toId: "de-cleanup2026-sporteventmanager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Veranstaltungsmanager for tournaments. Sporteventmanager organises competitions. Veranstaltungsmanager and Eventmanager are the general event records and are not second targets. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Projektmanager. Projektleiter sits on Programmmanager. General project leadership is a different occupation from producing events. The suggestion called this a promotion. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Event marketing is not stored. Marketingmanager is the marketing lead. Digital Marketing Manager is a different record and is not a second target. The suggestion called this a promotion. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "de-cleanup2026-kulturveranstaltungsmanager",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion named Kulturmanager. That role is the later post of this cultural-event manager. Cultural events are neighboring work. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Tourism management is a different occupation. Destination Manager is the later post of this manager and is not a second target. The suggestion called this sideways. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fundraising is a different occupation. A sponsoring manager is not stored. Fundraising-Assistent is the assistant and is not a second target. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Leiter Kommunikation and PR. Manager for Öffentlichkeitsarbeit sits on this communications lead. Communications management is a different occupation. Leiter Öffentlichkeitsarbeit is excluded. The suggestion called this sideways. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Event technology is a different occupation. Veranstaltungstechniker and Bühnentechniker sit on this apprenticeship. Catalog level 0. It is not a promotion.",
  },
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
  ];
}

const droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks = memoize(function droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks() {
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
      throw new Error(`Drone commerce learning link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate drone commerce learning link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedDroneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinksFilter() {
  return {
    $or: droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks,
  generatedDroneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinksFilter,
};
