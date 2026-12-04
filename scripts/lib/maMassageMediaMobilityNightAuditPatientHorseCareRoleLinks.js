/**
 * Reviewed links for mergers, massage, media buying, mobility advice,
 * the night audit, patient transport, horse care, and care assistance.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * The mobility consultant advances to the transport planner.
 * The night auditor advances to the hotel operations manager.
 * The patient-transport driver advances to the paramedic.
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


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "de-cleanup2026-private-equity-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Steering holdings is a change from analysing a transaction. Investmentmanager*in für Unternehmensbeteiligungen sits here. The advancement to Investmentbanker*in is already stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Company valuation is the neighboring method. Unternehmensbewerter*in sits here. This record is a business valuer, not the financial auditor. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit assessment is neighboring financial analysis. The title also sits on Finanzanalyst*in. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Internal financial control is a change from transaction analysis. A separate controller is not stored. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Strategy advice is a change from transaction analysis. Strategieberater*in sits here. Unternehmensberater*in sits on Unternehmensjurist*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing is a change from working on the transaction. Wirtschaftsprüfer*in sits here. A due-diligence examiner is not stored. The record titled Wirtschaftsprüfer*in is the valuation link. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Osteopathy is a change into another manual therapy. The advancement to Physiotherapeut*in is already stored, and Osteopath*in also sits there. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Movement and rehabilitation are neighboring hands-on therapy. The title also sits on Personal Trainer*in. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/cf9b6da9-3a59-4780-bec9-500b148b8878",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Medical foot care is neighboring hands-on treatment. Podolog*in also sits on Fußpfleger*in. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "de-cleanup2026-wellness-therapeut",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wellness treatments are neighboring bodywork outside the healing profession. A spa therapist is not stored separately. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Prevention and training are a change from massage treatment. Personal Trainer*in is a different record. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hands-on care in a nursing setting is a change from massage. Pflegefachkraft sits on this care assistant. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning the brand is a change from buying media space. The advancement to Werbeleiter*in is already stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Performance and channel mix are neighboring media work. Online-Marketing-Manager*in sits here. A head of online marketing is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Social channels are a neighboring media focus. The title also sits on Kommunikationsmanager*in and on Online-Community-Manager*in. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "de-cleanup2026-influencer-marketing-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Creators are a neighboring media channel. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Looking after content is neighboring media work. A content-marketing manager is not stored separately. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Reading campaign results is a change from buying media. A marketing data analyst is not stored. Marketingberater*in is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Turning reach into revenue is a change from buying media. Vertriebsleiter*in sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Designing the transport system is the planning post over advising on mobility choices. Radverkehrsplaner*in and Bahnverkehrsplaner*in are different records. The advancement to Mobilitätsmanager*in is already stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running a vehicle fleet is neighboring mobility work. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Moving goods is a change from advising on passenger mobility. Supply-Chain-Logistikmanager*in sits here. Supply Chain Manager*in is a different record. The suggestion called this sideways. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Advice on energy and emissions is neighboring sustainable-mobility advice. The domestic energy assessor is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-klimaschutzbeauftragter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Climate protection is the neighboring field in which mobility is one measure. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General strategy advice is a change from mobility advice. Strategieberater*in sits here. Unternehmensberater*in sits on Unternehmensjurist*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the hotel is the later post in the same hotel operation. Hoteldirektor*in sits here. Unterkunftsmanager*in also carries Hoteldirektor*in and is a different record. The advancement to the revenue manager is already stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Day reception is neighboring front-desk work. Hotelrezeptionist*in sits here. Hotelfachmann/frau is the broader hotel apprenticeship. Both are catalog level 1."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Guest service is neighboring hotel front-of-house work. Both are catalog level 1."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bookkeeping in other industries is neighboring night-audit number work. This is the bookkeeping record. The accountant record is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial control is a change from the night audit. A separate controller is not stored. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "de-ausbildung-bankkaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer payments in a bank are a change from the hotel night audit. This is the bank apprenticeship. The bank-teller record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-administration office work is a change from the hotel night audit. This is the administrative apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The paramedic qualification is the later post in rescue work. A Rettungsassistent*in is not stored. The advancement to Rettungssanitäter*in is already stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Patient care is neighboring work with the people being transported. A Krankenpflegehelfer*in is not stored separately. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Driving passengers is neighboring transport work. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Passenger transport is neighboring driving work. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "de-ausbildung-berufskraftfahrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Freight and professional driving are a change from patient transport. This is the professional-driver apprenticeship. The driving instructor is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba",
    "toId": "http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hoof care is the neighboring craft around the horse. Hufpfleger*in sits here. Schmied*in also carries the title and is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Caring for other animals is neighboring animal care. This is the animal-care apprenticeship. Other animal-attendant records are excluded. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba",
    "toId": "de-ausbildung-tiermedizinische-fachangestellte",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Veterinary practice support is neighboring animal care. This is the veterinary-assistant apprenticeship. Another veterinary-assistant record is excluded. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Farm work with animals is neighboring stable work. This is the farming apprenticeship. Betriebsleiter*in Landwirtschaft is a different record. Both are catalog level 0."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "toId": "de-ausbildung-medizinischer-fachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Practice support is neighboring care of patients, outside a nursing ward. This is the medical-assistant apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "toId": "de-cleanup2026-rettungssanitaeter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Emergency care is neighboring patient care. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Therapy is neighboring care of the body. Ergotherapeut*in and Osteopath*in also sit here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "toId": "de-ausbildung-hauswirtschafter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Household provision without nursing tasks is a change from care assistance. This is the home-economics apprenticeship. Hauswirtschaftsleiter*in is a different record. Catalog level 0 is not a promotion."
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
  ];
}





const maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks = memoize(
  function maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks() {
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
        throw new Error(`M and A massage media mobility night audit patient horse care link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate m and a massage media mobility night audit patient horse care link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedMaMassageMediaMobilityNightAuditPatientHorseCareRoleLinksFilter() {
  return {
    $or: maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks,
  generatedMaMassageMediaMobilityNightAuditPatientHorseCareRoleLinksFilter,
};
