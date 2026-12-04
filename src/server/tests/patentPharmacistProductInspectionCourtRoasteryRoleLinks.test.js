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

describe('Patent, pharmacist, product, inspection, court, and roastery role links', () => {
  const links = patentPharmacistProductInspectionCourtRoasteryRoleLinks();
  const patent = 'de-cleanup2026-patentreferent';
  const pharmacist = 'de-cleanup2026-apotheker';
  const designer = 'de-cleanup2026-produktdesigner';
  const inspector = 'de-cleanup2026-pruefingenieur';
  const court = 'de-cleanup2026-rechtspfleger';
  const roastery = 'de-cleanup2026-roestereileiter';
  const roaster = 'de-cleanup2026-kaffeeroester';
  const sources = new Set([patent, pharmacist, designer, inspector, court, roastery]);

  test('keeps the reviewed set of 28 role links', () => {
    expect(links).toHaveLength(28);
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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(11);
    expect(adjacent).toHaveLength(15);
    expect(advancement.every((link) => link.directed === true)).toBe(true);
    expect(advancement.filter((link) => link.fromId !== roaster).every((link) => sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: inspector,
        toId: 'de-cleanup2026-qualitaetsmanager',
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: roaster,
        toId: roastery,
        relationType: 'advancement',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/7b74626d-b487-48a1-9e80-47faf9928210',
      'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
      'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb',
      'http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7',
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/095169ac-feee-4fcf-bff7-222ab6d84bc4',
      'de-cleanup2026-produktionsleiter',
      'de-cleanup2026-qualitaetsmanager-lebensmittel',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
