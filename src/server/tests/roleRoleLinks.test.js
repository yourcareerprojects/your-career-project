const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');

describe('Role to role links', () => {
  const links = roleRoleLinks();

  test('keeps the reviewed set of 245 role links', () => {
    expect(links).toHaveLength(245);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
      && (link.strength === 2 || link.strength === 3)
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    const byRelation = links.reduce((counts, link) => {
      counts[link.relationType] = (counts[link.relationType] || 0) + 1;
      return counts;
    }, {});
    expect(byRelation).toEqual({ advancement: 244, lateral: 1 });

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 2: 198, 3: 47 });
  });

  test('directs advancement and leaves the training-law pair undirected', () => {
    expect(links.filter((link) => link.relationType === 'advancement').every((link) => link.directed)).toBe(true);
    const lateral = links.filter((link) => link.relationType === 'lateral');
    expect(lateral).toEqual([
      expect.objectContaining({
        fromId: 'de-ausbildung-elektroniker-maschinen-antriebstechnik-bb',
        toId: 'de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo',
        directed: false,
        strength: 3,
      }),
    ]);
  });
});
