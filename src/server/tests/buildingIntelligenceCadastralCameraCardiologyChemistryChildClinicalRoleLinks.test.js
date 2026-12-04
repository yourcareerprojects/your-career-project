const {
  buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks,
} = require('../../../scripts/lib/buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks');

describe('Building, intelligence, cadastral, camera, chemistry, child, and clinical role links', () => {
  const links = buildingIntelligenceCadastralCameraCardiologyChemistryChildClinicalRoleLinks();
  const inspector = 'http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb';
  const bi = 'http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f';
  const cadastral = 'http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56';
  const camera = 'http://data.europa.eu/esco/occupation/6fed206a-ac4d-492b-a81a-5a3a0f2b67bc';
  const chemistry = 'de-ausbildung-produktionsfachkraft-chemie';
  const child = 'http://data.europa.eu/esco/occupation/0d423a2e-6fb7-4704-8544-bd6c522b3c62';
  const clinical = 'de-cleanup2026-clinical-engineer';
  const sources = new Set([inspector, bi, cadastral, camera, chemistry, child, clinical]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 31 role links', () => {
    expect(links).toHaveLength(31);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(10);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(bi, 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205')).toMatchObject({
      fromId: bi,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(inspector, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: inspector,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(camera, 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93')).toMatchObject({
      fromId: camera,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(clinical, 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f')).toMatchObject({
      fromId: clinical,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cadastral, 'de-cleanup2026-kartograf')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chemistry, 'de-ausbildung-chemielaborant')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(links.some((link) => (
      link.fromId === 'de-cleanup2026-kardiolog'
      || link.toId === 'de-cleanup2026-kardiolog'
    ))).toBe(false);
  });
});
