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
const {
  studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks,
} = require('../../../scripts/lib/studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks');

describe('Study physician, social supervisor, tunnel, environment, and user research role links', () => {
  const links = studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks();
  const study = 'de-cleanup2026-studienarzt';
  const supervisor = 'de-cleanup2026-supervisor-soziale-arbeit';
  const tunnel = 'de-cleanup2026-tunnelbauer';
  const environment = 'de-cleanup2026-umweltdatenanalyst';
  const researcher = 'de-cleanup2026-user-researcher';
  const sources = new Set([study, supervisor, tunnel, environment, researcher]);

  test('keeps the reviewed set of 25 role links', () => {
    expect(links).toHaveLength(25);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(9);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: tunnel,
        toId: 'de-cleanup2026-bauleiter-tiefbau',
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: researcher,
        toId: 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
        relationType: 'adjacent',
        directed: true,
      }),
    ]));

    const absent = [
      'de-cleanup2026-clinical-research-manager',
      'de-cleanup2026-clinical-trial-manager',
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/9b889f07-c39c-464d-b9d9-b2daa650f9ac',
      'http://data.europa.eu/esco/occupation/3a55ef85-5abf-48e2-884b-5efaf881bfb1',
      'http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c',
      'de-ausbildung-spezialtiefbauer',
      'de-ausbildung-brunnenbauer',
      'de-ausbildung-berg-maschinenmann',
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
        ...shipPlayerSportPsychologyFounderFoundationTramRoleLinks(),
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
