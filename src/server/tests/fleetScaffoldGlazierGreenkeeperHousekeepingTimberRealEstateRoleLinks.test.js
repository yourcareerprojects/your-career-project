const {
  fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks,
} = require('../../../scripts/lib/fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks');

describe('fleet, scaffold, glazier, greenkeeper, housekeeping, timber, and real-estate role links', () => {
  const links = fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks();
  const fleet = 'de-cleanup2026-fuhrpark-flottenmanager';
  const scaffold = 'http://data.europa.eu/esco/occupation/2ea3070e-3d0b-4de6-b5bd-fe4a04649b04';
  const glazier = 'http://data.europa.eu/esco/occupation/ceb9910a-1174-4926-82c9-5afee2bd3702';
  const greenkeeper = 'de-cleanup2026-greenkeeper';
  const housekeeping = 'http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e';
  const timberMaster = 'de-cleanup2026-holzbau-meister';
  const timberTechnician = 'de-cleanup2026-holzbautechniker';
  const acquisition = 'http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd';
  const finance = 'de-cleanup2026-immobilienfinanzierungsberater';
  const property = 'http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21';
  const sources = new Set([
    fleet, scaffold, glazier, greenkeeper, housekeeping, timberMaster, timberTechnician, acquisition, finance, property,
  ]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 34 role links', () => {
    expect(links).toHaveLength(34);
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
    expect(adjacent).toHaveLength(16);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(fleet, 'de-cleanup2026-mobilitaetsmanager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fleet, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: fleet,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(scaffold, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(glazier, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: glazier,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(housekeeping, 'de-cleanup2026-facility-manager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(timberTechnician, timberMaster)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(timberMaster, 'de-cleanup2026-holzbauingenieur')).toMatchObject({
      fromId: timberMaster,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(property, 'de-cleanup2026-immobilienverwalter')).toBeUndefined();
    expect(pair(property, 'de-cleanup2026-nachhaltigkeitsmanager-immobilien')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(finance, 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8')).toMatchObject({
      fromId: finance,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(acquisition, 'de-cleanup2026-immobilienentwickler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
