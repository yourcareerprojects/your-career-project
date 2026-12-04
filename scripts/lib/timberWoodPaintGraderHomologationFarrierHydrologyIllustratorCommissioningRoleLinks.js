/**
 * Reviewed links for timber engineering, wood painting, timber grading,
 * vehicle homologation, farriery, hydrology, illustration, and plant commissioning.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Two later posts are research-group leadership and creative direction.
 * The commissioning technician continues sideways into the engineer, plant service,
 * and automation, and changes into technical sales, PLC programming, and workplace safety.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "de-ausbildung-zimmerer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Carpentry is neighboring timber engineering. This is the timber-construction apprenticeship. The carpenter record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Civil engineering is neighboring timber engineering. Bauingenieur*in für Holzbau sits on this timber engineer. Another civil-engineer record is excluded. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "de-cleanup2026-statiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Structural engineering is neighboring timber engineering. Tragwerksplaner*in sits on this structural engineer. Tragwerksplaner*in für Holzbau sits on the timber engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Architectural design is neighboring timber engineering. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "de-cleanup2026-bauphysiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building physics is a change from timber engineering. Heat, sound, and fire protection sit with this physicist. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building-energy advice is a change from timber engineering. Energieberater*in für Gebäude sits on this consultant. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Furniture restoration is neighboring wood painting. A craft restorer is this furniture restorer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "de-ausbildung-tischler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Joinery is neighboring wood painting. This is the cabinet-maker apprenticeship. The cabinet-maker record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "de-ausbildung-holzbildhauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wood carving is neighboring wood painting. This is the wood-sculptor apprenticeship. The woodcarver record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "de-ausbildung-vergolder",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gilding is neighboring decorative wood painting. This is the gilder apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "http://data.europa.eu/esco/occupation/bc4d1659-6860-488e-bc13-e87eb0e36f67",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Furniture design is a change from painting wood. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-cleanup2026-forst-und-holzingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wood science is neighboring timber grading. Holzwirt*in is not stored. Ingenieur*in für Forst- und Holzwirtschaft sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-ausbildung-holzmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wood machining is neighboring timber grading. This is the wood-technician apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Timber trading is neighboring timber grading. A timber buyer is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-ausbildung-zimmerer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Using graded timber in construction is neighboring timber grading. This is the timber-construction apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality engineering in other industries is a change from timber grading. A general industrial inspector is not stored. This is the quality engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-cleanup2026-foerster",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Forest management is a change from grading processed timber. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing against standards is a change from timber grading. A standards auditor is not stored separately. This is the general quality manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Materials testing is a change from timber grading. This is the materials-testing apprenticeship. The materials-tester record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "toId": "de-cleanup2026-fahrzeugentwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle development is neighboring vehicle homologation. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "toId": "de-cleanup2026-pruefingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle inspection is neighboring vehicle homologation. Prüfingenieur*in Kfz sits on this inspection engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle assessment is neighboring vehicle homologation. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs in healthcare is a change from vehicle homologation. A medical-device regulatory manager is not stored separately. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    "toId": "de-ausbildung-pferdewirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Horse management is neighboring farriery. This is the equine-specialist apprenticeship. The horse groomer is already sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    "toId": "de-ausbildung-orthopaedieschuhmacher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Orthopedic shoemaking is neighboring farriery. This is the orthopedic-shoemaker apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal care is neighboring farriery. This is the animal-caretaker apprenticeship. The riding instructor is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural machinery is a change from farriery. Landmaschinenmechaniker*in sits on this mechatronics apprenticeship. The agricultural-machinery technician record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a later post of hydrological research. Hydrological Researcher sits on this hydrologist. A hydrological-service lead is not stored."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Water-resources engineering is neighboring hydrology. Flood-defence titles sit on this engineer. The water-resources specialist is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hydrogeology is neighboring hydrology. Hydrogeologe*in sits on this environmental geologist. Groundwater Hydrologist sits on the hydrologist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental assessment is neighboring hydrology. Umweltgutachter*in sits on this consultant. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "de-cleanup2026-geoinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geoinformatics is a change from hydrology. Spatial analysis of earth-observation data is this specialist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a later post of illustration. Art Director sits on this creative director. The artistic director that also carries those titles is excluded."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Graphic design is neighboring illustration. The media-design apprenticeship is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interface design is a change from illustration. UX-Designer*in also sits on the web designer, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial automation is neighboring plant commissioning. Another automation engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant service is neighboring commissioning. Technische*r Servicetechniker*in für Produktionsanlagen sits on this technician. A service engineer is not stored separately. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring plant commissioning. Verfahrensingenieur*in also carries Prozessingenieur*in and is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality engineering is neighboring commissioning and acceptance. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a change from plant commissioning. Vertriebsingenieur*in sits on this sales representative. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Occupational and plant safety is a change from commissioning. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commissioning engineering is the same plant start-up work. Inbetriebnahmeingenieur*in is the separate engineering record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "de-cleanup2026-instandhaltungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant service after handover is neighboring commissioning. Technische*r Servicetechniker*in für Produktionsanlagen sits on this technician. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "de-cleanup2026-automatisierungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Controls, sensors, and drives on the same plants are neighboring commissioning. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a change from plant commissioning. Vertriebsingenieur*in sits on this sales representative. Same catalog level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "de-cleanup2026-sps-programmierer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Writing control logic is a change from testing it on site. Automatisierungsingenieur*in also carries SPS-Programmierer*in and is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Statutory workplace safety is a change from checking safety functions at handover. Sicherheitsingenieur*in is the separate engineering record. Catalog level 3 is not a promotion."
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
  ];
}

const timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks = memoize(
  function timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks() {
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
        throw new Error(`Timber wood paint grader homologation farrier hydrology illustrator commissioning link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate timber wood paint grader homologation farrier hydrology illustrator commissioning link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedTimberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinksFilter() {
  return {
    $or: timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks,
  generatedTimberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinksFilter,
  earlierTimberWoodRoleLinks: earlierRoleLinks,
};
