/**
 * Reviewed links for the natural-stone mechanic, the surface coater,
 * the stove and air-heating builder, the organ builder, the orthopaedic shoemaker,
 * the orthopaedic-technology mechanic, and the packaging technologist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Galvaniseur*in sits on the surface coater. Beschichtungstechniker*in sits on both coaters.
 * Orthopädieschuhtechniker*in sits on the orthopaedic shoemaker.
 * Orthopädietechniker*in sits on the orthopaedic technician.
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

const LINKS = [
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-steinmetz-und-steinbildhauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Design and restoration of stone is the craft stonemason. Steinmetz*in (industriell) sits on this machine trade, and Steinmetz*in (Handwerk) sits on the craft. The excluded stonemason is unused. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-maurer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Masonry is neighboring site work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This mason already advances to Maurermeister*in.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-fliesen-platten-mosaikleger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Tiling is neighboring finishing with stone and slabs. Fliesenleger*in sits on this tiler. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-werksteinhersteller",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Cast and artificial stone is neighboring stone production. Betonstein- und Terrazzohersteller*in is not stored separately. Betonfertigteilhersteller*in and Kunststeinfertiger*in sit here. The excluded terrazzo setter is unused. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-stuckateur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plaster is neighboring interior finishing. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This plasterer already advances to Stuckateurmeister*in.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-ausbildung-bauzeichner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Bauzeichner*in is the former title of this construction designer. Techniker*in für Bau sits on Bauingenieurtechniker*in and is not a second target. Both are catalog level 0. Construction drawing is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fine-art sculpture is a change from machining stone. Steinbildhauer*in sits on Bildhauer*in and also on the craft stonemason, which is the sideways link. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-naturwerksteinmechaniker",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of natural stone and building materials is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial coating is neighboring surface work. Beschichtungstechniker*in sits on both records. Galvaniseur*in sits on this coater, and Oberflächenbeschichter*in (Technik) sits on the process mechanic. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Techniker*in für Oberflächentechnik sits on Oberflächeningenieur*in. A galvanic-only technician is not stored. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a coating plant is a change of occupation. A coating-only production lead is not stored. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-fahrzeuglackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Vehicle painting is a different coating trade. The suggestion called this sideways. The transport-equipment painter is excluded. Both are catalog level 0. Applying paint is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-maler-und-lackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Building painting is a different trade from industrial coating. The suggestion called this sideways. Both are catalog level 0. This painter already advances to Schiffslackierer*in.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-metallbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Construction metalwork replaces surface coating. The suggestion called this sideways. Both are catalog level 0. Building with metal is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial mechanics is neighboring machine work. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-ausbildung-lacklaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Coatings analysis is a change from applying coatings. Both are catalog level 0. This laboratory technician already has a sideways link to the coating-process mechanic.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "An application specialist for surface technology is not stored. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-oberflaechenbeschichter",
    toId: "de-cleanup2026-fachkraft-arbeitssicherheit",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Occupational safety is a change of occupation. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-cleanup2026-techniker-hlkt",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The state-certified heating and ventilation technician is the nearer qualification. Techniker*in für Klima- und Lüftungsanlagen sits here. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-ausbildung-anlagenmechaniker-shk",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Heating, plumbing, and ventilation are neighboring building services. SHK-Anlagenmechaniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Installateur- und Heizungsbauermeister*in.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-ausbildung-fliesen-platten-mosaikleger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Tiling around stoves is neighboring finishing. Fliesenleger*in sits on this tiler. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-ausbildung-schornsteinfeger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chimney work is neighboring flue and heating work. Both are catalog level 0. Neither is a promotion. This sweep already advances to Schornsteinfegermeister*in.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-ausbildung-mechatroniker-kaeltetechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Refrigeration is neighboring building-services plant work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical advice and sales of heating equipment is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-ofen-und-luftheizungsbauer",
    toId: "de-cleanup2026-gebaeudeenergieberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on building energy is a change of occupation. Energieberater*in für Gebäude sits on Gebäudeenergieberater*in. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in. The suggestion called this a promotion. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "de-ausbildung-holzblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Woodwind making is neighboring wind-instrument work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "de-ausbildung-tischler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Joinery is woodworking without instrument making. The suggestion called this sideways. The occupation record is excluded. Both are catalog level 0. This joiner already advances to Tischlermeister*in.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "de-ausbildung-metallblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Brass instruments are neighboring wind-instrument work in metal. Blechblasinstrumentenmacher*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Playing the organ is a change from building organs. Organist*in sits on Musiker*in. A church musician is not stored separately. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orgelbauer",
    toId: "de-ausbildung-fachkraft-veranstaltungstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Stage and event technology uses sound and staging. Veranstaltungstechniker*in sits on this specialist. Both are catalog level 0. Stage work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Biomedizinische*r Ingenieur*in sits on Biomedizintechniker*in. An orthopaedic-technology degree is not stored separately. The excluded orthopaedic technician is unused. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "de-ausbildung-orthopaedietechnik-mechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Making orthopaedic aids is neighboring medical-device work. Orthopädietechniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. The same pair is stored once.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "de-ausbildung-massschuhmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bespoke shoemaking is neighboring footwear craft. Schuhmacher*in (Maßarbeit) sits here, and Orthopädieschuhmacher*in (nah verwandt) sits here too. Both records stay. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "de-ausbildung-zahntechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Dental laboratory work is a different medical craft from footwear. The suggestion called this sideways. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "http://data.europa.eu/esco/occupation/cf9b6da9-3a59-4780-bec9-500b148b8878",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Treating feet is a change from making shoes. The suggestion called this sideways. Fußpfleger*in also sits here, and the beauty foot-care record stays separate. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "http://data.europa.eu/esco/occupation/489b9a38-89a2-425c-95b9-79cec66379e1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Cosmetic foot care is a change from making orthopaedic shoes. The excluded podiatry assistant is unused. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Physiotherapy is a change into treatment. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedieschuhmacher",
    toId: "de-cleanup2026-medizinproduktberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising on medical devices is a change from making shoes. Medizinprodukteberater*in sits on Medizinproduktberater*in. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedietechnik-mechaniker",
    toId: "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Biomedizinische*r Ingenieur*in sits on Biomedizintechniker*in. An orthopaedic-technology degree is not stored separately. The excluded orthopaedic technician is unused. The suggestion called this a promotion. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedietechnik-mechaniker",
    toId: "de-ausbildung-zahntechniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Dental devices are neighboring custom medical work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedietechnik-mechaniker",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring fine manufacture. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedietechnik-mechaniker",
    toId: "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fitting glasses and examining eyes is a change from making orthopaedic aids. Augenoptiker*in sits on this optometrist. The suggestion called this sideways. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-orthopaedietechnik-mechaniker",
    toId: "de-cleanup2026-medizinproduktberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising on medical devices is a change from making them. Medizinprodukteberater*in sits on Medizinproduktberater*in. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-packmitteltechnologe",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading packaging production is a change of occupation. A packaging-only production lead is excluded. This is the manufacturing production manager. The suggestion called this a promotion. Catalog level 5 is not a promotion. Industriemeister*in already advances to this manager.",
  },
  {
    fromId: "de-ausbildung-packmitteltechnologe",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-packmitteltechnologe",
    toId: "de-ausbildung-maschinen-und-anlagenfuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running production machines is neighboring packaging manufacture. Both are catalog level 0. Neither is a promotion. This operator already advances to Zerspanungsmechaniker*in.",
  },
  {
    fromId: "de-ausbildung-packmitteltechnologe",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse work is a change from making packaging. Both are catalog level 0. This specialist already advances to Warehouse Manager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-packmitteltechnologe",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A technical buyer for packaging is not stored separately. Einkaufsleiter*in sits on Einkäufer*in. Catalog level 4 is not a promotion. Buying is a change of occupation.",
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
    ...earlierBellRoleLinks(),
  ];
}

const stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks = memoize(
  function stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks() {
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
        throw new Error(`Stone coating stove organ orthopaedic packaging link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate stone coating stove organ orthopaedic packaging link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedStoneCoatingStoveOrganOrthopaedicPackagingRoleFilter() {
  return {
    $or: stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks,
  generatedStoneCoatingStoveOrganOrthopaedicPackagingRoleFilter,
};
