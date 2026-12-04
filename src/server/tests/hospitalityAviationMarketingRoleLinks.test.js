const {
  hospitalityAviationMarketingRoleLinks,
} = require('../../../scripts/lib/hospitalityAviationMarketingRoleLinks');

describe('Hospitality, aviation, and marketing role links', () => {
  const links = hospitalityAviationMarketingRoleLinks();
  const accommodation = 'http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae';
  const acoustic = 'http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e';
  const advertising = 'http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432';
  const aero = 'http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598';
  const cargo = 'http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff';
  const air = 'http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32';
  const dispatch = 'http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230';
  const baggage = 'http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87';
  const sources = new Set([accommodation, acoustic, advertising, aero, cargo, air, dispatch, baggage]);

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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(21);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(advertising, 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321')).toMatchObject({
      fromId: advertising,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(air, 'http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094')).toMatchObject({
      fromId: air,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(acoustic, aero)).toMatchObject({ relationType: 'lateral', directed: false });
    expect(pair(cargo, dispatch)).toMatchObject({ relationType: 'lateral', directed: false });

    expect(links.some((link) => (
      link.fromId === 'de-cleanup2026-learning-development-manager'
      || link.toId === 'de-cleanup2026-learning-development-manager'
    ))).toBe(false);
  });
});
