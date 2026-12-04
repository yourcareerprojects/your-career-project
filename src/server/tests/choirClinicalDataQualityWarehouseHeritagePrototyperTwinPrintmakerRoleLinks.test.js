const {
  choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks,
} = require('../../../scripts/lib/choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks');

describe('choir, clinical data, data quality, warehouse, heritage, prototyper, twin, and printmaker role links', () => {
  const links = choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks();
  const choir = 'http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96';
  const clinical = 'de-cleanup2026-clinical-data-manager';
  const quality = 'http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3';
  const warehouse = 'http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84';
  const heritage = 'de-cleanup2026-denkmalpfleger';
  const prototyper = 'http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22';
  const twin = 'de-cleanup2026-digital-twin-ingenieur';
  const printmaker = 'http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55';
  const sources = new Set([choir, clinical, quality, warehouse, heritage, prototyper, twin, printmaker]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 35 role links', () => {
    expect(links).toHaveLength(35);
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
    expect(adjacent).toHaveLength(17);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(choir, 'http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(choir, 'http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c')).toBeUndefined();
    expect(pair(clinical, quality)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clinical, 'de-cleanup2026-clinical-research-associate')).toBeUndefined();
    expect(pair(quality, warehouse)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(quality, 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2')).toBeUndefined();
    expect(pair(warehouse, 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30')).toMatchObject({
      fromId: warehouse,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(heritage, 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b')).toBeUndefined();
    expect(pair(prototyper, 'http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20')).toBeUndefined();
    expect(pair(twin, 'de-cleanup2026-industrie-40-spezialist')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(twin, 'de-cleanup2026-industrial-data-scientist')).toBeUndefined();
    expect(pair(printmaker, 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7')).toMatchObject({
      fromId: printmaker,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(printmaker, 'http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062')).toBeUndefined();
  });
});
