const {
  konsulRoleLinks,
} = require('../../../scripts/lib/konsulRoleLinks');

describe('consular role links', () => {
  const links = konsulRoleLinks();
  const consul = 'http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5';
  const policy = 'http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2';
  const sustain = 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter';
  const agri = 'http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044';
  const migration = 'de-cleanup2026-migrations-integrationsberater';
  const trade = 'http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4';
  const election = 'de-cleanup2026-wahlleiter';
  const ambassador = 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353';
  const assistant = 'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd';
  const procurement = 'http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25';
  const egovernment = 'de-cleanup2026-egovernment-spezialist';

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
      && link.fromId !== link.toId
      && link.fromId === consul
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(0);
    expect(adjacent).toHaveLength(6);
    expect(adjacent.every((link) => link.directed === true && link.fromId === consul)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(consul, ambassador)).toBeUndefined();
    expect(pair(consul, assistant)).toBeUndefined();
    expect(pair(consul, procurement)).toBeUndefined();
    expect(pair(consul, egovernment)).toBeUndefined();

    expect(pair(consul, policy)).toMatchObject({
      fromId: consul,
      toId: policy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(consul, sustain)).toMatchObject({
      fromId: consul,
      toId: sustain,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(consul, agri)).toMatchObject({
      fromId: consul,
      toId: agri,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(consul, migration)).toMatchObject({
      fromId: consul,
      toId: migration,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(consul, trade)).toMatchObject({
      fromId: consul,
      toId: trade,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(consul, election)).toMatchObject({
      fromId: consul,
      toId: election,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
