const {
  tattooWaterLyricistAnimalWelfareBreedingTransportRoleLinks,
} = require('../../../scripts/lib/tattooWaterLyricistAnimalWelfareBreedingTransportRoleLinks');

describe('tattoo, water, lyricist, animal welfare, breeding, and transport role links', () => {
  const links = tattooWaterLyricistAnimalWelfareBreedingTransportRoleLinks();
  const tattoo = 'de-cleanup2026-taetowierer';
  const water = 'http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62';
  const lyricist = 'http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b';
  const nutrition = 'http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450';
  const welfare = 'de-cleanup2026-tierschutzbeauftragter';
  const inspector = 'http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d';
  const breeding = 'de-cleanup2026-tierzuchttechniker';
  const transport = 'de-cleanup2026-transport-datenanalyst';
  const sources = new Set([tattoo, water, lyricist, nutrition, welfare, inspector, breeding, transport]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 48 role links', () => {
    expect(links).toHaveLength(48);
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
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(33);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(tattoo, 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tattoo, 'de-ausbildung-kosmetiker')).toMatchObject({
      fromId: tattoo,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(water, 'de-cleanup2026-hydrologe')).toMatchObject({
      fromId: water,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(lyricist, 'http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(nutrition, 'de-cleanup2026-lebensmittelwissenschaftler')).toMatchObject({
      fromId: nutrition,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(inspector, 'de-cleanup2026-lebensmittelkontrolleur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(transport, 'de-cleanup2026-verkehrsplaner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(tattoo, 'http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16')).toBeUndefined();
    expect(pair(breeding, 'de-cleanup2026-lebensmittelwissenschaftler')).toBeUndefined();
    expect(pair(tattoo, 'de-cleanup2026-permanent-make-up-artist')).toBeUndefined();
    expect(pair(welfare, inspector)).toBeUndefined();
    expect(pair(transport, 'de-cleanup2026-logistik-datenanalyst')).toBeUndefined();
  });
});
