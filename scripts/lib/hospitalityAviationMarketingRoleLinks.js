/**
 * Reviewed links for accommodation management, acoustics, advertising,
 * aerodynamics, air cargo, air quality, aircraft dispatch, and baggage handling.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Learning and development was removed from this review.
 * Akustikingenieur with Aerodynamik-Ingenieur is stored once.
 * The air-cargo coordinator with Flugzeugdisponent is stored once.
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

const LINKS = [
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Developing tourism products and destinations is a change from running one accommodation. The suggestion called this a promotion. Tourismusmanager already advances to Destination Manager, so that title is not a second target. Both are catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Pricing and occupancy are neighboring commercial work in hospitality. Yield Manager sits on this revenue manager. The manager already changes into Hotelbetriebsleiter. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "de-cleanup2026-eventmanager",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Organising events is neighboring guest and supplier work. Veranstaltungsmanager sits on Eventmanager. The ESCO Veranstaltungsmanager is the same occupation and is not a second target. This event manager already changes into Hotelbetriebsleiter. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running a restaurant is neighboring hospitality leadership. Restaurantleiter for food and drink sits on Restaurantmanager. The level-1 Restaurantleiter is excluded. Food-&-Beverage-Manager leads hotel food service and is not a second target. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "de-cleanup2026-immobilienverwalter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Administering leases and tenants is a change from running a hotel. The suggestion called this sideways. Immobilienverwalter already advances to Immobilienmanager, so the manager is not a second target. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    toId: "de-cleanup2026-facility-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running building services and contractors is a change from guest operations. This is the real-estate Facility Manager. Gebäudebetriebsmanager sits here. The cleaning-domain Facility Manager is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    toId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aerodynamics uses neighboring measurement and simulation. The same pair was also suggested from Aerodynamik-Ingenieur and is stored once. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    toId: "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Studio and live sound is the audio application of this physics. Toningenieur and Audio-Ingenieur sit on Aufnahme-Techniker. Soundkünstler is the sound designer and is not a second target. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    toId: "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Noise and environmental effects are neighboring engineering. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    toId: "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Product quality and standards are a change from acoustical engineering. This is the general quality engineer. The automotive quality engineer is a different record. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    toId: "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Research physics is a change from applied acoustics. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Heading marketing is the later post of advertising leadership. This record is the chief marketing officer. Marketingmanager, Brandmanager, Digital Marketing Manager, and Kommunikationsmanager already advance here. Both are catalog level 5. It is one later post, not the only path.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Creative direction is neighboring campaign leadership. Werbedirektor also sits on Kreativdirektor and on Werbeleiter. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Brand leadership is neighboring campaign work. Markenmanager is this record. It already advances to Leiter Marketing. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Online channels are neighboring marketing leadership. This manager already advances to Leiter Marketing. Performance Marketing Manager carries Online-Marketing-Manager and is not a second target. Both are catalog level 5.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Corporate communication is neighboring advertising. Manager für Öffentlichkeitsarbeit sits here. The separate Leitung Öffentlichkeitsarbeit is excluded. This manager already advances to Leiter Marketing. Both are catalog level 5.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Owning a product portfolio is a change from running campaigns. The suggestion called this sideways. This is the general product manager. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Market research is a change into analysis. Marktforscher sits on Marktforschungsanalyst. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    toId: "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sales leadership is a change from advertising. Vertriebsleiter and Sales Director sit on Sales Manager. Both are catalog level 5. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    toId: "de-cleanup2026-flugzeugbauingenieur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aircraft structures are the neighboring whole aircraft, beside the aerodynamic discipline. Luft- und Raumfahrtingenieur is already sideways and is not this record. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    toId: "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Flight testing is neighboring development work. CFD-Ingenieur sits on Flugtestingenieur and is not a separate flow-simulation role. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    toId: "de-cleanup2026-fahrzeugentwickler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Vehicle development is aerodynamics in the automobile industry. A Fahrzeugingenieur record is not stored. Automobildesigner carries that title and is the designer, so it is not this target. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    toId: "de-cleanup2026-windenergieingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Wind-turbine engineering is a change into the energy industry. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    toId: "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Data modelling is a change from aerodynamic design. A general simulation expert is not stored. The industrial digital-twin engineer is a different occupation. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading the whole supply chain is a change from coordinating air cargo. The suggestion called this a promotion. Logistikmanager is already the later post of this supply-chain manager. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Airline dispatch is neighboring air-cargo coordination. The same pair was also suggested from Flugzeugdisponent and is stored once. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Dispatching freight on other modes is neighboring coordination. Speditionsdisponent is not stored. Frachtdisponent sits on Transportdisponent. Luftfrachtdisponent also sits there and is not a second air-cargo record. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Working as a customs officer is a change from coordinating airline cargo. The suggestion called this sideways. A customs clerk in a freight company is not stored. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "de-cleanup2026-logistikplaner",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Planning the flow of goods is neighboring coordination. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Buying goods is a change from coordinating shipments. Beschaffer sits on Einkäufer. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "Engineering the measures is a later post in the same environmental field. The catalog ranks the environmental engineer higher. Umweltberater is a separate consulting role. It is not the only path.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "de-cleanup2026-umweltberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising organisations is a change from measuring air quality. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "de-cleanup2026-umweltwissenschaftler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Broader environmental research is neighboring analysis. Umweltwissenschaftler also sits on the environmental engineer, which is a different record. Both are catalog level 3.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Weather and climate use the same atmospheric measurements. Meteorologe and climate-research titles sit on Klimatologe, so the meteorologist suggestion is this same pair. Luftfahrtmeteorologe is excluded. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "de-cleanup2026-immissionsschutzbeauftragter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plant immission control is neighboring air-pollution work. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Laboratory analysis of substances is neighboring measurement work. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Corporate sustainability is a change from air-quality analysis. This is the general sustainability manager. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    toId: "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Business data analysis is a change of method and setting. Umweltdatenanalyst is already sideways with this analyst and is not a second target. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    toId: "de-cleanup2026-airport-operations-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running the airport is a change from dispatching flights for an airline. The suggestion called this a promotion. Flughafenbetriebsleiter sits on Airport Operations Manager. Flughafenbetriebsmitarbeiter also carries a leadership title and is not this lead. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    toId: "de-cleanup2026-logistikplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Planning logistics outside aviation is a change from dispatching flights. The air-cargo coordinator is sideways with this planner, which is a different pair. Both are catalog level 3. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Coordinating air cargo is a change from handling baggage. The suggestion called this a promotion. Flughafenbetriebsmitarbeiter already changes into this coordinator. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "http://data.europa.eu/esco/occupation/933d02c0-3dfa-418f-9c2d-470b525cc42c",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Passenger and baggage screening is neighboring airport work. Gepäckprüfer sits on Luftsicherheitskontrollkraft. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "de-ausbildung-fachlagerist",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Warehouse handling is the same loading work outside the airport. Catalog level 0 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Driving loading vehicles is neighboring handling work. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "de-ausbildung-fluggeraetmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Aircraft maintenance is a change into a technical trade. The catalog ranks the mechanic as an apprenticeship. It is not a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    toId: "http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Onboard service is a change from ramp handling. Catalog level 2 is not a promotion.",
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
  ];
}


const hospitalityAviationMarketingRoleLinks = memoize(function hospitalityAviationMarketingRoleLinks() {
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
      throw new Error(`Hospitality aviation marketing link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate hospitality aviation marketing link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedHospitalityAviationMarketingRoleLinksFilter() {
  return {
    $or: hospitalityAviationMarketingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  hospitalityAviationMarketingRoleLinks,
  generatedHospitalityAviationMarketingRoleLinksFilter,
};
