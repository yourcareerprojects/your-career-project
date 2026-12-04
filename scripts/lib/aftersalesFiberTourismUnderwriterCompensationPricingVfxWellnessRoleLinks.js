/**
 * Reviewed links for after-sales service, fiber networks, tourism development,
 * securities underwriting, compensation analysis, insurance pricing,
 * visual effects, and wellness therapy.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * The tourism developer advances to the destination manager.
 * The insurance pricing analyst advances to the insurance actuary.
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


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/98e58946-3227-4f6c-a5d1-5892fe76883d",
    "toId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive quality engineering is neighboring workshop work. An automotive quality manager is not stored. The manufacturing quality engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/98e58946-3227-4f6c-a5d1-5892fe76883d",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Workshop vehicle work is neighboring after-sales service. Kfz-Mechatroniker*in sits here. A diagnostic technician is not stored. The vehicle-mechatronics apprenticeship is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "toId": "de-cleanup2026-netzwerktechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Computer networks are neighboring network work. IT-Netzwerktechniker*in in software is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Designing networks is a change from installing fiber. The advancement to Telekommunikationstechniker*in is already stored. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Telecommunications engineering is a change from installing fiber. Telekommunikationsingenieur*in sits here. Netzwerkingenieur*in is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-tourismusentwickler",
    "toId": "http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a destination is the later post in the same destination work. Destinationsentwickler*in sits on this developer. Manager*in für Destinationsentwicklung sits here. The advancement to Tourismusmanager*in is already stored."
  },
  {
    "fromId": "de-cleanup2026-tourismusentwickler",
    "toId": "http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Regional development policy is neighboring place development. Fachkraft für touristische Regionalentwicklung sits on this developer. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-tourismusentwickler",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Urban planning is a change from developing tourism. Stadtentwickler*in sits here. Leiter*in für Stadtentwicklung sits on an excluded economic-development coordinator. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-tourismusentwickler",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from developing tourism. A tourism sustainability manager is not stored. The suggestion called this a specialization. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit analysis is neighboring financing work. Kreditrisikoanalyst*in sits here. A credit risk manager is not stored. Finanzanalyst*in also carries Kreditanalyst*in. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Advising on company finance is neighboring capital-markets work. Berater*in für Unternehmensfinanzierung sits here. A corporate finance manager is not stored. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Analysing mergers is a change from underwriting a securities issue. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Investment analysis is neighboring markets work. Portfoliomanager*in sits here, so that change of occupation is not a second step. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Managing financial risk is a change from underwriting an issue. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1fce1be0-bf52-449b-9a2b-3f2cc710290a",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial control is a change from analysing pay. A personnel controller is not stored. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1fce1be0-bf52-449b-9a2b-3f2cc710290a",
    "toId": "de-cleanup2026-change-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organisation development is a change from analysing pay. Organisationsentwickler*in sits here. Business Analyst*in also carries that title. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The actuary qualification is the later post in the same insurance-pricing work. Aktuar*in sits here. The finance actuarial consultant and Chefaktuar*in are different records. The advancement to Versicherungsproduktmanager*in is already stored."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "http://data.europa.eu/esco/occupation/4975c4cc-a89f-4ea8-82aa-501258dfb2f9",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Accepting insurance risk is neighboring pricing work. The title also sits on Risikoingenieur*in and on the investment-banking underwriter. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Technical insurance risk is neighboring pricing work. An insurance risk manager is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building data models is a change from pricing insurance. Industrial Data Scientist is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Securities analysis is a change from pricing insurance. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-vfx-artist",
    "toId": "de-cleanup2026-motion-designer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Motion graphics are neighboring visual work. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-vfx-artist",
    "toId": "http://data.europa.eu/esco/occupation/30b25ee4-da97-4167-8592-460217f6bdcc",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Directing animation is a change from creating effects. The advancement to Technische*r Direktor*in is already stored. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-vfx-artist",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a creative team is a change from creating effects. An artistic director is excluded. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "de-ausbildung-kosmetiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cosmetic treatment is neighboring body work. This is the cosmetician apprenticeship. The occupation record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Physiotherapy is a change into a healing profession. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Health advice is a change from wellness treatments. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Nutrition therapy is a change from wellness treatments. Diätologe*in sits here. Ernährungsberater*in sits on an excluded weight-loss counsellor. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Workplace health management is a change from giving wellness treatments. The advancement to Spa-Manager*in is already stored. The suggestion called this a promotion. Catalog level 4 is not a promotion."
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
  ];
}





const aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks = memoize(
  function aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks() {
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
        throw new Error(`Aftersales fiber tourism underwriter compensation pricing VFX wellness link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate aftersales fiber tourism underwriter compensation pricing VFX wellness link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinksFilter() {
  return {
    $or: aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks,
  generatedAftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinksFilter,
};
