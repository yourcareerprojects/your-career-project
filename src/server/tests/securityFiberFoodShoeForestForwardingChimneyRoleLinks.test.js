const {
  securityFiberFoodShoeForestForwardingChimneyRoleLinks,
} = require('../../../scripts/lib/securityFiberFoodShoeForestForwardingChimneyRoleLinks');

describe('security, fiber, food, shoe, forest, forwarding, and chimney role links', () => {
  const links = securityFiberFoodShoeForestForwardingChimneyRoleLinks();
  const event = 'http://data.europa.eu/esco/occupation/8fc3d559-d61c-418c-ad4a-bf4c6b2909e3';
  const fiber = 'http://data.europa.eu/esco/occupation/bcde2372-fcf3-4270-8f62-c5583d1bb9ec';
  const analyst = 'http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a';
  const inspector = 'http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd';
  const shoe = 'de-ausbildung-schuhfertiger';
  const forest = 'http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1';
  const forward = 'http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca';
  const chimney = 'de-ausbildung-feuerungs-schornsteinbauer';
  const sources = new Set([event, fiber, analyst, inspector, shoe, forest, forward, chimney]);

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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(14);
    expect(adjacent).toHaveLength(50);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(event, 'http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37')).toMatchObject({
      fromId: event,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(event, 'http://data.europa.eu/esco/occupation/31808988-fc0a-4bc3-9e47-27216d6759f5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fiber, 'de-cleanup2026-netzwerktechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fiber, 'http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2')).toMatchObject({
      fromId: fiber,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(analyst, 'de-cleanup2026-lebensmittelwissenschaftler')).toMatchObject({
      fromId: analyst,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(analyst, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toMatchObject({
      fromId: analyst,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(analyst, inspector)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(inspector, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toMatchObject({
      fromId: inspector,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shoe, 'de-ausbildung-orthopaedieschuhmacher')).toMatchObject({
      fromId: shoe,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(forest, 'de-cleanup2026-foerster')).toMatchObject({
      fromId: forest,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(forward, 'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74')).toMatchObject({
      fromId: forward,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(chimney, 'de-ausbildung-schornsteinfeger')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chimney, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: chimney,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
