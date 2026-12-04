/**
 * Reviewed links for the candle maker, the piano and harpsichord maker,
 * the confectioner, the plastics and rubber technologist, the coatings laboratory technician,
 * the agricultural and construction machinery mechatronic technician, and the factory porcelain painter.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the plastics technologist.
 * Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik.
 * Pâtissier*in sits on the excluded head pastry chef.
 * Baumaschinenservicetechniker*in sits on Techniker*in für Baumaschinen.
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

const LINKS = [
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a factory is a change of occupation. The suggestion called this a promotion. This is the manufacturing production manager. The media production manager is a different record. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. The suggestion called this a promotion. This is the manufacturing quality manager. The general quality manager and the food quality manager are different records. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-kunststoff-kautschuktechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Casting and moulding is neighboring forming work. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is this technologist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Casting and forming ceramics is neighboring shaping work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-chemikant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running a chemical plant produces substances at scale. The suggestion called this sideways. Both are catalog level 0. Plant operation is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-packmitteltechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Making packaging is neighboring production. Verpackungsmitteltechnolog*in and Verpackungsmittelmechaniker*in sit on Packmitteltechnolog*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-gestalter-visuelles-marketing",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Shop and display design uses the products in visual marketing. Schauwerbegestalter*in sits on this designer. Both are catalog level 0. Display design is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kerzenhersteller-wachsbildner",
    toId: "de-ausbildung-florist",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Floral work is another decorative craft. Blumenbinder*in sits on Florist*in. Both are catalog level 0. Floristry is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in, who makes and restores instruments across families. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-ausbildung-orgelbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Organs are neighboring keyboard and wind instruments. Harmoniumbauer*in is not stored separately. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-ausbildung-zupfinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plucked instruments are neighboring instrument making in wood. Saiteninstrumentenbauer*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-ausbildung-tischler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Joinery is woodworking without instrument making. The suggestion called this sideways. The occupation record is excluded. Both are catalog level 0. Tischler*in already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage and event technology uses sound and staging. Veranstaltungstechniker*in sits on this specialist. Both are catalog level 0. Stage work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-klavier-cembalobauer",
    toId: "de-ausbildung-musikfachhaendler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling instruments uses the same instrument knowledge in retail. Musikalienhändler*in and Instrumentenverkäufer*in sit on Musikfachhändler*in. Both are catalog level 0. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running a café or pastry shop sits on Restaurantmanager*in, including Caféleiter*in. A confectionery-only manager is not stored. The suggestion called this a promotion. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "de-ausbildung-fachkraft-lebensmitteltechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial food production is neighboring production work. Lebensmitteltechniker*in sits on this apprenticeship, so that title is not a second target. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "de-cleanup2026-lebensmitteltechnologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of occupation into food-process development and quality. The suggestion named Lebensmitteltechniker*in as a promotion. That title sits on Fachkraft für Lebensmitteltechnik. This technologist is the stored qualification. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "de-cleanup2026-produktentwickler-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Developing food products is a change into recipe and product work. Rezepturentwickler*in Lebensmittel sits here. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "de-ausbildung-suesswarentechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial confectionery is neighboring sweet production. Fachkraft für Süßwarentechnik is this technologist. The candy-machine operator is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "de-ausbildung-koch",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into another kitchen craft. The suggestion called this sideways. The occupation record is excluded. Fachkraft Küche already advances to this cook, so that assistant is not a second target. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Nutrition advice is a change into a health profession. Ernährungsberater*in sits on the excluded prepared-meals nutritionist. Ernährungstherapeut*in is the stored dietitian, including Diätologe*in. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-konditor",
    toId: "http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Teaching the trade is a change into vocational education. A nutrition-only teacher is not stored. Berufsschullehrer*in für Lebensmittelservice is excluded. This is the vocational teacher. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Kunststoffingenieur*in sits on Ingenieur*in für synthetische Materialien. A state-certified Kunststofftechniker*in is not stored separately. Kunststofftechniker*in sits on this apprenticeship. The suggestion called the degree a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a factory is a change of occupation. The suggestion called this a promotion. The catalog ranks this manager at 5. It is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. The suggestion called this a promotion. This is the manufacturing quality manager. The general quality manager is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-ausbildung-werkzeugmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Mould making is neighboring tool work. The occupation records are excluded. Both are catalog level 0. Neither is a promotion. This toolmaker already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is neighboring machine maintenance. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-ausbildung-chemikant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical production is neighboring process work for polymers. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-ausbildung-mechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mechatronics adds electrics and control to plastics processing. The suggestion called this sideways. Both are catalog level 0. This mechanic already advances to Industriemeister*in. Mechatronics is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Application support is not stored. The chemical application specialist is excluded. Technische*r Vertriebsmitarbeiter*in advises and sells. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kunststoff-kautschuktechnologe",
    toId: "de-cleanup2026-fachkraft-arbeitssicherheit",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Occupational safety is a change into workplace protection. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-cleanup2026-chemieingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Coatings chemistry sits on Chemieingenieur*in, including Ingenieur*in für Chemietechnik. Verfahrensingenieur*in is the separate process engineer and is not a second target. A paint-only chemical technician is not stored. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. The suggestion called this a promotion. This is the manufacturing quality manager. The general quality manager is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-ausbildung-chemielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "General chemical laboratory work is neighboring laboratory work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-ausbildung-fahrzeuglackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Painting vehicles applies coatings outside the laboratory. The suggestion called this sideways. The transport-equipment painter is excluded. This apprenticeship is in Automotive. Both are catalog level 0. Applying paint is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-ausbildung-chemikant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical production is neighboring process work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial coating is neighboring surface process work. Verfahrenstechnolog*in Beschichtungstechnik is this mechanic. Oberflächenbeschichter*in is galvanic coating and is not a second target. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Application support is not stored. The chemical application specialist is excluded. Technische*r Vertriebsmitarbeiter*in advises and sells coatings. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-lacklaborant",
    toId: "de-ausbildung-maler-und-lackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building painting is a change from laboratory formulation. Both are catalog level 0. This painter already advances to Schiffslackierer*in, so that specialist is not a second target.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "http://data.europa.eu/esco/occupation/b0480558-269d-4903-9bc7-f390cd6a6964",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Baumaschinenservicetechniker*in sits on Techniker*in für Baumaschinen. Servicetechniker*in für Baumaschinen also sits on Baumaschinen-Mechatroniker*in, which lists this apprenticeship as an alternate title and is not a second target. Baugeräteführer*in already advances here. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A mechanical-engineering technician qualification is a change into design and production planning. Agrartechniker*in is agricultural research and horticulture, so it is not this machinery qualification. Catalog level 2 is not a promotion. This technician already changes into Maschinenbauingenieur*in, so that engineer is not a second target.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Agricultural engineering is the degree for farm and equipment technology. Ingenieur*in für Agrartechnik and Ingenieur*in für Agrargeräte-Design sit on Agraringenieur*in. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Commercial-vehicle mechatronics is neighboring vehicle workshop work. Kfz-Mechatroniker*in sits on Kraftfahrzeugmechatroniker*in. Nutzfahrzeugtechnik is a focus of that apprenticeship. Nutzfahrzeugtechniker*in is a separate record. This mechanic already advances to Fahrzeugtechniker*in and Kfz-Sachverständige*r, so those are not second targets. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechatronics is neighboring machine work without the agricultural and construction focus. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is neighboring machine maintenance. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "de-ausbildung-baugeraetefuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Operating construction equipment is neighboring work on the same machines. Baumaschinenführer*in sits on this operator. Both are catalog level 0. Neither is a promotion. This operator already advances to Techniker*in für Baumaschinen, which is the service link from this mechanic.",
  },
  {
    fromId: "de-ausbildung-land-und-baumaschinenmechatroniker",
    toId: "de-cleanup2026-agrartechnologieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising and selling farm technology is a change from workshop repair. Agrartechnikberater*in sits on Agrartechnologieberater*in. Technische*r Vertriebsmitarbeiter*in is general technical sales and is not a second target. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Keramikdesign is not stored separately. Studium Produktdesign sits on Produktdesigner*in. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forming porcelain is neighboring ceramic craft. The occupation record is excluded. Keramikgestalter*in sits on this potter. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-ausbildung-glas-porzellanmaler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Painting on glass is neighboring decorative painting. Glasmaler*in sits on Glas- und Porzellanmaler*in. Porzellanmaler*in also sits on this factory painter. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Surface finishing is neighboring decorative work on glass. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-ausbildung-schilder-und-lichtreklamehersteller",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Signs and illuminated advertising put decoration on other surfaces. The suggestion called this sideways. Werbetechniker*in sits on this maker. The excluded sign maker is unused. Both are catalog level 0. Sign making is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Conserving art objects is a change from factory painting. Restaurator*in im Handwerk is not stored. Kunstrestaurator*in and Restaurator*in sit on Kunstvermittler*in. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Illustration is a change from painting porcelain. Grafikdesigner*in is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Graphic design is a change into visual communication. Illustrator*in is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Art therapy is a change into healthcare. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-manufakturporzellanmaler",
    toId: "de-cleanup2026-kulturpaedagoge",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Art education sits on Kulturpädagog*in, including Kunstpädagog*in. The secondary-school art teacher is excluded. Catalog level 3 is not a promotion. Teaching art is a change of occupation.",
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
  ];
}

const candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks = memoize(
  function candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks() {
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
        throw new Error(`Candle piano pastry plastics paint machinery porcelain link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate candle piano pastry plastics paint machinery porcelain link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedCandlePianoPastryPlasticsPaintMachineryPorcelainRoleFilter() {
  return {
    $or: candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks,
  generatedCandlePianoPastryPlasticsPaintMachineryPorcelainRoleFilter,
};
