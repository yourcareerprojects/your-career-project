const {
  stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks,
} = require('../../../scripts/lib/stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks');

describe('Stone, coating, stove, organ, orthopaedic, and packaging role links', () => {
  const links = stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks();
  const stone = 'de-ausbildung-naturwerksteinmechaniker';
  const coat = 'de-ausbildung-oberflaechenbeschichter';
  const oven = 'de-ausbildung-ofen-und-luftheizungsbauer';
  const organ = 'de-ausbildung-orgelbauer';
  const shoe = 'de-ausbildung-orthopaedieschuhmacher';
  const ortho = 'de-ausbildung-orthopaedietechnik-mechaniker';
  const pack = 'de-ausbildung-packmitteltechnologe';
  const sources = new Set([stone, coat, oven, organ, shoe, ortho, pack]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 50 role links', () => {
    expect(links).toHaveLength(50);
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
    expect(adjacent).toHaveLength(32);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(stone, 'de-ausbildung-steinmetz-und-steinbildhauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(coat, 'de-ausbildung-verfahrensmechaniker-beschichtungstechnik')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(oven, 'de-ausbildung-anlagenmechaniker-shk')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(organ, 'de-ausbildung-klavier-cembalobauer')).toBeUndefined();
    expect(pair(organ, 'de-cleanup2026-instrumentenbauer')).toMatchObject({
      fromId: organ,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shoe, ortho)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pack, 'de-ausbildung-medientechnologe-druck')).toBeUndefined();
    expect(pair(pack, 'de-cleanup2026-produktionsleiter')).toMatchObject({
      fromId: pack,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
