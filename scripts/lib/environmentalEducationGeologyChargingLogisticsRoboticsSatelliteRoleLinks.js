/**
 * Reviewed links for environmental education, geology technology,
 * charging infrastructure, logistics automation, robotics, and satellites.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No later post is in this set.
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


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from environmental education. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental advice is neighboring environmental education. Umweltgutachter*in sits on this adviser. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Youth information is a change from environmental education into social work. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from environmental education. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Migration advice is a change from environmental education. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental geology is a change from geological sampling. Geologe*in already is a change of occupation from this technician. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "de-cleanup2026-hydrologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hydrology is neighboring earth and water field science. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Remote sensing is neighboring earth observation. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geothermal engineering is a change from geological sampling. Geothermie-Techniker*in sits on this engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Mining engineering is a change from geological sampling. A mining geotechnician sits on this technician. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/82e37849-30ec-4461-a40e-263d4c984f88",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Paleontology is a change from geological sampling. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Water protection is neighboring environmental fieldwork. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "de-ausbildung-vermessungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surveying is neighboring spatial fieldwork. The ESCO land surveyor is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "de-cleanup2026-umweltchemiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental chemistry is a change from geological sampling. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy-infrastructure engineering is a change from installing charging equipment. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Power electronics is a change from installing charging equipment. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial commissioning is a change from commissioning charging equipment. The installation engineer is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Substation engineering is neighboring electrical energy infrastructure. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/06bd6285-13ed-4ea7-90cc-e9638a0600a9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Battery production is a change from installing charging equipment. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building electrical installation is neighboring charging installation. The building-services planner is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "de-cleanup2026-energieinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy informatics is a change from installing charging equipment. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Smart-city consulting is a change from installing charging equipment. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Autonomous driving is a change from installing charging equipment. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building operations is a change from installing charging equipment. The cleaning-services facility manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Logistics robotics is neighboring warehouse automation. The automotive robotics technician is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital manufacturing is a change from warehouse automation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial commissioning is a change from warehouse automation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics leadership is a change from warehouse automation. Logistikleiter*in sits on this manager. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-cleanup2026-logistik-datenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics data analysis is a change from warehouse automation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sensor engineering is a change from warehouse automation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mechatronics is neighboring technical maintenance. The ESCO mechatronics assembler is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software integration is a change from warehouse automation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "de-cleanup2026-agrarrobotik-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural robotics is a change from warehouse automation. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drone operation is a change from warehouse automation. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-produktionsmechaniker-automobil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive production mechanics is neighboring robotics work in vehicle production. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Autonomous driving is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital manufacturing is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mechatronics is neighboring robotics maintenance. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial commissioning is a change from commissioning robot systems. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sensor engineering is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software integration is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainable manufacturing is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-validierungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Validation engineering is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-agrarrobotik-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural robotics is a change from industrial robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Digital manufacturing is a change from logistics robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-industrial-iot-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial IoT engineering is a change from logistics robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial commissioning is a change from logistics robotics. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics leadership is a change from logistics robotics. Logistikleiter*in sits on this manager. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sensor engineering is neighboring logistics-robotics work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mechatronics is neighboring logistics-robotics maintenance. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-logistik-datenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics data analysis is a change from logistics robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-agrarrobotik-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural robotics is a change from logistics robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Autonomous driving is a change from logistics robotics. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Remote sensing is neighboring satellite observation. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "de-cleanup2026-triebwerksingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Propulsion engineering is a change from satellite assembly and test. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "de-cleanup2026-avionikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Avionics is a change from satellite assembly and test. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Optical engineering is a change from satellite assembly and test. Photonics technician titles sit on this engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sensor engineering is neighboring satellite sensor work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software integration is a change from satellite assembly and test. Satellitenintegrationstechniker*in sits on this technician. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial commissioning is a change from satellite test and maintenance. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "de-cleanup2026-photonikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Photonics is a change from satellite assembly and test. Optikingenieur*in sits on this engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "de-cleanup2026-flugzeugwartungsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft maintenance engineering is neighboring aerospace maintenance. Catalog level 3 is not a promotion."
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
  ];
}

const environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks = memoize(
  function environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks() {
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
        throw new Error(`Environmental education geology charging logistics robotics satellite link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate environmental education geology charging logistics robotics satellite link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedEnvironmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinksFilter() {
  return {
    $or: environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks,
  generatedEnvironmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinksFilter,
};
