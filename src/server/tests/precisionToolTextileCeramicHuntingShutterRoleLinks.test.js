const {
  precisionToolTextileCeramicHuntingShutterRoleLinks,
} = require('../../../scripts/lib/precisionToolTextileCeramicHuntingShutterRoleLinks');

describe('Precision-tool, textile, ceramic, hunting, and shutter role links', () => {
  const links = precisionToolTextileCeramicHuntingShutterRoleLinks();
  const tool = 'de-ausbildung-praezisionswerkzeugmechaniker';
  const design = 'de-ausbildung-produktgestalter-textil';
  const make = 'de-ausbildung-produktionsmechaniker-textil';
  const finish = 'de-ausbildung-produktveredler-textil';
  const ceramic = 'de-ausbildung-prueftechnologe-keramik';
  const hunt = 'de-ausbildung-revierjaeger';
  const shutter = 'de-ausbildung-rollladen-und-sonnenschutzmechatroniker';
  const sources = new Set([tool, design, make, finish, ceramic, hunt, shutter]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 61 role links', () => {
    expect(links).toHaveLength(61);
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
    expect(lateral).toHaveLength(24);
    expect(adjacent).toHaveLength(37);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(tool, 'de-cleanup2026-maschinenbauingenieur')).toMatchObject({
      fromId: tool,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(tool, 'de-ausbildung-werkzeugmechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(design, make)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(finish, 'de-ausbildung-medientechnologe-siebdruck')).toBeUndefined();
    expect(pair(ceramic, 'http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81')).toMatchObject({
      fromId: ceramic,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(hunt, 'de-cleanup2026-foerster')).toMatchObject({
      fromId: hunt,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shutter, 'de-cleanup2026-techniker-gebaeudesystemtechnik')).toMatchObject({
      fromId: shutter,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
