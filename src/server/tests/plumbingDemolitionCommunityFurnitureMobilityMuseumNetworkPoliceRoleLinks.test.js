const {
  plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks,
} = require('../../../scripts/lib/plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks');

describe('plumbing, demolition, community, furniture, mobility, museum, network, and police role links', () => {
  const links = plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks();
  const plumbing = 'http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0';
  const demolition = 'http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f';
  const community = 'http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74';
  const furniture = 'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528';
  const mobility = 'de-cleanup2026-mobilitaetsmanager';
  const museum = 'http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754';
  const network = 'de-cleanup2026-netzwerkingenieur';
  const police = 'http://data.europa.eu/esco/occupation/6b304370-0112-4881-a1bd-27d8df645d00';
  const sources = new Set([plumbing, demolition, community, furniture, mobility, museum, network, police]);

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
    expect(lateral).toHaveLength(12);
    expect(adjacent).toHaveLength(22);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(plumbing, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: plumbing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(demolition, 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(community, 'de-cleanup2026-streetworker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(furniture, 'http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(furniture, 'http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16')).toBeUndefined();
    expect(pair(mobility, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: mobility,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(museum, 'de-cleanup2026-stiftungsvorstand')).toMatchObject({
      fromId: museum,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(museum, 'http://data.europa.eu/esco/occupation/cb93fd23-1f51-4495-867a-936c1967066b')).toBeUndefined();
    expect(pair(network, 'http://data.europa.eu/esco/occupation/349ee6f6-c295-4c38-9b98-48765b55280e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(police, 'http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9')).toMatchObject({
      fromId: police,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(police, 'http://data.europa.eu/esco/occupation/f8304b4c-1220-4979-b2dd-47d2a2f0734a')).toBeUndefined();
    expect(pair(police, 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a')).toBeUndefined();
  });
});
