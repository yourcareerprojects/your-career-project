const {
  fluggeraetFormulierungGeruestHoerIndustrieInnenFondsItRoleLinks,
} = require('../../../scripts/lib/fluggeraetFormulierungGeruestHoerIndustrieInnenFondsItRoleLinks');

describe('aircraft electronics, formulation, scaffold, hearing, industrial electrics, interior, funds, and IT role links', () => {
  const links = fluggeraetFormulierungGeruestHoerIndustrieInnenFondsItRoleLinks();
  const aircraft = 'de-ausbildung-fluggeraetelektroniker';
  const formulation = 'de-cleanup2026-formulierungsentwickler';
  const scaffold = 'de-ausbildung-geruestbauer';
  const hearing = 'de-ausbildung-hoerakustiker';
  const industrial = 'de-ausbildung-industrieelektriker';
  const interior = 'de-cleanup2026-innenausbauer';
  const funds = 'de-ausbildung-investmentfondskaufmann-frau';
  const itClerk = 'de-ausbildung-kaufmann-frau-it-system-management';
  const sources = new Set([aircraft, formulation, scaffold, hearing, industrial, interior, funds, itClerk]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 52 role links', () => {
    expect(links).toHaveLength(52);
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
    expect(lateral).toHaveLength(22);
    expect(adjacent).toHaveLength(29);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(aircraft, 'http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c')).toBeUndefined();
    expect(pair(aircraft, 'http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473')).toBeUndefined();
    expect(pair(aircraft, 'de-cleanup2026-drohneningenieur')).toBeUndefined();
    expect(pair(formulation, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toBeUndefined();
    expect(pair(formulation, 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7')).toBeUndefined();
    expect(pair(scaffold, 'http://data.europa.eu/esco/occupation/ba3bacd4-73e9-4861-a9c0-f89f1f28055a')).toBeUndefined();
    expect(pair(scaffold, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(hearing, 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3')).toBeUndefined();
    expect(pair(hearing, 'http://data.europa.eu/esco/occupation/9a2147aa-a72f-4f83-8653-c3f50d4e1e73')).toBeUndefined();
    expect(pair(industrial, 'de-ausbildung-elektroniker-betriebstechnik')).toBeUndefined();
    expect(pair(interior, 'de-ausbildung-tischler')).toBeUndefined();
    expect(pair(interior, 'de-ausbildung-raumausstatter')).toBeUndefined();
    expect(pair(funds, 'de-cleanup2026-fondsmanager')).toBeUndefined();
    expect(pair(itClerk, 'http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8')).toBeUndefined();

    expect(pair(formulation, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: formulation,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(aircraft, 'de-ausbildung-fluggeraetmechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(aircraft, 'de-cleanup2026-luft-und-raumfahrtingenieur')).toMatchObject({
      fromId: aircraft,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(scaffold, 'de-ausbildung-fassadenmonteur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(hearing, 'de-ausbildung-augenoptiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(industrial, 'de-cleanup2026-instandhaltungsleiter')).toMatchObject({
      fromId: industrial,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(interior, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: interior,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(funds, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: funds,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(itClerk, 'de-ausbildung-fachinformatiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
