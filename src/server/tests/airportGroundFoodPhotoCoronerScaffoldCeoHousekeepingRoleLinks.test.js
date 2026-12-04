const {
  airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks,
} = require('../../../scripts/lib/airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks');

describe('airport, ground, food, photo, coroner, scaffold, CEO, and housekeeping role links', () => {
  const links = airportGroundFoodPhotoCoronerScaffoldCeoHousekeepingRoleLinks();
  const airport = 'http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d';
  const ground = 'de-cleanup2026-flugzeugabfertiger';
  const food = 'de-cleanup2026-food-beverage-manager';
  const photo = 'de-ausbildung-fotomedienfachmann-frau';
  const coroner = 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2';
  const scaffold = 'http://data.europa.eu/esco/occupation/2ea3070e-3d0b-4de6-b5bd-fe4a04649b04';
  const ceo = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';
  const housekeeping = 'de-ausbildung-hauswirtschafter';
  const sources = new Set([airport, ground, food, photo, coroner, scaffold, ceo, housekeeping]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 27 role links', () => {
    expect(links).toHaveLength(27);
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
    expect(lateral).toHaveLength(5);
    expect(adjacent).toHaveLength(22);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(airport, 'http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7')).toBeUndefined();
    expect(pair(airport, 'http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9')).toBeUndefined();
    expect(pair(airport, 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43')).toBeUndefined();
    expect(pair(airport, 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter')).toBeUndefined();
    expect(pair(coroner, 'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e')).toBeUndefined();
    expect(pair(photo, 'http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b')).toBeUndefined();

    expect(pair(airport, ceo)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(coroner, 'http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1')).toMatchObject({
      fromId: coroner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ceo, 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter')).toMatchObject({
      fromId: ceo,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(housekeeping, 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43')).toMatchObject({
      fromId: housekeeping,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(photo, 'http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b')).toMatchObject({
      fromId: photo,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
