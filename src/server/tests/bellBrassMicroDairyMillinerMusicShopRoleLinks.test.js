const {
  bellBrassMicroDairyMillinerMusicShopRoleLinks,
} = require('../../../scripts/lib/bellBrassMicroDairyMillinerMusicShopRoleLinks');

describe('Bell, brass, micro, dairy, milliner, and music-shop role links', () => {
  const links = bellBrassMicroDairyMillinerMusicShopRoleLinks();
  const bell = 'de-ausbildung-metall-und-glockengiesser';
  const brass = 'de-ausbildung-metallblasinstrumentenmacher';
  const micro = 'de-ausbildung-mikrotechnologe';
  const milk = 'de-ausbildung-milchtechnologe';
  const lab = 'de-ausbildung-milchwirtschaftlicher-laborant';
  const hat = 'de-ausbildung-modist';
  const shop = 'de-ausbildung-musikfachhaendler';
  const sources = new Set([bell, brass, micro, milk, lab, hat, shop]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 61 role links', () => {
    expect(links).toHaveLength(61);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(41);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(bell, 'de-ausbildung-giessereimechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(bell, 'http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81')).toMatchObject({
      fromId: bell,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(brass, 'de-ausbildung-holzblasinstrumentenmacher')).toBeUndefined();
    expect(pair(brass, shop)).toMatchObject({
      fromId: brass,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(micro, 'de-cleanup2026-elektroingenieur-mikroelektronik')).toMatchObject({
      fromId: micro,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(milk, lab)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(hat, 'http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef')).toMatchObject({
      fromId: hat,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shop, 'de-ausbildung-klavier-cembalobauer')).toBeUndefined();
    expect(pair(shop, 'de-ausbildung-kaufmann-frau-einzelhandel')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
