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

describe('Education role links', () => {
  const links = educationRoleLinks();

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
    expect(lateral).toHaveLength(8);
    expect(adjacent).toHaveLength(7);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    const absent = [
      'de-cleanup2026-instructional-designer',
      'de-cleanup2026-foerderschullehrer',
      'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac',
      'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df',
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
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
