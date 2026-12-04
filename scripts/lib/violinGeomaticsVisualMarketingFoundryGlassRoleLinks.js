/**
 * Reviewed links for the violin maker, the geomatics specialist,
 * the visual marketing designer, the foundry mechanic, and five glass trades.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Schauwerbegestalter*in sits on the visual-marketing apprenticeship.
 * Geomatiktechniker*in sits on the GIS specialist.
 * Hüttentechniker*in sits on Verfahrenstechnolog*in Metall.
 * Glasmacher*in (Blastechnik) sits on Glasbläser*in.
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
const LINKS = [
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-zupfinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plucked instruments are the same craft for another instrument family. Saiteninstrumentenbauer*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-holzblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Woodwind making is neighboring instrument making in wood. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-klavier-cembalobauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Keyboard instruments are larger, with the same material knowledge. Klavierbauer*in sits on Klavier- und Cembalobauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-tischler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Joinery is woodworking without instrument making. The occupation record is excluded. Tischler*in already advances to Tischlermeister*in and Möbelrestaurator*in. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-holzbildhauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fine shaped woodwork is a change from instrument making. The occupation record is excluded. Holzbildhauer*in also sits on Bildhauer*in, which is a separate record. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-ausbildung-musikfachhaendler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling instruments uses the same instrument knowledge in retail. Instrumentenverkäufer*in and Musikalienhändler*in sit on Musikfachhändler*in. Both are catalog level 0. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-geigenbauer",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in, who makes and restores instruments across families. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-ausbildung-vermessungstechniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Field surveying is neighboring capture of geographic data. Geomatiker*in (technisch) sits on the surveyor. Both are catalog level 0. The records stay separate.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-cleanup2026-kartograf",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Map design is neighboring geographic visualization. Kartograf*in (technisch) sits on this apprenticeship. The stored cartographer is catalog level 3. That rank is not a promotion.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Daten- und Prozessanalyse is not stored separately. This is the IT apprenticeship for software and systems. The suggestion called it sideways. Moving from geospatial field work into IT is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Techniker*in Vermessung and Techniker*in Geoinformatik are not stored. Geomatiktechniker*in and GIS-Techniker*in sit on this specialist, who turns land data into maps and models. Catalog level 3 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-cleanup2026-geoinformatiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Geoinformatik is this geoinformatics role. GIS-Spezialist*in and Geodatenanalyst*in sit here, so the GIS analyst is the same record. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-ausbildung-bauzeichner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Bauzeichner*in is the former title of this construction designer, who prepares building drawings. Bauvermessung is not stored separately. The excluded technical drafter is unused. Construction drawing is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "de-cleanup2026-landschaftsplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Landscape planning uses geographic data for land use and habitats. Catalog level 3 is not a promotion. Planning landscapes is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-geomatiker",
    toId: "http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The stored drone pilot flies unmanned aircraft for commercial work. A surveying-only pilot is not stored separately. Drohneningenieur*in is an engineer and stays a separate role. Flying a drone is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Screen and print graphics are neighboring visual work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Marketing communication plans campaigns rather than building displays. The suggestion called this sideways. Both are catalog level 0. Moving from making visuals into communication is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Art Director*in für Werbung sits on an excluded artistic director. Art Directors sits on Kreativdirektor*in, who leads creative teams. Catalog level 5 is creative leadership, not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Marketing strategy and responsibility sit on Marketingmanager*in. Catalog level 5 is not a promotion of this apprenticeship. Tourismusmarketingmanager*in is a different role.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Spatial design sits on Innenarchitekt*in. Messebauer*in is not stored separately. Catalog level 3 is not a promotion. Designing interiors is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-gestalter-visuelles-marketing",
    toId: "de-cleanup2026-social-media-content-creator",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital content sits on Social Media Content Creator. Social Media Manager*in manages channels and is a different role. Making digital content is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-technischer-modellbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Pattern and prototype making is neighboring work for casting molds. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-werkzeugmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Tool and mold making is neighboring metal work. The occupation record is excluded. Both are catalog level 0. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-verfahrenstechnologe-metall",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Hüttentechniker*in sits on Verfahrenstechnolog*in Metall, who produces and forms metal. Verfahrensmechaniker*in Hüttentechnik is not stored separately. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is the broader metal profile. Both are catalog level 0. This mechanic already advances to Industriemeister*in, so a foundry master is not stored again.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-zerspanungsmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Machining finishes cast parts. The occupation record is excluded. Both are catalog level 0. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Werkstofftechnik and Gießereitechnik study sit on Werkstoffingenieur*in. Fachkraft für Werkstofftechnik sits there. Gießereitechnik is not stored separately. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-giessereimechaniker",
    toId: "de-ausbildung-metallbildner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Artistic metal forming is a change from production casting. Kunstschmied*in (nah verwandt) sits on Metallbildner*in. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Surface finishing is neighboring decorative glass work. Both are catalog level 0. Neither is a promotion. The same pair is stored once, from this painter.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Porcelain and ceramics add forming to the decorative work. Keramikgestalter*in sits on this potter and on Figurenkeramformer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-glaser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Leaded glass and building glazing are neighboring glass work. Both are catalog level 0. Glaser*in already advances to Glasermeister*in.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Produktdesign sits on Produktdesigner*in. Kommunikationsdesign is not stored. Fachkraft für Produktdesign sits on Industriedesigner*in, a separate record. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital and print design uses the same visual skill on screen and paper. Both are catalog level 0. Moving off glass and porcelain is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fine detail work in precious metal is a change from painting glass and porcelain. Goldschmied*in sits on Gold- und Silberschmied*in. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-schilder-und-lichtreklamehersteller",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Signs and illuminated advertising put design on glass and other surfaces. Werbetechniker*in sits on this maker. The excluded sign maker is unused. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glas-porzellanmaler",
    toId: "de-ausbildung-maler-und-lackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Kirchenmaler*in and Fassadenmaler*in are not stored separately. Maler*in und Lackierer*in coats buildings. Both are catalog level 0. Painting buildings is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-ausbildung-glasblaeser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Craft glass forming is neighboring work with a different focus. Glasmacher*in (Blastechnik) sits on the blower. Industrial Glasmacher*in stays a separate record. Both are catalog level 0. The reverse pair is not stored again.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Surface finishing is neighboring glass work. Both are catalog level 0. Neither is a promotion. The reverse pair is not stored again.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-ausbildung-verfahrensmechaniker-glastechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial glass production is neighboring glass work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring precision manufacture. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-ausbildung-chemielaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The laboratory is where the glass apparatus is used. Analysis is a different occupation from making the apparatus. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Werkstofftechnik sits on Werkstoffingenieur*in. Fachkraft für Werkstofftechnik sits there. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-glasapparatebauer",
    toId: "de-cleanup2026-medizintechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Medizinprodukte-Techniker*in sits on Medizintechniker*in, who services clinical devices. Making glass medical products is not stored separately. Catalog level 2 is not a promotion. Medical devices are a change of occupation.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Finishing a formed piece is neighboring glass work. Both are catalog level 0. Neither is a promotion. The reverse pair is not stored again.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-ausbildung-glasmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial glass production is neighboring forming. Glasmacher*in (Blastechnik) sits on this blower. The industrial record stays separate. Both are catalog level 0. The reverse pair is not stored again.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-ausbildung-glas-porzellanmaler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Painting on glass is neighboring decorative work. Porzellanmaler*in sits on Glas- und Porzellanmaler*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Produktdesign sits on Produktdesigner*in. Glasdesign is not stored. Glasdesigner*in sits on an excluded potter. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fine work with flame and heat is a change into precious metal. Goldschmied*in sits on Gold- und Silberschmied*in. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glasblaeser",
    toId: "de-ausbildung-schilder-und-lichtreklamehersteller",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leuchtreklamehersteller*in sits on this maker of signs and illuminated advertising. Leuchtröhrenglasbläser*in is excluded and unused. Both are catalog level 0. Advertising signs are a change of occupation.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "de-ausbildung-verfahrensmechaniker-glastechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The suggestion treats this process mechanic as the modern neighboring occupation. Both are catalog level 0. Neither is a promotion. The records stay separate.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "de-ausbildung-flachglastechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Flat glass is neighboring industrial glass production. Glastechnologe*in sits on Flachglastechnologe*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Surface finishing is neighboring glass work. Both are catalog level 0. Neither is a promotion. Flachglastechnologe*in is already sideways with this finisher, which is a different pair.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "de-ausbildung-maschinen-und-anlagenfuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running production plant is neighboring plant work. Anlagenführer*in sits on Maschinen- und Anlagenführer*in. Both are catalog level 0. This operator already advances to Industriemechaniker*in and Zerspanungsmechaniker*in.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Werkstofftechnik sits on Werkstoffingenieur*in. Verfahrenstechnik is not stored separately. Verfahrensingenieur*in is a separate record. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-glasmacher",
    toId: "de-ausbildung-industriekeramiker-anlagentechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial ceramics uses related high-temperature plant processes. Keramikanlagenführer*in sits on this plant-technology apprenticeship. The craft potter is a different apprenticeship. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-glasveredler",
    toId: "de-ausbildung-glaser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building glazing is neighboring glass work. Both are catalog level 0. Glaser*in already advances to Glasermeister*in.",
  },
  {
    fromId: "de-ausbildung-glasveredler",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Produktdesign sits on Produktdesigner*in. Glasdesign is not stored. Glasdesigner*in sits on an excluded potter. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-glasveredler",
    toId: "de-ausbildung-graveur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Engraving is a related finishing technique. The stored Graveur*in works in metal, glass, and wood. Glasgraveur*in is excluded and unused. Both are catalog level 0. Engraving is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-glasveredler",
    toId: "de-ausbildung-schilder-und-lichtreklamehersteller",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Signs and illuminated advertising put design on glass and other surfaces. Werbetechniker*in sits on this maker. Both are catalog level 0. Making advertising signs is a change of occupation.",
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
  ];
}

const violinGeomaticsVisualMarketingFoundryGlassRoleLinks = memoize(
  function violinGeomaticsVisualMarketingFoundryGlassRoleLinks() {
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
        throw new Error(`Violin geomatics visual marketing foundry glass link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate violin geomatics visual marketing foundry glass link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedViolinGeomaticsVisualMarketingFoundryGlassRoleFilter() {
  return {
    $or: violinGeomaticsVisualMarketingFoundryGlassRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  violinGeomaticsVisualMarketingFoundryGlassRoleLinks,
  generatedViolinGeomaticsVisualMarketingFoundryGlassRoleFilter,
};
