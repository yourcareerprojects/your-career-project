/**
 * Reviewed links for the metal and bell founder, the brass-instrument maker,
 * the microtechnologist, the dairy technologist, the dairy laboratory assistant,
 * the milliner, and the musical-instrument retailer.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Gießer*in sits on both the bell founder and the foundry mechanic.
 * Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik.
 * Goldschmied*in sits on Gold- und Silberschmied*in.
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

const LINKS = [
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a foundry is a change of occupation. Produktionsleiter*in Gießerei sits on the excluded Gießereileiter*in. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Gießereitechnik and Werkstofftechnik study sit on Werkstoffingenieur*in. Fachkraft für Werkstofftechnik sits here. Gießereimechaniker*in already changes into this engineer. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-ausbildung-giessereimechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Production casting is neighboring foundry work. Gießer*in sits on both records. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-ausbildung-technischer-modellbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Pattern making is neighboring mold work. The occupation record Modellbauer*in is excluded. This is the technical pattern maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-ausbildung-metallbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Construction metalwork is neighboring metal craft. Stahlbauer*in sits on Metallbauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-ausbildung-metallbildner",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Artistic metal forming is neighboring craft metal. Kunstschmied*in sits on Metallbildner*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A metal craft restorer is not stored. Restaurator*in sits on Kunstvermittler*in. Catalog level 2 is not a promotion. Conserving objects is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sculpture is a change into fine art. Metallbildhauer*in sits on Bildhauer*in. Kunstgießer*in and a self-employed foundry are not stored. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-metall-und-glockengiesser",
    toId: "de-ausbildung-werkstoffpruefer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Materials testing is a change from casting. Both are catalog level 0. Baustoffprüfer*in tests construction materials and is a different record. The excluded materials tester is unused.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in. Instrumentenbauer*in (Metall) sits on this apprenticeship and is not that restorer. The suggestion called this a promotion. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-klavier-cembalobauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Keyboard instruments are neighboring instrument making. Klavierbauer*in sits on Klavier- und Cembalobauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-zupfinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plucked instruments are neighboring instrument making. Saiteninstrumentenbauer*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-metallbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Construction metalwork replaces instrument making. The suggestion called this sideways. Both are catalog level 0. Building with metal is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Keywork and mechanisms are precision mechanics without an instrument. The suggestion called this sideways. Both are catalog level 0. Making mechanisms is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-musikfachhaendler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling instruments uses the same instrument knowledge in retail. Musikalienhändler*in and Instrumentenverkäufer*in sit on Musikfachhändler*in. Both are catalog level 0. Selling is a change of occupation. The same pair is stored once, from this maker.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage and event technology uses sound and staging. Veranstaltungstechniker*in sits on this specialist. Both are catalog level 0. Stage work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-metallblasinstrumentenmacher",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Precious-metal work is a change from brass instruments. Goldschmied*in and Silberschmied*in sit on Gold- und Silberschmied*in. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-cleanup2026-elektroingenieur-mikroelektronik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Chip and semiconductor development sits on Elektroingenieur*in für Mikroelektronik. Halbleiterentwicklungsingenieur*in sits here. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a semiconductor plant is a change of occupation. A semiconductor-only production lead is not stored. Halbleiterverarbeiter*in is excluded. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-ausbildung-elektroniker-geraete-systeme",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Device electronics is neighboring microsystems work. Geräteelektroniker*in sits on this electrician. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring precision manufacturing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "General mechatronics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechatronic technician already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-ausbildung-physiklaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Physics laboratory work is neighboring measurement. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A semiconductor process engineer is not stored separately. This is the manufacturing process engineer. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of electronics is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-mikrotechnologe",
    toId: "de-cleanup2026-medizintechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Medical-device service is a change of occupation. Biomedizintechniker*in is a different record. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-cleanup2026-lebensmitteltechnologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium and the food-technology qualification sit on Lebensmitteltechnolog*in. Lebensmittelwissenschaftler*in researches food and is a different record. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food quality management is a change of occupation. This is the food quality manager. The manufacturing quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-ausbildung-milchwirtschaftlicher-laborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Dairy analysis is neighboring dairy processing. Both are catalog level 0. Neither is a promotion. The same pair is stored once.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-ausbildung-fachkraft-lebensmitteltechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial food production is neighboring dairy processing. Lebensmitteltechniker*in sits on this apprenticeship. The suggestion called that technician a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-ausbildung-brauer-maelzer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Brewing is a different food occupation. The suggestion called this sideways. Both are catalog level 0. The excluded brewery operator is unused.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-ausbildung-fleischer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Butchery is a different food occupation. The suggestion called this sideways. Fachkraft für Lebensmittelherstellung is not stored separately. Lebensmittelproduktionsfachkraft sits on Fachkraft für Lebensmitteltechnik, which is the sideways food-production link. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-cleanup2026-produktentwickler-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Developing food products is a change from processing milk. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-ausbildung-landwirt",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Dairy farming is a change from processing milk. Hofkäser*in is not stored. Bauernhofleiter*in sits on Landwirt*in. Both are catalog level 0. This farmer already advances to a farm-leadership post, so that lead is not a second target.",
  },
  {
    fromId: "de-ausbildung-milchtechnologe",
    toId: "de-cleanup2026-lebensmittelkontrolleur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Official food control is a change of occupation. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food quality management is a change of occupation. This is the food quality manager. The manufacturing quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-cleanup2026-lebensmitteltechnologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium and the food-technology qualification sit on Lebensmitteltechnolog*in. A state-certified chemical technician sits on Chemieingenieur*in and is not a second target. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-ausbildung-chemielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical laboratory work is neighboring analysis. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-ausbildung-biologielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Biology laboratory work is neighboring analysis. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-ausbildung-lacklaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Coatings analysis is a change from dairy analysis. The suggestion called this sideways. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-cleanup2026-lebensmittelkontrolleur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Official food control is a change of occupation. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-cleanup2026-lebensmittelchemiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food chemistry is a change into analytical chemistry. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-milchwirtschaftlicher-laborant",
    toId: "de-cleanup2026-produktentwickler-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Developing food products is a change from dairy analysis. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Hat and accessory design sits with fashion design. Accessoire-Design is not stored separately. Textildesigner*in sits on Modedesigner*in. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-massschneider",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bespoke tailoring is neighboring garment craft. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-aenderungsschneider",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Alterations are neighboring garment craft. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-textilgestalter-handwerk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile craft is neighboring handwork. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Leather goods are neighboring craft accessories. Feintäschner*in is not stored. Lederwarenmacher*in sits on Sattler*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage costume design is a change from making hats. The suggestion called this sideways. Kostümmacher*in is a different record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-maskenbildner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage makeup is a change from making hats. Theatre costume sits on Kostümbildner*in, which is a separate link. The excluded mask maker is unused. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fashion retail is not stored separately. Einzelhandelskaufmann/frau sits on Kaufmann/frau im Einzelhandel. Both are catalog level 0. Selling is a change of occupation. This clerk already advances to Filialleiter*in.",
  },
  {
    fromId: "de-ausbildung-modist",
    toId: "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A textile restorer is not stored. Restaurator*in sits on Kunstvermittler*in. Catalog level 2 is not a promotion. Conserving objects is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Buying stock is a change of occupation. Einkaufsleiter*in sits on Einkäufer*in. Kategoriemanager*in is already the later post of this buyer, so a category manager is not a second target. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Owning a shop is a change from employed sales. Ladenbesitzer*in sits on Einzelhandelsunternehmer*in. A music-shop-only owner is not stored separately. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "General retail is neighboring shop work. Einzelhandelskaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion. This clerk already advances to Filialleiter*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "de-ausbildung-medienkaufmann-digital-und-print",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Media commerce is neighboring specialist retail. Verlagskaufmann/frau sits on this media clerk. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "de-ausbildung-veranstaltungskaufmann",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Live events are a change from music retail. The suggestion called this sideways. Both are catalog level 0. This clerk already advances to Veranstaltungsmanager*in.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "de-cleanup2026-online-shop-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running an online shop is a change from counter sales. The suggestion called this sideways. E-Commerce-Manager*in sits on Online Shop Manager*in. Kaufmann/frau im E-Commerce is a separate apprenticeship. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage and event technology is a change from selling instruments. Veranstaltungstechniker*in sits on this specialist. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-musikfachhaendler",
    toId: "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Teaching music is a change of occupation. Musiklehrer*in an der Sekundarschule sits on Musikpädagog*in. The elementary music teacher sits on Grundschullehrer*in and is a different record. Catalog level 3 is not a promotion.",
  },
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
  ];
}

const bellBrassMicroDairyMillinerMusicShopRoleLinks = memoize(
  function bellBrassMicroDairyMillinerMusicShopRoleLinks() {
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
        throw new Error(`Bell brass micro dairy milliner music shop link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate bell brass micro dairy milliner music shop link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedBellBrassMicroDairyMillinerMusicShopRoleFilter() {
  return {
    $or: bellBrassMicroDairyMillinerMusicShopRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  bellBrassMicroDairyMillinerMusicShopRoleLinks,
  generatedBellBrassMicroDairyMillinerMusicShopRoleFilter,
};
