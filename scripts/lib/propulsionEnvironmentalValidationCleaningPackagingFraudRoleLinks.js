/**
 * Reviewed links for propulsion engineering, environmental chemistry,
 * environmental geology, environmental health inspection, validation
 * engineering, vehicle cleaning, food packaging, and insurance fraud.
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


const LINKS = [
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "de-cleanup2026-raumfahrtsystemingenieur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Space-systems engineering is neighboring propulsion work. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "de-cleanup2026-flugzeugbauingenieur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aircraft design is neighboring propulsion work. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Flight testing is neighboring propulsion work. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "de-cleanup2026-flugzeugwartungsingenieur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aircraft maintenance engineering is neighboring propulsion work. The assembly inspector is excluded. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial commissioning is a change from aircraft and rocket propulsion. The installation engineer is excluded. Catalog level 4 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Geothermal engineering is a change from aircraft and rocket propulsion. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Vehicle type approval is a change from aircraft and rocket propulsion. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-triebwerksingenieur",
    toId: "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Power electronics is a change from aircraft and rocket propulsion. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "de-cleanup2026-polymerchemiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Polymer chemistry is neighboring laboratory chemistry. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Cosmetic chemistry is a change from environmental chemistry. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "de-cleanup2026-umweltberater",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental advice is neighboring environmental chemistry. Umweltgutachter*in sits on this adviser. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental engineering is neighboring environmental chemistry. Catalog level 4 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "de-cleanup2026-hydrologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Hydrology is neighboring environmental science. Catalog level 2 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental geology is neighboring environmental science. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "de-cleanup2026-lebensmittelwissenschaftler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food science is a change from environmental chemistry. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainability-program leadership is a change from environmental chemistry. Catalog level 4 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-umweltchemiker",
    toId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental health inspection is neighboring environmental chemistry. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Remote sensing is neighboring earth observation. Catalog level 2 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Geothermal engineering is neighboring subsurface work. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "de-cleanup2026-umweltberater",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental advice is neighboring environmental geology. Umweltgutachter*in sits on this adviser. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mining engineering is a change from environmental geology. The mine production manager is a different record and already sideways. The environmental mining engineer is excluded. Catalog level 5 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Water-conservation work is neighboring environmental geology. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    toId: "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Land-use planning is a change from environmental geology. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    toId: "de-cleanup2026-lebensmittelkontrolleur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Food inspection is neighboring public-health control. Catalog level 2 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    toId: "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Weights-and-measures inspection is neighboring official control. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    toId: "de-cleanup2026-umweltberater",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Environmental advice is neighboring environmental health inspection. Umweltgutachter*in sits on this adviser. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    toId: "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainability-program leadership is a change from environmental health inspection. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    toId: "de-cleanup2026-lebensmittelmikrobiologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food microbiology is a change from environmental health inspection. Catalog level 2 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Commissioning is neighboring qualification of technical systems. Catalog level 4 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality-service leadership is a change from validation engineering. The general quality manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Type approval is neighboring product qualification. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "de-cleanup2026-industrie-40-spezialist",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital manufacturing is a change from validation engineering. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "de-cleanup2026-sustainable-manufacturing-engineer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Sustainable manufacturing is neighboring manufacturing engineering. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Software integration is a change from manufacturing validation. Both are catalog level 3."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Production leadership is a change from validation engineering. The media production manager is a different record. Catalog level 5 is not a promotion."
  },
  {
    fromId: "de-cleanup2026-validierungsingenieur",
    toId: "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Regulatory affairs is a change from validation engineering. A medical-device-only manager is not stored. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-ausbildung-gebaeudereiniger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building cleaning is neighboring cleaning work. Catalog level 0 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-cleanup2026-fahrzeugaufbereiter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Vehicle detailing is neighboring vehicle cleaning. An auto-care title is not stored separately. Catalog level 0 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building operations is a change from vehicle cleaning. The real-estate facility manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-ausbildung-schaedlingsbekaempfer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Pest control is a change from vehicle cleaning and needs its own qualification. The ESCO pest-control worker is excluded. Catalog level 0 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-cleanup2026-objektleiter-gebaeudereinigung",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building-cleaning leadership is a change from vehicle cleaning. Building, industrial, and facade cleaners already advance to this lead. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Rustproofing is a change from vehicle cleaning. Catalog level 2 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Medical-device reprocessing is a change from vehicle cleaning. Catalog level 2 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Vehicle mechatronics is a change from vehicle cleaning. Fahrzeugtechniker*in is a different record that this apprenticeship already advances to. Catalog level 0 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse logistics is a change from vehicle cleaning. Catalog level 0 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-lebensmittelwissenschaftler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Food science is neighboring food packaging work. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Food quality management is neighboring food packaging work. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food-sustainability management is a change from packaging technology. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Packaging design is neighboring packaging work. Verpackungsdesigner*in sits on this designer. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-lebensmittelmikrobiologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food microbiology is a change from packaging technology. Catalog level 2 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-polymerchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Polymer chemistry is a change from food packaging technology. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    toId: "de-cleanup2026-sustainable-manufacturing-engineer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sustainable manufacturing is a change from food packaging technology. Both are catalog level 3."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Claims adjustment is neighboring insurance investigation. The claims assessor is a different record. Catalog level 3 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital forensics is a change from insurance-fraud investigation. Catalog level 3 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/4975c4cc-a89f-4ea8-82aa-501258dfb2f9",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Insurance underwriting is neighboring insurance risk work. A separate risk examiner is not stored. The mortgage and investment-banking underwriters are different records. Both are catalog level 2."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "de-cleanup2026-compliance-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Compliance leadership is a change from insurance-fraud investigation. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/01a83071-6533-4675-b2da-f0c6d02669f5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Claims leadership is a change from fraud investigation. Leitung der Schadenabteilung sits on this manager. A special-investigation lead is not stored. The claims adjuster already advances to this manager. Catalog level 5 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "General data analysis is a change from insurance-fraud investigation. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "de-cleanup2026-versicherungsmathematiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Actuarial work is a change from insurance-fraud investigation. Catalog level 3 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Financial auditing is a change from insurance-fraud investigation. Wirtschaftsprüfer*in on the business valuer is a different record. Catalog level 4 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fact-checking is a change from insurance-fraud investigation. Catalog level 3 is not a promotion."
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    toId: "de-cleanup2026-geldwaesche-spezialist",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Anti-money-laundering work is neighboring financial-crime investigation. Catalog level 3 is not a promotion."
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
  ];
}

const propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks = memoize(
  function propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks() {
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
        throw new Error(`Propulsion environmental validation cleaning packaging fraud link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate propulsion environmental validation cleaning packaging fraud link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPropulsionEnvironmentalValidationCleaningPackagingFraudRoleLinksFilter() {
  return {
    $or: propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks,
  generatedPropulsionEnvironmentalValidationCleaningPackagingFraudRoleLinksFilter,
};
