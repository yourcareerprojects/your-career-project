/**
 * Reviewed links for migration advice, crisis helplines, construction,
 * tourism, and food sustainability, sustainability policy, news presenting,
 * and surface engineering.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No later post is stored in this review.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General social counseling is neighboring migration counseling. Berater*in für Krisenintervention sits on this adviser. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Youth information is neighboring migration counseling. Schulsozialarbeiter*in is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Education advice is neighboring migration counseling. The same title also sits on the vocational adviser. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Recruiting is a change from migration counseling. A recruiter for international skilled workers is not stored. Headhunter*in sits on this adviser. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Conflict mediation is a change from migration counseling. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-migrations-integrationsberater",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an NGO programme is a change from migration counseling. A public-sector project manager is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General social counseling is neighboring crisis-line work. The crisis-intervention social worker is already sideways. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/d6bffef4-f09a-4711-9ecb-92ec04353b21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Addiction counseling is neighboring crisis-line work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Emergency medical care is a change from a crisis helpline. An emergency psychologist is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical psychology is a change from a crisis helpline and needs a degree. A general psychologist is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Conflict mediation is a change from crisis-line work. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vocational guidance is a change from crisis-line work. Karrierecoach*in sits on this adviser. The business coach is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a construction site is a change from construction sustainability. Bauprojektmanager*in is excluded. Bauleiter*in also sits on the construction engineer. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainability management in the food industry is neighboring construction sustainability. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainability management in tourism is neighboring construction sustainability. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building-energy advice is neighboring construction sustainability. Energieberater*in für Gebäude sits on this adviser. The residential and municipal energy advisers are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building operation is neighboring construction sustainability. The cleaning and maintenance facility manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction engineering is neighboring construction sustainability. Another construction engineer is excluded. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from construction sustainability management. The general sustainability manager is already sideways. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-fassadenplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Facade design is a change from construction sustainability. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice and auditing is a change from construction sustainability. Umweltgutachter*in sits on this adviser. A DGNB or LEED auditor is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Urban planning is a change from construction sustainability. Flächenplaner*in is a different record and also carries this title. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a hotel is a change from tourism sustainability. Hoteldirektor*in sits on this manager. The destination manager is already sideways. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tourism management is neighboring tourism sustainability. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Event organisation is neighboring tourism sustainability. A green-events manager is not stored. Veranstaltungsmanager*in sits on this manager. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental education is a change from tourism sustainability management. A park ranger is not stored. Parkführer*in is excluded. Ökotourismus-Guide sits on this educator. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from tourism sustainability management. The general sustainability manager is already sideways. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-tourismusmarketingmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism marketing is a change from tourism sustainability. A sustainability-communications manager is not stored. Marketingmanager*in Touristik sits on this manager. The general marketing manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Development-cooperation programmes are a change from tourism sustainability. Projektmanager*in Entwicklungszusammenarbeit sits on this manager. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Transport planning is a change from tourism sustainability. The rail and cycling planners are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food quality systems are neighboring food sustainability. Leiter*in Qualitätsmanagement Lebensmittel sits on this manager. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainability management in tourism is neighboring food sustainability. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food science is neighboring food sustainability. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-food-tech-entwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food-technology development is neighboring food sustainability. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running the supply chain is a change from food sustainability management. Einkäufer*in is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from food sustainability management. The general sustainability manager is already sideways. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural science is a change from food sustainability management. The agricultural engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice and auditing is a change from food sustainability. Umweltgutachter*in sits on this adviser. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical nutrition is a change from food sustainability. Ernährungswissenschaftler*in sits on this dietitian. The prepared-meals nutrition adviser is excluded. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Municipal climate-action management is neighboring sustainability policy. Klimaschutzbeauftragte*r is a different record. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Public affairs and lobbying are neighboring sustainability policy. Berater*in für öffentliche Angelegenheiten is excluded. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Political science is a change from sustainability policy. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running an NGO programme is a change from sustainability policy. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Communication research is a change from sustainability policy. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Newsroom leadership is a change from presenting the news. Redaktionsleiter*in sits on this editor. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Reporting is neighboring news presenting. Reporter*in sits on this journalist. The specialist reporter records are excluded. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fact-checking is neighboring news presenting. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organisational communications is a change from presenting the news. Pressevertreter*in and Manager*in für Öffentlichkeitsarbeit sit on this manager. Leitung Öffentlichkeitsarbeit is excluded. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social-media management is a change from presenting the news. The content creator is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "toId": "http://data.europa.eu/esco/occupation/19db5ad1-ffbf-41a0-8746-d3878f0d5dbd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Media research is a change from presenting the news and needs a degree. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "de-cleanup2026-produktionsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a plant is a change from surface engineering. Fertigungsleiter*in sits on this production manager. The media production lead is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a quality system is a change from surface engineering. Leiter*in Qualitätsmanagement sits on this manager. The manufacturing quality manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring surface engineering. The pharmaceutical process technician and the metal-process apprenticeship are different records. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality engineering is neighboring surface engineering. The automotive quality engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cosmetic formulation is a change from surface engineering. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "de-cleanup2026-industrial-data-scientist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial data analysis is a change from surface engineering. The software data scientist is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle approval is a change from surface engineering. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a change from surface engineering. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/cb3432f8-bad7-4703-ba66-dc980a4ce4f7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Scrap-metal work is a change from surface engineering. The environmental technician is a separate link in this review. Both are catalog level 3."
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
  ];
}


const migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks = memoize(
  function migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks() {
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
        throw new Error(`Migration crisis sustainability policy news surface link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate migration crisis sustainability policy news surface link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedMigrationCrisisSustainabilityPolicyNewsSurfaceRoleLinksFilter() {
  return {
    $or: migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks,
  generatedMigrationCrisisSustainabilityPolicyNewsSurfaceRoleLinksFilter,
};
