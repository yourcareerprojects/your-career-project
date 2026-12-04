const {
  cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks,
} = require('../../../scripts/lib/cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks');

describe('CNC wood, collection, linguistics, hardware, prison, costume, and crop role links', () => {
  const links = cncWoodCollectionLinguisticsHardwareConsulPrisonCostumeCropRoleLinks();
  const cnc = 'de-cleanup2026-cnc-holztechniker';
  const collection = 'http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486';
  const linguist = 'http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d';
  const hardware = 'http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21';
  const prison = 'http://data.europa.eu/esco/occupation/6db9eeae-aef5-4f56-913d-4650e4c720c6';
  const costume = 'http://data.europa.eu/esco/occupation/2a6784d7-c457-413d-ba99-e320de11fc98';
  const crop = 'de-cleanup2026-pflanzenbauingenieur';
  const sources = new Set([cnc, collection, linguist, hardware, prison, costume, crop]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 32 role links', () => {
    expect(links).toHaveLength(32);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(22);
    expect(adjacent).toHaveLength(10);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(cnc, 'de-cleanup2026-holztechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cnc, 'de-ausbildung-tischler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(collection, 'http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(linguist, 'de-cleanup2026-ki-produktmanager')).toMatchObject({
      fromId: linguist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(hardware, 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273')).toMatchObject({
      fromId: hardware,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(prison, 'http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925')).toMatchObject({
      fromId: prison,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(costume, 'http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3')).toMatchObject({
      fromId: costume,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(crop, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toBeUndefined();
    expect(pair(crop, 'de-cleanup2026-umweltberater')).toMatchObject({
      fromId: crop,
      relationType: 'adjacent',
      directed: true,
    });

    expect(links.some((link) => (
      link.fromId === 'http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c'
      || link.toId === 'http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c'
      || link.fromId === 'http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5'
      || link.toId === 'http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5'
    ))).toBe(false);
  });
});
