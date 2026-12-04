const {
  salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks,
} = require('../../../scripts/lib/salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks');

describe('e-commerce account management, sensor engineering, smart-city consulting, software analysis, autonomous driving, sustainable manufacturing, and dance role links', () => {
  const links = salesSensorSmartCitySoftwareAutonomousManufacturingDanceRoleLinks();
  const sales = 'http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d';
  const sensor = 'http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab';
  const smartCity = 'http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1';
  const software = 'http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86';
  const autonomous = 'http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c';
  const manufacturing = 'de-cleanup2026-sustainable-manufacturing-engineer';
  const dance = 'http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3';
  const therapist = 'http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315';
  const sources = new Set([sales, sensor, smartCity, software, autonomous, manufacturing, dance, therapist]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 68 role links', () => {
    expect(links).toHaveLength(68);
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
    expect(lateral).toHaveLength(27);
    expect(adjacent).toHaveLength(39);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(sales, 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c')).toMatchObject({
      fromId: sales,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(dance, 'http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e')).toMatchObject({
      fromId: dance,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sensor, 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e')).toMatchObject({
      fromId: sensor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(software, 'de-cleanup2026-product-owner')).toMatchObject({
      fromId: software,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(software, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toMatchObject({
      fromId: software,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sensor, autonomous)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(sensor, smartCity)).toBeUndefined();
    expect(pair(smartCity, 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2')).toBeUndefined();
    expect(pair(smartCity, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toBeUndefined();
    expect(pair(smartCity, software)).toBeUndefined();
    expect(pair(manufacturing, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toBeUndefined();
    expect(pair(sales, 'de-cleanup2026-key-account-manager')).toBeUndefined();
    expect(pair(dance, 'http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0')).toBeUndefined();
    expect(pair(therapist, 'http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171')).toBeUndefined();
    expect(pair(smartCity, 'de-cleanup2026-radverkehrsplaner')).toBeUndefined();
  });
});
