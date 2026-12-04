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

describe('Medical physics, device, mineral, furniture, museum, and notary role links', () => {
  const links = medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks();
  const physicist = 'de-cleanup2026-medizinphysiker';
  const adviser = 'de-cleanup2026-medizinproduktberater';
  const mineral = 'de-cleanup2026-mineraloge';
  const furniture = 'de-cleanup2026-moebeldesigner';
  const educator = 'de-cleanup2026-museumspaedagoge';
  const assessor = 'de-cleanup2026-notarassessor';
  const sources = new Set([physicist, adviser, mineral, furniture, educator, assessor]);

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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(14);
    expect(adjacent).toHaveLength(10);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: adviser,
        toId: 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c',
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: furniture,
        toId: 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb',
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: assessor,
        toId: 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548',
        relationType: 'advancement',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a',
      'de-cleanup2026-clinical-engineer',
      'de-cleanup2026-key-account-manager',
      'http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754',
      'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
      'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30',
      'http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21',
      'http://data.europa.eu/esco/occupation/bc4d1659-6860-488e-bc13-e87eb0e36f67',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
