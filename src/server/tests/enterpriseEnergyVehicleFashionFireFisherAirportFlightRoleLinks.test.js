const {
  enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks,
} = require('../../../scripts/lib/enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks');

describe('enterprise, energy, vehicle, fashion, fire, fisher, airport, and flight role links', () => {
  const links = enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks();
  const enterprise = 'http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb';
  const planner = 'de-cleanup2026-fachplaner-energie-gebaeudetechnik';
  const vehicle = 'http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904';
  const fashion = 'de-cleanup2026-fashion-product-manager';
  const fire = 'http://data.europa.eu/esco/occupation/a05d0a6d-7b60-445a-8dcb-282c7d5a6852';
  const fisher = 'http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1';
  const airport = 'http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d';
  const instructor = 'http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b';
  const sources = new Set([enterprise, planner, vehicle, fashion, fire, fisher, airport, instructor]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 36 role links', () => {
    expect(links).toHaveLength(36);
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
    expect(lateral).toHaveLength(16);
    expect(adjacent).toHaveLength(18);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(enterprise, 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f')).toMatchObject({
      fromId: enterprise,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(enterprise, 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(planner, 'de-cleanup2026-bim-manager')).toMatchObject({
      fromId: planner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(vehicle, 'http://data.europa.eu/esco/occupation/1663e9d9-857b-4efa-9ab6-886c7fc763f6')).toMatchObject({
      fromId: vehicle,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(fashion, 'de-cleanup2026-fashion-buyer')).toBeUndefined();
    expect(pair(fashion, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toMatchObject({
      fromId: fashion,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(fire, 'http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9')).toMatchObject({
      fromId: fire,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(fisher, 'http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(airport, 'de-cleanup2026-airport-operations-manager')).toBeUndefined();
    expect(pair(airport, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: airport,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(instructor, 'http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02')).toBeUndefined();
    expect(pair(instructor, 'de-cleanup2026-aviation-safety-manager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
