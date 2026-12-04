const {
  propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks,
} = require('../../../scripts/lib/propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks');

describe('propulsion, environment, validation, cleaning, packaging, and fraud role links', () => {
  const links = propulsionEnvironmentalValidationCleaningPackagingFraudRoleLinks();
  const propulsion = 'de-cleanup2026-triebwerksingenieur';
  const chemist = 'de-cleanup2026-umweltchemiker';
  const geologist = 'http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d';
  const inspector = 'http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77';
  const validation = 'de-cleanup2026-validierungsingenieur';
  const cleaner = 'http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96';
  const packaging = 'http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b';
  const fraud = 'http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea';
  const sources = new Set([propulsion, chemist, geologist, inspector, validation, cleaner, packaging, fraud]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 62 role links', () => {
    expect(links).toHaveLength(62);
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
    expect(adjacent).toHaveLength(34);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(propulsion, 'de-cleanup2026-raumfahrtsystemingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chemist, geologist)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(geologist, 'http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6')).toMatchObject({
      fromId: geologist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(validation, 'http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3')).toMatchObject({
      fromId: validation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cleaner, 'de-cleanup2026-objektleiter-gebaeudereinigung')).toMatchObject({
      fromId: cleaner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(packaging, 'de-cleanup2026-lebensmittelwissenschaftler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fraud, 'http://data.europa.eu/esco/occupation/01a83071-6533-4675-b2da-f0c6d02669f5')).toMatchObject({
      fromId: fraud,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(packaging, 'de-cleanup2026-logistikmanager')).toBeUndefined();
    expect(pair(propulsion, 'http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c')).toBeUndefined();
    expect(pair(validation, 'http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085')).toBeUndefined();
    expect(pair(geologist, 'de-cleanup2026-hydrologe')).toBeUndefined();
    expect(pair(inspector, 'http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62')).toBeUndefined();
    expect(pair(cleaner, 'de-cleanup2026-industriereiniger')).toBeUndefined();
  });
});
