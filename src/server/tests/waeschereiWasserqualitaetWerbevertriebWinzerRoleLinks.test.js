const {
  waeschereiWasserqualitaetWerbevertriebWinzerRoleLinks,
} = require('../../../scripts/lib/waeschereiWasserqualitaetWerbevertriebWinzerRoleLinks');

describe('laundry, water quality, advertising sales, and winegrowing role links', () => {
  const links = waeschereiWasserqualitaetWerbevertriebWinzerRoleLinks();
  const laundry = 'http://data.europa.eu/esco/occupation/0da51178-e386-4534-ae71-15ba789ad756';
  const water = 'http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc';
  const advertising = 'http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef';
  const wine = 'de-ausbildung-winzer';
  const sources = new Set([laundry, water, advertising, wine]);
  const chief = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';
  const facility = 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43';
  const housekeeping = 'http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e';
  const hydrologist = 'de-cleanup2026-hydrologe';
  const oenologist = 'http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144';
  const vineyardLead = 'http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 26 role links', () => {
    expect(links).toHaveLength(26);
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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(12);
    expect(adjacent).toHaveLength(12);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(laundry, 'de-cleanup2026-qualitaetsmanager')).toBeUndefined();
    expect(pair(laundry, facility)).toBeUndefined();
    expect(pair(laundry, chief)).toBeUndefined();
    expect(pair(laundry, housekeeping)).toBeUndefined();
    expect(pair(water, hydrologist)).toBeUndefined();
    expect(pair(wine, oenologist)).toBeUndefined();
    expect(pair(wine, vineyardLead)).toBeUndefined();

    expect(pair(laundry, 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268')).toMatchObject({
      fromId: laundry,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(laundry, 'de-cleanup2026-objektleiter-gebaeudereinigung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(water, 'http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094')).toMatchObject({
      fromId: water,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(water, 'de-cleanup2026-umweltchemiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(advertising, 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c')).toMatchObject({
      fromId: advertising,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(advertising, 'de-cleanup2026-key-account-manager')).toMatchObject({
      fromId: advertising,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(wine, 'de-ausbildung-landwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(wine, 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc')).toMatchObject({
      fromId: wine,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
