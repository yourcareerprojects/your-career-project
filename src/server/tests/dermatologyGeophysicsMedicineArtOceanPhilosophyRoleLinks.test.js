const {
  dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks,
} = require('../../../scripts/lib/dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks');

describe('Dermatology, geophysics, medicine, art history, oceanography, and philosophy role links', () => {
  const links = dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks();
  const derm = 'de-cleanup2026-dermatolog';
  const geo = 'http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5';
  const internist = 'de-cleanup2026-internist';
  const cardio = 'de-cleanup2026-kardiolog';
  const peds = 'de-cleanup2026-kinderarzt';
  const art = 'de-cleanup2026-kunsthistoriker';
  const ocean = 'http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51';
  const phil = 'http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961';
  const sources = new Set([derm, geo, internist, cardio, peds, art, ocean, phil]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 37 role links', () => {
    expect(links).toHaveLength(37);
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
    expect(lateral).toHaveLength(18);
    expect(adjacent).toHaveLength(19);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(derm, internist)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(derm, 'http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010')).toMatchObject({
      fromId: derm,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geo, ocean)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(internist, cardio)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cardio, 'de-cleanup2026-chirurg')).toBeUndefined();
    expect(pair(peds, 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(art, 'http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754')).toMatchObject({
      fromId: art,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ocean, 'http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(phil, 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923')).toMatchObject({
      fromId: phil,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geo, 'http://data.europa.eu/esco/occupation/b79cfd33-6e46-4b71-b180-c9a84422f047')).toBeUndefined();
    expect(pair(art, 'http://data.europa.eu/esco/occupation/f1ecc3c4-8212-4386-871a-6fda1b5b4d91')).toBeUndefined();
    expect(pair(phil, 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a')).toBeUndefined();
  });
});
