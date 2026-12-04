/**
 * Reviewed links for the burner, the bookbinder, the bookseller,
 * the brush maker, the surgical-instrument mechanic, the distiller,
 * and the wood turner.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Destillateur also sits on Brenner. Both apprenticeships stay.
 * Verlagskaufmann and the publishing salesperson sit on the media merchant.
 * Fruchtsafttechnologe is the fruit-juice apprenticeship.
 * Parfümchemiker and Duftchemiker sit on the cosmetic chemist.
 * Holzbildhauer also sits on the sculptor, which is not a second target.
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

const LINKS = [
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-ausbildung-destillateur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Agricultural distillation and spirits blending are neighboring work. Destillateur*in also sits on Brenner*in. The records stay separate: one distils farm raw materials, the other blends and finishes spirits. Both are catalog level 0. Neither is a promotion. The same pair was suggested from Destillateur*in and is stored once.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-ausbildung-brauer-maelzer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Brewing uses the same fermentation and process work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-ausbildung-weintechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cellar work and fermentation are neighboring beverage production. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-ausbildung-fachkraft-lebensmitteltechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial food production is neighboring process work. Lebensmitteltechniker*in sits on this specialist. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-ausbildung-fachkraft-fruchtsafttechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Fruit-juice production is neighboring beverage work. Fruchtsafttechnologe*in is this apprenticeship. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Advice and service are a change of occupation. Spirituosenberater*in is not stored. Bier-Sommelier*in is excluded. The catalog ranks this sommelier at 2. It is not a promotion. This sommelier already advances to Food-&-Beverage-Manager*in, so that manager is not a second target.',
  },
  {
    fromId: 'de-ausbildung-brenner',
    toId: 'de-cleanup2026-qualitaetsmanager-lebensmittel',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Quality management is control rather than production. The catalog ranks this manager at 4. It is not a promotion. Lebensmittelprüfer*in and Lebensmittelsensoriker*in already advance here.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'de-ausbildung-brauer-maelzer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Brewing uses the same fermentation and process chain. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'de-ausbildung-weintechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cellar work and fermentation are neighboring beverage production. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'de-ausbildung-chemikant',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Chemical-plant distillation is a change of occupation. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. Produktionsfachkraft Chemie already advances to this chemical technician.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'de-ausbildung-fachkraft-lebensmitteltechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial food production is neighboring process work. Lebensmitteltechniker*in sits on this specialist. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Perfume formulation is a change of occupation into cosmetic chemistry. Parfümchemiker*in and Duftchemiker*in sit on this chemist. The catalog ranks it at 3. It is not a promotion. Chemiker*in is already sideways with this chemist, so that chemist is not a second target.',
  },
  {
    fromId: 'de-ausbildung-destillateur',
    toId: 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Advice and service are a change of occupation. Spirituosenberater*in is not stored. Bier-Sommelier*in is excluded. The catalog ranks this sommelier at 2. It is not a promotion. This sommelier already advances to Food-&-Beverage-Manager*in, so that manager is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-medientechnologe-druckverarbeitung',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial print finishing is neighboring binding work. Buchbinder*in (industriell) sits on this technologist. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-packmitteltechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Packaging production is neighboring paper converting. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-sattler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Leather covers and saddlery are neighboring leather craft. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-papiertechnologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Paper manufacturing is a change of occupation into making the material. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-medientechnologe-siebdruck',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Screen printing is neighboring graphic finishing. Siebdrucker*in sits on this technologist. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Library work is a change of occupation onto the knowledge side of books. The catalog ranks this librarian at 5. It is not a promotion. Archivist*in is a different stored profession and is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buchbinder',
    toId: 'de-ausbildung-mediengestalter-digital-und-print',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Design is a change of occupation. This is the print-design apprenticeship. Mediengestalter*in Bild und Ton is audiovisual and is not this target. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'de-ausbildung-kaufmann-frau-einzelhandel',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'General retail is a change of occupation out of the bookshop. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. Verkäufer*in already advances to this retailer, so that salesperson is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'de-ausbildung-medienkaufmann-digital-und-print',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Publishing commerce is neighboring book-trade work. Verlagskaufmann/frau and Medienvertriebskaufmann/frau sit on this role, so the publisher clerk and the field-sales suggestion are not second targets. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'de-ausbildung-fachkraft-medien-informationsdienste',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Library and archive information work is a change of occupation. The suggestion called this sideways. Fachangestellte*r für Medien- und Informationsdienste is this apprenticeship. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Editing is a change of occupation into the content of the book. The suggestion called this a promotion. The catalog ranks this editor at 3. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'de-ausbildung-veranstaltungskaufmann',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Readings and events are a change of occupation into event work. Both are catalog level 0. It is not a promotion. This event clerk already advances to Veranstaltungsmanager*in, so that manager is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buchhaendler',
    toId: 'de-cleanup2026-online-shop-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Running an online shop is a change of occupation out of the bookshop. The catalog ranks this manager at 4. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-ausbildung-kunststoff-kautschuktechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Plastic parts for brushes are neighboring production. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is this technologist. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-ausbildung-maschinen-und-anlagenfuehrer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Operating production plant is neighboring manufacturing work. Both are catalog level 0. Neither is a promotion. This operator already advances to Industriemechaniker*in, so that mechanic is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-ausbildung-textilgestalter-handwerk',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Textile handcraft is a change of occupation. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-ausbildung-holzmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wooden handles and bodies are neighboring wood production. Holztechniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Holztechniker*in, so that technician is not a second target.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-cleanup2026-produktionsleiter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Leading a factory is a change of occupation. The suggestion called this a promotion. The catalog ranks this manager at 5. It is not a promotion. Industriemeister*in already advances to this manager.',
  },
  {
    fromId: 'de-ausbildung-buersten-pinselmacher',
    toId: 'de-ausbildung-maler-und-lackierer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Using brushes is a change of occupation into painting. Both are catalog level 0. It is not a promotion. This painter already advances to Schiffslackierer*in, so that specialist is not a second target.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-ausbildung-feinwerkmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Precision mechanics in other industries is neighboring workshop work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-ausbildung-zerspanungsmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'CNC machining is neighboring precision metalwork. Both are catalog level 0. Neither is a promotion. Maschinen- und Anlagenführer*in already advances to this machinist.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-ausbildung-werkzeugmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Toolmaking is neighboring metalwork. Both are catalog level 0. Neither is a promotion. This toolmaker already advances to Industriemeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-ausbildung-orthopaedietechnik-mechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Making orthopaedic aids is neighboring medical-device work. Bandagist*in is not stored separately. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-cleanup2026-medizintechniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Maintaining clinical equipment is a change of occupation. The suggestion called this a promotion. Medizinprodukte-Techniker*in sits on this technician. The catalog ranks it at 2. It is not a promotion. This technician already advances to Clinical Application Specialist.',
  },
  {
    fromId: 'de-ausbildung-chirurgiemechaniker',
    toId: 'de-ausbildung-zahntechniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Dental prosthetics are a change of occupation into a different medical workshop. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-tischler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Joinery is the broader neighboring wood craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This joiner already advances to Tischlermeister*in and Möbelrestaurator*in, so those later posts are not second targets.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-holzmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial wood processing is neighboring production. Holztechniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Holztechniker*in, so that technician is not a second target.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-holzbildhauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Carving is neighboring shaped woodwork. Holzbildhauer*in also sits on Bildhauer*in, which is not a second target. The occupation record is excluded. Both apprenticeships are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-geigenbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Instrument making is neighboring fine woodwork. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-holzspielzeugmacher',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Toy making is neighboring small woodwork. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-ausbildung-buersten-pinselmacher',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Brush making is neighboring small-parts craft, including turned handles. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-drechsler',
    toId: 'de-cleanup2026-produktdesigner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Design is a change of occupation out of making. The catalog ranks this designer at 3. It is not a promotion. Technische*r Produktdesigner*in is already sideways with this designer, so that drafter is not a second target.',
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
  ];
}


const burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks = memoize(
  function burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks() {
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
        throw new Error(`Burner bookbinder bookseller brush surgical distiller turner link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate burner bookbinder bookseller brush surgical distiller turner link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedBurnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleFilter() {
  return {
    $or: burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks,
  generatedBurnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleFilter,
};
