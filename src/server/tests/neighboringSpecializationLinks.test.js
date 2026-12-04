const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');
const { neighboringSpecializationLinks } = require('../../../scripts/lib/neighboringSpecializationLinks');

describe('Neighboring specialization links', () => {
  const links = neighboringSpecializationLinks();

  test('keeps the reviewed set of 64 undirected role links', () => {
    expect(links).toHaveLength(64);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.directed === false
      && link.strength === 2
      && link.fromId < link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    const byRelation = links.reduce((counts, link) => {
      counts[link.relationType] = (counts[link.relationType] || 0) + 1;
      return counts;
    }, {});
    expect(byRelation).toEqual({ lateral: 61, adjacent: 3 });
  });

  test('does not repeat a role pair already stored on the ladder', () => {
    const stored = new Set(roleRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')));
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
