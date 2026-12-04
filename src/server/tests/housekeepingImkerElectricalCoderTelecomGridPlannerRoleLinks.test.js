const {
  housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks,
} = require('../../../scripts/lib/housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks');

describe('Housekeeping, beekeeping, vehicle electrics, coding, mobile, grid, commercial vehicle, and planning role links', () => {
  const links = housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks();
  const house = 'de-cleanup2026-housekeeping-mitarbeiter';
  const bee = 'http://data.europa.eu/esco/occupation/026401a9-7d56-4d7b-8052-38985ddbeafa';
  const autoElec = 'http://data.europa.eu/esco/occupation/6656337f-67eb-4f48-b1e4-ecccdfa44dd2';
  const coder = 'http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409';
  const mobile = 'de-cleanup2026-mobilfunktechniker';
  const grid = 'http://data.europa.eu/esco/occupation/7052fd94-f563-46a9-8e2d-cba6c20f3e71';
  const truck = 'de-cleanup2026-nutzfahrzeugtechniker';
  const planner = 'de-cleanup2026-produktionsplaner';
  const sources = new Set([house, bee, autoElec, coder, mobile, grid, truck, planner]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 62 role links', () => {
    expect(links).toHaveLength(62);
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
    expect(advancement).toHaveLength(5);
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(42);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(house, 'http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e')).toMatchObject({
      fromId: house,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(house, 'de-ausbildung-hauswirtschafter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(house, 'de-ausbildung-hotelfachmann-frau')).toMatchObject({
      fromId: house,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(bee, 'de-ausbildung-tierwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(bee, 'de-cleanup2026-obstbaugaertner')).toMatchObject({
      fromId: bee,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(bee, 'de-cleanup2026-gemuesebauer')).toBeUndefined();
    expect(pair(autoElec, 'http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a')).toMatchObject({
      fromId: autoElec,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(autoElec, 'de-cleanup2026-hochvolt-techniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(autoElec, 'de-ausbildung-fahrzeuglackierer')).toBeUndefined();
    expect(pair(coder, 'de-cleanup2026-qualitaetsmanager')).toMatchObject({
      fromId: coder,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(coder, 'de-ausbildung-kaufmann-frau-gesundheitswesen')).toBeUndefined();
    expect(pair(mobile, grid)).toMatchObject({
      fromId: mobile,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(grid, 'de-cleanup2026-servicetechniker-energieanlagen')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(grid, 'de-cleanup2026-mobilfunktechniker')).toMatchObject({
      fromId: mobile,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(truck, 'de-cleanup2026-kfz-sachverstaendiger')).toMatchObject({
      fromId: truck,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(truck, 'de-cleanup2026-baumaschinen-mechatroniker')).toBeUndefined();
    expect(pair(planner, 'de-cleanup2026-produktionsleiter')).toMatchObject({
      fromId: planner,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(planner, 'de-cleanup2026-industriemeister')).toMatchObject({
      fromId: planner,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
