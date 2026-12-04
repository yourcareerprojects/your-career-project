const {
  violenceSignSocialSpaSpecialSportRoleLinks,
} = require('../../../scripts/lib/violenceSignSocialSpaSpecialSportRoleLinks');

describe('violence, sign, social, spa, special, and sport role links', () => {
  const links = violenceSignSocialSpaSpecialSportRoleLinks();
  const violence = 'http://data.europa.eu/esco/occupation/b9dd2ee7-5fea-46f8-b226-ddae9501f728';
  const sign = 'http://data.europa.eu/esco/occupation/9a2147aa-a72f-4f83-8653-c3f50d4e1e73';
  const lead = 'http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd';
  const supervisor = 'http://data.europa.eu/esco/occupation/b73f4ce5-13fa-43a0-bbf6-01d7315849b8';
  const crisis = 'http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4';
  const spa = 'http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994';
  const special = 'http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310';
  const analyst = 'de-cleanup2026-sportanalyst';
  const sources = new Set([violence, sign, lead, supervisor, crisis, spa, special, analyst]);
  const removed = [
    'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302',
    'de-cleanup2026-gymnasiallehrer',
    'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd',
  ];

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
    expect(advancement).toHaveLength(4);
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(29);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);
    expect(pair(special, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toBeUndefined();
    expect(pair(special, 'de-cleanup2026-gymnasiallehrer')).toBeUndefined();

    expect(pair(violence, lead)).toMatchObject({
      fromId: violence,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(crisis, lead)).toMatchObject({
      fromId: crisis,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(crisis, supervisor)).toMatchObject({
      fromId: crisis,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(supervisor, lead)).toMatchObject({
      fromId: supervisor,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sign, special)).toMatchObject({
      fromId: sign,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(spa, 'de-cleanup2026-hotelbetriebsleiter')).toMatchObject({
      fromId: spa,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(analyst, 'http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052')).toMatchObject({
      fromId: analyst,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(special, 'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
