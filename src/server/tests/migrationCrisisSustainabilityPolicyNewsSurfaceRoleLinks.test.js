const {
  migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks,
} = require('../../../scripts/lib/migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks');

describe('migration, crisis, sustainability, policy, news, and surface role links', () => {
  const links = migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks();
  const migration = 'de-cleanup2026-migrations-integrationsberater';
  const crisis = 'http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43';
  const construction = 'de-cleanup2026-nachhaltigkeitsmanager-bau';
  const tourism = 'de-cleanup2026-nachhaltigkeitsmanager-tourismus';
  const food = 'de-cleanup2026-nachhaltigkeitsmanager-lebensmittel';
  const policy = 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter';
  const news = 'http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b';
  const surface = 'http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18';
  const sources = new Set([migration, crisis, construction, tourism, food, policy, news, surface]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 59 role links', () => {
    expect(links).toHaveLength(59);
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
    expect(lateral).toHaveLength(22);
    expect(adjacent).toHaveLength(37);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(construction, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: construction,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(food, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tourism, policy)).toMatchObject({
      fromId: tourism,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(news, 'http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5')).toMatchObject({
      fromId: news,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(surface, 'de-cleanup2026-produktionsleiter')).toMatchObject({
      fromId: surface,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(crisis, 'http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e')).toMatchObject({
      fromId: crisis,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(migration, 'http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(news, 'http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe')).toBeUndefined();
    expect(pair(tourism, 'http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff')).toBeUndefined();
    expect(pair(crisis, 'http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4')).toBeUndefined();
    expect(pair(surface, 'http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81')).toBeUndefined();
    expect(pair(surface, 'de-ausbildung-oberflaechenbeschichter')).toBeUndefined();
    expect(pair(construction, 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce')).toBeUndefined();
    expect(pair(policy, construction)).toMatchObject({
      fromId: construction,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
