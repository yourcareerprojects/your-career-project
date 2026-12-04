const {
  stampingRadiotherapyPropertyRetailSensorRoleLinks,
} = require('../../../scripts/lib/stampingRadiotherapyPropertyRetailSensorRoleLinks');

describe('stamping, radiotherapy, property, retail, and sensor role links', () => {
  const links = stampingRadiotherapyPropertyRetailSensorRoleLinks();
  const stamp = 'de-ausbildung-stanz-und-umformmechaniker';
  const radio = 'http://data.europa.eu/esco/occupation/e139b0a3-3bc5-4c33-bfbf-51ac20ac12fa';
  const project = 'de-cleanup2026-projektmanager-immobilien';
  const seller = 'de-ausbildung-verkaeufer';
  const sales = 'http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d';
  const seo = 'http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef';
  const guard = 'de-ausbildung-servicekraft-schutz-sicherheit';
  const sources = new Set([stamp, radio, project, seller, sales, seo, guard]);
  const absent = [
    'http://data.europa.eu/esco/occupation/8606c0fd-c7cb-404d-887f-3a30ef7a81b4',
    'de-cleanup2026-nuklearmediziner',
    'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094',
    'de-cleanup2026-medizinphysiker',
    'http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497',
    'de-ausbildung-kaufmann-frau-einzelhandel',
    'de-cleanup2026-key-account-manager',
    'de-ausbildung-fachkraft-schutz-sicherheit',
  ];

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
    expect(advancement).toHaveLength(4);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(27);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(absent.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);

    expect(pair(stamp, 'de-cleanup2026-industriemeister')).toMatchObject({
      fromId: stamp,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(stamp, 'de-cleanup2026-techniker-produktionstechnik-datenmanagement')).toMatchObject({
      fromId: stamp,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(stamp, 'de-cleanup2026-robotik-automatisierungstechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(radio, 'de-cleanup2026-clinical-research-associate')).toMatchObject({
      fromId: radio,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(project, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: project,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(seller, 'http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457')).toMatchObject({
      fromId: seller,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sales, 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c')).toMatchObject({
      fromId: sales,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sales, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toMatchObject({
      fromId: sales,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(seo, 'http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(guard, 'http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9')).toMatchObject({
      fromId: guard,
      relationType: 'advancement',
      directed: true,
    });
  });
});
