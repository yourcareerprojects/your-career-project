const {
  itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks,
} = require('../../../scripts/lib/itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks');

describe('IT quality, cabin, food, after-sales, procurement, legal, tourism, and funeral role links', () => {
  const links = itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks();
  const itQuality = 'http://data.europa.eu/esco/occupation/a28dff76-74df-46ee-929f-d1fffbb63cd7';
  const purser = 'http://data.europa.eu/esco/occupation/95f56fc4-99f9-49da-b942-1dfbc857e933';
  const foodSafety = 'de-cleanup2026-lebensmittelsicherheitsmanager';
  const aftersales = 'http://data.europa.eu/esco/occupation/1663e9d9-857b-4efa-9ab6-886c7fc763f6';
  const procurement = 'http://data.europa.eu/esco/occupation/91f93dc4-1b71-4053-b6fb-c579ec19303a';
  const legal = 'http://data.europa.eu/esco/occupation/d2ff134e-b41a-4fa3-aceb-1b9f5f5cf015';
  const tourism = 'http://data.europa.eu/esco/occupation/9b35eab1-2adc-4057-a620-181862656a19';
  const funeral = 'http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed';
  const sources = new Set([itQuality, purser, foodSafety, aftersales, procurement, legal, tourism, funeral]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 26 role links', () => {
    expect(links).toHaveLength(26);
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
    expect(lateral).toHaveLength(11);
    expect(adjacent).toHaveLength(15);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(itQuality, 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f')).toMatchObject({
      fromId: itQuality,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(itQuality, 'http://data.europa.eu/esco/occupation/cdd3d773-75a4-4f35-bd1d-1ac720afcf9d')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(purser, 'http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde')).toBeUndefined();
    expect(pair(foodSafety, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aftersales, 'de-cleanup2026-qualitaetsmanager')).toMatchObject({
      fromId: aftersales,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(procurement, 'http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95')).toBeUndefined();
    expect(pair(legal, 'de-cleanup2026-compliance-manager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tourism, 'de-cleanup2026-eventmanager')).toMatchObject({
      fromId: tourism,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(funeral, 'de-cleanup2026-qualitaetsmanager')).toBeUndefined();
    expect(pair(funeral, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: funeral,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
