/**
 * Reviewed links for fundraising support, secondary teaching, healthcare IT,
 * concierge, mortgages, influencer marketing, investment analysis, and AI product.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * The influencer-marketing manager advances to the marketing lead.
 * The AI product manager advances to the chief product officer.
 * The Gymnasium teacher links to the Realschule teacher, the university lecturer, and Erwachsenenbildner*in were removed on review.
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


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Grant applications are a change from supporting donations. The advancement to Fundraising-Manager*in is already stored. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Charity events are neighboring fundraising work. Veranstaltungsmanager*in is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Communications for the organisation are neighboring fundraising. Manager*in für Öffentlichkeitsarbeit sits here. A PR-Referent*in is not stored separately. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "An online donor community is neighboring fundraising. Social-Media-Manager*in also sits here and is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-administration office work is a change from fundraising support. This is the administrative apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-gymnasiallehrer",
    "toId": "http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vocational teaching is neighboring school teaching, for a different audience. Subject-specific vocational teachers are excluded. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-gymnasiallehrer",
    "toId": "de-cleanup2026-instructional-designer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Learning materials are a change from teaching. E-Learning-Designer*in sits here. Didaktische*r Designer*in is a different record. A textbook author is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-gymnasiallehrer",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Company learning is a change from school teaching. Personalentwickler*in sits here. Unternehmens-Trainer*in is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Steering system introductions is a change from operating clinical systems. A healthcare IT project manager is not stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "de-cleanup2026-clinical-data-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical-trial data is a change from hospital IT systems. A health-data analyst is not stored. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data protection for sensitive records is neighboring clinical IT. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Requirements from clinical work are neighboring healthcare IT. A healthcare business analyst is not stored separately. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "de-cleanup2026-ki-produktmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "AI products are a change from operating clinical systems. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs for products, including health products, is a change from operating clinical systems. A medical-device regulatory manager is not stored separately. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hotel reception is neighboring guest contact. Hotelrezeptionist*in sits here. Hotelfachmann/frau is the apprenticeship and a different record. Both are catalog level 1."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "de-cleanup2026-reiseberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Travel advice and bookings are neighboring guest recommendations. Reiseverkehrskaufmann*frau sits here and also on Tourismuskaufmann/frau. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Event planning is neighboring guest service. Veranstaltungsmanager*in is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tour guiding is neighboring guest care and local knowledge. Tourismusmanager*in also carries this title and is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Support for executives is a change from hotel guest service. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "de-cleanup2026-customer-success-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer success in other industries is a change from hotel guest service. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "de-cleanup2026-bankfilialleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a bank branch is a change from brokering mortgages. Filialleiter*in einer Bank sits here. The retail branch manager is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Estate agency is the other side of the property transaction. Immobilienmakler*in also sits on this mortgage broker. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "http://data.europa.eu/esco/occupation/a198de8c-24b1-4002-982f-a57ae6d6c19c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insurance brokerage is neighboring mediated advice. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Holistic financial planning is neighboring single-product mortgage advice. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Property valuation is a change from brokering a mortgage. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Reviewing loan applications is a change from selling mortgages. Hypothekenrichtlinienprüfer*in sits here. Kreditsachbearbeiter*in is excluded. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "de-cleanup2026-immobilienverwalter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Looking after a property portfolio is a change from brokering a transaction. Hausverwalter*in sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The marketing lead takes budget and strategy for the whole function. The description of this role is the chief marketing officer. A head of influencer marketing is not stored. The advancement to Digital Marketing Manager*in is already stored."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Brand management is neighboring influencer marketing. Senior Brandmanager*in sits here. Both are catalog level 4. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Owned social channels are neighboring creator campaigns. Online-Community-Manager*in also carries this title and is the community link. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Content and storytelling are neighboring influencer marketing. A content-marketing manager is not stored separately. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Community relationships are neighboring creator partnerships. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Reputation and media work are neighboring influencer marketing. A PR manager is not stored separately. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Performance and channel mix are neighboring influencer marketing. Online-Marketing-Manager*in sits here. Digital Marketing Manager*in is already the advancement. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "de-cleanup2026-social-media-content-creator",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Making the content is a change from managing creator campaigns. Digital Content Creator sits here. An influencer as a separate occupation is not stored. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit analysis is neighboring investment analysis. Kreditanalyst*in also sits on Finanzanalyst*in. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial risk steering is neighboring investment analysis. Risikomanager*in in Banken sits here. Unternehmensrisikomanager*in is the enterprise-risk record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Deal valuation is neighboring investment analysis. M&A-Analyst*in also sits on Finanzanalyst*in. Finanzierungsberater*in is corporate-finance advice and a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Internal financial control is a change from investment analysis. This is the finance controller. A generic controller title is not stored separately. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Strategy advice is a change from investment analysis. Strategieberater*in sits here. Unternehmensberater*in sits on Unternehmensjurist*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Using quantitative methods in other industries is a change from investment analysis. Data Scientist is a different record. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The chief product officer takes product responsibility for the whole company. A head of product is not stored. The advancement to Produktmanager*in is already stored."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "New products and business fields are neighboring AI product work. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "de-cleanup2026-ki-berater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "AI advice is a change from owning an AI product. KI-Transformationsberater*in sits here. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building the models is a change from owning the product. Data Scientist is a different record. Ingenieur*in für künstliche Intelligenz is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading digital change in an organisation is a change from owning an AI product. A digital-transformation consultant is not stored separately. Catalog level 5 is not a promotion."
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
  ];
}



const fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks = memoize(
  function fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks() {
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
        throw new Error(`Fundraising teacher health IT concierge mortgage influencer investment AI product link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate fundraising teacher health it concierge mortgage influencer investment ai product link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedFundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinksFilter() {
  return {
    $or: fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks,
  generatedFundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinksFilter,
};
