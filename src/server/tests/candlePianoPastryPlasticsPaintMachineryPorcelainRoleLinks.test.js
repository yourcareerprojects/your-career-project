const {
  candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks,
} = require('../../../scripts/lib/candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks');

describe('Candle, piano, pastry, plastics, paint, machinery, and porcelain role links', () => {
  const links = candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks();
  const candle = 'de-ausbildung-kerzenhersteller-wachsbildner';
  const piano = 'de-ausbildung-klavier-cembalobauer';
  const pastry = 'de-ausbildung-konditor';
  const plastic = 'de-ausbildung-kunststoff-kautschuktechnologe';
  const paint = 'de-ausbildung-lacklaborant';
  const farm = 'de-ausbildung-land-und-baumaschinenmechatroniker';
  const porcelain = 'de-ausbildung-manufakturporzellanmaler';
  const sources = new Set([candle, piano, pastry, plastic, paint, farm, porcelain]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 57 role links', () => {
    expect(links).toHaveLength(57);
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
    expect(adjacent).toHaveLength(37);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(candle, plastic)).toMatchObject({ relationType: 'lateral', directed: false });
    expect(pair(candle, 'de-ausbildung-chemikant')).toMatchObject({
      fromId: candle,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(piano, 'de-cleanup2026-instrumentenbauer')).toMatchObject({
      fromId: piano,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(piano, 'de-ausbildung-geigenbauer')).toBeUndefined();
    expect(pair(piano, 'de-ausbildung-holzblasinstrumentenmacher')).toBeUndefined();
    expect(pair(pastry, 'de-ausbildung-fachkraft-lebensmitteltechnik')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pastry, 'de-cleanup2026-lebensmitteltechnologe')).toMatchObject({
      fromId: pastry,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pastry, 'de-ausbildung-baecker')).toBeUndefined();
    expect(pair(plastic, 'de-ausbildung-mechatroniker')).toMatchObject({
      fromId: plastic,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(paint, 'de-ausbildung-fahrzeuglackierer')).toMatchObject({
      fromId: paint,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(farm, 'de-ausbildung-kraftfahrzeugmechatroniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(farm, 'de-cleanup2026-kfz-sachverstaendiger')).toBeUndefined();
    expect(pair(porcelain, 'de-ausbildung-glas-porzellanmaler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(porcelain, 'de-ausbildung-schilder-und-lichtreklamehersteller')).toMatchObject({
      fromId: porcelain,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
