const {
  gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks,
} = require('../../../scripts/lib/gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks');

describe('gem, geochem, geography, groundwater, gynecology, hair, and head-waiter role links', () => {
  const links = gemSetterGeochemGeographyGroundwaterGynecologyHairHeadwaiterRoleLinks();
  const cutter = 'de-ausbildung-edelsteinschleifer';
  const setter = 'de-ausbildung-edelsteinfasser';
  const geochem = 'de-cleanup2026-geochemiker';
  const geographer = 'http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199';
  const ground = 'http://data.europa.eu/esco/occupation/7af81505-6681-49b5-b65e-401884a71f1f';
  const gyn = 'de-cleanup2026-gynaekologe';
  const hair = 'http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e';
  const waiter = 'http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2';
  const sources = new Set([cutter, setter, geochem, geographer, ground, gyn, hair, waiter]);
  const removed = [
    'de-cleanup2026-kinderarzt',
    'de-cleanup2026-hno-arzt',
    'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e',
    'http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844',
  ];

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 56 role links', () => {
    expect(links).toHaveLength(56);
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
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(41);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);
    expect(links.filter((link) => link.fromId === gyn || link.toId === gyn)).toHaveLength(1);

    expect(pair(cutter, 'de-ausbildung-gold-silberschmied')).toMatchObject({
      fromId: cutter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cutter, setter)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cutter, 'de-ausbildung-feinoptiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(setter, 'http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f')).toMatchObject({
      fromId: setter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geochem, 'http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(geochem, 'http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6')).toMatchObject({
      fromId: geochem,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geochem, geographer)).toMatchObject({
      fromId: geochem,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geographer, 'de-cleanup2026-stadtplaner')).toMatchObject({
      fromId: geographer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(geographer, 'de-cleanup2026-hydrologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(ground, 'de-cleanup2026-hydrologe')).toMatchObject({
      fromId: ground,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ground, 'http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(gyn, 'http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02')).toMatchObject({
      fromId: gyn,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(hair, 'http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(hair, 'de-cleanup2026-barber')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(waiter, 'de-cleanup2026-hotelbetriebsleiter')).toMatchObject({
      fromId: waiter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(waiter, 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(waiter, 'de-cleanup2026-customer-success-manager')).toMatchObject({
      fromId: waiter,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
