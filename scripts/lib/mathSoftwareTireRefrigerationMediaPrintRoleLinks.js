/**
 * Reviewed links for the mathematical-technical software developer,
 * the tire and vulcanisation mechanic, the refrigeration mechatronic technician,
 * the digital and print media clerk, and the print, print-finishing, and screen-print technologists.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Verlagskaufmann/frau sits on the media clerk. Medienberater*in sits on Werbevertriebsmitarbeiter*in.
 * Werbetechniker*in sits on the sign maker. Verpackungsmittelmechaniker*in sits on the packaging technologist.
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

const LINKS = [
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Software architecture is a later software occupation. The suggestion called this a promotion. Catalog level 3 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Working with data models is a change of occupation. The suggestion called this a promotion. This is the software data scientist. Industrial Data Scientist*in is a different record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Informatik sits on Informatiker*in, a computer-science researcher. Softwareingenieur*in sits on Softwareentwickler*in, which Fachinformatiker*in already advances to, so that developer is not a second target. The excluded MATSE record is unused. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Application development is a focus of this one IT apprenticeship. Both are catalog level 0. Neither is a promotion. This apprenticeship already advances to Softwareentwickler*in and IT-Techniker*in, so those posts are not second targets.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building data pipelines is a different occupation from mathematical software. The suggestion called this sideways. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "de-cleanup2026-quantitative-analyst",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quantitative finance is a change from software development. Quant-Analyst*in sits on Quantitative Analyst*in. Versicherungsmathematiker*in is insurance and is a different record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "de-cleanup2026-machine-learning-ingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Machine learning engineering is a specialization. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/72628f3a-fd49-499a-9741-870b0a1fcef2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A mathematics degree is a change of occupation. Statistiker*in is the statistical assistant at catalog level 1 and is not this degree. Versicherungsmathematiker*in is insurance. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-mathematisch-technischer-softwareentwickler",
    toId: "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical product management in software sits on IT-Produktmanager*in. A general technical product manager is not stored. Produktmanager*in and KI-Produktmanager*in are different records. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Vehicle mechatronics is neighboring workshop work. Kfz-Mechatroniker*in sits on Kraftfahrzeugmechatroniker*in. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Fahrzeugtechniker*in and Kfz-Sachverständige*r, so those posts are not second targets.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Specialty tires for agricultural and construction machines are neighboring workshop work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-ausbildung-kunststoff-kautschuktechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Vulcanisation and rubber processing are neighboring materials work. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is this technologist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Body construction is neighboring vehicle workshop work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-ausbildung-automobilkaufmann",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling vehicles and parts is a change from fitting tires. Fachverkäufer*in Autoteile is not stored. Kfz-Kaufmann/frau sits on Automobilkaufmann/frau. Both are catalog level 0. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-reifen-und-vulkanisationstechniker",
    toId: "de-cleanup2026-fuhrpark-flottenmanager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fleet management is a change from fitting tires. Fuhrparkmanager*in and Flottenmanager*in sit here. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-techniker-hlkt",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The state-certified heating, ventilation, and air-conditioning technician is the nearer qualification. A refrigeration-only technician is not stored. Techniker*in für Klima- und Lüftungsanlagen sits here. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Energie- und Gebäudetechnik sits on this planner. Fachplaner*in Versorgungstechnik and Planungsingenieur*in Gebäudetechnik sit here. Energietechnikingenieur*in plans energy plants and is a separate record. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-ausbildung-anlagenmechaniker-shk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Heating, plumbing, and ventilation are neighboring building services. SHK-Anlagenmechaniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Installateur- und Heizungsbauermeister*in.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building electrics are neighboring technical work. This is the stored building-electrics record. The catalog ranks it at 4. It is the building specialization, not a promotion. Elektroniker*in für Gebäudesystemintegration is a separate apprenticeship and is not a second target.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "General mechatronics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechatronic technician already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on building energy is a change of occupation. Energieberater*in für Gebäude sits on Gebäudeenergieberater*in. Energieberater*in für Wohngebäude already advances here, and the company consultant is a different record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of refrigeration and air conditioning is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-mechatroniker-kaeltetechnik",
    toId: "de-cleanup2026-fachkraft-arbeitssicherheit",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Occupational safety is a change of occupation. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Overall responsibility for measures and budget sits on Marketingmanager*in. Werbevertriebsmanager*in sits here, so an advertising-sales lead is not a second target. The suggestion called this a promotion. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Campaign communication is neighboring commercial work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Screen and print design is the creative execution. The suggestion called this sideways. Both are catalog level 0. This designer already advances to Grafikdesigner*in. Designing is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Selling advertising is neighboring commercial work. Medienberater*in and Anzeigenverkauf are not stored separately. Medienverkäufer*in sits here. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Steering content is a change of occupation. Content Marketing Manager*in is not stored separately. Content-Manager*in already advances to Digital Marketing Manager*in. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A digital product manager is not stored separately. IT-Produktmanager*in owns digital products. The general product manager is a different record. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medienkaufmann-digital-und-print",
    toId: "de-ausbildung-veranstaltungskaufmann",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Live events are a change from media commerce. Both are catalog level 0. This clerk already advances to Veranstaltungsmanager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a print shop is a change of occupation. A print-shop-only production lead is not stored. This is the manufacturing production manager. Leitung Druckstudio is excluded. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "de-ausbildung-medientechnologe-druckverarbeitung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Print finishing is neighboring press work. Both are catalog level 0. Neither is a promotion. The same pair is stored once.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "de-ausbildung-medientechnologe-siebdruck",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Screen printing is a neighboring print process. Both are catalog level 0. Neither is a promotion. The same pair is stored once.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "de-ausbildung-packmitteltechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Packaging production is neighboring converting work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Screen and print design is a change from running presses. The suggestion called this sideways. Both are catalog level 0. This designer already advances to Grafikdesigner*in.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising on print media is a change from running presses. Medienberater*in sits on Werbevertriebsmitarbeiter*in. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druck",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. This is the manufacturing quality manager. The general quality manager is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druckverarbeitung",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading print finishing is a change of occupation. A finishing-only production lead is not stored. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druckverarbeitung",
    toId: "de-ausbildung-medientechnologe-siebdruck",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Screen printing is neighboring finishing work. Buchbinder*in (industriell) sits on this finisher. Both are catalog level 0. Neither is a promotion. The same pair is stored once.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druckverarbeitung",
    toId: "de-ausbildung-packmitteltechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Packaging converting is neighboring finishing work. Verpackungsmittelmechaniker*in sits on Packmitteltechnolog*in, so that mechanic is not a second target. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-druckverarbeitung",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse work is a change from print finishing. Both are catalog level 0. This specialist already advances to Warehouse Manager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a screen-print shop is a change of occupation. A screen-print-only production lead is not stored. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "de-ausbildung-schilder-und-lichtreklamehersteller",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Sign making is neighboring graphic production. Werbetechniker*in sits on this maker, so that advertising technician is not a second target. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "de-ausbildung-produktveredler-textil",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile finishing is neighboring surface work. Textilveredler*in sits on this finisher. Textildrucktechniker*in prints fabric and is a separate record. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Printing on fabric is a different occupation from industrial screen printing. Techniker*in für Textilsiebdruck and Siebdrucktechniker*in sit here. The suggestion called this sideways, together with Textilveredler*in, which stays a separate sideways link. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Screen and print design is a change from industrial screen printing. Both are catalog level 0. This designer already advances to Grafikdesigner*in.",
  },
  {
    fromId: "de-ausbildung-medientechnologe-siebdruck",
    toId: "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Artistic printmaking is a change from industrial screen printing. Siebdrucker*in and Druckgrafik-Künstler*in sit on Druckgrafiker*in. A self-employed craft founder is not stored. Catalog level 3 is not a promotion.",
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
  ];
}

const mathSoftwareTireRefrigerationMediaPrintRoleLinks = memoize(
  function mathSoftwareTireRefrigerationMediaPrintRoleLinks() {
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
        throw new Error(`Math software tire refrigeration media print link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate math software tire refrigeration media print link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedMathSoftwareTireRefrigerationMediaPrintRoleFilter() {
  return {
    $or: mathSoftwareTireRefrigerationMediaPrintRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  mathSoftwareTireRefrigerationMediaPrintRoleLinks,
  generatedMathSoftwareTireRefrigerationMediaPrintRoleFilter,
};
