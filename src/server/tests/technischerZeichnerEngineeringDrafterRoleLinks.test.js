const {
  technischerZeichnerEngineeringDrafterRoleLinks,
} = require('../../../scripts/lib/technischerZeichnerEngineeringDrafterRoleLinks');

describe('engineering drafter role links', () => {
  const links = technischerZeichnerEngineeringDrafterRoleLinks();
  const drafter = 'http://data.europa.eu/esco/occupation/c52129d9-4656-4ce8-ba13-8a72a51d5400';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 6 role links', () => {
    expect(links).toHaveLength(6);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId === drafter
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    expect(links.filter((link) => link.relationType === 'advancement')).toHaveLength(0);
    expect(links.filter((link) => link.relationType === 'lateral')).toHaveLength(0);
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(adjacent).toHaveLength(6);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    expect(pair(drafter, 'de-ausbildung-technischer-produktdesigner')).toBeUndefined();
    expect(pair(drafter, 'de-ausbildung-bauzeichner')).toBeUndefined();

    expect(pair(drafter, 'de-ausbildung-vermessungstechniker')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drafter, 'de-cleanup2026-kartograf')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drafter, 'de-ausbildung-mechatroniker')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drafter, 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drafter, 'http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drafter, 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b')).toMatchObject({
      fromId: drafter,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
