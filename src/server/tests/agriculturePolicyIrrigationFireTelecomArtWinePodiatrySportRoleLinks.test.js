const {
  agriculturePolicyIrrigationFireTelecomArtWinePodiatrySportRoleLinks,
} = require('../../../scripts/lib/agriculturePolicyIrrigationFireTelecomArtWinePodiatrySportRoleLinks');

describe('agriculture policy, irrigation, fire, telecom, art, wine, podiatry, and sport role links', () => {
  const links = agriculturePolicyIrrigationFireTelecomArtWinePodiatrySportRoleLinks();
  const policy = 'http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044';
  const irrigation = 'http://data.europa.eu/esco/occupation/534d18fe-eae4-4a02-af4d-f78e92faa5d5';
  const fire = 'http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a';
  const telecom = 'http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2';
  const art = 'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df';
  const wine = 'http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144';
  const podiatry = 'http://data.europa.eu/esco/occupation/cf9b6da9-3a59-4780-bec9-500b148b8878';
  const sport = 'http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21';
  const sources = new Set([policy, irrigation, fire, telecom, art, wine, podiatry, sport]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 58 role links', () => {
    expect(links).toHaveLength(58);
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
    expect(lateral).toHaveLength(28);
    expect(adjacent).toHaveLength(30);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(policy, 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(irrigation, 'de-cleanup2026-hydrologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fire, 'http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(telecom, 'de-cleanup2026-netzwerkingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(art, 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7')).toMatchObject({
      fromId: art,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(wine, 'de-ausbildung-brauer-maelzer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(podiatry, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(sport, 'http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473')).toMatchObject({
      fromId: sport,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(telecom, 'de-cleanup2026-it-sicherheitsberater')).toBeUndefined();
    expect(pair(telecom, 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e')).toBeUndefined();
    expect(pair(podiatry, 'de-cleanup2026-gynaekologe')).toBeUndefined();
    expect(pair(policy, 'http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1')).toBeUndefined();
  });
});
