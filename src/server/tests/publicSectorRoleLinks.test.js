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

describe('Public-sector role links', () => {
  const links = publicSectorRoleLinks();
  const mayor = 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd';
  const minister = 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727';
  const parliament = 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da';
  const labour = 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0';
  const cemetery = 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c';

  test('keeps the reviewed set of 61 role links', () => {
    expect(links).toHaveLength(61);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(39);
    expect(advancement.every((link) => link.directed === true)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(advancement).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: mayor,
        toId: minister,
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: parliament,
        toId: minister,
        relationType: 'advancement',
        directed: true,
      }),
    ]));
    expect(lateral).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: labour,
        toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb',
        relationType: 'lateral',
        directed: false,
      }),
    ]));
    expect(adjacent).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: cemetery,
        toId: 'de-ausbildung-florist',
        relationType: 'adjacent',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
      'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353',
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94',
      'http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1',
      'http://data.europa.eu/esco/occupation/a99b38bc-6e71-4bef-b127-0f2b5e357815',
      'http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10',
      'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43',
      'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
      'http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817',
      'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd',
      'de-cleanup2026-greenkeeper',
      'de-cleanup2026-compliance-manager',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
