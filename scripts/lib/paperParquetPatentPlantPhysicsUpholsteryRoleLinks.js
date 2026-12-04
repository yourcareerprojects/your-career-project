/**
 * Reviewed links for the paper technologist, the parquet layer,
 * the patent-law clerk, the plant technologist, the physics laboratory assistant,
 * the upholstery sewer, and the upholsterer.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Zellstoff- und Papiertechniker*in sits on the paper engineer.
 * Physiktechniker*in sits on the physics laboratory apprenticeship.
 * Innenausstatter*in sits on the interior decorator.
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

const LINKS = [
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Paper engineering is a further qualification, not a later post of this apprenticeship. Zellstoff- und Papiertechniker*in and Zellstoff- und Papiertechnologe*in sit on this engineer, so the technician suggestion is the same role. Verfahrensingenieur*in is already sideways from this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "de-ausbildung-packmitteltechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Packaging production is neighboring material manufacture. Verpackungsmitteltechnolog*in and Kartonagenhersteller*in sit on this technologist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "de-ausbildung-medientechnologe-druckverarbeitung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Print finishing is neighboring paper converting. Buchbinder*in (industriell) sits on this technologist. Both are catalog level 0. Neither is a promotion. This finisher is already sideways from Packmitteltechnolog*in.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "de-ausbildung-chemikant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical plant operation is neighboring process work. Verfahrenstechniker*in Chemie sits on this operator. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "de-ausbildung-kunststoff-kautschuktechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plastics and rubber processing is neighboring material production. Kunststofftechniker*in sits on this technologist. Both are catalog level 0. Neither is a promotion. This technologist is already sideways from Chemikant*in.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental technology is a change of occupation. Techniker*in für Umweltschutz sits on this technician. The same title also sits on Umweltingenieur*in, so that engineer is not a second target. The circular-economy apprenticeship and Kreislaufwirtschaftsmanager*in are different occupations. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-papiertechnologe",
    toId: "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Quality management is a change of occupation. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "de-cleanup2026-holztechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The state-certified wood technician is a further qualification. Holzmechaniker*in already advances to this technician. Techniker*in für Holztechnik also sits on Ingenieur*in für Holztechnik, so that engineer is not a second target. Techniker*in für Bau sits on Bauingenieurtechniker*in and is not a second target. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Joinery is neighboring woodwork. Schreiner*in and Möbeltischler*in sit on this joiner. Both are catalog level 0. Neither is a promotion. This joiner already advances to the master qualification and to Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "de-ausbildung-estrichleger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Screed is the neighboring trade laid before the floor. Both are catalog level 0. Neither is a promotion. Ausbaufacharbeiter*in already advances to this screed layer.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "de-ausbildung-fliesen-platten-mosaikleger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Tiling is neighboring floor work. Fliesenleger*in sits on this tiler. Both are catalog level 0. Neither is a promotion. Ausbaufacharbeiter*in already advances to this tiler.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Soft furnishings are neighboring interior finishing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-parkettleger",
    toId: "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice in a DIY store is not stored. A building-materials merchant is not stored. Holzverkäufer*in sits on Holzhändler*in. Catalog level 3 is not a promotion. Selling timber is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "de-cleanup2026-patentreferent",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Company patent work is a change from a law-firm clerk. Patentmanager*in is not stored. The suggestion called this a promotion. Catalog level 3 is not a promotion. This officer already changes into Patentanwalt*in, so that attorney is not a second target.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "de-ausbildung-rechtsanwaltsfachangestellter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Law-office administration is neighboring clerical work. ReFa and Kanzleifachangestellte*r sit on this clerk. The combined lawyer-and-notary apprenticeship is a separate record. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "de-ausbildung-notarfachangestellter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Notarial documents are neighboring clerical work. Notariatsfachangestellte*r sits on this clerk. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "de-ausbildung-verwaltungsfachangestellter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Public administration is a different occupation from patent-law clerical work. The suggestion called this sideways. Both are catalog level 0. It is not a promotion. Verwaltungswirt*in is a further public-administration qualification and is not a second target.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Brand and licence management is a change of occupation. Markenmanager*in is not stored separately. Trainee Markenlizenzmanager*in sits on this manager. Catalog level 4 is not a promotion. Patentreferent*in is already sideways to this manager.",
  },
  {
    fromId: "de-ausbildung-patentanwaltsfachangestellter",
    toId: "http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A compliance employee is not stored separately. Compliance-Beauftragte*r sits on this legal officer. The finance compliance manager is a different occupation. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Agricultural science is a degree, not a later post of this apprenticeship. Pflanzenzüchter*in is not stored. Boden- und Pflanzenwissenschaftler*in sits on this scientist. Pflanzenbauingenieur*in is the crop-production engineer and is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-ausbildung-landwirt",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Farm work is neighboring agriculture. Both are catalog level 0. Neither is a promotion. This farmer already advances to Agrartechniker*in and to Betriebsleiter*in Landwirtschaft, so those posts are not second targets.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-cleanup2026-zierpflanzengaertner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Ornamental production is a change from plant-breeding technology. Gärtner*in im Zierpflanzenbau sits on this gardener. Garten- und Landschaftsbauer*in is the landscaping apprenticeship and is a different occupation. The suggestion called this sideways. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-ausbildung-biologielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Biology laboratory work is neighboring laboratory work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-ausbildung-milchwirtschaftlicher-laborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Milk testing is a different laboratory occupation. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Seed advice and sales are not stored separately. The seed sales manager is excluded. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-cleanup2026-biotechnologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Biotechnology is a degree, not a later post of this apprenticeship. Biotechnologe*in also sits on Agrartechniker*in, which is the farmer's later post and is not a second target. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-pflanzentechnologe",
    toId: "de-cleanup2026-pflanzenschutzberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advice on crop protection is a change of occupation. Catalog level 3 is not a promotion. Agrartechnologieberater*in is already sideways from this advisor and is not a second target.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "de-cleanup2026-ingenieur-fuer-physik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Engineering for physics is a degree. Physikingenieur*in sits on this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion. This engineer is already sideways from Physiker*in.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A physics degree is a change of occupation. Medizinphysiker*in sits on this physicist, so a separate medical physicist is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "de-ausbildung-chemielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Chemical laboratory work is neighboring measurement. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "de-ausbildung-biologielaborant",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Biology laboratory work is neighboring laboratory work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "de-ausbildung-werkstoffpruefer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Materials testing is neighboring laboratory work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Measurement technology is a change of occupation. Messtechniker*in sits on this calibration technician. The manufacturing quality manager is a different occupation and is not a second target. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-physiklaborant",
    toId: "de-cleanup2026-technischer-vertriebsmitarbeiter",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technical sales of measuring equipment is not stored separately. This is the general technical salesperson. Catalog level 2 is not a promotion. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interior decoration is the neighboring craft. Innenausstatter*in and Dekorateur*in (Innenraum) sit on this decorator. Raumausstatter-Näher*in sits on the sewer. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-polsterer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Upholstery is neighboring soft-furnishing work. Möbelpolsterer*in sits on the upholsterer. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-aenderungsschneider",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Alterations are neighboring sewing. Both are catalog level 0. Neither is a promotion. This tailor already advances to Maßschneider*in and to Textil- und Modeschneider*in, so those tailors are not second targets.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Leather work is neighboring craft sewing. Lederwarenmacher*in sits on this saddler. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-modist",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Millinery is neighboring craft sewing. Hutmacher*in sits on this milliner. Both are catalog level 0. Neither is a promotion. This milliner already changes into Kostümbildner*in, so that costume designer is not a second target.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Interior design is a change of occupation. Innenausstatter*in sits on Raumausstatter*in, which is the sideways link. This record is the interior architect. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-polster-und-dekorationsnaeher",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A home-textile salesperson is not stored. This is the retail apprenticeship. Both are catalog level 0. Selling is a change of occupation. This clerk already advances to Filialleiter*in.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interior decoration is the neighboring craft. Innenausstatter*in sits on this decorator. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "de-cleanup2026-holztechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The state-certified wood technician is a further qualification. Holzmechaniker*in already advances to this technician. Techniker*in für Holztechnik also sits on Ingenieur*in für Holztechnik, so that engineer is not a second target. Innenausbauer*in is a separate interior fitter and is not a second target. The suggestion called this a promotion. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Joinery is neighboring furniture woodwork. Möbeltischler*in sits on this joiner. Both are catalog level 0. Neither is a promotion. This joiner already advances to the master qualification and to Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Saddlery is neighboring upholstery. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Interior design is a change of occupation. Innenausstatter*in sits on Raumausstatter*in, which is the sideways link. This record is the interior architect. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-polsterer",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A furniture salesperson is not stored. An interior-advice salesperson is not stored. This is the retail apprenticeship. Both are catalog level 0. Selling is a change of occupation. This clerk already advances to Filialleiter*in.",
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
    ...earlierStoneRoleLinks(),
  ];
}

const paperParquetPatentPlantPhysicsUpholsteryRoleLinks = memoize(
  function paperParquetPatentPlantPhysicsUpholsteryRoleLinks() {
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
        throw new Error(`Paper parquet patent plant physics upholstery link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate paper parquet patent plant physics upholstery link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPaperParquetPatentPlantPhysicsUpholsteryRoleFilter() {
  return {
    $or: paperParquetPatentPlantPhysicsUpholsteryRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  paperParquetPatentPlantPhysicsUpholsteryRoleLinks,
  generatedPaperParquetPatentPlantPhysicsUpholsteryRoleFilter,
};
