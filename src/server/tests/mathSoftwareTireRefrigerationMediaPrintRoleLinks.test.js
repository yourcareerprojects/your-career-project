const {
  mathSoftwareTireRefrigerationMediaPrintRoleLinks,
} = require('../../../scripts/lib/mathSoftwareTireRefrigerationMediaPrintRoleLinks');

describe('Math, software, tire, refrigeration, media, and print role links', () => {
  const links = mathSoftwareTireRefrigerationMediaPrintRoleLinks();
  const matse = 'de-ausbildung-mathematisch-technischer-softwareentwickler';
  const tire = 'de-ausbildung-reifen-und-vulkanisationstechniker';
  const cold = 'de-ausbildung-mechatroniker-kaeltetechnik';
  const clerk = 'de-ausbildung-medienkaufmann-digital-und-print';
  const press = 'de-ausbildung-medientechnologe-druck';
  const finish = 'de-ausbildung-medientechnologe-druckverarbeitung';
  const screen = 'de-ausbildung-medientechnologe-siebdruck';
  const sources = new Set([matse, tire, cold, clerk, press, finish, screen]);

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
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(18);
    expect(adjacent).toHaveLength(30);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(matse, 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e')).toMatchObject({
      fromId: matse,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(matse, 'de-ausbildung-fachinformatiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tire, 'de-ausbildung-kraftfahrzeugmechatroniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tire, 'de-cleanup2026-kfz-sachverstaendiger')).toBeUndefined();
    expect(pair(cold, 'de-cleanup2026-techniker-hlkt')).toMatchObject({
      fromId: cold,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cold, 'de-ausbildung-anlagenmechaniker-shk')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clerk, 'http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c')).toMatchObject({
      fromId: clerk,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(press, finish)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(finish, 'de-ausbildung-buchbinder')).toBeUndefined();
    expect(pair(screen, 'de-ausbildung-schilder-und-lichtreklamehersteller')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(screen, 'http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55')).toMatchObject({
      fromId: screen,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
