const {
  thermometerVetLivestockWatchEnvironmentPipeRoleLinks,
} = require('../../../scripts/lib/thermometerVetLivestockWatchEnvironmentPipeRoleLinks');

describe('Thermometer, veterinary, livestock, watch, waste, and pipe role links', () => {
  const links = thermometerVetLivestockWatchEnvironmentPipeRoleLinks();
  const thermo = 'de-ausbildung-thermometermacher';
  const tfa = 'de-ausbildung-tiermedizinische-fachangestellte';
  const stock = 'de-ausbildung-tierwirt';
  const watch = 'de-ausbildung-uhrmacher';
  const waste = 'de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft';
  const pipe = 'de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen';
  const sources = new Set([thermo, tfa, stock, watch, waste, pipe]);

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
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(25);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(thermo, 'de-ausbildung-glasapparatebauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(thermo, watch)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(thermo, 'de-ausbildung-mikrotechnologe')).toMatchObject({
      fromId: thermo,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(tfa, 'http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908')).toMatchObject({
      fromId: tfa,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(tfa, 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00')).toMatchObject({
      fromId: tfa,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(stock, 'de-ausbildung-landwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(stock, tfa)).toMatchObject({
      fromId: stock,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(watch, 'de-ausbildung-augenoptiker')).toMatchObject({
      fromId: watch,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(waste, pipe)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(waste, 'http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905')).toBeUndefined();
    expect(pair(pipe, 'de-ausbildung-umwelttechnologe-abwasserbewirtschaftung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pipe, 'de-ausbildung-elektroniker-betriebstechnik')).toMatchObject({
      fromId: pipe,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
