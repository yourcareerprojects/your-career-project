const {
  officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks,
} = require('../../../scripts/lib/officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks');

describe('officer, special forces, optics, osteopathy, paleontology, palliative, makeup, and trainer role links', () => {
  const links = officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks();
  const officer = 'http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497';
  const specialForces = 'http://data.europa.eu/esco/occupation/1de91afd-9da2-47ab-a7e7-19bf931709a4';
  const optics = 'http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49';
  const osteopath = 'http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844';
  const paleontology = 'http://data.europa.eu/esco/occupation/82e37849-30ec-4461-a40e-263d4c984f88';
  const palliative = 'de-cleanup2026-palliativpflegefachkraft';
  const makeup = 'de-cleanup2026-permanent-make-up-artist';
  const trainer = 'http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523';
  const sources = new Set([officer, specialForces, optics, osteopath, paleontology, palliative, makeup, trainer]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 42 role links', () => {
    expect(links).toHaveLength(42);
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
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(23);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(paleontology, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: paleontology,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(palliative, 'http://data.europa.eu/esco/occupation/36494988-69d2-4420-9db4-eb56605ac983')).toMatchObject({
      fromId: palliative,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(officer, 'http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d')).toMatchObject({
      fromId: officer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(paleontology, 'http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754')).toMatchObject({
      fromId: paleontology,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(trainer, 'http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2')).toMatchObject({
      fromId: trainer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(osteopath, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(officer, specialForces)).toBeUndefined();
    expect(pair(optics, 'de-cleanup2026-photonikingenieur')).toBeUndefined();
    expect(pair(paleontology, 'de-cleanup2026-geologe')).toBeUndefined();
    expect(pair(osteopath, 'http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7')).toBeUndefined();
    expect(pair(makeup, 'de-ausbildung-kosmetiker')).toBeUndefined();
    expect(pair(makeup, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toBeUndefined();
    expect(pair(trainer, 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7')).toBeUndefined();
    expect(pair(palliative, 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba')).toBeUndefined();
  });
});
