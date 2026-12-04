const {
  kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks,
} = require('../../../scripts/lib/kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks');

describe('cartography, cadastral, credit, circular economy, investigation, client relations, art, and funeral role links', () => {
  const links = kartografKatasterKreditKreislaufKriminalKundeKuenstlerBestattungRoleLinks();
  const cartographer = 'de-cleanup2026-kartograf';
  const cadastral = 'http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56';
  const credit = 'http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae';
  const circular = 'de-cleanup2026-kreislaufwirtschaftsmanager';
  const detective = 'http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0';
  const relations = 'http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba';
  const artist = 'http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062';
  const funeral = 'http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed';
  const sources = new Set([cartographer, cadastral, credit, circular, detective, relations, artist, funeral]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 52 role links', () => {
    expect(links).toHaveLength(52);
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
    expect(lateral).toHaveLength(4);
    expect(adjacent).toHaveLength(48);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(cartographer, cadastral)).toBeUndefined();
    expect(pair(cartographer, 'http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59')).toBeUndefined();
    expect(pair(circular, 'de-cleanup2026-ressourcenmanager')).toBeUndefined();
    expect(pair(detective, 'http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497')).toBeUndefined();
    expect(pair(funeral, 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2')).toBeUndefined();

    expect(pair(cadastral, 'http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(relations, 'http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(artist, 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(artist, 'http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(artist, 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c')).toMatchObject({
      fromId: artist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(credit, relations)).toMatchObject({
      fromId: credit,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
