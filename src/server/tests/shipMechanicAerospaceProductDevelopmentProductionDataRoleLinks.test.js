const {
  shipMechanicAerospaceProductDevelopmentProductionDataRoleLinks,
} = require('../../../scripts/lib/shipMechanicAerospaceProductDevelopmentProductionDataRoleLinks');

describe('ship mechanic, aerospace, product development, and production data role links', () => {
  const links = shipMechanicAerospaceProductDevelopmentProductionDataRoleLinks();
  const ship = 'http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc';
  const aerospace = 'http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c';
  const product = 'http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd';
  const productionData = 'de-cleanup2026-techniker-produktionstechnik-datenmanagement';
  const sources = new Set([ship, aerospace, product, productionData]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 38 role links', () => {
    expect(links).toHaveLength(38);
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
    expect(adjacent).toHaveLength(27);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(ship, 'de-ausbildung-industriemechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(ship, 'http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1')).toMatchObject({
      fromId: ship,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(aerospace, 'de-cleanup2026-satellitentechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aerospace, 'de-cleanup2026-flugzeugbauingenieur')).toMatchObject({
      fromId: aerospace,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(product, 'http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(product, 'de-cleanup2026-sustainable-manufacturing-engineer')).toMatchObject({
      fromId: product,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(productionData, 'de-cleanup2026-industrie-40-spezialist')).toMatchObject({
      fromId: productionData,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(productionData, 'de-cleanup2026-validierungsingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(ship, 'http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c')).toBeUndefined();
    expect(pair(product, 'de-ausbildung-technischer-produktdesigner')).toBeUndefined();
  });
});
