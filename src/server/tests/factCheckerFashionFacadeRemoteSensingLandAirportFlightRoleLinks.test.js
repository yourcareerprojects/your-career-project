const {
  factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks,
} = require('../../../scripts/lib/factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks');

describe('fact-checking, fashion, facade, remote sensing, land, airport, and flight role links', () => {
  const links = factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks();
  const fact = 'http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61';
  const fashion = 'de-cleanup2026-fashion-merchandiser';
  const facade = 'de-cleanup2026-fassadenplaner';
  const architect = 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b';
  const remote = 'http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59';
  const land = 'http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94';
  const airport = 'http://data.europa.eu/esco/occupation/bc1c82a5-0fc3-453f-8537-9d1a6e9e85aa';
  const operations = 'http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7';
  const flightTest = 'http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd';
  const sources = new Set([fact, fashion, facade, architect, remote, land, airport, operations, flightTest]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 40 role links', () => {
    expect(links).toHaveLength(40);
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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(19);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(fashion, 'http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49')).toMatchObject({
      fromId: fashion,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(remote, 'de-cleanup2026-geoinformatiker')).toMatchObject({
      fromId: remote,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(fact, 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(operations, 'http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9')).toMatchObject({
      fromId: operations,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(facade, 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(architect, 'de-cleanup2026-gebaeudeenergieberater')).toMatchObject({
      fromId: architect,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(flightTest, 'de-cleanup2026-raumfahrtingenieur')).toMatchObject({
      fromId: flightTest,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(fashion, 'de-cleanup2026-fashion-buyer')).toBeUndefined();
    expect(pair(fashion, 'de-cleanup2026-fashion-product-manager')).toBeUndefined();
    expect(pair(land, 'de-cleanup2026-stadtplaner')).toBeUndefined();
    expect(pair(remote, 'http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa')).toBeUndefined();
    expect(pair(flightTest, 'de-cleanup2026-avionikingenieur')).toBeUndefined();
    expect(pair(flightTest, 'de-cleanup2026-luft-und-raumfahrtingenieur')).toBeUndefined();
  });
});
