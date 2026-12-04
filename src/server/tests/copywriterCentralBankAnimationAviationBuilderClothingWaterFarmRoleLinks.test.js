const {
  copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks,
} = require('../../../scripts/lib/copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks');

describe('Copywriter, central-bank, animation, aviation, builder, clothing, water, and farm role links', () => {
  const links = copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks();
  const copywriter = 'http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b';
  const centralBank = 'de-cleanup2026-zentralbank-analyst';
  const animation = 'http://data.europa.eu/esco/occupation/30b25ee4-da97-4167-8592-460217f6bdcc';
  const aviation = 'de-cleanup2026-aviation-safety-manager';
  const builder = 'http://data.europa.eu/esco/occupation/ba3bacd4-73e9-4861-a9c0-f89f1f28055a';
  const clothing = 'http://data.europa.eu/esco/occupation/2bf5169b-2c89-451a-9274-e2b4bc1f9487';
  const water = 'http://data.europa.eu/esco/occupation/1ab184b6-de00-4476-ba1d-c6a71c668be3';
  const farm = 'http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19';
  const creativeDirector = 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb';
  const sustainability = 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce';
  const sources = new Set([copywriter, centralBank, animation, aviation, builder, clothing, water, farm]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 25 role links', () => {
    expect(links).toHaveLength(25);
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
    expect(lateral).toHaveLength(11);
    expect(adjacent).toHaveLength(14);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(copywriter, creativeDirector)).toMatchObject({
      fromId: copywriter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(copywriter, 'http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(centralBank, 'de-cleanup2026-finanzmarktanalyst')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(centralBank, 'http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036')).toMatchObject({
      fromId: centralBank,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(animation, creativeDirector)).toMatchObject({
      fromId: animation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(animation, 'de-cleanup2026-motion-designer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aviation, 'http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7')).toMatchObject({
      fromId: aviation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(builder, 'de-cleanup2026-immobilienentwickler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clothing, sustainability)).toMatchObject({
      fromId: clothing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(water, 'http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(farm, sustainability)).toMatchObject({
      fromId: farm,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(centralBank, 'de-cleanup2026-geldpolitik-oekonom')).toBeUndefined();
    expect(pair(animation, 'de-cleanup2026-vfx-artist')).toBeUndefined();
    expect(pair(farm, 'de-ausbildung-landwirt')).toBeUndefined();
    expect(pair(water, 'de-ausbildung-umwelttechnologe-abwasserbewirtschaftung')).toBeUndefined();
  });
});
