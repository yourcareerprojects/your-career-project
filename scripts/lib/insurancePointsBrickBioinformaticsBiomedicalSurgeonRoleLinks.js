/**
 * Reviewed links for insurance applications, railway points, brickworks,
 * bioinformatics, biomedical science, and surgery.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Sachbearbeiter*in Versicherungsverträge sits on the application clerk.
 * Fahrdienstleiter*in sits on the signalling apprenticeship.
 * Senior Bioinformatiker*in and Datenwissenschaftler*in sit on the bioinformatician.
 * Fortgeschrittene*r biomedizinische*r Wissenschaftler*in sits on the biomedical scientist.
 * Fachärzt*in für Chirurgie sits on the surgeon.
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


const LINKS = [
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Risk selection is a change from checking applications. Versicherungsunterzeichner*in sits here. The securities underwriter is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The insurance apprenticeship is hired into application processing. Versicherungskaufmann/frau sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Claims handling is neighboring insurance administration. The insurance apprenticeship is also hired into claims handling. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "de-cleanup2026-versicherungsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insurance advice is neighboring application work. Kundenberater*in Versicherungen sits here. An internal-service-only adviser is not stored separately. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "de-cleanup2026-geldwaesche-spezialist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Anti-money-laundering work is a change from insurance applications. Geldwäschebeauftragte*r sits here. Compliance Manager*in is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-versicherungsantragsbearbeiter",
    "toId": "de-ausbildung-bankkaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Banking is a change from insurance applications. The bank occupation record and the credit clerk are excluded. This is the bank apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-ausbildung-eisenbahner-zugverkehrssteuerung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fahrdienstleiter*in sits on the signalling apprenticeship. That apprenticeship is hired into points operation. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Train driving is neighboring railway operation. Triebfahrzeugführer*in sits here. The train-conductor occupation is excluded. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Train dispatch is neighboring railway operation. Eisenbahndisponent*in sits here. The signalling apprenticeship is hired into both this dispatcher and the points operator. The suggestion called this a promotion. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the railway operation is the later post of points work. Stellwerksleiter*in and Zugleiter*in sit here. Catalog level 3 carries that responsibility."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-ausbildung-gleisbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Track work is neighboring railway infrastructure. Bahngleisbauer*in sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-cleanup2026-leit-und-sicherungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Signalling maintenance is neighboring railway safety. Stellwerkstechniker*in sits here. The signalling apprenticeship is hired into both this technician and the points operator. Elektroniker*in für Betriebstechnik is a different trade. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Warehouse work is a change from railway points operation. Lagerfachkraft sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Freight dispatch is a change from railway points operation. Disponent*in für Frachttransport sits here. Speditionskaufmann/frau is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bus driving is a change from railway points operation. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798",
    "toId": "de-cleanup2026-strassenbahnfahrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tram driving is a change from railway points operation. The tram-controller record is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The minerals apprenticeship is hired into brickworks. Steinbruchtechniker*in sits here. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-baustoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building-materials testing is a change from brick production. Werkstoffprüfer*in Baustoffe sits here. The suggestion called this a promotion. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-maurer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bricklaying is neighboring construction. The occupation record is excluded. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tile laying is neighboring construction. The occupation record is excluded. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-dachdecker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Roofing is neighboring construction. The occupation record is excluded. This is the apprenticeship. Dachdeckermeister*in is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Machine operation is neighboring production work. Anlagenführer*in sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-industriekeramiker-anlagentechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial ceramics is neighboring mineral production. Keramikanlagenführer*in sits here. The craft potter is a different record. The decoration, model, and process apprenticeships are excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction-equipment operation is a change from brick production. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ziegeleiarbeiter",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Warehouse work is a change from brick production. A building-materials warehouse clerk is not stored separately. Lagerfachkraft sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a change from the scientist post. Senior Bioinformatiker*in sits on this scientist, so that title is not a second target. A bioinformatics-only group lead is not stored. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data science is neighboring quantitative work. Datenwissenschaftler*in also sits on this scientist, and the data-scientist record stays separate. The bioinformatics degree is hired into this scientist. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Statistics is neighboring quantitative science. A biostatistician is not stored. This is the statistician. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biotechnology is neighboring life science. Biotechnologe*in also sits on this scientist, and the biotechnology record stays separate. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "de-cleanup2026-molekularbiologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Molecular biology is neighboring life science. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software development is a change from bioinformatics. The bioinformatics degree is also hired into this developer. MATSE is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data analysis is a change from bioinformatics. Sector analysts are different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Machine-learning engineering is a change from bioinformatics. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "toId": "de-cleanup2026-clinical-data-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical data management is a change from bioinformatics. Manager*in klinische Studiendaten sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a change from laboratory science. A senior biomedical scientist sits on this scientist. A laboratory director is not stored. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "de-cleanup2026-clinical-trial-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running clinical studies is a change from laboratory science. Manager*in für klinische Studien sits here. The study monitor is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "University teaching is a change from biomedical research. Professor*in sits here. A biomedical professorship is not stored separately. Subject lecturers are excluded. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Medical laboratory technology is neighboring laboratory work. The laboratory-assistant record is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "de-cleanup2026-molekularbiologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Molecular biology is neighboring biomedical research. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biotechnology is neighboring biomedical research. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pharmacology is neighboring biomedical research. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Toxicology is neighboring biomedical research. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bioinformatics is neighboring biomedical research. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs is a change from biomedical research. Leiter*in für regulatorische Compliance sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-chirurg",
    "toId": "de-cleanup2026-anaesthesist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Anaesthesia is neighboring hospital medicine. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-chirurg",
    "toId": "http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Image-guided diagnosis is neighboring hospital medicine. An interventional radiologist is not stored separately. Technologist titles also sit here. The radiology technologist is a different record. Both are catalog level 3."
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
  ];
}






const insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks = memoize(
  function insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks() {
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
        throw new Error(`Insurance points brick bioinformatics biomedical surgeon link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate insurance points brick bioinformatics biomedical surgeon link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedInsurancePointsBrickBioinformaticsBiomedicalSurgeonRoleFilter() {
  return {
    $or: insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks,
  generatedInsurancePointsBrickBioinformaticsBiomedicalSurgeonRoleFilter,
};
