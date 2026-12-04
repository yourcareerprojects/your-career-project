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

describe('Technology leadership role links', () => {
  const links = technologyLeadershipRoleLinks();
  const dataOfficer = 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205';
  const gamesQa = 'http://data.europa.eu/esco/occupation/33e4f026-a823-4ffc-99e4-60d3fe597a1e';
  const assistive = 'http://data.europa.eu/esco/occupation/4e82464b-e9d7-4d51-9116-294ab40c5169';
  const innovation = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';
  const change = 'http://data.europa.eu/esco/occupation/3b1ea27c-781c-41eb-821f-214285260dd2';
  const resilience = 'http://data.europa.eu/esco/occupation/a99b38bc-6e71-4bef-b127-0f2b5e357815';
  const sources = new Set([dataOfficer, gamesQa, assistive, innovation, change, resilience]);

  test('keeps the reviewed set of 41 role links', () => {
    expect(links).toHaveLength(41);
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
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(18);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links).toEqual(expect.arrayContaining([
      expect.objectContaining({
        relationType: 'lateral',
        directed: false,
      }),
      expect.objectContaining({
        fromId: gamesQa,
        toId: 'http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81',
        relationType: 'adjacent',
        directed: true,
      }),
      expect.objectContaining({
        fromId: resilience,
        toId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
        relationType: 'adjacent',
        directed: true,
      }),
    ]));
    expect(undirectedPairs).toContain([change, resilience].sort().join('|'));

    const absent = [
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/a28dff76-74df-46ee-929f-d1fffbb63cd7',
      'de-cleanup2026-compliance-manager',
      'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779',
      'http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95',
      'de-cleanup2026-private-equity-manager',
      'http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3',
      'http://data.europa.eu/esco/occupation/73b10c97-b003-45dc-a36d-c1d585c04be1',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
