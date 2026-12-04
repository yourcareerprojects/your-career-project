/**
 * Reviewed links for fleet management, scaffolding, glazing, greenkeeping,
 * housekeeping, timber construction, and real estate.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No new advancement: each reviewed role already has its later post stored,
 * or the suggested later title sits on that role.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-fuhrpark-flottenmanager",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mobility management is neighboring transport work. Nachhaltigkeitsmanager*in Mobilität sits here, so that suggestion is not a second step. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-fuhrpark-flottenmanager",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics leadership is a change from managing a vehicle fleet. Logistikleiter*in sits here. The suggestion called this a promotion. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-fuhrpark-flottenmanager",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain management is a change from managing a vehicle fleet. Supply-Chain-Logistikmanager*in sits on the logistics manager, which is a different record. Both are catalog level 5."
  },
  {
    "fromId": "de-cleanup2026-fuhrpark-flottenmanager",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Buying is neighboring commercial work. A fleet buyer is not stored. This is the purchaser. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2ea3070e-3d0b-4de6-b5bd-fe4a04649b04",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Occupational safety is a neighboring specialization. A construction safety and health coordinator is not stored. The suggestion called this a specialization. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2ea3070e-3d0b-4de6-b5bd-fe4a04649b04",
    "toId": "http://data.europa.eu/esco/occupation/0cca32c2-9308-4927-adb2-14771ab787f0",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction costing is a change from leading scaffolding. Kostenberater*in für Bau sits here. A construction calculator is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ceb9910a-1174-4926-82c9-5afee2bd3702",
    "toId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Window building is neighboring glazing work. A window and facade master is not stored. The glazier apprenticeship is already sideways from this trade. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ceb9910a-1174-4926-82c9-5afee2bd3702",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising a whole site is a change from leading glazing. A fit-out site lead is not stored. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ceb9910a-1174-4926-82c9-5afee2bd3702",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on building energy is a change from leading glazing. Energieberater*in für Gebäude sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-greenkeeper",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Managing a sports venue is neighboring grounds work. Facility Manager*in sits on this sports-venue manager. The building facility manager is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-greenkeeper",
    "toId": "de-cleanup2026-baumpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tree care is a neighboring grounds specialization. The environmental arboriculturist is a different record. The suggestion called this a specialization. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-greenkeeper",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from greenkeeping. A sustainability manager for outdoor grounds is not stored. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a care facility is a change from leading housekeeping. An institution lead is not stored. The suggestion called this a promotion. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Facility management is neighboring building operations. The ESCO facilities manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hotel operations are a change from housekeeping leadership. Hotel Operations Manager sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Kitchen leadership is neighboring hospitality work. Küchenleiter*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "de-cleanup2026-qualitaetsleitung-sozialwesen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality leadership in social services is a neighboring specialization. The suggestion called this a specialization. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "de-cleanup2026-objektleiter-gebaeudereinigung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Leading building cleaning is neighboring housekeeping work. Bereichsleiter*in Gebäudereinigung sits here. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "toId": "de-cleanup2026-cateringmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Communal catering is a neighboring specialization. Verpflegungsmanager*in sits here. The suggestion called this a specialization. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-holzbau-meister",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising a site is a change from leading timber construction. A timber site lead is not stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-holzbau-meister",
    "toId": "de-cleanup2026-holzbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Structural timber design is a change from leading the craft. Tragwerksplaner*in für Holzbau sits here. The general structural engineer is a different record. The suggestion called this a specialization. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbau-meister",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on building energy is a change from leading timber construction. Energieberater*in für Gebäude sits here. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbautechniker",
    "toId": "de-cleanup2026-holzbau-meister",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The timber master is neighboring timber-construction work. The carpenter already advances to both. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbautechniker",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising a site is a change from timber detailing. A timber site lead is not stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-holzbautechniker",
    "toId": "de-cleanup2026-holzbauingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Structural timber design is a neighboring specialization. Tragwerksplaner*in für Holzbau sits here. The general structural engineer is a different record. The suggestion called this a specialization. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-holzbautechniker",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling technical products is a change from timber detailing. A timber-systems sales consultant is not stored. Technische*r Vertriebsberater*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd",
    "toId": "de-cleanup2026-immobilienentwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Property development is neighboring real-estate work. Immobilienprojektentwickler*in sits here. Projektmanager*in Immobilien also carries a property-development title and is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-immobilienfinanzierungsberater",
    "toId": "de-cleanup2026-firmenkundenberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate banking is a change from advising on property finance. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-immobilienfinanzierungsberater",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit analysis is a neighboring finance specialization. A property credit analyst is not stored. Risikomanager*in also sits here. The suggestion called this a specialization. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-immobilienfinanzierungsberater",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial risk management is a neighboring specialization. A property-finance risk manager is not stored. The credit analyst is a separate link. The suggestion called this a specialization. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-immobilienfinanzierungsberater",
    "toId": "http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Wealth advice is a change from property-finance advice. Financial advisor sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Facility management is neighboring building operations. The ESCO facilities manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "toId": "de-cleanup2026-immobilienentwickler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Property development is a change from managing property. Immobilienprojektentwickler*in sits here. Projektmanager*in Immobilien also carries a property-development title and is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-immobilien",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Real-estate sustainability is a neighboring specialization. Nachhaltigkeitsberater*in Immobilien sits here. The suggestion called this a specialization. Both are catalog level 4."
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
  ];
}

const fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks = memoize(
  function fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks() {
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
        throw new Error(`fleet scaffold glazier greenkeeper housekeeping timber real estate link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate fleet scaffold glazier greenkeeper housekeeping timber real estate link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedFleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinksFilter() {
  return {
    $or: fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks,
  generatedFleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinksFilter,
};
