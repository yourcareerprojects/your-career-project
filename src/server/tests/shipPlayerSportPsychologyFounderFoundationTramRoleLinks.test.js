const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');
const { neighboringSpecializationLinks } = require('../../../scripts/lib/neighboringSpecializationLinks');
const { managementRoleLinks } = require('../../../scripts/lib/managementRoleLinks');
const { unlinkedRoleLinks } = require('../../../scripts/lib/unlinkedRoleLinks');
const { threeKindRoleLinks } = require('../../../scripts/lib/threeKindRoleLinks');
const { remainingUnlinkedRoleLinks } = require('../../../scripts/lib/remainingUnlinkedRoleLinks');
const { wildlifeResearchRoleLinks } = require('../../../scripts/lib/wildlifeResearchRoleLinks');
const { vehicleReuseRoleLinks } = require('../../../scripts/lib/vehicleReuseRoleLinks');
const { facilityCaretakerRoleLinks } = require('../../../scripts/lib/facilityCaretakerRoleLinks');
const { blastingDivingRoleLinks } = require('../../../scripts/lib/blastingDivingRoleLinks');
const { dramaturgyRoleLinks } = require('../../../scripts/lib/dramaturgyRoleLinks');
const { militaryOrdnanceRoleLinks } = require('../../../scripts/lib/militaryOrdnanceRoleLinks');
const { consultingDevelopmentRoleLinks } = require('../../../scripts/lib/consultingDevelopmentRoleLinks');
const { educationRoleLinks } = require('../../../scripts/lib/educationRoleLinks');
const { energyTechnologyRoleLinks } = require('../../../scripts/lib/energyTechnologyRoleLinks');
const { treeCareWaterTreatmentRoleLinks } = require('../../../scripts/lib/treeCareWaterTreatmentRoleLinks');
const { modelRoleLinks } = require('../../../scripts/lib/modelRoleLinks');
const { financeSupervisionRoleLinks } = require('../../../scripts/lib/financeSupervisionRoleLinks');
const { coffeeRoasterRoleLinks } = require('../../../scripts/lib/coffeeRoasterRoleLinks');
const { healthcareRoleLinks } = require('../../../scripts/lib/healthcareRoleLinks');
const { eventManagerRoleLinks } = require('../../../scripts/lib/eventManagerRoleLinks');
const { insuranceActuaryRoleLinks } = require('../../../scripts/lib/insuranceActuaryRoleLinks');
const { legalServicesRoleLinks } = require('../../../scripts/lib/legalServicesRoleLinks');
const { manufacturingRoleLinks } = require('../../../scripts/lib/manufacturingRoleLinks');
const { stageAndSoundRoleLinks } = require('../../../scripts/lib/stageAndSoundRoleLinks');
const { solderingAndSmithingRoleLinks } = require('../../../scripts/lib/solderingAndSmithingRoleLinks');
const { transportRoleLinks } = require('../../../scripts/lib/transportRoleLinks');
const { naturalSciencesRoleLinks } = require('../../../scripts/lib/naturalSciencesRoleLinks');
const { nonprofitRoleLinks } = require('../../../scripts/lib/nonprofitRoleLinks');
const { pharmaceuticalRoleLinks } = require('../../../scripts/lib/pharmaceuticalRoleLinks');
const { astronautRoleLinks } = require('../../../scripts/lib/astronautRoleLinks');
const { publicSectorRoleLinks } = require('../../../scripts/lib/publicSectorRoleLinks');
const { publicOfficeRoleLinks } = require('../../../scripts/lib/publicOfficeRoleLinks');
const { retailRoleLinks } = require('../../../scripts/lib/retailRoleLinks');
const { timberTraderRoleLinks } = require('../../../scripts/lib/timberTraderRoleLinks');
const { frameMakerRoleLinks } = require('../../../scripts/lib/frameMakerRoleLinks');
const { demographyLiteratureRoleLinks } = require('../../../scripts/lib/demographyLiteratureRoleLinks');
const { socialWorkCriminologyRoleLinks } = require('../../../scripts/lib/socialWorkCriminologyRoleLinks');
const { technologyLeadershipRoleLinks } = require('../../../scripts/lib/technologyLeadershipRoleLinks');
const { professionalAthleteRoleLinks } = require('../../../scripts/lib/professionalAthleteRoleLinks');
const { biogasTechnicianRoleLinks } = require('../../../scripts/lib/biogasTechnicianRoleLinks');
const { mountainGuideParkRoleLinks } = require('../../../scripts/lib/mountainGuideParkRoleLinks');
const { furnitureDesignerRoleLinks } = require('../../../scripts/lib/furnitureDesignerRoleLinks');
const {
  agileMedicalBatteryConstructionRoleLinks,
} = require('../../../scripts/lib/agileMedicalBatteryConstructionRoleLinks');
const {
  arboristMerchantHealthActuaryRoleLinks,
} = require('../../../scripts/lib/arboristMerchantHealthActuaryRoleLinks');
const {
  documentalistDramaturgyEnergyParentingRoleLinks,
} = require('../../../scripts/lib/documentalistDramaturgyEnergyParentingRoleLinks');
const {
  safetyCivicsVehicleFinanceFranchiseRoleLinks,
} = require('../../../scripts/lib/safetyCivicsVehicleFinanceFranchiseRoleLinks');
const {
  gamesHospitalityPartyHealthWholesaleRoleLinks,
} = require('../../../scripts/lib/gamesHospitalityPartyHealthWholesaleRoleLinks');
const {
  curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks,
} = require('../../../scripts/lib/curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks');
const {
  justiceSocialPoliticsCrimeArtistRoleLinks,
} = require('../../../scripts/lib/justiceSocialPoliticsCrimeArtistRoleLinks');
const {
  landratLandscapeFoodAccessBatteryStatsRoleLinks,
} = require('../../../scripts/lib/landratLandscapeFoodAccessBatteryStatsRoleLinks');
const {
  guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks,
} = require('../../../scripts/lib/guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks');
const {
  medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks,
} = require('../../../scripts/lib/medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks');
const {
  patentPharmacistProductInspectionCourtRoasteryRoleLinks,
} = require('../../../scripts/lib/patentPharmacistProductInspectionCourtRoasteryRoleLinks');
const {
  shipPlayerSportPsychologyFounderFoundationTramRoleLinks,
} = require('../../../scripts/lib/shipPlayerSportPsychologyFounderFoundationTramRoleLinks');

describe('Ship, player, sport psychology, founder, foundation, and tram role links', () => {
  const links = shipPlayerSportPsychologyFounderFoundationTramRoleLinks();
  const ship = 'de-cleanup2026-schiffbauingenieur';
  const agent = 'de-cleanup2026-spielerberater';
  const psychologist = 'de-cleanup2026-sportpsychologe';
  const founder = 'de-cleanup2026-startup-gruender';
  const foundation = 'de-cleanup2026-stiftungsvorstand';
  const tram = 'de-cleanup2026-strassenbahnfahrer';
  const sources = new Set([ship, agent, psychologist, founder, foundation, tram]);

  test('keeps the reviewed set of 27 role links', () => {
    expect(links).toHaveLength(27);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(10);
    expect(adjacent).toHaveLength(17);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: founder,
        toId: 'de-cleanup2026-product-owner',
        relationType: 'adjacent',
        directed: true,
      }),
      expect.objectContaining({
        fromId: tram,
        toId: 'http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58',
        relationType: 'lateral',
        directed: false,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
      'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
      'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
      'http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8',
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'de-cleanup2026-projektentwickler-windenergie',
      'de-cleanup2026-raumfahrtingenieur',
      'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });

  test('does not repeat a role pair already stored', () => {
    const stored = new Set(
      [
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
