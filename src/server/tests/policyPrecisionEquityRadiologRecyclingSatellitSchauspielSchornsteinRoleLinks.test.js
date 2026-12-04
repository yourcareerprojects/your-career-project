const {
  policyPrecisionEquityRadiologRecyclingSatellitSchauspielSchornsteinRoleLinks,
} = require('../../../scripts/lib/policyPrecisionEquityRadiologRecyclingSatellitSchauspielSchornsteinRoleLinks');

describe('policy, precision farming, private equity, radiology, automotive recycling, satellite engineering, acting, and chimney sweep role links', () => {
  const links = policyPrecisionEquityRadiologRecyclingSatellitSchauspielSchornsteinRoleLinks();
  const policy = 'http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2';
  const precision = 'de-cleanup2026-precision-farming-spezialist';
  const equity = 'de-cleanup2026-private-equity-manager';
  const radiology = 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094';
  const recycling = 'de-cleanup2026-recyclingtechniker-automobil';
  const satellite = 'http://data.europa.eu/esco/occupation/24161923-e3e6-4096-b377-f1ee8a7ea31b';
  const actor = 'http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f';
  const sweep = 'de-ausbildung-schornsteinfeger';
  const sources = new Set([policy, precision, equity, radiology, recycling, satellite, actor, sweep]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 63 role links', () => {
    expect(links).toHaveLength(63);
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
    expect(lateral).toHaveLength(24);
    expect(adjacent).toHaveLength(39);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(radiology, 'de-cleanup2026-ki-forschungswissenschaftler')).toBeUndefined();
    expect(pair(sweep, 'http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817')).toBeUndefined();
    expect(pair(policy, 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2')).toBeUndefined();
    expect(pair(equity, 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2')).toBeUndefined();
    expect(pair(precision, 'de-cleanup2026-agrartechnologieberater')).toBeUndefined();
    expect(pair(precision, 'de-cleanup2026-agrarrobotik-spezialist')).toBeUndefined();
    expect(pair(radiology, 'de-cleanup2026-nuklearmediziner')).toBeUndefined();
    expect(pair(satellite, 'de-cleanup2026-raumfahrtsystemingenieur')).toBeUndefined();
    expect(pair(actor, 'http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68')).toBeUndefined();

    expect(pair(policy, 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353')).toMatchObject({
      fromId: policy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(policy, 'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(precision, 'http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(precision, 'de-cleanup2026-industrial-iot-engineer')).toMatchObject({
      fromId: precision,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(equity, 'http://data.europa.eu/esco/occupation/2d3d7188-47ab-49b9-9045-e452d9db06f1')).toMatchObject({
      fromId: equity,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(equity, 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b')).toMatchObject({
      fromId: equity,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(radiology, 'de-cleanup2026-neurolog')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(recycling, 'de-cleanup2026-kreislaufwirtschaftsmanager')).toMatchObject({
      fromId: recycling,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(satellite, 'de-cleanup2026-ki-forschungswissenschaftler')).toMatchObject({
      fromId: satellite,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(satellite, 'de-cleanup2026-kartograf')).toMatchObject({
      fromId: satellite,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(actor, 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93')).toMatchObject({
      fromId: actor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sweep, 'de-cleanup2026-energieeffizienzmanager')).toMatchObject({
      fromId: sweep,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sweep, 'de-ausbildung-holz-bautenschuetzer')).toMatchObject({
      fromId: sweep,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
