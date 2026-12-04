const {
  employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks,
} = require('../../../scripts/lib/employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks');

describe('Employer branding, executive support, security, housing, finance, flight safety, and grant role links', () => {
  const links = employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks();
  const branding = 'http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e';
  const assistant = 'http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44';
  const locks = 'de-cleanup2026-fachkraft-schliess-sicherheitstechnik';
  const housing = 'http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9';
  const analyst = 'de-cleanup2026-finanzmarktanalyst';
  const planner = 'http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d';
  const flight = 'http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473';
  const grants = 'http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34';
  const sources = new Set([branding, assistant, locks, housing, analyst, planner, flight, grants]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 51 role links', () => {
    expect(links).toHaveLength(51);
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
    expect(lateral).toHaveLength(25);
    expect(adjacent).toHaveLength(25);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(analyst, 'de-cleanup2026-fondsmanager')).toMatchObject({
      fromId: analyst,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(branding, 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb')).toMatchObject({
      fromId: branding,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(branding, 'http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(housing, 'http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab')).toMatchObject({
      fromId: housing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(grants, 'de-cleanup2026-ngo-programmmanager')).toMatchObject({
      fromId: grants,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(locks, 'http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e')).toMatchObject({
      fromId: locks,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(flight, 'de-cleanup2026-fluglotse')).toMatchObject({
      fromId: flight,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(planner, 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723')).toMatchObject({
      fromId: planner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(assistant, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toMatchObject({
      fromId: assistant,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(branding, 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321')).toBeUndefined();
    expect(pair(assistant, 'http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69')).toBeUndefined();
    expect(pair(locks, 'de-cleanup2026-sicherheitstechniker')).toBeUndefined();
    expect(pair(locks, 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab')).toBeUndefined();
    expect(pair(housing, 'http://data.europa.eu/esco/occupation/5cff1eee-9027-4064-8a26-35b1877e4eb3')).toBeUndefined();
    expect(pair(analyst, 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85')).toBeUndefined();
    expect(pair(planner, 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8')).toBeUndefined();
    expect(pair(flight, 'de-cleanup2026-aviation-safety-manager')).toBeUndefined();
    expect(pair(grants, 'http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6')).toBeUndefined();
  });
});
