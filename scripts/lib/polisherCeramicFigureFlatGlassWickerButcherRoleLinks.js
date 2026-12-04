/**
 * Reviewed links for the precision polisher, the ceramic-figure former,
 * the flat-glass technologist, the wicker designer, and the butcher.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Industriemeister*in Metall sits on Industriemeister*in.
 * Lebensmitteltechniker*in sits on the food-production apprenticeship.
 * Porzellanmaler*in on the factory painter is not a second target.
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

const LINKS = [
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-oberflaechenbeschichter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Coating is neighboring surface work with a different process. Galvaniseur*in sits on this coater. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-feinoptiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Polishing lenses and optics is neighboring precision surface work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-zerspanungsmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Machining is neighboring precision manufacturing. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring manufacturing, including assembly and inspection. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-werkzeugmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Toolmaking is neighboring precision work. The suggestion called this a promotion. The occupation record is excluded. Both are catalog level 0. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial machine maintenance is neighboring mechanical work. The suggestion called this a promotion. Both are catalog level 0. This mechanic already advances to Industriemeister*in, so that master is not stored again.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Jewelry making is a change of occupation into design and precious metal. Goldschmied*in sits on this smith. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-feinpolierer",
    toId: "de-ausbildung-fahrzeuglackierer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Vehicle painting is a change of occupation into another surface trade. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-keramiker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Making vessels, tiles, and decorative pieces is neighboring ceramic work. Keramikgestalter*in sits on both records. The records stay separate. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-glas-porzellanmaler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Decorating porcelain is neighboring craft work. Porzellanmaler*in also sits on Manufakturporzellanmaler*in, which paints in a factory and is not a second target. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-technischer-modellbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Pattern and prototype making is neighboring form work. Modellbauer*in (technisch) is this apprenticeship. The ceramic model-technique record is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-holzbildhauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Carving figures in wood is a change of material. The occupation record is excluded. Holzbildhauer*in also sits on Bildhauer*in, which is not a second target. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-steinmetz-und-steinbildhauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Carving stone is a change of material. Steinbildhauer*in sits on this stonemason and also on Bildhauer*in, which is not a second target. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Small-scale forming in precious metal is a change of occupation. Goldschmied*in sits on this smith. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Preparing animal specimens for museums is a change of occupation. The catalog ranks this preparator at 2. Präparationstechnische*r Assistent*in prepares scientific objects and is not a second target.",
  },
  {
    fromId: "de-ausbildung-figurenkeramformer",
    toId: "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial design is a change of occupation reached through study. The catalog ranks this designer at 3. The suggestion called this a promotion. Fachkraft für Produktdesign sits here. The general Produktdesigner*in is not a second target.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "de-ausbildung-verfahrensmechaniker-glastechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Broader glass production is neighboring work. Glastechnologe*in sits on the flat-glass apprenticeship. The records stay separate. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "de-ausbildung-glaser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Installing glass is neighboring work to making it. Fenstermonteur*in (Glas) sits on this glazier. Both are catalog level 0. Neither is a promotion. This trade already advances to Glasermeister*in.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "de-ausbildung-glasveredler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Finishing glass surfaces is neighboring glass work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "de-ausbildung-maschinen-und-anlagenfuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Running production plant is neighboring operating work. Both are catalog level 0. Neither is a promotion. This operator already advances to Industriemechaniker*in and Zerspanungsmechaniker*in.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Materials engineering is a change of occupation reached through study. Fachkraft für Werkstofftechnik sits on this engineer. The catalog ranks it at 3. The suggestion called this a promotion. Verfahrensingenieur*in is process engineering and is not a second target.",
  },
  {
    fromId: "de-ausbildung-flachglastechnologe",
    toId: "de-ausbildung-mechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mechatronics is a change of occupation into plant machinery. Both are catalog level 0. This mechanic already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Furniture making is neighboring wood craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-drechsler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Turning wood is neighboring shaped woodwork. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-holzspielzeugmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Small shaped wooden goods are neighboring craft work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Furnishing interiors is neighboring work with furniture and textiles. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-holzbildhauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Sculpture in wood is a change into artistic carving. The occupation record is excluded. Holzbildhauer*in also sits on Bildhauer*in, which is not a second target. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-gaertner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Garden building is a change of occupation. Landschaftsgärtner*in sits on this gardener. Willow work and garden design are part of that trade. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-flechtwerkgestalter",
    toId: "de-ausbildung-florist",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Floral design is a change of occupation into arranging natural materials. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-ausbildung-fachkraft-lebensmitteltechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial food production is neighboring process work. Lebensmitteltechniker*in sits on this specialist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-ausbildung-koch",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Cooking is a change of occupation out of butchery. The suggestion called this sideways. Both are catalog level 0. The excluded cook occupation is unused.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-cleanup2026-lebensmittelkontrolleur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Official food inspection is a change of occupation. Fachassistent*in für Fleischuntersuchung is not stored separately. The catalog ranks this inspector at 2. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-cleanup2026-qualitaetsmanager-lebensmittel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food quality management is a change of occupation out of production. Fachkraft für Qualitätssicherung is not stored separately. Qualitätssicherungsmanager*in Lebensmittel sits on this manager. The catalog ranks it at 4. The suggestion called this sideways.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-cleanup2026-lebensmitteltechnologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Food technology is a change of occupation into process development. The catalog ranks this technologist at 3. The suggestion called this a promotion. Lebensmitteltechniker*in sits on the food-production apprenticeship, which is the sideways link.",
  },
  {
    fromId: "de-ausbildung-fleischer",
    toId: "de-ausbildung-baecker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Baking is a change of occupation into a neighboring food craft. Both are catalog level 0. The excluded baker occupation is unused.",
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
  ];
}

const polisherCeramicFigureFlatGlassWickerButcherRoleLinks = memoize(
  function polisherCeramicFigureFlatGlassWickerButcherRoleLinks() {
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
        throw new Error(`Polisher ceramic figure flat glass wicker butcher link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate polisher ceramic figure flat glass wicker butcher link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedPolisherCeramicFigureFlatGlassWickerButcherRoleFilter() {
  return {
    $or: polisherCeramicFigureFlatGlassWickerButcherRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  polisherCeramicFigureFlatGlassWickerButcherRoleLinks,
  generatedPolisherCeramicFigureFlatGlassWickerButcherRoleFilter,
};
