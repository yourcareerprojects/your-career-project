const { localPoliticianRoleLinks } = require('../../../scripts/lib/localPoliticianRoleLinks');

describe('Local politician role links', () => {
  const links = localPoliticianRoleLinks();
  const local = 'de-cleanup2026-kommunalpolitiker';
  const council = 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f';
  const parliament = 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da';
  const agent = 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd';
  const adviser = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 4 role links', () => {
    expect(links).toHaveLength(4);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (link.fromId === local || link.toId === local)
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(links.filter((link) => link.relationType === 'advancement')).toHaveLength(0);
    expect(lateral).toHaveLength(3);
    expect(adjacent).toHaveLength(1);
    expect(adjacent.every((link) => link.directed === true && link.fromId === local)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    expect(pair(local, council)).toMatchObject({
      fromId: local,
      toId: council,
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, parliament)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, agent)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, adviser)).toMatchObject({
      fromId: local,
      toId: adviser,
      relationType: 'adjacent',
      directed: true,
    });

    const absent = [
      'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
      'de-cleanup2026-landrat',
      'de-cleanup2026-generalsekretaer-partei',
      'de-cleanup2026-wahlleiter',
      'http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });
});
