const {
  aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks,
} = require('../../../scripts/lib/aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks');

describe('aircraft, food, forest, genetics, geothermal, metrology, and physician role links', () => {
  const links = aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks();
  const design = 'de-cleanup2026-flugzeugbauingenieur';
  const maintenance = 'de-cleanup2026-flugzeugwartungsingenieur';
  const food = 'de-cleanup2026-food-tech-entwickler';
  const forester = 'de-cleanup2026-foerster';
  const geneticist = 'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e';
  const geothermal = 'http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21';
  const weights = 'http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab';
  const gynecology = 'de-cleanup2026-gynaekologe';
  const ent = 'de-cleanup2026-hno-arzt';
  const sources = new Set([design, maintenance, food, forester, geneticist, geothermal, weights, gynecology, ent]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 41 role links', () => {
    expect(links).toHaveLength(41);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(20);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(geneticist, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: geneticist,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(food, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toMatchObject({
      fromId: food,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(maintenance, design)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(gynecology, 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434')).toMatchObject({
      fromId: gynecology,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(food, 'de-cleanup2026-lebensmitteltechnologe')).toBeUndefined();
    expect(pair(geneticist, 'de-cleanup2026-molekularbiologe')).toBeUndefined();
    expect(pair(geothermal, 'de-cleanup2026-solarenergieingenieur')).toBeUndefined();
    expect(pair(geothermal, 'http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9')).toBeUndefined();
    expect(pair(gynecology, 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6')).toBeUndefined();
    expect(pair(weights, 'http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf')).toBeUndefined();
  });
});
