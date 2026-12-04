/**
 * Reviewed links for plumbing, demolition, community development, furniture
 * restoration, mobility, museums, network engineering, and police training.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No new advancement: each reviewed role already has its later post stored,
 * or the suggested later title sits on that role.
 * The police-trainer link to Erwachsenenbildner*in was removed on review.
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

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising a whole site is a change from leading plumbing. A building-services site lead is not stored. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0",
    "toId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building-services planning is neighboring plumbing work. Planungsingenieur*in Gebäudetechnik sits here. Fachplaner*in Gebäudetechnik also sits on the construction building-services planner, which is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on building energy is a change from leading plumbing. Energieberater*in für Gebäude sits here. Energieberater*in also sits on the domestic energy assessor, which is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling technical products is a change from leading plumbing. A building-services sales consultant is not stored. Technische*r Vertriebsberater*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "toId": "de-cleanup2026-bauleiter-tiefbau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising civil works is a change from leading demolition. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "toId": "http://data.europa.eu/esco/occupation/0cca32c2-9308-4927-adb2-14771ab787f0",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction costing is a change from leading demolition. Kostenberater*in für Bau sits here. A construction calculator is not stored separately. The manufacturing cost calculator is excluded. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "toId": "http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shotfiring is neighboring demolition work. The explosives engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Occupational safety is a change from leading demolition. A construction safety and health coordinator is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Training leadership is a change from leading demolition. A construction trainer is not stored. This is the training lead. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Municipal social planning is neighboring community work. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "toId": "de-cleanup2026-streetworker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Street outreach is neighboring community work. Mobile*r Jugendarbeiter*in sits here. The youth-work lead is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "toId": "http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Volunteer coordination is neighboring community work. Koordinator*in für Freiwilligenengagement sits here. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Urban-development work is a change from community development. An urban-development officer is not stored. Stadtentwicklungsplaner*in sits here. Leiter*in für Stadtentwicklung sits on an excluded economic-development coordinator. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a nonprofit programme is a change from community development. Programmleiter*in einer gemeinnützigen Organisation sits here. The fundraising manager is a different record and is not a second target. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "toId": "http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The joinery master is neighboring furniture-craft work. The carpenter already advances to both. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "toId": "de-cleanup2026-denkmalpfleger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Heritage conservation is a change from restoring furniture. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "toId": "de-ausbildung-vergolder",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gilding is neighboring surface-restoration work. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "toId": "http://data.europa.eu/esco/occupation/bc4d1659-6860-488e-bc13-e87eb0e36f67",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Furniture design is a change from restoring furniture. The economy furniture designer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsmanager",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Smart-city advice is a change from mobility management. The suggestion called this a promotion. Smart City Planer*in sits on the land planner and on an excluded mobility-services manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsmanager",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics leadership is a change from mobility management. Logistikleiter*in sits here. The suggestion called this a promotion. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsmanager",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Transport planning is neighboring mobility work. Verkehrsplaner*in für Straßen sits on the transport engineer, which is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsmanager",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain management is a change from mobility management. The suggestion called this sideways. Supply-Chain-Logistikmanager*in sits on the logistics manager, which is a different record. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsmanager",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from mobility management. Nachhaltigkeitsmanager*in Mobilität sits on this mobility manager, so that is not a second step. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "toId": "de-cleanup2026-stiftungsvorstand",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Foundation leadership is a change from directing a museum. The suggestion called this a promotion. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural policy is a change from directing a museum. Leitung Kulturpolitik sits here. A cultural-affairs director is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural funding is a change from directing a museum. Leitung Fundraising sits here. The fundraising manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-netzwerkingenieur",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT project leadership is a change from network engineering. IT-Projektleiter*in sits here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-netzwerkingenieur",
    "toId": "http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT security leadership is a change from network engineering. CISO sits here. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-netzwerkingenieur",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Security engineering is neighboring network work. The embedded-systems security engineer is excluded. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-netzwerkingenieur",
    "toId": "http://data.europa.eu/esco/occupation/349ee6f6-c295-4c38-9b98-48765b55280e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cloud engineering is neighboring network work. Cloud solution engineer sits here, so that suggestion is not a second step. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-netzwerkingenieur",
    "toId": "http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "DevOps engineering is neighboring network work. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6b304370-0112-4881-a1bd-27d8df645d00",
    "toId": "http://data.europa.eu/esco/occupation/31808988-fc0a-4bc3-9e47-27216d6759f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Close protection is a change from training police officers. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6b304370-0112-4881-a1bd-27d8df645d00",
    "toId": "http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fire-service instruction is neighboring emergency-services training. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6b304370-0112-4881-a1bd-27d8df645d00",
    "toId": "http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate security management is a change from police training. Catalog level 5 is not a promotion."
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
  ];
}

const plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks = memoize(
  function plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks() {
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
        throw new Error(`plumbing demolition community furniture mobility museum network police link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate plumbing demolition community furniture mobility museum network police link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPlumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinksFilter() {
  return {
    $or: plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks,
  generatedPlumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinksFilter,
};
