/**
 * Reviewed links for the toy maker, the immersive-media designer, the insulation worker,
 * the industrial clerk, the industrial ceramicist, and the IT systems electronics technician.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Industrie-Isolierer*in is Isolierfacharbeiter*in.
 * Fachinformatiker*in is one apprenticeship.
 * Isolierfacharbeiter*in already advances to the insulation trade.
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
const LINKS = [
  {
    fromId: "de-ausbildung-holzspielzeugmacher",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Furniture and interior woodwork are neighboring wood craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-holzspielzeugmacher",
    toId: "de-ausbildung-geigenbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Instrument making is neighboring fine woodwork. The suggestion called this a change of occupation. Drechsler*in is already sideways with Geigenbauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzspielzeugmacher",
    toId: "de-ausbildung-technischer-modellbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Pattern and prototype making is small-parts work from a model. Both are catalog level 0. Making technical models is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-holzspielzeugmacher",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Produktdesign sits on Produktdesigner*in. Spielzeugdesign is not stored separately. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-holzspielzeugmacher",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Toy retail is not stored separately. Einzelhandelskaufmann/frau sits on this retail apprenticeship. Both are catalog level 0. This clerk already advances to Filialleiter*in. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Screen and print graphics are neighboring visual work, with less 3D and interaction. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Anwendungsentwicklung is not stored separately. This is the IT apprenticeship for software and systems. The suggestion called it sideways. Building the application is a change of occupation from designing the experience.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "de-cleanup2026-digital-games-designer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Game design is neighboring interactive-world work. Game Designer*in sits on this designer. Digital Games Entwickler*in programs games and is a separate record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "3D visualization uses the same kind of software. 3D-Künstler*in sits on this modeler. 3D-Animator*in is a separate record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interface design is neighboring guidance through a digital product. UX-Designer*in also sits on Web-Designer*in, which is a separate record. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Art Directors sits on Kreativdirektor*in, who leads creative teams. The advertising art director is excluded. Catalog level 5 is creative leadership, not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-gestalter-immersive-medien",
    toId: "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Software product management steers a product rather than building the experience. KI-Produktmanager*in and the general product manager are separate records. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-ausbildung-dachdecker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Roofing is neighboring insulation and building protection. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This roofer already advances to Dachdeckermeister*in.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-ausbildung-stuckateur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Facade insulation systems are neighboring finishing work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This plasterer already advances to Stuckateurmeister*in.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-ausbildung-trockenbaumonteur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Drywall uses insulation materials in interior fitting. Trockenbauer*in sits on this fitter. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-ausbildung-anlagenmechaniker-shk",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building services keep insulation relevant, and the work is heating, plumbing, and ventilation. SHK-Anlagenmechaniker*in sits on this mechanic. Both are catalog level 0. Building services are a change of occupation.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-ausbildung-anlagenmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial plant and pipe systems sit on this mechanic. Rohrleitungsbauer*in is an alternate title there. Leitungsbauer*in für Infrastrukturtechnik lays buried lines and is a separate record. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on insulation and renovation is a change of occupation. Catalog level 3 is not a promotion. Energieberater*in für Wohngebäude already advances here.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-cleanup2026-techniker-hlkt",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building-services technology is the nearer technician qualification. Techniker*in für Bau sits on Bauingenieurtechniker*in, a separate record. Catalog level 2 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-isolierfacharbeiter",
    toId: "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Energie- und Gebäudetechnik sits on this planner of building energy systems. Energietechnikingenieur*in plans energy plants and is a separate record. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "de-ausbildung-kaufmann-frau-bueromanagement",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Office management is neighboring commercial work with a broader office brief. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Wholesale and foreign trade are neighboring commercial work, with trade instead of production. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forwarding is neighboring commercial work with the focus on logistics. Speditionskaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse work is the operative side of goods handling. Both are catalog level 0. This specialist already advances to Warehouse Manager*in. Warehouse work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Buying specializes in procurement. An industrial scheduler is not stored separately. Transportdisponent*in schedules transport and is a separate record. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Bookkeeping is the numbers work. The suggestion called this sideways. Finanzcontroller*in manages budgets at catalog level 5 and is a separate record. Catalog level 2 is not a promotion. Accounting is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-industriekaufmann-frau",
    toId: "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Personalkaufmann/frau is not stored separately. Personalreferent*in sits on Personalmanager*in. Catalog level 4 is not a promotion. Human resources is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Craft ceramics is the neighboring trade in the same material. Keramikgestalter*in sits on this potter. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "de-ausbildung-verfahrensmechaniker-glastechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial glass uses related high-temperature processes. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Mineral processing is the neighboring industrial production. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "de-ausbildung-chemikant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Chemical plant operation is a change from ceramic production. Both are catalog level 0. Running a chemical plant is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "de-ausbildung-maschinen-und-anlagenfuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running production plant is neighboring plant work. Anlagenführer*in sits on this operator. Both are catalog level 0. This operator already advances to Industriemechaniker*in and Zerspanungsmechaniker*in.",
  },
  {
    fromId: "de-ausbildung-industriekeramiker-anlagentechnik",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Werkstofftechnik sits on Werkstoffingenieur*in. Fachkraft für Werkstofftechnik sits there. A ceramics degree is not stored separately. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Systemintegration is not stored separately. This is the IT apprenticeship for software and systems. Digitale Vernetzung is the same record. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-ausbildung-elektroniker-informations-systemtechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Information and systems electronics is the electrical side of the same systems. Systemelektroniker*in also sits on Informationselektroniker*in, a separate record. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-ausbildung-kaufmann-frau-it-system-management",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "IT-Kaufmann/frau sits on this commercial IT apprenticeship. Informatikkaufmann/frau is not stored separately. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-ausbildung-mechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mechatronics adds mechanics to electrics and electronics. Both are catalog level 0. This mechanic already advances to Industriemeister*in. Mechatronics is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-ausbildung-elektroniker-betriebstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial plant electrics replace IT systems. Betriebselektroniker*in sits on this electrician. Both are catalog level 0. Plant electrics are a change of occupation.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "IT-Techniker*in sits on this network technician, who installs and runs information systems. A state-certified IT technician and a network administrator are not stored separately. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Informatik sits on Informatiker*in, a computer-science researcher. Electrical engineering is not stored as one general degree. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-it-system-elektroniker",
    toId: "de-cleanup2026-cybersecurity-engineer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "IT-Sicherheitsingenieur*in sits on this security engineer. IT-Sicherheitsberater*in advises and is a separate record. Catalog level 3 is a specialization, not a promotion of this apprenticeship.",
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
  ];
}

const toyImmersiveInsulationClerkCeramicsItRoleLinks = memoize(
  function toyImmersiveInsulationClerkCeramicsItRoleLinks() {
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
        throw new Error(`Toy immersive insulation clerk ceramics it link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate toy immersive insulation clerk ceramics it link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedToyImmersiveInsulationClerkCeramicsItRoleFilter() {
  return {
    $or: toyImmersiveInsulationClerkCeramicsItRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  toyImmersiveInsulationClerkCeramicsItRoleLinks,
  generatedToyImmersiveInsulationClerkCeramicsItRoleFilter,
};
