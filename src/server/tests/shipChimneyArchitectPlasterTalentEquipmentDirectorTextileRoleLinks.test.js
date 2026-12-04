const {
  shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks,
} = require('../../../scripts/lib/shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks');

describe('ship, chimney, architect, plaster, talent, equipment, director, and textile role links', () => {
  const links = shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks();
  const ship = 'http://data.europa.eu/esco/occupation/f0691bb2-c717-4215-a814-88a15b10ee4d';
  const chimney = 'http://data.europa.eu/esco/occupation/4305327d-3537-4dfb-a913-bce6614362f1';
  const architect = 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e';
  const plaster = 'http://data.europa.eu/esco/occupation/aecb033a-2be8-459c-bbdc-87bbae922894';
  const talent = 'http://data.europa.eu/esco/occupation/a6e8a6bf-9209-4d19-a131-a8b6431e0f75';
  const equipment = 'http://data.europa.eu/esco/occupation/b0480558-269d-4903-9bc7-f390cd6a6964';
  const director = 'http://data.europa.eu/esco/occupation/00030d09-2b3a-4efd-87cc-c4ea39d27c34';
  const textile = 'http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76';
  const sources = new Set([ship, chimney, architect, plaster, talent, equipment, director, textile]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 32 role links', () => {
    expect(links).toHaveLength(32);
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
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(12);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(ship, 'http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chimney, 'de-cleanup2026-gebaeudeenergieberater')).toMatchObject({
      fromId: chimney,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(architect, 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f')).toMatchObject({
      fromId: architect,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(architect, 'http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb')).toBeUndefined();
    expect(pair(architect, 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1')).toBeUndefined();
    expect(pair(plaster, 'http://data.europa.eu/esco/occupation/046574a1-9bb3-4a80-8a7b-83dc7db1dae2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(talent, 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb')).toMatchObject({
      fromId: talent,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(equipment, 'de-cleanup2026-technischer-vertriebsmitarbeiter')).toMatchObject({
      fromId: equipment,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(director, 'http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(textile, 'de-cleanup2026-qualitaetsmanager')).toMatchObject({
      fromId: textile,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
