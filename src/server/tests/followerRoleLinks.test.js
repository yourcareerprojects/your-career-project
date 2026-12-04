const { followerRoleLinks } = require('../../../scripts/lib/followerRoleLinks');

describe('follower role links', () => {
  const links = followerRoleLinks();
  const salon = 'http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2';
  const spa = 'http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994';
  const computer = 'http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e';
  const executive = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 63 role links', () => {
    expect(links).toHaveLength(63);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    expect(links.filter((link) => link.relationType === 'advancement')).toHaveLength(5);
    expect(links.filter((link) => link.relationType === 'lateral')).toHaveLength(28);
    expect(links.filter((link) => link.relationType === 'adjacent')).toHaveLength(30);
    expect(links.filter((link) => link.relationType === 'lateral').every((link) => (
      link.directed === false && link.fromId < link.toId
    ))).toBe(true);
    expect(links.filter((link) => link.relationType !== 'lateral').every((link) => link.directed === true)).toBe(true);

    const pairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(pairs).size).toBe(links.length);

    expect(pair(salon, spa)).toMatchObject({ relationType: 'lateral', directed: false });
    expect(pair(salon, executive)).toBeUndefined();
    expect(pair(computer, 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1')).toMatchObject({
      fromId: computer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(computer, 'http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8')).toMatchObject({
      fromId: computer,
      relationType: 'adjacent',
    });
    expect(pair(computer, 'http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9')).toMatchObject({
      fromId: computer,
      relationType: 'adjacent',
    });
  });
});
