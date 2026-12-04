const {
  militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks,
} = require('../../../scripts/lib/militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks');

describe('military engineer, mine, mobility, monetary, monitoring, music, and neurology role links', () => {
  const links = militaryEngineerMineMobilityMonetaryMonitoringMusicNeurologyRoleLinks();
  const military = 'http://data.europa.eu/esco/occupation/555235ce-8c45-409b-a6c9-83e69c2d2bce';
  const mine = 'http://data.europa.eu/esco/occupation/107d21c6-973b-411c-89fd-69da48d29ada';
  const mobility = 'de-ausbildung-kaufmann-frau-verkehrsservice';
  const money = 'de-cleanup2026-geldpolitik-oekonom';
  const monitor = 'de-cleanup2026-monitoring-evaluationsmanager';
  const officer = 'http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6';
  const music = 'http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9';
  const neuro = 'de-cleanup2026-neurolog';
  const sources = new Set([military, mine, mobility, money, monitor, officer, music, neuro]);
  const removed = [
    'de-cleanup2026-gynaekologe',
    'de-cleanup2026-hno-arzt',
    'http://data.europa.eu/esco/occupation/7dc05fcc-b079-45ed-b5d4-74c75f99976c',
    'http://data.europa.eu/esco/occupation/faed05c0-c1d1-4e34-b575-0dea96459e56',
    'de-cleanup2026-raumfahrtsystemingenieur',
    'de-cleanup2026-luft-und-raumfahrtingenieur',
    'http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a',
    'de-cleanup2026-qualitaetsmanager',
    'http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188',
    'http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525',
  ];

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 53 role links', () => {
    expect(links).toHaveLength(53);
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
    expect(lateral).toHaveLength(6);
    expect(adjacent).toHaveLength(47);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);
    expect(pair(neuro, 'de-cleanup2026-gynaekologe')).toBeUndefined();
    expect(pair(neuro, 'de-cleanup2026-hno-arzt')).toBeUndefined();

    expect(pair(military, 'http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497')).toMatchObject({
      fromId: military,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(mine, 'http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779')).toMatchObject({
      fromId: mine,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(mobility, 'de-ausbildung-tourismuskaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(money, 'de-cleanup2026-finanzmarktanalyst')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(money, monitor)).toMatchObject({
      fromId: money,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(monitor, 'de-cleanup2026-ngo-programmmanager')).toMatchObject({
      fromId: monitor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(officer, 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(music, 'http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(neuro, 'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e')).toMatchObject({
      fromId: neuro,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(neuro, 'de-cleanup2026-medizinphysiker')).toMatchObject({
      fromId: neuro,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
