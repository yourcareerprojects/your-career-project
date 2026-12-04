/**
 * Reviewed links for climate protection, clinical trials, proofreading,
 * cost analysis, cultural programmes, cultural affairs, and food control.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * The climate officer advances to the sustainability manager.
 * The trial assistant advances to the clinical trial manager.
 * The proofreader advances to the editor.
 * The cost analyst advances to the finance manager.
 * The culture programme officer and the cultural affairs officer are not linked.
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


const LINKS = [
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Company sustainability strategy is the later post in this sustainability work. A head of sustainability is not stored separately. Chief Sustainability Officer sits here, so that suggestion is the same pair. The advancement to Klimaschutzmanager*in is already stored."
  },
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy efficiency is the neighboring focus. This is the energy-conservation officer. Chief Sustainability Officer also sits here, while the company sustainability lead is Nachhaltigkeitsmanager*in. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "de-cleanup2026-umweltmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A broader environmental remit is neighboring climate coordination. Umweltschutzbeauftragte*r sits on Umweltbeauftragte*r, the compliance officer, which is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Advice to companies and municipalities is neighboring climate coordination. The domestic energy assessor is a different record and also carries Nachhaltigkeitsberater*in. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Climate adaptation in urban planning is a change from coordinating climate measures. Stadtplaner*in also sits on Flächenplaner*in, which is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "toId": "de-cleanup2026-clinical-trial-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Steering a whole study is the later post in clinical-trial work. A clinical project manager is not stored separately. Projektmanager*in klinische Studien sits here. The advancement to the clinical research associate is already stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "toId": "de-cleanup2026-clinical-data-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Trial data quality is neighboring clinical-trial support. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Regulatory files are neighboring clinical-trial work. The English title is regulatory affairs manager. The record also covers energy and banks. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Owning editorial content is the later post in the same editorial work. The advancement to Lektor*in is already stored. That record edits manuscripts with authors. This one runs the content."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Writing texts is neighboring language work. Texter*in sits here. The record titled Texter*in is a lyricist, a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Translation is neighboring language work. A newsroom translator sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "de-ausbildung-medienkaufmann-digital-und-print",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The commercial side of digital and print production is neighboring publishing work. This is that apprenticeship. The audiovisual media clerk is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Layout is neighboring publishing work. Mediengestalter*in Bild und Ton is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Day-to-day newsroom support is neighboring editorial work. The title also sits on Lektor*in. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Looking after digital content is a change from checking finished text. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical documentation is a change from checking finished text. Technische*r Redakteur*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Finance leadership is the later post in the same finance work. CFO and Finanzdirektor*in sit here. The record leads accounting and financial reporting. Banktreasurer also carries CFO and is not used. The advancement to Finanzcontroller*in is already stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Keeping the books is the neighboring number base. This is the bookkeeping record. The accountant record is excluded and also carries Kostenbuchhalter*in, which sits on this cost analyst. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Securities research is a change from internal cost analysis. Wertpapieranalyst*in sits here. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Buying is the neighboring place where costs are set. A strategic buyer is not stored separately. Einkaufsleiter*in sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing is a change from cost analysis. Wirtschaftsprüfer*in sits here. The record titled Wirtschaftsprüfer*in is company valuation, a different record. A Revisor*in is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cost efficiency as advice is a change from internal cost analysis. Strategieberater*in sits here. Unternehmensberater*in sits on Unternehmensjurist*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Using analysis methods in other fields is a change from cost analysis. Data Scientist is a different record. Financial Data Analyst is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shaping exhibition content is neighboring programme work. Museums-Kurator*in sits here. Kurator*in also sits on Kulturmanager*in, and that advancement is already stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "de-cleanup2026-dramaturg",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Developing a theatre programme is neighboring cultural programming. Theaterdramaturg*in and Filmdramaturg*in sit on this dramaturg. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Organising events is neighboring programme work. Kulturveranstaltungsmanager*in carries Kulturprogrammmanager*in, so that pair is left out. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "de-cleanup2026-museumspaedagoge",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Reaching an audience is neighboring programme work. A cultural mediator is not stored separately. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Raising project funding is a change from building a cultural programme. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Nonprofit programme work is a change from cultural programming. A separate nonprofit project manager is not stored. This record steers nonprofit programmes and projects. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Curating content is neighboring cultural-affairs work. Museums-Kurator*in sits here. Kurator*in also sits on Kulturmanager*in, and that advancement is already stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "de-cleanup2026-museumspaedagoge",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Audience education is neighboring cultural-affairs work. A cultural mediator is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Communications for an institution are neighboring cultural-affairs work. A PR-Referent*in is not stored separately. Manager*in für Öffentlichkeitsarbeit sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Culture in the urban plan is a change from cultural-affairs work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General public-administration work is a change from cultural affairs. This is the administrative apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product grading is neighboring food control. Official premises control and product grading are different records, so the pair is stored once. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Company food-quality systems are neighboring official food control. The food grader already advances here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Workplace-safety control is a change from food control. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Production technology is a change from official food control. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental compliance is control in another field. Umweltschutzbeauftragte*r sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General public-administration work is a change from food inspection. This is the administrative apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-cleanup2026-lebensmittelchemiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Laboratory food chemistry is a change from grading products. Chemiker*in für Lebensmittelanalytik sits here. A food-analysis lab lead is not stored. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Chemical laboratory work in other industries is a change from food grading. This is the chemical-lab apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product development is neighboring food-product quality work. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-cleanup2026-lebensmittelsensoriker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Taste and sensory quality are neighboring product grading. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Biological laboratory work is a change from food grading. This is the biology-lab apprenticeship. Catalog level 0 is not a promotion."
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
  ];
}




const climateTrialProofreaderCostCultureFoodRoleLinks = memoize(
  function climateTrialProofreaderCostCultureFoodRoleLinks() {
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
        throw new Error(`Climate trial proofreader cost culture food link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate climate trial proofreader cost culture food link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedClimateTrialProofreaderCostCultureFoodRoleLinksFilter() {
  return {
    $or: climateTrialProofreaderCostCultureFoodRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  climateTrialProofreaderCostCultureFoodRoleLinks,
  generatedClimateTrialProofreaderCostCultureFoodRoleLinksFilter,
};
