const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');
const { neighboringSpecializationLinks } = require('../../../scripts/lib/neighboringSpecializationLinks');
const { managementRoleLinks } = require('../../../scripts/lib/managementRoleLinks');
const { unlinkedRoleLinks } = require('../../../scripts/lib/unlinkedRoleLinks');
const { threeKindRoleLinks } = require('../../../scripts/lib/threeKindRoleLinks');

describe('Three-kind role links', () => {
  const links = threeKindRoleLinks();

  test('keeps the reviewed set of 29 role links', () => {
    expect(links).toHaveLength(29);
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
    expect(lateral).toHaveLength(14);
    expect(adjacent).toHaveLength(12);
    expect(advancement.every((link) => link.directed === true)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    expect(links.some((link) => (
      link.fromId === 'http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143'
      && link.toId === 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7'
    ))).toBe(false);
  });

  test('does not repeat a role pair already stored', () => {
    const stored = new Set(
      [...roleRoleLinks(), ...neighboringSpecializationLinks(), ...managementRoleLinks(), ...unlinkedRoleLinks()]
        .map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
