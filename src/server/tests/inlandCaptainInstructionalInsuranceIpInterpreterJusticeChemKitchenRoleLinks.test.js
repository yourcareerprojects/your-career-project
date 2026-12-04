const {
  inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks,
} = require('../../../scripts/lib/inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks');

describe('inland captain, instructional design, insurance, IP, interpreter, justice, chemistry, and kitchen role links', () => {
  const links = inlandCaptainInstructionalInsuranceIpInterpreterJusticeChemKitchenRoleLinks();
  const captain = 'de-ausbildung-binnenschifffahrtskapitaen';
  const design = 'de-cleanup2026-instructional-designer';
  const assessor = 'de-cleanup2026-versicherungssachverstaendiger';
  const ip = 'http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59';
  const interpreter = 'http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864';
  const justice = 'de-ausbildung-justizfachangestellter';
  const chem = 'de-ausbildung-chemielaborjungwerker';
  const kitchen = 'de-ausbildung-fachkraft-kueche';
  const sources = new Set([captain, design, assessor, ip, interpreter, justice, chem, kitchen]);
  const removed = [
    'http://data.europa.eu/esco/occupation/1ff5cf0d-e81f-4287-ba00-096816b16777',
    'http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62',
    'http://data.europa.eu/esco/occupation/9a39a143-d93c-4093-ba3b-47fb67ade318',
    'http://data.europa.eu/esco/occupation/9db7d74c-b46d-45c0-b611-6bcb7456ecc6',
    'http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc',
    'de-cleanup2026-chemieingenieur',
    'http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b',
    'de-ausbildung-rechtsanwalts-und-notarfachangestellter',
    'http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d',
    'de-ausbildung-chemielaborant',
    'de-ausbildung-koch',
    'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e',
    'de-cleanup2026-fuhrpark-flottenmanager',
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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(11);
    expect(adjacent).toHaveLength(39);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);

    expect(pair(captain, 'http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1')).toMatchObject({
      fromId: captain,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(captain, 'http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(design, 'de-cleanup2026-learning-development-manager')).toMatchObject({
      fromId: design,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(design, 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(assessor, 'http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(assessor, 'http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd')).toMatchObject({
      fromId: assessor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ip, 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53')).toMatchObject({
      fromId: ip,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(interpreter, 'de-cleanup2026-migrations-integrationsberater')).toMatchObject({
      fromId: interpreter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(justice, 'de-cleanup2026-justizfachwirt')).toMatchObject({
      fromId: justice,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(justice, 'de-ausbildung-rechtsanwaltsfachangestellter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chem, 'de-ausbildung-biologielaborant')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chem, 'de-ausbildung-chemikant')).toMatchObject({
      fromId: chem,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(kitchen, 'http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0')).toMatchObject({
      fromId: kitchen,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(kitchen, 'de-ausbildung-fachkraft-gastronomie')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
