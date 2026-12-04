const {
  mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks,
} = require('../../../scripts/lib/mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks');

describe('media, mining, wind, solar, audit, retail, travel, and revenue role links', () => {
  const links = mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks();
  const media = 'http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219';
  const mining = 'http://data.europa.eu/esco/occupation/df66a6e6-2130-4932-8aaf-263dafa569fa';
  const wind = 'de-cleanup2026-projektentwickler-windenergie';
  const solar = 'de-cleanup2026-projektleiter-solarenergie';
  const audit = 'http://data.europa.eu/esco/occupation/cd4f41a5-87a6-4b3c-8ee3-14e6f457c365';
  const retail = 'http://data.europa.eu/esco/occupation/3a4c4e33-ee34-4abe-ba5c-26f9037d292f';
  const travel = 'http://data.europa.eu/esco/occupation/9358775a-3769-4327-bf25-6c0d9d69d192';
  const revenue = 'http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f';
  const sources = new Set([media, mining, wind, solar, audit, retail, travel, revenue]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 34 role links', () => {
    expect(links).toHaveLength(34);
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
    expect(adjacent).toHaveLength(16);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(media, 'http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(media, 'http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb')).toBeUndefined();
    expect(pair(wind, solar)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(audit, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: audit,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(retail, 'de-cleanup2026-online-shop-manager')).toMatchObject({
      fromId: retail,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(travel, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(revenue, 'de-cleanup2026-hotelbetriebsleiter')).toMatchObject({
      fromId: revenue,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(revenue, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toBeUndefined();
  });
});
