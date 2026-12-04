const {
  contractLashGearAgricultureBatteryCivilBlockchainDroneRoleLinks,
} = require('../../../scripts/lib/contractLashGearAgricultureBatteryCivilBlockchainDroneRoleLinks');

describe('contract, lash, gear, agriculture, battery, civil, blockchain, and drone role links', () => {
  const links = contractLashGearAgricultureBatteryCivilBlockchainDroneRoleLinks();
  const contract = 'http://data.europa.eu/esco/occupation/836f0a96-7546-4003-9fc8-714fc79199d4';
  const lash = 'de-cleanup2026-wimpernstylist';
  const gear = 'http://data.europa.eu/esco/occupation/02d4f153-8e43-444d-8bd4-8171d49eab12';
  const agri = 'http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1';
  const battery = 'http://data.europa.eu/esco/occupation/06bd6285-13ed-4ea7-90cc-e9638a0600a9';
  const civil = 'http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a';
  const blockchain = 'http://data.europa.eu/esco/occupation/24135b84-cbdd-4d42-9ed2-02fd982d15b2';
  const drone = 'http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9';
  const sources = new Set([contract, lash, gear, agri, battery, civil, blockchain, drone]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 64 role links', () => {
    expect(links).toHaveLength(64);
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
    expect(lateral).toHaveLength(21);
    expect(adjacent).toHaveLength(41);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(gear, 'de-cleanup2026-industriemeister')).toMatchObject({
      fromId: gear,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(civil, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: civil,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(contract, 'http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(lash, 'http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(agri, 'de-cleanup2026-food-tech-entwickler')).toMatchObject({
      fromId: agri,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(battery, 'http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3')).toMatchObject({
      fromId: battery,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(blockchain, 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f')).toMatchObject({
      fromId: blockchain,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drone, 'de-cleanup2026-fuhrpark-flottenmanager')).toMatchObject({
      fromId: drone,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(gear, 'de-cleanup2026-agrarrobotik-spezialist')).toBeUndefined();
    expect(pair(civil, 'http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617')).toBeUndefined();
    expect(pair(drone, 'http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59')).toBeUndefined();
    expect(pair(lash, 'de-ausbildung-kosmetiker')).toBeUndefined();
    expect(pair(contract, 'http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791')).toBeUndefined();
    expect(pair(agri, 'de-cleanup2026-pflanzenschutzberater')).toBeUndefined();
  });
});
