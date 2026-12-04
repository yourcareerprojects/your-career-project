/**
 * Reviewed links for event security, fiber installation, food analysis, food
 * safety inspection, shoe making, forestry machines, freight forwarding, and
 * furnace and chimney building.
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

const LINKS = [
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "de-ausbildung-fachkraft-schutz-sicherheit",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The recognized security training already leads to this event role. General protection of people and property is neighboring security work. The suggestion called this a promotion. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Leading security teams, including at events, is the later post of event security. The suggestion named Sicherheitsmanager and Sicherheitsleiter together. Sicherheitsmanager sits on Personenschützer, so that record is not a second target. Catalog level 4.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running the whole event is a different occupation from keeping it safe. Eventmanager is a second record for the same work and is not a second target. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/31808988-fc0a-4bc3-9e47-27216d6759f5",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Close protection is neighboring security work. Same catalog level. Sicherheitsmanager is one of its alternate titles.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Event technology is a different occupation. Veranstaltungstechniker sits on this apprenticeship. The suggestion called this sideways. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Preventive fire safety is a different occupation. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "de-cleanup2026-rettungssanitaeter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Emergency medical care is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record is a social-work helpline for people in distress. That communication work is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "de-cleanup2026-facility-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical building operation is a different occupation. The facilities record in cleaning is not a second target. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3",
    toId: "http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Polizeivollzugsbeamt*in. Vollzugsbeamt*in sits on this police officer. Public policing is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-ausbildung-informationselektroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion named Elektroniker for information and telecommunications. This is that broader installation trade, and its apprenticeship already leads here. Neighboring telecom installation. The suggestion called this a promotion. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-cleanup2026-netzwerktechniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Installing and running computer networks is neighboring telecom work. The IT network technician covers devices and servers and is not a second target. The suggestion called this a promotion. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Planning fiber, mobile, and data networks is engineering, a different occupation from installation. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-ausbildung-elektroanlagenmonteur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial electrical installation is a different trade. The suggestion called this sideways. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-cleanup2026-ladeinfrastruktur-techniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "EV charging installation is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-cleanup2026-satellitentechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Satellite assembly and test is a different occupation. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-cleanup2026-photovoltaik-techniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Solarteur and PV-Monteur. Photovoltaic installation is a different occupation. Solartechniker carries Photovoltaiktechniker and is not a second target. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Fachinformatiker for system integration. That specialization is not its own record. Software and IT systems are a different occupation. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec",
    toId: "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Urban digital strategy is a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-lebensmittelwissenschaftler",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Food research is the later scientific post of routine food analysis. The inspector also carries this title as an alternate. This research record is the one used. Catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-food-tech-entwickler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technology development for food production mixes engineering and software. That is a different occupation. Packaging carries Food-Tech alternate titles and stays a separate step. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Running the food quality system is the later post of laboratory food analysis. The general quality manager is a different record and is not a second target. Catalog level 4.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-lebensmittelmikrobiologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Food microbiology is the neighboring laboratory specialty. Same catalog level.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Food-safety inspection is neighboring food-safety work. The reverse suggestion is this same pair. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-ausbildung-chemielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical laboratory analysis is neighboring laboratory work in other industries. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-umweltchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental sample chemistry is a different occupation. Lebensmittelchemiker is already sideways. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food and beverage packaging is a different occupation from laboratory analysis. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Ernährungsberater is not stored. This record turns nutrition into advice for people. Counseling is a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    toId: "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food sustainability strategy is a different occupation. The general sustainability manager and the other industry records are not second targets. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "de-cleanup2026-lebensmittelwissenschaftler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food research is a different occupation from food-safety inspection. The analyst already advances to this scientist. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Company quality systems are a different side from inspection. Lebensmittelsicherheitsmanager is already the later post. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "de-cleanup2026-lebensmittelmikrobiologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food microbiology is laboratory work, a different occupation from inspection. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental health inspection is neighboring control work. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Animal-welfare investigation is a different occupation. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Legal metrology is a different occupation. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "de-cleanup2026-pflanzenschutzberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Plant-protection advice is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    toId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Insurance fraud investigation is a different occupation. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "de-ausbildung-orthopaedieschuhmacher",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Medical footwear is a different occupation. Maßschuhmacher is already the later bespoke post. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Leather saddlery is neighboring leather work. Lederwarenmacher sits on this record, so a bag maker is not a second target. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "de-ausbildung-massschneider",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Made-to-measure clothing is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "de-cleanup2026-fashion-merchandiser",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fashion assortment planning is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "http://data.europa.eu/esco/occupation/cf9b6da9-3a59-4780-bec9-500b148b8878",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Foot healthcare is a different occupation. The pedicurist is not a second target. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-schuhfertiger",
    toId: "http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "General product-development engineering is a different occupation. The drafter carries this title and is not a second target. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "de-cleanup2026-foerster",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Forest administration is a different occupation from running harvest machines. Forstbetriebsleiter sits on this record. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "de-ausbildung-baugeraetefuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion named Baumaschinenführer. That title sits on this construction-equipment operator. Operating construction machines is neighboring machine work. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Repairing agricultural and construction machines is a different occupation from operating them. The construction-machinery record carries this title and is not a second target. The suggestion called this sideways. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Lumber grading is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "de-cleanup2026-agrarrobotik-spezialist",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Agricultural robots are a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record installs rainwater and greywater systems. Water-system installation is a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    toId: "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental education is a different occupation. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Chain-wide procurement and distribution is a different post from freight forwarding. Logistikmanager is already the later post and carries Supply-Chain-Logistikmanager. The suggestion called this a promotion. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Railway operations are a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "de-cleanup2026-logistik-datenanalyst",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Logistics and supply-chain data analysis is a different occupation from dispatch. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "de-cleanup2026-transport-datenanalyst",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Traffic and fleet data analysis is a different occupation. The logistics-data record is the supply-chain analyst and is not this target. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Flight operations support is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record trades commodities such as metals, energy, and agricultural goods. Trading is a different occupation from forwarding. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    toId: "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Customer sales is a different occupation. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-ausbildung-schornsteinfeger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chimney sweeping, inspection, and advice are neighboring work on the same heating systems. The master sweep is the later post of the sweep and is not a second target. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fire-protection engineering is a different occupation. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Energieberater. Building-energy advice is the record used. The domestic assessor and the company adviser are not second targets. Advice is a different occupation. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Site coordination is a different occupation. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-ausbildung-ofen-und-luftheizungsbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Stoves, fireplaces, and warm-air heating are neighboring heating crafts. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-ausbildung-anlagenmechaniker-shk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Sanitary, heating, and air-conditioning installation is neighboring building-services work. The master plumber is not a second target. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-ausbildung-maurer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Masonry is neighboring construction work. The excluded ESCO bricklayer and the master mason are not second targets. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-cleanup2026-fachkraft-wdvs",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "External insulation systems are a different trade. The suggestion called this sideways. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Geothermal heating systems are a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-feuerungs-schornsteinbauer",
    toId: "de-cleanup2026-facility-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical building operation is a different occupation. The facilities record in cleaning is not a second target. Catalog level 4. It is not a promotion.",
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
    ...earlierDroneCommerceRoleLinks(),
  ];
}

const securityFiberFoodShoeForestForwardingChimneyRoleLinks = memoize(function securityFiberFoodShoeForestForwardingChimneyRoleLinks() {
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
      throw new Error(`Security fiber food link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate security fiber food link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedSecurityFiberFoodShoeForestForwardingChimneyRoleLinksFilter() {
  return {
    $or: securityFiberFoodShoeForestForwardingChimneyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  securityFiberFoodShoeForestForwardingChimneyRoleLinks,
  generatedSecurityFiberFoodShoeForestForwardingChimneyRoleLinksFilter,
};
