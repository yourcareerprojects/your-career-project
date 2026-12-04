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

describe('Public-office role links', () => {
  const links = publicOfficeRoleLinks();
  const stateSecretary = 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9';
  const minister = 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727';
  const council = 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f';
  const ombuds = 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2';

  test('keeps the reviewed set of 57 role links', () => {
    expect(links).toHaveLength(57);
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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(36);
    expect(advancement.every((link) => link.directed === true)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(advancement).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: stateSecretary,
        toId: minister,
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: council,
        toId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
        relationType: 'advancement',
        directed: true,
      }),
    ]));
    expect(adjacent).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: ombuds,
        toId: 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be',
        relationType: 'adjacent',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/f634ce9b-68a5-4a8a-af4a-ed13fc0deba9',
      'http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37',
      'http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff',
      'de-cleanup2026-klimaschutzbeauftragter',
      'de-cleanup2026-geldpolitik-oekonom',
      'de-ausbildung-steuerfachangestellter',
      'http://data.europa.eu/esco/occupation/1c85eee2-a8ca-4750-a889-10a3e6c17b80',
      'http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6',
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/5f45a1ea-4d1b-43c3-b6a8-53b2276b3eb3',
      'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
