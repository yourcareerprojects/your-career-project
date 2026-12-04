const {
  dataCenterDeanDemandDepartmentDrainageGamesPrinterTheatreRoleLinks,
} = require('../../../scripts/lib/dataCenterDeanDemandDepartmentDrainageGamesPrinterTheatreRoleLinks');

describe('data-center, dean, demand, department, drainage, games, printer, and theatre role links', () => {
  const links = dataCenterDeanDemandDepartmentDrainageGamesPrinterTheatreRoleLinks();
  const dc = 'http://data.europa.eu/esco/occupation/9729c0f3-c9bc-482e-ac59-a82ec3b67ba3';
  const dean = 'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779';
  const demand = 'http://data.europa.eu/esco/occupation/aeb7c6bd-22c9-43c2-8551-a1cc2560584f';
  const dept = 'http://data.europa.eu/esco/occupation/94e0bedd-e56e-42be-a5a4-b74a260f437c';
  const drain = 'http://data.europa.eu/esco/occupation/4542ff68-f809-4ba1-857c-fd26d0914eaa';
  const games = 'http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81';
  const printer = 'http://data.europa.eu/esco/occupation/6175b828-026d-4fb4-8be7-418394e1add0';
  const theatre = 'http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96';
  const sources = new Set([dc, dean, demand, dept, drain, games, printer, theatre]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 33 role links', () => {
    expect(links).toHaveLength(33);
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
    expect(lateral).toHaveLength(22);
    expect(adjacent).toHaveLength(11);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(dc, 'http://data.europa.eu/esco/occupation/349ee6f6-c295-4c38-9b98-48765b55280e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(dc, 'de-cleanup2026-cybersecurity-engineer')).toMatchObject({
      fromId: dc,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(dean, 'http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820')).toMatchObject({
      fromId: dean,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(demand, 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30')).toMatchObject({
      fromId: demand,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(dept, 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb')).toMatchObject({
      fromId: dept,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drain, 'http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3')).toMatchObject({
      fromId: drain,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(games, 'http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(games, 'http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(printer, 'de-ausbildung-buchbinder')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(printer, 'de-ausbildung-packmitteltechnologe')).toMatchObject({
      fromId: printer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(theatre, 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93')).toMatchObject({
      fromId: theatre,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(theatre, 'de-cleanup2026-kulturpaedagoge')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
