/**
 * Reviewed links for the electrician, the pool specialist, the fruit-juice
 * specialist, the wood and building protection specialist, the tannery
 * specialist, the leather processor, and the market-research specialist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Elektrotechniker*in sits on Elektroingenieur*in.
 * Bäderleiter*in sits on Sportstättenmanager*in.
 * The tannery and the leather processor are stored once.
 * Marktforscher*in and Leitung Marktforschung sit on Marktforschungsanalyst*in.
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

const LINKS = [
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building installation is neighboring electrical work. Elektroniker*in für Gebäudesystemintegration sits on this record. The catalog ranks it at 4. It is the building specialization, not a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "de-ausbildung-elektroniker-automatisierungstechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial controls are neighboring electrical work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. Automatisierungstechniker*in also sits on Mechatroniker*in, which stays a separate target.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Mechanics plus electrics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechatronic technician already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "de-ausbildung-it-system-elektroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Networks and communications hardware are neighboring electrical work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "de-ausbildung-elektroniker-geraete-systeme",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Devices and components are neighboring electrical work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "An engineering degree is a change of occupation into design. The suggestion called this a promotion. Elektrotechniker*in sits on this engineer, so that technician suggestion is not a second target. The catalog ranks it at 3. Elektroingenieur*in für Energietechnik is a separate specialization.",
  },
  {
    fromId: "de-ausbildung-elektroniker",
    toId: "http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on efficiency and photovoltaics is a change of occupation. The catalog ranks this adviser at 3. It is not a promotion. This adviser already advances to Gebäudeenergieberater*in, so that adviser is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Pool supervision is neighboring water safety. Bademeister*in sits on both records. They stay separate: one runs the pool, the other watches the water. The public-sector lifeguard is excluded. The catalog ranks this lifeguard at 1. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Teaching swimming is a change of occupation out of running the pool. The suggestion called this sideways. The catalog ranks this teacher at 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "de-ausbildung-sport-und-fitnesskaufmann",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running a sports facility is neighboring operations work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Wastewater treatment shares the water-treatment core. Fachkraft für Abwassertechnik is this apprenticeship. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "de-ausbildung-anlagenmechaniker-shk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building water and heating plant is neighboring technical work. The manufacturing plant mechanic is a different record. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Installateur- und Heizungsbauermeister*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building care is neighboring operations work. Facility-Mitarbeiter*in maps here. Both are catalog level 0. Neither is a promotion. This caretaker already advances to Facility Manager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a sports facility is a change of occupation. The suggestion called this a promotion. Manager*in eines Schwimmbads sits here, so Bäderleiter*in is not a second target. The catalog ranks this manager at 5.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "de-ausbildung-umwelttechnologe-wasserversorgung",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Drinking-water supply is a change of occupation out of leisure. Fachkraft für Wasserversorgungstechnik is this apprenticeship. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-baederbetriebe",
    toId: "de-ausbildung-veranstaltungskaufmann",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Events are a change of occupation out of pool operation. Both are catalog level 0. It is not a promotion. This event clerk already advances to Veranstaltungsmanager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-fruchtsafttechnik",
    toId: "de-ausbildung-brauer-maelzer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Brewing is neighboring beverage production. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-fruchtsafttechnik",
    toId: "de-ausbildung-weintechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Cellar work and fermentation are neighboring beverage production. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-fruchtsafttechnik",
    toId: "de-ausbildung-fachkraft-lebensmitteltechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial food production is neighboring process work. Lebensmitteltechniker*in sits on this specialist, so that technician suggestion is not a second target. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-fruchtsafttechnik",
    toId: "de-ausbildung-maschinen-und-anlagenfuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Operating production plant is neighboring manufacturing work. Both are catalog level 0. Neither is a promotion. This operator already advances to Industriemechaniker*in, so that mechanic is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-fruchtsafttechnik",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is control rather than production. The catalog ranks this manager at 4. It is not a promotion. Lebensmittelprüfer*in and Lebensmittelsensoriker*in already advance here.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-bauwerksabdichter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Waterproofing is neighboring building protection. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-zimmerer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Timber construction is neighboring wood protection. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This carpenter already advances to Holzbau-Meister*in and Holzbautechniker*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-dachdecker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The roof is neighboring work on the building envelope. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This roofer already advances to Dachdeckermeister*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-maler-und-lackierer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Coating is neighboring surface protection. Both are catalog level 0. Neither is a promotion. This painter already advances to Schiffslackierer*in, so that specialist is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-stuckateur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Facade plaster is neighboring building protection. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This plasterer already advances to Stuckateurmeister*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-isolierfacharbeiter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Insulation is neighboring protection work. Both are catalog level 0. Neither is a promotion. This insulator already advances to Wärme-, Kälte- und Schallschutzisolierer*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A technician qualification is a change of occupation into planning. The suggestion called this a promotion. Bautechniker*in is not stored separately. The catalog ranks this technician at 2. This technician already changes into Bauingenieur*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Renovation advice is a change of occupation. The catalog ranks this adviser at 3. It is not a promotion. Energieberater*in für Wohngebäude already advances here, so that adviser is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-fachkraft-lederverarbeitung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Making leather goods is the neighboring downstream stage. Both are catalog level 0. Neither is a promotion. The same pair was suggested from the leather processor and is stored once.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-chemielaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Laboratory work is a change of occupation out of tannery production. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-chemikant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical process plant is neighboring production. Both are catalog level 0. Neither is a promotion. Produktionsfachkraft Chemie already advances to this chemical technician.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-textil-und-modenaeher",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Garment sewing is a change of occupation out of tanning. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. This sewer already advances to Textil- und Modeschneider*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-produktveredler-textil",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Textile finishing is neighboring chemical treatment of a material. Verfahrensmechaniker*in Textil maps here. Textilveredler*in sits on this finisher. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-ausbildung-sattler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Saddlery is a change of occupation from making leather into making goods. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a factory is a change of occupation. The suggestion called this a promotion. The catalog ranks this manager at 5. It is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederherstellung-gerbereitechnik",
    toId: "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Pollution control is a change of occupation out of tanning. The catalog ranks this technician at 3. It is not a promotion. This technician already advances to Umweltbeauftragte*r.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederverarbeitung",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Saddlery is neighboring leather craft. Lederwarenmacher*in sits on both records. They stay separate: one makes leather goods, the other makes saddlery. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederverarbeitung",
    toId: "de-ausbildung-massschuhmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bespoke shoemaking is neighboring leather craft. Schuhmacher*in (Maßarbeit) sits here. Both are catalog level 0. Neither is a promotion. Schuhfertiger*in already advances to this shoemaker, so the industrial finisher is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederverarbeitung",
    toId: "de-ausbildung-orthopaedieschuhmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Orthopaedic shoemaking is neighboring leather craft with a medical fit. It also sits, as a related title, on Maßschuhmacher*in. Both records stay. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederverarbeitung",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Upholstery is neighboring covering work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-lederverarbeitung",
    toId: "de-ausbildung-textil-und-modenaeher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Sewing is neighboring making of goods. Both are catalog level 0. Neither is a promotion. This sewer already advances to Textil- und Modeschneider*in, so that tailor is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Marketing support uses the same commercial information in another way. The catalog ranks this assistant at 2. It is neighboring support work, not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Marketing communication is a change of occupation out of research. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "de-cleanup2026-performance-marketing-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running digital campaigns is a change of occupation. The suggestion called this sideways. Online-Marketing-Manager*in sits here. The excluded online marketer is unused. The catalog ranks this manager at 4. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A study path into independent research is a change of occupation from the apprenticeship. The suggestion called this a promotion. Marktforscher*in and Leitung Marktforschung sit here, so the study-lead suggestion is not a second target. The catalog ranks this analyst at 3.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Data science is a change of occupation into a broader analysis role. The suggestion called this a promotion. The catalog ranks this scientist at 3. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-markt-sozialforschung",
    toId: "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Product decisions are a change of occupation out of research. The suggestion called this a promotion. This is the general product manager. The catalog ranks it at 4. It is not a promotion.",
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
  ];
}

const electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks = memoize(
  function electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks() {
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
        throw new Error(`Electrician pool juice wood protection tannery leather market link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate electrician pool juice wood protection tannery leather market link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedElectricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleFilter() {
  return {
    $or: electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks,
  generatedElectricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleFilter,
};
