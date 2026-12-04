const {
  wineFireJewelryStonePluckedCycleRoleLinks,
} = require('../../../scripts/lib/wineFireJewelryStonePluckedCycleRoleLinks');

describe('Wine, plant-fire, jewelry, cast-stone, plucked-instrument, and two-wheeler role links', () => {
  const links = wineFireJewelryStonePluckedCycleRoleLinks();
  const wine = 'de-ausbildung-weintechnologe';
  const fire = 'de-ausbildung-werkfeuerwehrmann';
  const helper = 'de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren';
  const cast = 'de-ausbildung-werksteinhersteller';
  const pluck = 'de-ausbildung-zupfinstrumentenmacher';
  const cycle = 'de-ausbildung-zweiradmechatroniker';
  const sources = new Set([wine, fire, helper, cast, pluck, cycle]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 48 role links', () => {
    expect(links).toHaveLength(48);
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
    expect(adjacent).toHaveLength(30);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(wine, 'de-ausbildung-winzer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(wine, 'http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144')).toMatchObject({
      fromId: wine,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(wine, 'de-ausbildung-destillateur')).toBeUndefined();
    expect(pair(fire, 'http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fire, 'http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e')).toMatchObject({
      fromId: fire,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(fire, 'de-ausbildung-industriemechaniker')).toBeUndefined();
    expect(pair(fire, 'de-cleanup2026-rettungssanitaeter')).toMatchObject({
      fromId: fire,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(helper, 'de-ausbildung-gold-silberschmied')).toMatchObject({
      fromId: helper,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(helper, 'de-ausbildung-graveur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cast, 'de-ausbildung-betonfertigteilbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cast, 'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df')).toMatchObject({
      fromId: cast,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pluck, 'de-ausbildung-orgelbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pluck, 'de-ausbildung-geigenbauer')).toBeUndefined();
    expect(pair(pluck, 'de-ausbildung-tischler')).toMatchObject({
      fromId: pluck,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cycle, 'de-ausbildung-kraftfahrzeugmechatroniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cycle, 'de-ausbildung-mechatroniker')).toMatchObject({
      fromId: cycle,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cycle, 'de-cleanup2026-kfz-sachverstaendiger')).toMatchObject({
      fromId: cycle,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
