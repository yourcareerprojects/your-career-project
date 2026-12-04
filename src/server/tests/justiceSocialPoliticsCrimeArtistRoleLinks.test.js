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

describe('Justice, social planning, local politics, crime, and artist role links', () => {
  const links = justiceSocialPoliticsCrimeArtistRoleLinks();
  const justice = 'de-cleanup2026-justizfachwirt';
  const planner = 'de-cleanup2026-kommunaler-sozialplaner';
  const council = 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f';
  const analyst = 'de-cleanup2026-kriminalanalyst';
  const expert = 'de-cleanup2026-kriminologischer-sachverstaendiger';
  const agent = 'de-cleanup2026-kuenstleragent';
  const sources = new Set([justice, planner, council, analyst, expert, agent]);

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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(16);
    expect(adjacent).toHaveLength(11);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: council,
        toId: 'de-cleanup2026-landrat',
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: justice,
        toId: 'de-cleanup2026-rechtspfleger',
        relationType: 'adjacent',
        directed: true,
      }),
      expect.objectContaining({
        fromId: planner,
        toId: council,
        relationType: 'adjacent',
        directed: true,
      }),
    ]));

    const absent = [
      'de-cleanup2026-kommunalpolitiker',
      'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
      'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
      'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd',
      'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
      'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c',
      'http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79',
      'http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54',
      'de-ausbildung-veranstaltungskaufmann',
      'http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8',
      'http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925',
      'de-cleanup2026-cybersecurity-engineer',
      'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
      'http://data.europa.eu/esco/occupation/0611f232-b30e-46c7-9c26-2d59b1448e79',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
