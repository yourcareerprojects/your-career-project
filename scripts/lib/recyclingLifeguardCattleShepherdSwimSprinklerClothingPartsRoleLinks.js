/**
 * Reviewed links for recycling, lifeguarding, cattle care, shepherding,
 * swimming instruction, sprinkler installation, clothing process control,
 * and vehicle parts advising.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Recyclingtechniker*in sits on the waste apprenticeship and is also the specialist.
 * Schwimmtrainer*in sits on the swim teacher.
 * Bademeister*in sits on the lifeguard and on Fachkraft für Bäderbetriebe.
 * Rinderhaltung, Schäferei, Schweinehaltung, and Geflügelhaltung are Fachrichtungen of Tierwirt*in.
 * Techniker*in für Bekleidungsproduktion and Leiter*in Musterraum sit on the clothing-process controller.
 * Rohrleitungsbauer*in sits on Anlagenmechaniker*in.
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


const LINKS = [
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The waste apprenticeship is hired into recycling operations. Recyclingtechniker*in also sits on that apprenticeship, and the specialist stays a separate record. The ESCO coordinator Fachkraft für Kreislauf- und Abfallwirtschaft is already sideways with vehicle recycling. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wastewater operations are neighboring environmental plant work. Abwassertechniker*in sits here. The occupation record is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a change from recycling operations. Techniker*in für Umweltschutz sits here. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "de-cleanup2026-umweltmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental management is a change from recycling operations. Umweltmanagementbeauftragte*r sits here. An official waste officer is not stored separately. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechanics is a change from recycling operations. Betriebsmechaniker*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-recyclingtechniker",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability advice is a change from recycling operations. Nachhaltigkeitsberater*in sits on the housing energy adviser, which is a different record. This is the stored sustainability manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Teaching swimming is a change from watching the water. Schwimmtrainer*in sits on this teacher. The baths apprenticeship already changes into this teacher. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "de-ausbildung-sport-und-fitnesskaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a sports business is a change from lifeguarding. Fitnesskaufmann/frau sits here. This clerk is already sideways with Fachkraft für Bäderbetriebe. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fitness instruction is a change from lifeguarding. Wasseraerobic-Trainer*in sits here. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sports coaching is a change from lifeguarding. A school sports teacher is excluded. This is the stored coach. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Emergency care is a change from lifeguarding. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    "toId": "http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Firefighting is a change from lifeguarding. Werkfeuerwehrmann/frau is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-ausbildung-tierwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The livestock apprenticeship is hired into cattle work. Rinderhaltung is a Fachrichtung of this farmer. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Arable farming is neighboring agriculture. Bauernhofleiter*in sits on this farmer. Tierwirt*in is already sideways with this farmer. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the farm is the later post of cattle care. A livestock master is not stored. Leitung landwirtschaftlicher Betrieb sits here. Catalog level 4 carries the farm."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-cleanup2026-schaefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shepherding is neighboring livestock work. Schafhirt*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-ausbildung-pferdewirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Horse keeping is neighboring livestock work. Pferdepfleger*in sits here. Tierwirt*in is already sideways with this specialist. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-ausbildung-fachkraft-agrarservice",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Driving and servicing farm machinery is neighboring farm work. Landmaschinenfachkraft sits here. The machinery-mechanic occupation is excluded. Tierwirt*in is already sideways with this specialist. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "de-ausbildung-tiermedizinische-fachangestellte",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Veterinary practice work is a change from cattle care. Tierarzthelfer*in sits here. The occupation records are excluded. Tierwirt*in already changes into this assistant. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Feed advice is a change from cattle care. Ernährungsberater*in für Futtermittel sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Farm advice is a change from cattle care. Agrarberater*in sits here. Agrarpolitik-Referent*in also carries that title and is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "de-ausbildung-tierwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The livestock apprenticeship is hired into shepherding. Schäferei is a Fachrichtung of this farmer. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the farm is the later post of shepherding. A shepherd master is not stored. Leitung landwirtschaftlicher Betrieb sits here. Catalog level 4 carries the farm."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Arable farming is neighboring agriculture. Bauernhofleiter*in sits on this farmer. Tierwirt*in is already sideways with this farmer. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Conservation work is a change from shepherding. Mitarbeiter*in für Naturschutz sits here. A landscape caretaker is not stored separately. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dog training is a change from shepherding. Hundeverhaltenstrainer*in and Schäferhundetrainer*in sit here. Herd-protection dog handling is not stored. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schaefer",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental education is a change from shepherding. Umweltpädagoge*in sits here. A nature educator is not stored separately. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fitness instruction is neighboring physical teaching. Wasseraerobic-Trainer*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General sports coaching is a change from teaching swimming. Schwimmtrainer*in sits on this teacher. The school sports teacher is excluded. This is the stored coach. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "toId": "http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Early-childhood education is a change from teaching swimming. Kindergartenpädagog*in sits here. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "toId": "de-cleanup2026-heilpaedagoge",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Special education is a change from teaching swimming. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Movement therapy is a change from teaching swimming. Bewegungstherapeut*in sits here and also on Tanztherapeut*in, which is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sanitary installation is the apprenticeship hired into sprinkler work. Installateur*in und Heizungsbauer*in sits here. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-cleanup2026-installateur-heizungsbauermeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The master qualification is a later post in building services. SHK-Meister*in sits here. The sanitary apprenticeship already advances here. Catalog level 4 carries the master."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-cleanup2026-techniker-hlkt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Heating and ventilation work is neighboring building services. HLK-Techniker*in für Gebäudetechnik sits here. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fire-protection engineering is a change from installing sprinklers. Techniker*in für Brandmeldeanlagen sits here. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-ausbildung-anlagenmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pipefitting is neighboring installation work. Rohrleitungsbauer*in sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-ausbildung-klempner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sheet-metal work is a change from sprinkler installation. Spengler*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-ausbildung-mechatroniker-kaeltetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Refrigeration installation is a change from sprinkler installation. Kälteanlagenbauer*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "de-cleanup2026-sicherheitstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fire-alarm installation is neighboring building safety. Alarmanlagentechniker*in sits here. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92",
    "toId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The fire-safety officer role is a change from installing sprinklers. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile quality leadership is a change from clothing-process control. Textilqualitätsmanager*in sits here. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-cleanup2026-textiltechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile technology is neighboring clothing production. Techniker*in für Textiltechnik sits here. The textile laboratory apprenticeship already changes here. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-cleanup2026-produktionsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a plant is a change from clothing-process control. A clothing-only plant lead is not stored. Techniker*in für Bekleidungsproduktion sits on this controller. This is the stored plant lead. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile engineering is a degree, and a change from process control. Textilingenieur*in and Bekleidungsingenieur*in sit here. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-ausbildung-textil-und-modenaeher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial sewing is neighboring clothing production. Textilnäher*in sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-ausbildung-massschneider",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bespoke tailoring is a change from clothing-process control. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-cleanup2026-produktionsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Production planning is a change from clothing-process control. Fertigungsplaner*in sits on this planner. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-ausbildung-produktpruefer-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile inspection is neighboring process control. This apprenticeship is hired into this controller. Textilprüfer*in sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-ausbildung-textillaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile laboratory work is neighboring process control. Textilprüfer*in (Labor) sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pattern construction is neighboring clothing technology. Musterentwickler*in sits here. A pattern-room lead sits on this controller, so that title is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability management is a change from clothing-process control. A textile-only sustainability manager is not stored. This is the stored sustainability manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f",
    "toId": "de-cleanup2026-fashion-buyer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fashion buying is a change from clothing-process control. Modeeinkäufer*in sits here. The general buyer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-ausbildung-automobilkaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The automotive commercial apprenticeship is hired into parts advising. Kfz-Kaufmann/frau sits here. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Key-account sales is a change from parts advising. A vehicle-parts sales lead is not stored. This is the key-account manager. Sales Account Manager*in is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General retail is a change from vehicle parts advising. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Warehouse work is a change from parts advising. Lagerfachkraft sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle repair is a change from parts advising. Kfz-Mechatroniker*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Parts buying is a change from counter advising. An automotive parts buyer is not stored separately. This is the buyer. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20",
    "toId": "de-cleanup2026-logistikplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain coordination is a change from parts advising. Supply-Chain-Planer*in sits here. Transportdisponent*in is a different record. Catalog level 3 is not a promotion."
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
  ];
}





const recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks = memoize(
  function recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks() {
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
        throw new Error(`Recycling lifeguard cattle shepherd swim sprinkler clothing parts link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate recycling lifeguard cattle shepherd swim sprinkler clothing parts link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedRecyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleFilter() {
  return {
    $or: recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks,
  generatedRecyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleFilter,
};
