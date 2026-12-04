/**
 * Reviewed links for the engraver, the harbor boat operator, the accordion maker,
 * the wood-protection specialist, the wood sculptor, and the woodwind maker.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Silberschmied*in sits on Gold- und Silberschmied*in.
 * Holz- und Bautenschützer*in is Fachkraft für Holz- und Bautenschutzarbeiten.
 * Binnenschiffer*in already advances to Binnenschifffahrtskapitän*in.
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
const LINKS = [
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-gold-silberschmied",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precious-metal work is neighboring fine metal craft, with more shaping. Silberschmied*in sits on Gold- und Silberschmied*in, so that suggestion is not a second role. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-metallbildner",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Shaped artistic metalwork is neighboring decorative metal craft. Kunstschmied*in (nah verwandt) sits on Metallbildner*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is the broader neighboring manufacture. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-werkzeugmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Dies, stamps, and molds are neighboring tool work. The suggestion called this a promotion. The occupation record is excluded. Both are catalog level 0. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-zerspanungsmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Machining is production by cutting rather than decorative engraving. CNC-Fachkraft sits on this mechanic. The CNC engraving-machine operator is excluded and unused. Both are catalog level 0. Machining is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-ausbildung-uhrmacher",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Watchmaking uses fine mechanics and dial finishing. The excluded watchmaker occupation is unused. Both are catalog level 0. Making timepieces is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-graveur",
    toId: "de-cleanup2026-produktdesigner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Produktdesign sits on Produktdesigner*in. Schmuckdesign is not stored. Schmuckdesigner*in sits on an excluded engraving-machine operator. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "de-ausbildung-binnenschiffer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Inland navigation is neighboring boat work on a different waterway. Both are catalog level 0. Neither is a promotion. This trade already advances to Binnenschifffahrtskapitän*in, so that captain is not stored again.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "The technical side of ship operation is neighboring shipboard work. This record works with the nautical and technical crew on seagoing ships. An engine-only marine mechanic is a separate record. Catalog level 2 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "de-ausbildung-fachkraft-hafenlogistik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Cargo handling is neighboring work in the same harbor. Hafenlogistiker*in sits on this specialist. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Forwarding organizes transport rather than operating a boat. Speditionskaufmann/frau sits on this clerk. Both are catalog level 0. Organization is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse handling moves goods on land. Both are catalog level 0. This specialist already advances to Warehouse Manager*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-hafenschiffer",
    toId: "de-ausbildung-berufskraftfahrer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Driving freight uses another mode of transport. LKW-Fahrer*in sits on Berufskraftfahrer*in. Both are catalog level 0. Road transport is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-klavier-cembalobauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Keyboard instruments use related mechanisms. Klavierbauer*in sits on Klavier- und Cembalobauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-orgelbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Reed pipes and wind chests are neighboring instrument mechanics. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-holzblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Woodwind making is neighboring instrument work with related reeds. Both are catalog level 0. Neither is a promotion. The same pair is stored once, from this maker.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-zupfinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plucked instruments are neighboring wood instrument making. Saiteninstrumentenbauer*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-metallblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Brass instruments are neighboring instrument making in metal. Blechblasinstrumentenmacher*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Precision mechanics leaves instrument making. Both are catalog level 0. Making mechanisms without an instrument is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-elektroniker-geraete-systeme",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Device electronics covers electronic free-reed instruments. The excluded electronic-instrument maker is unused. Both are catalog level 0. Electronics is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in, who makes and restores instruments across families. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-handzuginstrumentenmacher",
    toId: "de-ausbildung-musikfachhaendler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling instruments uses the same instrument knowledge in retail. Instrumentenverkäufer*in sits on Musikfachhändler*in. Both are catalog level 0. Selling is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Joinery is neighboring woodwork. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-ausbildung-trockenbaumonteur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Drywall is a different interior-finishing trade. Trockenbauer*in sits on this fitter. Innenausbauer*in is a separate record. Both are catalog level 0. Interior fitting is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-fachkraft-holz-bautenschutz",
    toId: "de-cleanup2026-holzbauingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Holzingenieurwesen sits on Holzbauingenieur*in, who plans timber structures. Bauingenieurwesen sits on Bauingenieur*in, and Bauingenieurtechniker*in already changes into that engineer. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-holzbildhauer",
    toId: "de-ausbildung-steinmetz-und-steinbildhauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Stone carving uses the same technique in another material. Steinbildhauer*in sits on this apprenticeship and also on Bildhauer*in. The apprenticeship stays the sideways link. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzbildhauer",
    toId: "de-ausbildung-holzspielzeugmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Small shaped wooden goods are neighboring craft work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzbildhauer",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Furniture and interior woodwork are neighboring wood craft. The occupation record is excluded. Both are catalog level 0. This trade already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-holzbildhauer",
    toId: "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Studium Bildhauerei sits on Bildhauer*in, who sculpts in several materials. Holzbildhauer*in is already an alternate title there, and this apprenticeship stays a separate record. Bildende Kunst is not stored separately. Catalog level 3 is a study path, not a promotion.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-metallblasinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Brass instruments are wind instruments in another material. Blechblasinstrumentenmacher*in sits on this maker. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-zupfinstrumentenmacher",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plucked instruments are neighboring instrument making in wood. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-klavier-cembalobauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Keyboard instruments are larger, with related fine mechanics. Klavierbauer*in sits on Klavier- und Cembalobauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-drechsler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Turning wood is neighboring shaped woodwork. The suggestion called this a change of occupation. Drechsler*in is already sideways with Geigenbauer*in. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Keywork is the link into precision mechanics. Both are catalog level 0. Making mechanisms without an instrument is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-cleanup2026-instrumentenbauer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in, who makes and restores instruments across families. Catalog level 2 is a broader role, not a later post of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-holzblasinstrumentenmacher",
    toId: "de-ausbildung-musikfachhaendler",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Selling instruments uses the same instrument knowledge in retail and service. Instrumentenverkäufer*in sits on Musikfachhändler*in. Both are catalog level 0. Selling is a change of occupation.",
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
  ];
}

const engraverHarborAccordionWoodSculptorWoodwindRoleLinks = memoize(
  function engraverHarborAccordionWoodSculptorWoodwindRoleLinks() {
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
        throw new Error(`Engraver harbor accordion wood sculptor woodwind link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate engraver harbor accordion wood sculptor woodwind link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedEngraverHarborAccordionWoodSculptorWoodwindRoleFilter() {
  return {
    $or: engraverHarborAccordionWoodSculptorWoodwindRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  engraverHarborAccordionWoodSculptorWoodwindRoleLinks,
  generatedEngraverHarborAccordionWoodSculptorWoodwindRoleFilter,
};
