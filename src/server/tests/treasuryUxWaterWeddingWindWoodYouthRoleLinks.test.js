const {
  treasuryUxWaterWeddingWindWoodYouthRoleLinks,
} = require('../../../scripts/lib/treasuryUxWaterWeddingWindWoodYouthRoleLinks');

describe('treasury, UX, water, wedding, wind, wood, and youth role links', () => {
  const links = treasuryUxWaterWeddingWindWoodYouthRoleLinks();
  const treasury = 'de-cleanup2026-treasury-manager';
  const ux = 'http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c';
  const water = 'de-ausbildung-wasserbauer';
  const wedding = 'http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff';
  const wind = 'de-cleanup2026-windenergietechniker';
  const machinist = 'de-ausbildung-holzbearbeitungsmechaniker';
  const technologist = 'de-cleanup2026-holztechnologe';
  const panel = 'de-cleanup2026-holzwerkstofftechniker';
  const youth = 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a';
  const primary = 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302';
  const sources = new Set([treasury, ux, water, wedding, wind, machinist, technologist, panel, youth]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 67 role links', () => {
    expect(links).toHaveLength(67);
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
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(45);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(links.some((link) => link.fromId === primary || link.toId === primary)).toBe(false);
    expect(pair(youth, primary)).toBeUndefined();

    expect(pair(machinist, technologist)).toMatchObject({
      fromId: machinist,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(machinist, panel)).toMatchObject({
      fromId: machinist,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(treasury, 'http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(water, wind)).toMatchObject({
      fromId: water,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ux, 'de-cleanup2026-user-researcher')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(wedding, 'de-cleanup2026-sporteventmanager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd')).toMatchObject({
      fromId: youth,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(panel, 'de-cleanup2026-holztechnologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
