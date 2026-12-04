const { gemeindepaedagoginRoleLinks } = require('../../../scripts/lib/gemeindepaedagoginRoleLinks');

describe('Gemeindepädagog*in role links', () => {
  const links = gemeindepaedagoginRoleLinks();
  const gemeinde = 'http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a';

  test('keeps the reviewed set of 8 role links', () => {
    expect(links).toHaveLength(8);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (link.fromId === gemeinde || link.toId === gemeinde)
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(5);
    expect(adjacent).toHaveLength(3);
    expect(lateral.every((link) => link.directed === false)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);
  });
});
