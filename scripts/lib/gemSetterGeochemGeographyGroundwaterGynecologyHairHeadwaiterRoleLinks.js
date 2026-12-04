/**
 * Reviewed links for gem cutting, gem setting, geochemistry, geography,
 * groundwater monitoring, gynecology, hair styling, and head waiters.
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

const LINKS = [
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Goldschmied and Silberschmied sit on this one metalworking trade. Making jewelry from precious metal is a different occupation from cutting stones. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Optical engineering is a different occupation. Photonikingenieur is not a second target. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-ausbildung-edelsteinfasser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Setting a cut stone is the neighboring step in jewelry making. The reverse suggestion is this same pair. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-ausbildung-graveur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Engraving metal, glass, and wood is a different occupation. The excluded engraving-machine operator is not a second target. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-ausbildung-steinmetz-und-steinbildhauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Steinmetz. Shaping building stone is a different occupation. The excluded stone engraver and the natural-stone mechanic are not second targets. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-ausbildung-feinoptiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Grinding and polishing lenses, prisms, and mirrors is neighboring precision work. Same catalog level.",
  },
  {
    fromId: "de-ausbildung-edelsteinschleifer",
    toId: "de-cleanup2026-geochemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Chemical study of rocks and minerals is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestions named Goldschmied and Silberschmied. Both sit on this one trade. Making precious-metal jewelry is a different occupation from setting stones. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record advises customers and sells jewelry. Edelsteinmontierer sits on it. Sales is a different occupation from setting stones. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "de-ausbildung-graveur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Engraving is a different occupation from setting stones. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "de-ausbildung-uhrmacher",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Watchmaking is a different occupation. The excluded clock-and-watch record is not a second target. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "de-ausbildung-zahntechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Dental laboratory work is a different occupation. The equine dental technician is excluded and is not a second target. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-edelsteinfasser",
    toId: "de-cleanup2026-fashion-merchandiser",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fashion assortment planning is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "This record locates and classifies mineral resources. Explorationsgeologe and Ressourcengeologe sit on it, so the deposit-exploration suggestion is this same neighbor. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Planning extraction is a different occupation from chemical analysis of earth materials. The mine manager and the mine production lead are not second targets. The suggestion called this a promotion. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "de-cleanup2026-umweltchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental sample chemistry is a different occupation. Chemiker is already sideways. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "de-cleanup2026-hydrologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Studying the water cycle, including groundwater, is neighboring earth science. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/82e37849-30ec-4461-a40e-263d4c984f88",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Studying ancient life in its geological setting is neighboring earth science. Same catalog level.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Geography of people and environments is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Geothermal energy systems are a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "de-cleanup2026-polymerchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Polymer materials chemistry is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-geochemiker",
    toId: "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Formulating cosmetics is a different occupation. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-stadtplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Planning cities and neighborhoods is a different occupation. Stadtplaner sits on Flächenplaner, so that land-use record is not a second target. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on digital urban development is a different occupation. The suggestion called this a promotion. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Satellite and airborne earth observation is neighboring geographic work. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-geoinformatiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion named GIS-Spezialist. That title sits on this geographic-information record. Neighboring geographic work. Same catalog level.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-radverkehrsplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Cycling-infrastructure planning is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-umweltwissenschaftler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental science of people and natural systems is neighboring work. Same catalog level.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-hydrologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Water in the landscape is neighboring physical geography. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainability policy is a different occupation. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    toId: "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Destination management is a different occupation. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "de-cleanup2026-hydrologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Scientific study of the water cycle is a different occupation from monitoring wells and samples. Grundwasserhydrolog sits on this hydrologist. The suggestion called this a promotion. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mineral-resource geology is a different occupation from groundwater monitoring. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "de-cleanup2026-umweltwissenschaftler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Broader environmental science is a different occupation from groundwater monitoring. The suggestion called this a promotion. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record installs rainwater and greywater systems. That is a different occupation from monitoring groundwater. The suggestion called this sideways. Catalog level 4. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "de-cleanup2026-umweltchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Laboratory chemistry of environmental samples is a different occupation. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Subsurface field investigation is neighboring technical work. Same catalog level.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental-health inspection is a different occupation. The suggestion called this sideways. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/534d18fe-eae4-4a02-af4d-f78e92faa5d5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Agricultural irrigation is a different occupation. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Geothermal energy systems are a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f",
    toId: "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Remote earth observation is a different occupation from well monitoring. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "de-cleanup2026-gynaekologe",
    toId: "http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Midwifery is a different profession in the same field of pregnancy and birth. Entbindungspflegekraft sits on this record. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Makeup for clients is neighboring styling. Theatre and special-effects makeup sit on this record, so the film makeup apprenticeship is not a second target. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "de-cleanup2026-barber",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Men's hair and beard work is neighboring hair styling. Friseur is already sideways with this barber. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "de-ausbildung-kosmetiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Skin treatments are neighboring beauty work. The excluded aesthetician record is not a second target. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "de-cleanup2026-wimpernstylist",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Lash treatments are neighboring beauty styling. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "de-cleanup2026-permanent-make-up-artist",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Pigmenting skin is a different occupation from styling hair. The suggestion called this sideways. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Formulating hair and skin products is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    toId: "de-cleanup2026-fashion-merchandiser",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fashion assortment planning is a different occupation. Catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "de-cleanup2026-hotelbetriebsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion named Hotelmanager. That title sits on this hotel operations lead. Running a lodging business is a different occupation from leading a dining room. The suggestion called this a promotion. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Wine service is neighboring restaurant service. The beer sommelier is excluded and is not a second target. Catalog level 2. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "de-ausbildung-hotelfachmann-frau",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Hotel service is a different occupation. The hotel-management clerk is not a second target. The suggestion called this sideways. Catalog level 0. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Producing events is a different occupation. Eventmanager is a second record for the same work and is not a second target. The suggestion called this sideways. Same catalog level. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Tourism management is a different occupation. The suggestion called this sideways. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Customer sales is a different occupation. Catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    toId: "de-cleanup2026-customer-success-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "This record looks after software customers on long-term contracts. That customer work is a different occupation. Same catalog level. It is not a promotion.",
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
    ...earlierSecurityFiberRoleLinks(),
  ];
}

const gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks = memoize(function gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks() {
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
      throw new Error(`Gem setter geochem link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate gem setter geochem link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedGemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinksFilter() {
  return {
    $or: gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks,
  generatedGemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinksFilter,
};
