const {
  hochbauHochvoltWoodImportIndustrialGridRoleLinks,
} = require('../../../scripts/lib/hochbauHochvoltWoodImportIndustrialGridRoleLinks');

describe('structural, high-voltage, wood, import, industrial, cleaning, and grid role links', () => {
  const links = hochbauHochvoltWoodImportIndustrialGridRoleLinks();
  const hochbau = 'de-ausbildung-hochbaufacharbeiter';
  const hochvolt = 'de-cleanup2026-hochvolt-techniker';
  const woodProtection = 'de-ausbildung-holz-bautenschuetzer';
  const importExport = 'http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4';
  const industrial = 'de-cleanup2026-industrial-engineer';
  const cleaner = 'de-cleanup2026-industriereiniger';
  const grid = 'de-cleanup2026-ingenieur-energienetze';
  const woodEngineer = 'http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436';
  const sources = new Set([hochbau, hochvolt, woodProtection, importExport, industrial, cleaner, grid, woodEngineer]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 46 role links', () => {
    expect(links).toHaveLength(46);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(6);
    expect(adjacent).toHaveLength(39);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(hochbau, 'de-ausbildung-beton-stahlbetonbauer')).toBeUndefined();
    expect(pair(industrial, 'de-cleanup2026-industrie-40-spezialist')).toBeUndefined();
    expect(pair(industrial, 'de-cleanup2026-sustainable-manufacturing-engineer')).toBeUndefined();
    expect(pair(cleaner, 'http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96')).toBeUndefined();
    expect(pair(grid, 'http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01')).toBeUndefined();
    expect(pair(grid, 'de-cleanup2026-energieinfrastruktur-ingenieur')).toBeUndefined();
    expect(pair(woodEngineer, 'de-cleanup2026-holzbauingenieur')).toBeUndefined();
    expect(pair(woodEngineer, 'de-cleanup2026-holztechnologe')).toBeUndefined();

    expect(pair(hochbau, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: hochbau,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(hochvolt, 'de-cleanup2026-ladeinfrastruktur-techniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cleaner, 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43')).toMatchObject({
      fromId: cleaner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(grid, 'http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(woodEngineer, 'de-cleanup2026-foerster')).toMatchObject({
      fromId: woodEngineer,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
