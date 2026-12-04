/**
 * Reviewed links for enterprise architecture, building-services planning,
 * vehicle maintenance, fashion product management, fire-service leadership,
 * fishing, airport leadership, and flight instruction.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Two advancements are new later posts. The other reviewed roles already
 * have their later post stored, or the suggested later title sits on that role.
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

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading the technology function is the later post of enterprise architecture. IT director and Chief Technology Officer sit here. Head of IT is not stored separately. Leitung IT-Betrieb already advances here."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "http://data.europa.eu/esco/occupation/2fb96c6c-8d0b-4ef0-b1ee-3e493305e4eb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cloud architecture is a neighboring architecture specialization. The suggestion called this a specialization. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "IT security architecture is a neighboring specialization. Sicherheitsarchitekt*in IT sits here. ICT-Sicherheitsarchitekt*in sits on Cyber-Incident-Responder*in, which is not a second target. The suggestion called this a specialization. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "IT consulting is neighboring work. An IT strategy consultant is not stored. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading digital transformation is a change from enterprise architecture. Leiter*in der digitalen Transformation sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Software architecture is neighboring architecture work. Anwendungsarchitekt*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Advising on building energy is a neighboring specialization. Energieberater*in für Gebäude sits here. Energieberater*in für Wohngebäude already advances here and is not a second target. Both are catalog level 3. The suggestion called this a specialization."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy-efficiency management is a neighboring specialization. Energiemanagementbeauftragte*r sits here. Energiemanager*in already advances here. The suggestion called this a specialization. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-bim-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Coordinating building-information models is a change from designing building services. BIM-Koordinator*in sits here. The suggestion called this a specialization. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-immobilien",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on building sustainability is a change from designing building services. Nachhaltigkeitsberater*in Immobilien and Building Sustainability Manager sit here. Nachhaltigkeitsberater*in Bau is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running building operations is a change from designing building services. Technische*r Gebäudemanager*in sits here. The ESCO facilities manager is a different record. This manager already advances to Leiter*in Facility Management. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling technical products is a change from designing building services. Technische*r Vertriebsberater*in sits here. A building-services sales consultant is not stored. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "toId": "http://data.europa.eu/esco/occupation/1663e9d9-857b-4efa-9ab6-886c7fc763f6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading after-sales is a later post in automotive service. Techniker*in für After-Sales-Service already advances here. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "toId": "http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Leading a repair workshop is neighboring vehicle-service leadership. Kraftfahrzeugmechatroniker*in already advances to this garage manager. Automobile repair shop manager also sits on the maintenance lead. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing a fleet is a change from supervising vehicle maintenance. Fuhrparkleiter*in sits here. Fleet maintenance manager sits on this maintenance lead. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality management is a change from supervising vehicle maintenance. An automotive quality manager is not stored. The manufacturing quality-services manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Category management is neighboring commercial work. A fashion category manager is not stored. Produktkategoriemanager*in sits here. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Brand management is neighboring commercial work. A fashion brand manager is not stored. This brand manager is already sideways from Produktmanager*in. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "de-cleanup2026-fashion-merchandiser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fashion merchandising is neighboring assortment work. Sortimentsmanager*in Fashion sits here. This merchandiser is already sideways from the fashion buyer, who advances to this product manager. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Developing the product is a neighboring specialization. Textilproduktentwickler*in and Textil- und Bekleidungsproduktentwickler*in sit here. Produktentwicklungsmanager*in Bekleidung sits on this product manager. The suggestion called this a specialization. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from fashion product management. A fashion sustainability manager is not stored. The suggestion called this a specialization. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading online retail is a change from fashion product management. A fashion e-commerce manager is not stored. E-Commerce-Manager*in also sits on the online sales channel manager and the online shop manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-product-manager",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a change from product management. A fashion creative director is not stored. Design director sits here. The suggestion called this a promotion. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a05d0a6d-7b60-445a-8dcb-282c7d5a6852",
    "toId": "http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Emergency coordination is neighboring public-safety leadership. A head of disaster protection is not stored. Disaster coordinator and Leitung Notfallmanagement sit here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a05d0a6d-7b60-445a-8dcb-282c7d5a6852",
    "toId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Organizational fire safety is a neighboring specialization. A fire-safety manager is not stored. Brandschutzingenieur*in is a different record. The suggestion called this a specialization. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a05d0a6d-7b60-445a-8dcb-282c7d5a6852",
    "toId": "http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Security management is a change from leading a fire service. Sicherheitsmanager*in also sits on Sicherheitsleiter*in and Sicherheitsberater*in. The supervisor already advances to this manager, so that lead is not a second target. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "toId": "http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aquaculture is a neighboring fishery specialization. An aquaculture manager is not stored. Fischzüchter*in, Techniker*in für wasserbasierte Aquakultur, and Manager*in der Aquakulturproduktion sit here. Techniker*in für Aquakultur also sits on Agrartechniker*in and is not a second target. The suggestion called this a specialization. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Biology is a change from fishing. A fisheries biologist is not stored. Meeresbiologe*in sits here. This biologist is already sideways from the aquaculture biologist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Water protection is a change from fishing. A marine and water protection manager is not stored. Ingenieur*in für Gewässerschutz sits here. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a farm is a change from fishing. Landwirtschaftsmeister*in is not stored. Landwirt*in already advances to this farm manager. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "toId": "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commanding a merchant ship is neighboring maritime work. Kapitän*in von Fischereifahrzeugen and Küstenfischermeister*in sit on this fisher. Seekapitän*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics leadership is a change from leading an airport. A managing director of a logistics company is not stored. Logistikleiter*in sits here. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism management is a change from leading an airport. A managing director of a tourism company is not stored. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading vocational training is a change from flight instruction. An aviation training lead is not stored. Berufsausbilder*in already advances here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b",
    "toId": "http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Flight operations are a change from instruction. Manager*in Flugbetrieb and Leitung Flugbetrieb sit here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b",
    "toId": "de-cleanup2026-aviation-safety-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aviation safety management is a neighboring specialization. Luftfahrtsicherheitsmanager*in sits here. Flugsicherheitsbeauftragte*r already advances here. The excluded airside safety manager also carries this title and is unused. The suggestion called this a specialization. Catalog level 4 is not a promotion."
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
  ];
}

const enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks = memoize(
  function enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks() {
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
        throw new Error(`enterprise energy vehicle fashion fire fisher airport flight link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate enterprise energy vehicle fashion fire fisher airport flight link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedEnterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinksFilter() {
  return {
    $or: enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks,
  generatedEnterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinksFilter,
};
