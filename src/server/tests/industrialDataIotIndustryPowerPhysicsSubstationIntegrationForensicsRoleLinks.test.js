const {
  industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks,
} = require('../../../scripts/lib/industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks');

describe('industrial data, IoT, Industry 4.0, power electronics, physics, substation, integration, and forensics role links', () => {
  const links = industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks();
  const dataScientist = 'de-cleanup2026-industrial-data-scientist';
  const iot = 'de-cleanup2026-industrial-iot-engineer';
  const industry = 'de-cleanup2026-industrie-40-spezialist';
  const power = 'http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9';
  const physics = 'de-cleanup2026-ingenieur-fuer-physik';
  const substation = 'http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01';
  const integration = 'http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212';
  const forensics = 'http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424';
  const sources = new Set([dataScientist, iot, industry, power, physics, substation, integration, forensics]);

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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(16);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(physics, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: physics,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(integration, 'http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb')).toMatchObject({
      fromId: integration,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(dataScientist, 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205')).toMatchObject({
      fromId: dataScientist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(industry, 'de-cleanup2026-change-manager')).toMatchObject({
      fromId: industry,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(forensics, 'http://data.europa.eu/esco/occupation/0ce5a9f4-e00a-4bbe-b255-3c63407167a4')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(physics, 'http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21')).toBeUndefined();
    expect(pair(forensics, 'de-cleanup2026-cybersecurity-engineer')).toBeUndefined();
    expect(pair(integration, 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1')).toBeUndefined();
    expect(pair(substation, 'de-cleanup2026-energieinfrastruktur-ingenieur')).toBeUndefined();
    expect(pair(power, 'de-cleanup2026-elektroingenieur-energietechnik')).toBeUndefined();
  });
});
