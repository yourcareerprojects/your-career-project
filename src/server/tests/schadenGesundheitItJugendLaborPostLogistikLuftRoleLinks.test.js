const {
  schadenGesundheitItJugendLaborPostLogistikLuftRoleLinks,
} = require('../../../scripts/lib/schadenGesundheitItJugendLaborPostLogistikLuftRoleLinks');

describe('claims, healthcare, IT, youth, laboratory, postproduction, logistics, and aviation role links', () => {
  const links = schadenGesundheitItJugendLaborPostLogistikLuftRoleLinks();
  const claims = 'http://data.europa.eu/esco/occupation/01a83071-6533-4675-b2da-f0c6d02669f5';
  const health = 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa';
  const itOps = 'http://data.europa.eu/esco/occupation/f0ca39a8-1e30-487c-95f9-ef2d5e734adc';
  const youth = 'http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef';
  const lab = 'http://data.europa.eu/esco/occupation/f4de7e28-ca67-46cd-b760-30e02b3aa83b';
  const post = 'http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e';
  const logistics = 'http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230';
  const aviation = 'de-ausbildung-luftverkehrskaufmann';
  const sources = new Set([claims, health, itOps, youth, lab, post, logistics, aviation]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 49 role links', () => {
    expect(links).toHaveLength(49);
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
    expect(adjacent).toHaveLength(43);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(health, 'de-cleanup2026-facility-manager')).toBeUndefined();
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toBeUndefined();
    expect(pair(logistics, 'de-cleanup2026-financial-data-analyst')).toBeUndefined();
    expect(pair(claims, 'http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea')).toBeUndefined();
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a')).toBeUndefined();
    expect(pair(logistics, 'de-cleanup2026-transport-datenanalyst')).toBeUndefined();
    expect(pair(aviation, 'http://data.europa.eu/esco/occupation/4be4ea31-1211-4f0c-82bb-f6fe10791f4d')).toBeUndefined();

    expect(pair(itOps, 'http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(itOps, 'http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(post, 'de-cleanup2026-motion-designer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(logistics, 'de-cleanup2026-logistik-datenanalyst')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aviation, 'http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aviation, 'de-ausbildung-tourismuskaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(lab, health)).toMatchObject({
      fromId: lab,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(aviation, logistics)).toMatchObject({
      fromId: aviation,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
