const {
  windSoftwaretestSolarSozialassistenzProblemkreditSpezialtiefSportRoleLinks,
} = require('../../../scripts/lib/windSoftwaretestSolarSozialassistenzProblemkreditSpezialtiefSportRoleLinks');

describe('wind service, software testing, solar, social assistance, problem loans, specialist foundation, and sport role links', () => {
  const links = windSoftwaretestSolarSozialassistenzProblemkreditSpezialtiefSportRoleLinks();
  const wind = 'de-cleanup2026-servicetechniker-windenergieanlagen';
  const tester = 'http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b';
  const solar = 'de-cleanup2026-solartechniker';
  const social = 'http://data.europa.eu/esco/occupation/4fa660b3-ab97-4a99-ad73-ce3c2612f2c3';
  const problem = 'http://data.europa.eu/esco/occupation/2339733d-5a37-4031-b587-db28848e4958';
  const foundation = 'de-ausbildung-spezialtiefbauer';
  const clerk = 'de-ausbildung-sport-und-fitnesskaufmann';
  const admin = 'http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea';
  const sources = new Set([wind, tester, solar, social, problem, foundation, clerk, admin]);
  const chief = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';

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
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(26);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(tester, 'http://data.europa.eu/esco/occupation/a28dff76-74df-46ee-929f-d1fffbb63cd7')).toBeUndefined();
    expect(pair(solar, 'de-cleanup2026-projektleiter-solarenergie')).toBeUndefined();
    expect(pair(social, 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400')).toBeUndefined();
    expect(pair(social, 'http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd')).toBeUndefined();
    expect(pair(problem, 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b')).toBeUndefined();
    expect(pair(foundation, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(clerk, chief)).toBeUndefined();
    expect(pair(admin, chief)).toBeUndefined();
    expect(pair(clerk, 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7')).toBeUndefined();
    expect(pair(admin, 'de-cleanup2026-eventmanager')).toBeUndefined();

    expect(pair(wind, 'de-cleanup2026-instandhaltungsleiter')).toMatchObject({
      fromId: wind,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(wind, solar)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tester, 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tester, 'de-cleanup2026-scrum-master')).toMatchObject({
      fromId: tester,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(solar, 'http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd')).toMatchObject({
      fromId: solar,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(solar, 'de-ausbildung-dachdecker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(social, 'http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(problem, 'http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae')).toMatchObject({
      fromId: problem,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(foundation, 'de-cleanup2026-bauleiter-tiefbau')).toMatchObject({
      fromId: foundation,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(foundation, 'http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779')).toMatchObject({
      fromId: foundation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(clerk, admin)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clerk, 'http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21')).toMatchObject({
      fromId: clerk,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(admin, 'http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79')).toMatchObject({
      fromId: admin,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(admin, 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
