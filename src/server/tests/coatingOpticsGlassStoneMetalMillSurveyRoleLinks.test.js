const {
  coatingOpticsGlassStoneMetalMillSurveyRoleLinks,
} = require('../../../scripts/lib/coatingOpticsGlassStoneMetalMillSurveyRoleLinks');

describe('Coating, optics, glass, stone, metal, mill, and survey role links', () => {
  const links = coatingOpticsGlassStoneMetalMillSurveyRoleLinks();
  const coat = 'de-ausbildung-verfahrensmechaniker-beschichtungstechnik';
  const lens = 'de-ausbildung-verfahrensmechaniker-brillenoptik';
  const glass = 'de-ausbildung-verfahrensmechaniker-glastechnik';
  const stone = 'de-ausbildung-verfahrensmechaniker-steine-erdenindustrie';
  const metal = 'de-ausbildung-verfahrenstechnologe-metall';
  const mill = 'de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft';
  const survey = 'de-ausbildung-vermessungstechniker';
  const sources = new Set([coat, lens, glass, stone, metal, mill, survey]);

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
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(27);
    expect(adjacent).toHaveLength(25);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(coat, metal)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(coat, 'de-ausbildung-werkstoffpruefer')).toMatchObject({
      fromId: coat,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(coat, 'de-ausbildung-lacklaborant')).toBeUndefined();
    expect(pair(lens, 'de-ausbildung-augenoptiker')).toMatchObject({
      fromId: lens,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(lens, glass)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(lens, 'de-ausbildung-hoerakustiker')).toMatchObject({
      fromId: lens,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(glass, 'de-ausbildung-glasblaeser')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(glass, 'de-ausbildung-glasapparatebauer')).toBeUndefined();
    expect(pair(glass, stone)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(glass, 'http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81')).toMatchObject({
      fromId: glass,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(stone, 'de-ausbildung-baustoffpruefer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(stone, 'de-ausbildung-industriekeramiker-anlagentechnik')).toBeUndefined();
    expect(pair(stone, 'de-ausbildung-betonfertigteilbauer')).toBeUndefined();
    expect(pair(metal, 'de-ausbildung-zerspanungsmechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(metal, 'de-ausbildung-giessereimechaniker')).toBeUndefined();
    expect(pair(metal, 'http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3')).toMatchObject({
      fromId: metal,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(mill, 'de-ausbildung-konditor')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(mill, 'de-ausbildung-baecker')).toBeUndefined();
    expect(pair(mill, 'de-ausbildung-fachkraft-lagerlogistik')).toMatchObject({
      fromId: mill,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(mill, 'de-cleanup2026-lebensmitteltechnologe')).toMatchObject({
      fromId: mill,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(survey, 'de-ausbildung-bauzeichner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(survey, 'de-ausbildung-geomatiker')).toBeUndefined();
    expect(pair(survey, 'de-ausbildung-strassenbauer')).toMatchObject({
      fromId: survey,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(survey, 'de-cleanup2026-geoinformatiker')).toMatchObject({
      fromId: survey,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(survey, 'de-ausbildung-verwaltungsfachangestellter')).toMatchObject({
      fromId: survey,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
