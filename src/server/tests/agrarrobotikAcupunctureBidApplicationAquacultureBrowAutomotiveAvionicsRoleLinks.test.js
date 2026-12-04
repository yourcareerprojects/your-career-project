const {
  agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks,
} = require('../../../scripts/lib/agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks');

describe('agricultural robotics, acupuncture, bid, application, aquaculture, brow, automotive, and avionics role links', () => {
  const links = agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks();
  const agrar = 'de-cleanup2026-agrarrobotik-spezialist';
  const acupuncture = 'http://data.europa.eu/esco/occupation/2dcb5dad-1902-4051-9023-d725485479a7';
  const bid = 'http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247';
  const application = 'http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7';
  const aquaculture = 'http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787';
  const brow = 'de-cleanup2026-augenbrauenstylist';
  const automotive = 'http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c';
  const avionics = 'de-cleanup2026-avionikingenieur';
  const sources = new Set([agrar, acupuncture, bid, application, aquaculture, brow, automotive, avionics]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 43 role links', () => {
    expect(links).toHaveLength(43);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(22);
    expect(adjacent).toHaveLength(20);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(brow, 'http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2')).toMatchObject({
      fromId: brow,
      toId: 'http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2',
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(acupuncture, 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d')).toBeUndefined();
    expect(pair(agrar, 'de-cleanup2026-precision-farming-spezialist')).toBeUndefined();
    expect(pair(agrar, 'de-cleanup2026-robotikingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(avionics, 'de-cleanup2026-robotikingenieur')).toMatchObject({
      fromId: avionics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(bid, 'de-cleanup2026-key-account-manager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(bid, 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1')).toBeUndefined();
    expect(pair(application, 'http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525')).toMatchObject({
      fromId: application,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(application, 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1')).toBeUndefined();
    expect(pair(aquaculture, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toMatchObject({
      fromId: aquaculture,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(automotive, 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775')).toBeUndefined();
    expect(pair(avionics, 'de-cleanup2026-luft-und-raumfahrtingenieur')).toBeUndefined();
  });
});
