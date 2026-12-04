/**
 * Reviewed links for housekeeping, beekeeping, vehicle electrics, clinical coding,
 * mobile networks, grid electrics, commercial vehicles, and production planning.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Techniker*in für Fahrzeugelektronik sits on the automotive electrician.
 * Fachkraft für medizinische Aufzeichnungen sits on the clinical coder.
 * Freileitungsmonteur*in sits on the grid electrician.
 * Nutzfahrzeugmechatroniker*in sits on the commercial-vehicle technician.
 * Fertigungsplaner*in, Arbeitsplaner*in, and Produktionssteuerungsplaner*in sit on the production planner.
 * Mobilfunk-Servicetechniker*in sits on the mobile technician.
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


const LINKS = [
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running housekeeping is the later post. Hausdame and Hausherr are not stored. Leitung Hauswirtschaft sits here. Hauswirtschaftliche Betriebsleiterin is this same leader, so that suggestion is not a second target. Leitung Zimmerabteilung is excluded. Catalog level 4 carries the leadership."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The hotel apprenticeship is a change into the wider hotel occupation. This apprenticeship already advances to reception. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Front-desk work is a change from room care. Hotelrezeptionist*in sits here. Hotelfachmann/frau already advances here. The suggestion called this sideways. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Restaurant and banquet service are one apprenticeship. Restaurantfachkraft and Veranstaltungsservicekraft sit here. The banquet suggestion is not a second target. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "de-ausbildung-hauswirtschafter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Home economics is neighboring household and room care. This apprenticeship is hired into housekeeping. It already advances to Hauswirtschaftsleiter*in. The catalog ranks the apprenticeship lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "de-ausbildung-gebaeudereiniger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building cleaning is neighboring room cleaning. The occupation record is excluded. This is the apprenticeship. The catalog ranks the cleaner lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Facility management is a change from hotel housekeeping. The cleaning-domain facility manager is a different record. Caretaking already advances here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-housekeeping-mitarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Care-setting help is a change from hotel room care. Alltagsbegleiter*in is not stored. Pflegehilfskraft sits here. The community-care record is excluded. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "de-ausbildung-tierwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The livestock apprenticeship is hired into beekeeping. Imkerei is a Fachrichtung of this farmer. The suggestion called this a promotion. The catalog ranks the apprenticeship lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Arable farming is neighboring agriculture. Bauernhofleiter*in sits on this farmer. Betriebsleiter*in Landwirtschaft is a different record. Tierwirt*in is already sideways with this farmer. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "de-cleanup2026-obstbaugaertner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fruit growing is a change from keeping bees. Pollination is the shared point. Obstbauer*in sits here. Gemüsebauer*in is already sideways with this gardener, so vegetable growing is not a second target. Both are catalog level 3. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "de-ausbildung-gaertner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Landscape construction is a change from keeping bees. Landschaftsgärtner*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Honey processing is a change from keeping bees. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is not a second target. This is the stored food technologist. Both are catalog level 3. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Conservation work is a change from keeping bees. Mitarbeiter*in für Naturschutz sits here. A landscape caretaker is not stored separately. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Farm advice is a change from keeping bees. Agrarberater*in sits here. Agrarpolitik-Referent*in also carries that title and is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental education is a change from keeping bees. Umweltpädagoge*in sits here. A nature educator is not stored separately. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle mechatronics is neighboring vehicle electrics. This apprenticeship is hired into this electrician. Kfz-Mechatroniker*in sits here. Hochvolt is a focus of that apprenticeship. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-cleanup2026-hochvolt-techniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "High-voltage vehicle work is neighboring vehicle electrics. The mechatronics apprenticeship already advances here. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Kfz-Techniker*in sits on this technician. The mechatronics apprenticeship already advances here. Nutzfahrzeugtechniker*in is a separate record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Workshop leadership is the later post in this trade. Kfz-Meister*in is not stored. Leitung Kfz-Werkstatt sits here. The mechatronics apprenticeship already advances here. Catalog level 5 carries the workshop."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bodywork is a change from vehicle electrics. Fahrzeuglackierer*in was set aside. Karosseriebauer*in sits here. The occupation record is excluded. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-cleanup2026-nutzfahrzeugtechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commercial-vehicle work is neighboring vehicle electrics. Nutzfahrzeugmechatroniker*in sits on this technician. Lkw-Elektriker*in sits on this electrician. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial electrics is a change from vehicle electrics. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechatronics is a change from vehicle electrics. The occupation record is excluded. This is the apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Charging infrastructure is a change from vehicle electrics. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2",
    "toId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building electrics is a change from vehicle electrics. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality management is a change from clinical coding. A healthcare-only quality manager is not stored. The manufacturing quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "toId": "de-ausbildung-medizinischer-fachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Practice assistance is a change from clinical coding. The same words also sit on the clinical trial assistant, which is a different record. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "toId": "de-ausbildung-sozialversicherungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Work at a health insurer is a change from clinical coding. Sachbearbeiter*in Krankenkasse is not stored separately. This clerk is already sideways with Kaufmann/frau im Gesundheitswesen. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical-trial assistance is a change from coding. Klinische Forschungsassistent*in sits here. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-ausbildung-informationselektroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Information electronics is the telecom apprenticeship hired into mobile-network service. Systemelektroniker*in sits here. Elektroniker*in für Informations- und Systemtechnik is a different record. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-cleanup2026-netzwerktechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Network infrastructure is neighboring telecom work. The software network technician is a different record. Netzwerkadministrator*in sits on Leiter*in IT-Sicherheit, which is a different record. Both are catalog level 2. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-ausbildung-fachinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT work is a change from mobile-network service. Systemintegration is not stored separately. This is the IT apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fibre rollout is neighboring field telecom work. Glasfasertechniker*in sits here. Glasfaserinstallateur*in is a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Device electronics is a change from mobile-network service. The occupation record is excluded. This is the apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-cleanup2026-telekommunikationstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Telecom service is neighboring network work. Servicetechniker*in Telekommunikation sits here. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-ausbildung-it-system-elektroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT-system electronics is a change from mobile-network service. The occupation record is excluded. This is the apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Power distribution is a change from mobile-network service. Freileitungsmonteur*in sits on this electrician. Both are catalog level 2. The same pair was also suggested from the grid electrician."
  },
  {
    "fromId": "de-cleanup2026-mobilfunktechniker",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Smart-building work is a change from mobile-network service. Smart-Building-Techniker*in sits here. Sicherheitstechniker*in is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-servicetechniker-energieanlagen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy-plant service is neighboring electrical energy work. Servicetechniker*in Energietechnik sits here. Elektromeister*in is not stored. Both are catalog level 2. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Grid planning is a change into electrical engineering. Netzplanungsingenieur*in sits here. A grid-control dispatcher is not stored. Netzmeister*in is not stored. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial plant electrics is a change from power distribution. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building electrics is a change from power distribution. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-photovoltaik-techniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Photovoltaic work is neighboring electrical energy work. Techniker*in für Photovoltaiksysteme sits here. Anlagenmechaniker*in is a different trade. Servicetechniker*in für Photovoltaikanlagen is a different record. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Charging infrastructure is a change from power distribution. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy advice is a change from power distribution. Energieberater*in für Gebäude sits here. The housing advisor and the company advisor are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Workshop leadership is the later post in this trade. Kfz-Meister*in is not stored. Leitung Kfz-Werkstatt and Leitung Auto-Service sit here, so the service-lead suggestion is not a second target. The passenger-car apprenticeship already advances here. Catalog level 5 carries the workshop."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The expert qualification is a later post in vehicle work. Kfz-Gutachter*in sits here. The passenger-car mechatronics apprenticeship already advances here. Catalog level 3 carries the expert."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Passenger-car mechatronics is neighboring workshop work. This apprenticeship is hired into commercial-vehicle workshops. Kfz-Mechatroniker*in sits here. The catalog ranks the apprenticeship lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bodywork is a change from commercial-vehicle repair. Karosseriebauer*in sits here. The occupation record is excluded. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechanics is a change from commercial-vehicle repair. Betriebsmechaniker*in sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-ausbildung-berufskraftfahrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Driving commercial vehicles is a change from repairing them. The instructor record also carries this title and is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fleet management is a change from workshop repair. Fuhrparkmanager*in sits here. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nutzfahrzeugtechniker",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Freight dispatch is a change from workshop repair. Disponent*in für Frachttransport sits here. Speditionskaufmann/frau and Speditionsleiter*in are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "de-cleanup2026-produktionsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running production is the later post of production planning. Leiter*in Fertigung sits here. The film and mining production managers are different records. Catalog level 5 carries the plant."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Shop-floor leadership is a change from scheduling production. Fertigungsmeister*in sits here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Process engineering is a change from scheduling production. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Lean improvement is a change from scheduling production. Lean Coach*in sits here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality management is a change from production planning. The industrial quality manager is excluded. IT, food, and the general quality manager are different records. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Buying is a change from production planning. An industrial buyer is not stored separately. The fashion buyer is a different record. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "de-cleanup2026-logistikplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Logistics planning is a change from production planning. Supply-Chain-Planer*in sits here. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsplaner",
    "toId": "de-cleanup2026-scrum-master",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Agile facilitation is a change from production planning. An industrial project manager is not stored. Scrum Master*in also sits on IT Projektmanager*in, which is a different record. Catalog level 3 is not a promotion."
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
  ];
}




const housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks = memoize(
  function housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks() {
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
        throw new Error(`Housekeeping imker electrical coder telecom grid planner link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate housekeeping imker electrical coder telecom grid planner link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedHousekeepingImkerElectricalCoderTelecomGridPlannerRoleFilter() {
  return {
    $or: housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks,
  generatedHousekeepingImkerElectricalCoderTelecomGridPlannerRoleFilter,
};
