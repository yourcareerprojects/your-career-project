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

describe('Nonprofit role links', () => {
  const links = nonprofitRoleLinks();

  test('keeps the reviewed set of 15 role links', () => {
    expect(links).toHaveLength(15);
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
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(6);
    expect(adjacent).toHaveLength(9);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    const activism = 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0';
    expect(adjacent).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: activism,
        toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
        relationType: 'adjacent',
        directed: true,
      }),
      expect.objectContaining({
        fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
        toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
        relationType: 'adjacent',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2',
      'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd',
      'http://data.europa.eu/esco/occupation/a6e8a6bf-9209-4d19-a131-a8b6431e0f75',
      'http://data.europa.eu/esco/occupation/6cc19251-763b-4de1-b4f7-526c9ff732d2',
      'http://data.europa.eu/esco/occupation/3e213d52-e7a0-4980-99d9-23da1f717f50',
      'http://data.europa.eu/esco/occupation/96e88e86-f2c7-42e6-a2b2-17e4f08d4ee0',
      'http://data.europa.eu/esco/occupation/eb7e42d0-9b3f-49ad-81f1-b9ee8491bf39',
      'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
      'http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5',
      'de-cleanup2026-sporteventmanager',
      'http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9',
      'http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
