const {
  agricultureEyeAutomationAuthorBankBaristaRoleLinks,
} = require('../../../scripts/lib/agricultureEyeAutomationAuthorBankBaristaRoleLinks');

describe('agriculture, eye, automation, author, bank, and barista role links', () => {
  const links = agricultureEyeAutomationAuthorBankBaristaRoleLinks();
  const engineer = 'http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de';
  const technician = 'http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8';
  const adviser = 'de-cleanup2026-agrartechnologieberater';
  const eye = 'de-cleanup2026-augenarzt';
  const automation = 'de-cleanup2026-automatisierungstechniker';
  const author = 'http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b';
  const branch = 'de-cleanup2026-bankfilialleiter';
  const barista = 'http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61';
  const radiologist = 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094';
  const osteopath = 'http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844';
  const geneticist = 'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e';
  const sources = new Set([engineer, technician, adviser, eye, automation, author, branch, barista]);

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
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(16);
    expect(adjacent).toHaveLength(32);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(eye, radiologist)).toBeUndefined();
    expect(pair(eye, osteopath)).toBeUndefined();
    expect(pair(eye, geneticist)).toBeUndefined();

    expect(pair(engineer, 'http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(technician, engineer)).toMatchObject({
      fromId: technician,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(engineer, adviser)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(eye, 'http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49')).toMatchObject({
      fromId: eye,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(eye, 'http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421')).toMatchObject({
      fromId: eye,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(automation, 'de-cleanup2026-robotik-automatisierungstechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(author, 'http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(branch, 'de-cleanup2026-treasury-manager')).toMatchObject({
      fromId: branch,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(barista, 'de-ausbildung-fachkraft-systemgastronomie')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
