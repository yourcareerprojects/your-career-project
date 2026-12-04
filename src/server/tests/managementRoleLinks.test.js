const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');
const { neighboringSpecializationLinks } = require('../../../scripts/lib/neighboringSpecializationLinks');
const { managementRoleLinks } = require('../../../scripts/lib/managementRoleLinks');

describe('Management role links', () => {
  const links = managementRoleLinks();

  test('keeps the reviewed set of 8 directed role links', () => {
    expect(links).toHaveLength(8);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.relationType === 'advancement'
      && link.directed === true
      && link.strength === 2
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
  });

  test('does not repeat a role pair already stored', () => {
    const stored = new Set(
      [...roleRoleLinks(), ...neighboringSpecializationLinks()]
        .map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);

    const deputy = 'http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3';
    const towardDeputy = links.filter((link) => link.toId === deputy);
    expect(towardDeputy.map((link) => link.fromId).sort()).toEqual([
      'de-cleanup2026-operations-manager',
      'http://data.europa.eu/esco/occupation/94e0bedd-e56e-42be-a5a4-b74a260f437c',
    ]);
  });
});
