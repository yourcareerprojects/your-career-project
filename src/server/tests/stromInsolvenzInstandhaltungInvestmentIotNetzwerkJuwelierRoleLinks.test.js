const {
  stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks,
} = require('../../../scripts/lib/stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks');

describe('power, insolvency, maintenance, banking, IoT, network, and jewellery role links', () => {
  const links = stromInsolvenzInstandhaltungInvestmentIotNetzwerkJuwelierRoleLinks();
  const power = 'http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13';
  const insolvency = 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b';
  const maintenance = 'de-cleanup2026-instandhaltungsleiter';
  const banker = 'http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff';
  const relations = 'http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8';
  const iot = 'http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a';
  const network = 'http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c';
  const jeweller = 'http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f';
  const sources = new Set([power, insolvency, maintenance, banker, relations, iot, network, jeweller]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 46 role links', () => {
    expect(links).toHaveLength(46);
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
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(4);
    expect(adjacent).toHaveLength(42);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(power, 'de-cleanup2026-ingenieur-energienetze')).toBeUndefined();
    expect(pair(power, 'http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21')).toBeUndefined();
    expect(pair(maintenance, 'de-cleanup2026-flugzeugwartungsingenieur')).toBeUndefined();
    expect(pair(iot, 'de-cleanup2026-industrial-iot-engineer')).toBeUndefined();
    expect(pair(network, 'de-cleanup2026-satellitentechniker')).toBeUndefined();
    expect(pair(jeweller, 'http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc')).toBeUndefined();

    expect(pair(power, 'http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(insolvency, banker)).toMatchObject({
      fromId: insolvency,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(network, iot)).toMatchObject({
      fromId: network,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(jeweller, 'de-ausbildung-verkaeufer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(relations, 'de-cleanup2026-treasury-manager')).toMatchObject({
      fromId: relations,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
