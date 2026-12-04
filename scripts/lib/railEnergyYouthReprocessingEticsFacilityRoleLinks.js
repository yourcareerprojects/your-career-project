/**
 * Reviewed links for railway operations, energy trading, energy informatics,
 * energy infrastructure, youth information, medical-device reprocessing,
 * facade insulation, and facility management.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Three later posts are youth-centre leadership, facade site leadership, and leading facility management.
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

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "de-ausbildung-eisenbahner-zugverkehrssteuerung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Real-time traffic control is neighboring railway operations management. Fahrdienstleiter*in sits on this apprenticeship. The English title of the apprenticeship is also rail traffic controller. Zugleiter*in and Stellwerksleiter*in sit on the operations manager. The switchperson already advances here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Goods logistics is neighboring operations work. Logistikleiter*in sits on this logistics manager. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Transport planning is a change from running railway operations. The rail transport planner is already sideways. Verkehrsplanungsingenieur*in sits on this planner. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Rail infrastructure engineering is a change from operations management. A project lead for infrastructure is not stored. Projektmanager*in für Eisenbahningenieurwesen sits on this rail systems engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality systems are a change from railway operations. A rail quality manager is not stored. This is the general quality manager. The manufacturing quality manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Key-account sales are a change from trading. An energy key-account manager is not stored. Großkundenbetreuer*in sits on this key-account manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Securities analysis is a change from energy trading. Energie-Marktanalist*in sits on the energy trader, so a market analyst is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising companies and municipalities is a change from trading. The domestic energy assessor and the building energy consultant are different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product strategy is a change from building energy software. A product manager for energy software is not stored. This is the IT product manager. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data platforms are neighboring energy informatics. The data analyst is already sideways. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data science is neighboring energy informatics. This is the software data scientist. The industrial data scientist is a different record. The data analyst is already sideways. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General software development is neighboring energy informatics. Softwareentwickler*in für Energiesysteme sits on the energy informatics specialist. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Security engineering is neighboring energy software. A critical-infrastructure security specialist is not stored. IT-Sicherheitsingenieur*in sits on this cybersecurity engineer. The IT security lead is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "de-cleanup2026-elektroingenieur-automatisierungstechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Control systems are neighboring energy software. A Leittechnik engineer is not stored. Steuerungsingenieur*in sits on this automation engineer. The PLC programmer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advice on energy use is a change from energy software. The domestic assessor and the building consultant are different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Connected devices outside energy are a change from energy informatics. The general software developer is a separate link in this review. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy trading is a change from energy software onto the market side. Energiewirtschaftler*in is not stored. Energie-Marktwirtschaftler*in sits on this energy trader. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Electrical energy systems are neighboring infrastructure engineering. Netzplanungsingenieur*in sits on this power engineer, and the energy grid engineer is already sideways, so a grid planner is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Substation engineering is a specialization inside grid infrastructure. An engineer for switchgear is not stored separately. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "de-cleanup2026-solarenergieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Solar engineering is neighboring energy infrastructure. A single renewable-energy engineer is not stored. Ingenieur*in für erneuerbare Energiesysteme also sits on the power engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "de-cleanup2026-windenergieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wind engineering is neighboring energy infrastructure. The wind project developer is project development, not this engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "de-cleanup2026-ingenieur-energiespeicher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Storage engineering is neighboring energy infrastructure. The suggestion named storage together with wind and solar. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction supervision outside energy is a change from energy infrastructure. A grid-expansion project lead is not stored. The solar project manager is renewable projects, not grid construction. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pedagogical social work is a change from youth information. The suggestion treats the degree as a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading a youth centre is a later post of youth information work. Mitarbeiter*in im Jugendzentrum sits on the information worker. The English alt youth centre director sits there too. Leitung Jugendzentrum is the stored manager."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Career guidance is neighboring youth information. An excluded integration adviser also carries Berufsberater*in. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "de-cleanup2026-streetworker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Outreach youth work is neighboring youth information. Mobile*r Jugendarbeiter*in sits on this street outreach worker. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Early-years education is a change from youth information. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social-media management is a change from advising young people. Social-Media-Verantwortliche*r sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Recruiting is a change from youth information. An apprenticeship recruiter is not stored. Headhunter*in sits on this recruitment consultant. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "toId": "de-cleanup2026-operationstechnischer-assistent",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Theatre assistance is a change from reprocessing devices. It is a different qualification. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality systems are a change from reprocessing. A medical-device quality manager is not stored. This is the general quality manager. The quality engineer and the manufacturing quality manager are different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "toId": "de-cleanup2026-medizinproduktberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Instruction for a manufacturer is a change from reprocessing. Medizinprodukteberater*in sits on this adviser. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Site leadership is a later post of facade installation. Vorarbeiter*in and Fachbauleiter*in Fassade are not stored. Bauleiter*in is the stored site lead. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building-energy advice is a change from installing insulation. Energieberater*in für Gebäude sits on this consultant. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insulation of pipes and plant is neighboring facade insulation. The insulation supervisor is the master of this trade and is not a second target. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "de-ausbildung-fassadenmonteur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Other facade systems are neighboring composite insulation. Fassadenbauer*in sits on this installer. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "http://data.europa.eu/esco/occupation/0cca32c2-9308-4927-adb2-14771ab787f0",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Measuring and costing construction is a change from site work. Kalkulator*in Bau is not stored. Mengenabrechner*in sits on this quantity surveyor. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "de-cleanup2026-bauphysiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building physics is a change from installation into technical assessment. A building-damage surveyor is not stored. Sachverständige*r für Bauphysik sits on this building physicist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "de-cleanup2026-leiter-facility-management",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading facility management for an organization is a later post of running building services. This is the cleaning-domain facility manager. The real-estate Facility Manager already advances to this lead. Facility-Leiter*in sits on this role as an alternate title."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "de-cleanup2026-immobilienverwalter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Property administration is neighboring facility operations. Property Manager*in is this role, so the sideways Immobilienverwalter*in suggestion is the same pair. The real-estate Facility Manager is already sideways. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "de-cleanup2026-techniker-gebaeudesystemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building-systems technology is neighboring facility operations. Technische*r Gebäudemanager*in sits on the real-estate Facility Manager, already sideways from this technician. Techniker*in für Gebäudeleittechnik sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "de-cleanup2026-objektleiter-gebaeudereinigung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cleaning operations are neighboring facility management. Leitung Gebäudereinigung und -wartung sits on this facility manager. Objektleiter*in Gebäudereinigung is the stored cleaning lead. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Purchasing is a change from running buildings. A facility-services buyer is not stored. The real-estate Facility Manager already changes into this purchaser. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organizational energy management is a change from running buildings. Energiewirtschaftsbeauftragte*r sits on this energy manager. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-immobilien",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building sustainability and ESG reporting are a change from facility operations. ESG-Manager*in im Gebäudesektor sits on this manager. The general sustainability manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction projects are a change from operating buildings. A construction project lead is not stored. The building contractor already changes into this facility manager. Both are catalog level 4."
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
  ];
}

const railEnergyYouthReprocessingEticsFacilityRoleLinks = memoize(
  function railEnergyYouthReprocessingEticsFacilityRoleLinks() {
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
        throw new Error(`Rail energy youth reprocessing facade facility link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate rail energy youth reprocessing facade facility link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedRailEnergyYouthReprocessingEticsFacilityRoleLinksFilter() {
  return {
    $or: railEnergyYouthReprocessingEticsFacilityRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  railEnergyYouthReprocessingEticsFacilityRoleLinks,
  generatedRailEnergyYouthReprocessingEticsFacilityRoleLinksFilter,
};
