const {
  languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks,
} = require('../../../scripts/lib/languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks');

describe('language school, guest, aircraft, logistics, ship, physics, merchandiser, and microbiology role links', () => {
  const links = languageSchoolGuestAircraftLogisticsShipPhysicsMerchandiserMicrobiologyRoleLinks();
  const language = 'http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e';
  const guest = 'http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05';
  const aircraft = 'de-ausbildung-leichtflugzeugbauer';
  const logistics = 'http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4';
  const ship = 'http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc';
  const physics = 'http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a';
  const merch = 'http://data.europa.eu/esco/occupation/f1fcad3b-fdf0-444a-81b0-e50e96f8966a';
  const micro = 'http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c';
  const sources = new Set([language, guest, aircraft, logistics, ship, physics, merch, micro]);
  const removed = [
    'de-cleanup2026-gymnasiallehrer',
    'de-cleanup2026-realschullehrer',
    'http://data.europa.eu/esco/occupation/4887c8a5-35d3-44c3-be69-346027e485f0',
    'http://data.europa.eu/esco/occupation/b567a979-c556-49fa-8b36-8af6cfe97624',
    'http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c',
    'http://data.europa.eu/esco/occupation/81a1e1f5-cce3-444d-bfc3-9771236d57cd',
    'de-cleanup2026-holzwerkstofftechniker',
    'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74',
    'http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc',
    'de-cleanup2026-medizinphysiker',
    'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e',
    'http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59',
  ];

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
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(43);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);
    expect(pair(language, 'de-cleanup2026-gymnasiallehrer')).toBeUndefined();
    expect(pair(language, 'de-cleanup2026-realschullehrer')).toBeUndefined();

    expect(pair(language, 'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac')).toMatchObject({
      fromId: language,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(guest, 'http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aircraft, 'de-ausbildung-fluggeraetmechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aircraft, 'de-cleanup2026-flugzeugbauingenieur')).toMatchObject({
      fromId: aircraft,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(logistics, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: logistics,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(ship, 'de-ausbildung-binnenschifffahrtskapitaen')).toMatchObject({
      fromId: ship,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ship, 'de-ausbildung-kraftfahrzeugmechatroniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(physics, 'de-cleanup2026-photonikingenieur')).toMatchObject({
      fromId: physics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(merch, 'http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49')).toMatchObject({
      fromId: merch,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(merch, 'de-cleanup2026-fashion-merchandiser')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(micro, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: micro,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(micro, 'de-cleanup2026-biotechnologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
