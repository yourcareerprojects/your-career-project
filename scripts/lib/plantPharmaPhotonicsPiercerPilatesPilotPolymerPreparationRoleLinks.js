/**
 * Reviewed links for plant protection, pharmaceutical engineering,
 * photonics, piercing, pilates, air-force flying, polymer chemistry,
 * and scientific preparation.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Two later posts are flight instruction and research-group leadership.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Crop-production advice and agronomy are neighboring plant-protection advice. Pflanzenberater*in, Pflanzenproduktionsberater*in, and Agronom*in sit on this scientist. Agrarberater*in also sits on the policy adviser and the livestock adviser, different records. The crop-production engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant pathology is neighboring plant-protection advice. Plant pathologist sits on this biologist. A phytomedicine specialist is not stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food and agri-food sustainability is a change from plant-protection advice. An organic-farming adviser is not stored. Nachhaltigkeitsmanager*in Agrar- und Ernährungswirtschaft sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Official food control is a change from plant-protection advice. The food safety inspector is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a change from plant-protection advice. Umweltfachberater*in sits on this consultant. The environmental engineer and the environmental geologist are different records. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Nature conservation is a change from plant-protection advice. Naturschützer*in and Naturschutzbeauftragte*r sit on this scientist. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural-machinery sales is a change from plant-protection advice. Außendienstmitarbeiter*in für landwirtschaftliche Maschinen und Geräte sits on this sales representative. The agricultural-technology consultant is already sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pharmaceutical quality is a change from pharmaceutical engineering. A qualified person and a head of quality are not stored. Qualitätsmanager*in für Pharmazeutika sits on this specialist. Pharmaherstellungsingenieur*in sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring pharmaceutical engineering. Verfahrenstechniker*in Chemie sits on the chemical production operator, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "de-cleanup2026-validierungsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process validation is neighboring pharmaceutical engineering. Prozessvalidierungsingenieur*in sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Regulatory affairs is neighboring pharmaceutical product work. Leiter*in für regulatorische Angelegenheiten sits on this specialist. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bioengineering is neighboring pharmaceutical engineering. Biotechnologe*in im Bioengineering sits on this engineer. A general biotechnologist is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Medical-device engineering is a change from pharmaceutical engineering. Ingenieur*in für Medizintechnik sits on this biomedical engineer. Medizintechnikingenieur*in im Gesundheitswesen sits on the clinical engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food quality management is a change from pharmaceutical engineering. A cosmetics quality manager is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Management consulting is a change from pharmaceutical engineering. A life-sciences consultant is not stored. Management consultant sits on this analyst. Unternehmensberater*in also sits on the corporate lawyer and the public-funding adviser, different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Semiconductor development is neighboring photonics. Halbleiterentwicklungsingenieur*in sits on this microelectronics engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Physics is neighboring photonics. A laser physicist is not stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Imaging and laser-therapy devices are a change from photonics. Ingenieur*in für Medizintechnik sits on this biomedical engineer. The clinical engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Telecommunications engineering is a change from photonics. Telekommunikationsingenieur*in sits on this engineer. A fibre-optic installer is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Patent work is a change from photonics. Patentingenieur*in sits on this patent attorney. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "de-cleanup2026-solarenergieingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Photovoltaic development is a change from photonics. Ingenieur*in für Photovoltaiksysteme sits on this solar engineer. The photovoltaic technician is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-cleanup2026-permanent-make-up-artist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Permanent makeup is neighboring piercing. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-ausbildung-kosmetiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Beauty treatment is neighboring piercing. The ESCO aesthetician is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-ausbildung-gold-silberschmied",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Goldsmithing is neighboring body-jewelry work. Goldschmied*in sits on this smith. A jewelry designer is not stored. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Makeup is a change from piercing. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social-media management is a change from piercing. The content creator is a separate link in this review. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-cleanup2026-social-media-content-creator",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Content creation is a change from piercing. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Jewellery retail is a change from piercing. A jewellery or fashion product manager is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-piercer",
    "toId": "de-ausbildung-medizinischer-fachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical assistance is a change from piercing. A hygiene specialist is not stored. The environmental health inspector is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Personal training is neighboring pilates teaching. The combined pilates and personal-trainer title also sits on this teacher. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dance teaching is neighboring pilates teaching. Tanzlehrer*in also sits on the dance répétiteur, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Physiotherapy is a change from pilates teaching and needs vocational training. Osteopath*in also sits on this physiotherapist, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sport therapy is a change from pilates teaching. A back-school teacher is not stored. Sporttherapeut*in also sits on the personal trainer, a different record. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Health advice is a change from pilates teaching. A health coach and a prevention manager are not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "toId": "http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Osteopathy is a change from pilates teaching and needs vocational training. Osteopath*in also sits on the physiotherapist, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Flight instruction is a later post in military flying. A squadron-leader record is excluded. A staff officer is not stored. Leitung Flugbetrieb sits on the flight operations officer, stored here as a change of occupation. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "http://data.europa.eu/esco/occupation/1de91afd-9da2-47ab-a7e7-19bf931709a4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Special-forces operations are neighboring military flying. Luftwaffenoffizier*in sits on this officer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "de-cleanup2026-fluglotse",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Air traffic control is a change from military flying. The ESCO air traffic controller is excluded. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Aerospace engineering is a change from military flying. Luftfahrt-Ingenieur*in also sits on the aerodynamics engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Airline flight operations are a change from military flying. Manager*in Flugbetrieb and Leitung Flugbetrieb sit on this officer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Security advice is a change from military flying. A crisis manager is not stored. Sicherheitsmanager*in sits on this adviser. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading polymer and materials research is a later post in the same science. A materials-laboratory lead is not stored. The medical laboratory manager is a different record."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring polymer chemistry. Verfahrenstechniker*in Chemie sits on the chemical production operator, a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plastics processing is neighboring polymer chemistry. Kunststofftechniker*in sits on this technologist. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plastics engineering is neighboring polymer chemistry. Ingenieur*in für Kunststoffe sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surface engineering is neighboring polymer and materials work. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cosmetic formulation is a change from polymer chemistry. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "de-cleanup2026-formulierungsentwickler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pharmaceutical formulation is a change from polymer chemistry. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Circular-economy leadership is a change from polymer chemistry. A recycling sustainability manager is not stored. The circular-economy technologist is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Patent work is a change from polymer chemistry. Patentingenieur*in sits on this patent attorney. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a change from polymer chemistry. Vertriebsingenieur*in sits on this representative. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biology laboratory work is neighboring scientific preparation. A biological-technical assistant is not stored. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Chemistry laboratory work is neighboring scientific preparation. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geological sample work is neighboring scientific preparation. A paleontology technician is not stored. The palaeontologist is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "de-cleanup2026-museumspaedagoge",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Museum education is a change from scientific preparation. An exhibition technician is not stored. Ausstellungspräparator*in sits on the exhibition curator, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical laboratory work is a change from scientific preparation. Pathology technician titles sit on this technologist. The medical laboratory assistant is excluded. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Nature conservation is a change from scientific preparation. Naturschützer*in sits on this scientist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a change from scientific preparation. Umweltfachberater*in sits on this consultant. Catalog level 3 is not a promotion."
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
  ];
}

const plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks = memoize(
  function plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks() {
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
        throw new Error(`Plant pharma photonics piercer pilates pilot polymer preparation link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate plant pharma photonics piercer pilates pilot polymer preparation link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPlantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinksFilter() {
  return {
    $or: plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks,
  generatedPlantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinksFilter,
};
