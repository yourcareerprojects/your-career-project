const {
  insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks,
} = require('../../../scripts/lib/insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks');

describe('Insurance, railway points, brickworks, bioinformatics, biomedical science, and surgery role links', () => {
  const links = insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks();
  const insurance = 'de-cleanup2026-versicherungsantragsbearbeiter';
  const points = 'http://data.europa.eu/esco/occupation/12f9c0e8-26f4-4f1d-bf04-b16a34d12798';
  const brick = 'de-cleanup2026-ziegeleiarbeiter';
  const bio = 'http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db';
  const biomedical = 'http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6';
  const surgeon = 'de-cleanup2026-chirurg';
  const sources = new Set([insurance, points, brick, bio, biomedical, surgeon]);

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
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(26);
    expect(adjacent).toHaveLength(19);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(insurance, 'http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd')).toMatchObject({
      fromId: insurance,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(insurance, 'de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(insurance, 'de-cleanup2026-compliance-manager')).toBeUndefined();
    expect(pair(points, 'http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9')).toMatchObject({
      fromId: points,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(points, 'de-ausbildung-eisenbahner-zugverkehrssteuerung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(points, 'http://data.europa.eu/esco/occupation/5a16dff6-ca31-4a39-85dd-4b5aa0f45419')).toBeUndefined();
    expect(pair(brick, 'de-ausbildung-verfahrensmechaniker-steine-erdenindustrie')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(brick, 'de-cleanup2026-industriemeister')).toBeUndefined();
    expect(pair(bio, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: bio,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(bio, 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(biomedical, 'de-cleanup2026-clinical-trial-manager')).toMatchObject({
      fromId: biomedical,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(biomedical, bio)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(surgeon, 'de-cleanup2026-anaesthesist')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(surgeon, 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
