const {
  foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks,
} = require('../../../scripts/lib/foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks');

describe('food microbiology, food science, animal facility, lighting, logistics, online channel, media, and scrap metal role links', () => {
  const links = foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks();
  const micro = 'de-cleanup2026-lebensmittelmikrobiologe';
  const science = 'de-cleanup2026-lebensmittelwissenschaftler';
  const facility = 'http://data.europa.eu/esco/occupation/93dfef83-579c-4bef-b0ba-d41ee9cbda85';
  const lighting = 'de-cleanup2026-lichtplaner';
  const logistics = 'de-cleanup2026-logistik-datenanalyst';
  const channel = 'http://data.europa.eu/esco/occupation/1dd7c3cb-2d58-4dad-ae15-c9081174ab7e';
  const media = 'http://data.europa.eu/esco/occupation/19db5ad1-ffbf-41a0-8746-d3878f0d5dbd';
  const scrap = 'http://data.europa.eu/esco/occupation/cb3432f8-bad7-4703-ba66-dc980a4ce4f7';
  const sources = new Set([micro, science, facility, lighting, logistics, channel, media, scrap]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 38 role links', () => {
    expect(links).toHaveLength(38);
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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(19);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(micro, 'de-cleanup2026-lebensmittelsicherheitsmanager')).toMatchObject({
      fromId: micro,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(science, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: science,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(science, 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f')).toMatchObject({
      fromId: science,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(facility, 'de-cleanup2026-tierschutzbeauftragter')).toMatchObject({
      fromId: facility,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(logistics, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: logistics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(media, 'http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5')).toMatchObject({
      fromId: media,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(micro, 'http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c')).toBeUndefined();
    expect(pair(science, 'de-cleanup2026-lebensmitteltechnologe')).toBeUndefined();
    expect(pair(lighting, 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d')).toBeUndefined();
    expect(pair(channel, 'http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e')).toBeUndefined();
    expect(pair(media, 'http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442')).toBeUndefined();
    expect(pair(scrap, 'http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905')).toBeUndefined();
    expect(pair(facility, 'de-cleanup2026-tierheimleiter')).toBeUndefined();
  });
});
