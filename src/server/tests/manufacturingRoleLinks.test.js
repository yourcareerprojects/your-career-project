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

describe('Manufacturing role links', () => {
  const links = manufacturingRoleLinks();

  test('keeps the reviewed set of 30 role links', () => {
    expect(links).toHaveLength(30);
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
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(10);
    expect(advancement.every((link) => link.directed === true)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    const paper = 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f';
    const production = 'de-cleanup2026-produktionsmanager';
    expect(advancement).toEqual(expect.arrayContaining([
      expect.objectContaining({
        fromId: paper,
        toId: production,
        relationType: 'advancement',
        directed: true,
      }),
      expect.objectContaining({
        fromId: production,
        toId: 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268',
        relationType: 'advancement',
        directed: true,
      }),
    ]));

    const absent = [
      'http://data.europa.eu/esco/occupation/718bba63-75b7-4b3a-9912-e201b729fe4c',
      'de-cleanup2026-industriemeister',
      'de-cleanup2026-produktionsleiter',
      'de-cleanup2026-kreislaufwirtschaftsmanager',
      'de-cleanup2026-solartechniker',
      'de-cleanup2026-batterieingenieur',
      'de-cleanup2026-hochvolt-techniker',
      'de-ausbildung-mechatroniker',
      'http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb',
      'http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3',
      'de-cleanup2026-qualitaetsmanager',
      'http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d',
      'http://data.europa.eu/esco/occupation/4e3fede9-5522-4624-91bc-b59c79fada02',
      'http://data.europa.eu/esco/occupation/eb00745b-9abb-4bd8-8291-aade48af029d',
      'http://data.europa.eu/esco/occupation/76bded28-876a-40b2-9efb-3123c8f14cf6',
      'http://data.europa.eu/esco/occupation/3cbbdb83-7c36-4ae5-8c45-6c284186f477',
      'http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525',
      'http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
