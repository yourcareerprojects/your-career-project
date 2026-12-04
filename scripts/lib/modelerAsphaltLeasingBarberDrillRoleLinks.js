/**
 * Reviewed links for the 3D modeler, the architectural model maker, the asphalt
 * laboratory technician, the car-leasing advisor, the barber, the construction-machinery
 * mechatronic, the beauty advisor, and the drill operator.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Servicetechniker*in für Baumaschinen and Land- und Baumaschinenmechatroniker*in sit on Baumaschinen-Mechatroniker*in.
 * Techniker*in für Bau and Bauleiter*in Straßenbau sit on Bauingenieurtechniker*in.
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

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "toId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animation is neighboring 3D production. Animator*in and CGI-Animator*in sit on this animator. The catalog ranks the animator higher. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "toId": "de-cleanup2026-vfx-artist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Visual effects are neighboring image work. VFX-Compositor*in sits on this artist. Digital Compositor*in sits on Digital Artist*in, which is a different record. The catalog ranks this artist higher. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "toId": "de-cleanup2026-digital-games-designer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Level design is neighboring game-world work. Level Designer*in and Game Designer*in sit on this designer. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial product design is a change of occupation. Fachkraft für Produktdesign sits on this designer. Produktdesigner*in is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Architectural visualization is neighboring 3D work for buildings. Architektur-3D-Artist sits on this visualizer. Both are catalog level 3. Neither is a promotion. The suggestion called this a change of occupation."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interior architecture is a change of occupation. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The architecture degree is a change of occupation. Landschaftsarchitekt*in sits on this architect and is also a separate record, so that planner is not a second target. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "de-ausbildung-technischer-modellbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Technical and industrial models are neighboring model making. Modellbauer*in (technisch) sits on this apprenticeship. The ESCO model maker is excluded. The catalog ranks this apprenticeship lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "de-ausbildung-bauzeichner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction drawing is a change from making the model. Bauzeichner*in is this apprenticeship. Technische*r Zeichner*in Bau sits here. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Digital models are neighboring model making. 3D-Künstler*in sits on this modeler. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "http://data.europa.eu/esco/occupation/4d4b243f-6c3b-48c3-a564-2e7f2d592a3c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Szenenbildner*in is not stored separately. Filmproduktionsdesigner*in and Fernsehproduktionsdesigner*in sit on this production designer. Set design is a change of occupation. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product design is a change from architectural models. Technische*r Produktdesigner*in is the apprenticeship and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-architekturmodellbauer",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A building restorer is not stored separately. Restaurator*in and Baukonservator*in sit on this art educator. Möbelrestaurator*in is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Techniker*in für Bau and Bauleiter*in Straßenbau sit on this civil-engineering technician. The excluded road-construction site manager is unused. The suggestion called this a promotion. Both are catalog level 2. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The civil-engineering degree is a change of occupation. The excluded duplicate is unused. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "de-ausbildung-strassenbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building the road is a change from testing the mix. Asphaltbauer*in sits on this road builder. The asphalt-paving apprenticeship is a separate record and is not a second target. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "de-ausbildung-vermessungstechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Surveying is a change from materials testing. The excluded survey technician is unused. Geomatiker*in (technisch) sits on this apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Chemical analysis is a change from asphalt testing. Laborant*in Chemie sits on this apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a change from asphalt testing. Techniker*in für Umweltschutz sits on this technician. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial materials testing is a change from asphalt testing. The excluded materials tester is unused. Materialprüfer*in sits on this tester. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a fleet is a change from leasing advice. Flottenmanager*in and Fuhrparkleiter*in sit here. Berater*in für Fahrzeugflottenleasing sits on the leasing advisor. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Account care is a change from leasing advice. Schlüsselkundenmanager*in sits here. Sales Account Manager*in lists the same words and is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-ausbildung-automobilkaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dealership sales is neighboring vehicle commerce. Automobilverkäufer*in is not stored. Kfz-Kaufmann/frau sits on this clerk. The catalog ranks the clerk lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rental-counter work is neighboring vehicle commerce. Kundenberater*in Autovermietung is not stored separately. The catalog ranks the agent lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-cleanup2026-versicherungsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Insurance advice is a change from leasing. Kfz-Versicherungsberater*in is not stored. Kundenberater*in Versicherungen sits on this advisor. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-ausbildung-bankkaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bank advice is a change from vehicle leasing. The excluded bank-clerk record is unused. Finanzberater*in is a different record and is not a second target. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-ausbildung-immobilienkaufmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Real-estate commerce is a change from vehicle leasing. The excluded assistant record is unused. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate mobility is a change from car leasing. The excluded mobility-services lead is unused. Mobilitätsberater*in is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the salon is a later post from barbering. Salonleiter*in is not stored. Leitung Friseursalon sits on this manager. Catalog level 5 carries the shop."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "de-ausbildung-friseur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hairdressing is neighboring salon work. Herrenfriseur*in sits on this barber. The excluded hairdresser records are unused. The catalog ranks this apprenticeship lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "de-ausbildung-kosmetiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Skin treatment is a change from cutting hair. The excluded cosmetics record is unused. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Makeup is a change from cutting hair. The suggestion called this sideways. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "de-ausbildung-maskenbildner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Stage makeup is a change from barbering. The excluded mask maker is unused. Visagist*in sits on this apprenticeship as a label. The beauty makeup artist is a separate record."
  },
  {
    "fromId": "de-cleanup2026-barber",
    "toId": "de-cleanup2026-beauty-berater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product advice is a change from cutting hair. Kosmetikberater*in sits on this advisor. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A mechanical-engineering technician qualification is a change into planning and inspection. The suggestion called this a promotion. Catalog level 2 is not a promotion. Fahrzeugtechniker*in is a different record and is not a second target."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-cleanup2026-nutzfahrzeugtechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commercial-vehicle workshops are neighboring machine work. Nutzfahrzeugmechatroniker*in sits on this technician. The catalog ranks the technician lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial mechanics is neighboring machine maintenance. Betriebsmechaniker*in sits on this mechanic. The catalog ranks this mechanic lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Operating the machines is neighboring work on the same equipment. Baumaschinenführer*in sits on this operator. The catalog ranks the operator lower. Neither is a promotion. This operator already advances to Techniker*in für Baumaschinen."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Aircraft maintenance is a change of occupation. Flugzeugmechaniker*in sits on this mechanic. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Electrical machines and drives are a change from construction equipment. The craft ordinance of this occupation is already sideways with this record and is not a second target. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumaschinen-mechatroniker",
    "toId": "de-cleanup2026-servicetechniker-windenergieanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Wind-turbine service is a change from construction equipment. Wartungstechniker*in Windenergie sits here. Windenergietechniker*in lists the same service title and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the shop is a later post from beauty advising. A perfumery manager is not stored. This is the retail store manager. The excluded store-manager record is unused. Catalog level 5 carries the shop."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A cosmetics product manager is not stored. This is the general product manager. Fashion Product Manager*in is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Area Sales Manager*in sits on this sales manager. Regionalmanager*in Handel lists the same English title and is not a second target. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "de-ausbildung-kosmetiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Skin treatment is a change from product advice. This apprenticeship is hired into beauty advising. The excluded cosmetics record is unused. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Makeup is a change from product advice. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "de-ausbildung-drogist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drugstore retail is a change from beauty advising. Drogeriefachverkäufer*in sits on this apprenticeship. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General retail is a change from beauty advising. Verkäufer*in already advances to this clerk, so that shorter apprenticeship is not a second target. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social-media work is a change from counter advice. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-beauty-berater",
    "toId": "de-cleanup2026-social-media-content-creator",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Making beauty content is a change from counter advice. This is the stored creator title. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The mining degree is a change of occupation. Bohr- und Sprengingenieur*in sits on this engineer. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "de-ausbildung-brunnenbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Well building is neighboring ground drilling. Brunnenbauer*in also sits on this drill operator as an ESCO label. This apprenticeship is the German well-building occupation. Bohrtechniker*in Wasserbau sits here. The catalog ranks the well builder lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "de-ausbildung-spezialtiefbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Specialist foundations are neighboring ground work. Gründungstechniker*in sits on this specialist. The catalog ranks the specialist lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Operating construction equipment is a change from running a drill. Baumaschinenführer*in sits on this operator. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Blasting is neighboring extraction work. Sprengstofftechniker*in sits on this blasting master. The military explosives technician is a different record. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geothermal energy is a change of field. Geothermie-Techniker*in sits on this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9",
    "toId": "de-ausbildung-anlagenmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pipefitting is a change from drilling. Rohrleitungsbauer*in sits on this plant mechanic. Kanalbauer*in lists sewer pipelines and is not a second target. Catalog level 0 is not a promotion."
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
  ];
}

const modelerAsphaltLeasingBarberDrillRoleLinks = memoize(
  function modelerAsphaltLeasingBarberDrillRoleLinks() {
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
        throw new Error(`Modeler asphalt leasing barber drill link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate modeler asphalt leasing barber drill link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedModelerAsphaltLeasingBarberDrillRoleFilter() {
  return {
    $or: modelerAsphaltLeasingBarberDrillRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  modelerAsphaltLeasingBarberDrillRoleLinks,
  generatedModelerAsphaltLeasingBarberDrillRoleFilter,
};
