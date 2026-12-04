const {
  moderatorTeacherProductionPropertyProcurementTransitRoleLinks,
} = require('../../../scripts/lib/moderatorTeacherProductionPropertyProcurementTransitRoleLinks');

describe('moderator, teacher, production, property, procurement, and transit role links', () => {
  const links = moderatorTeacherProductionPropertyProcurementTransitRoleLinks();
  const host = 'http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe';
  const teacher = 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302';
  const fitter = 'de-ausbildung-fertigungsmechaniker';
  const process = 'de-ausbildung-produktionstechnologe';
  const property = 'http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd';
  const buyer = 'http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25';
  const traffic = 'de-ausbildung-fachkraft-fahrbetrieb';
  const transit = 'de-cleanup2026-oepnv-planer';
  const sources = new Set([host, teacher, fitter, process, property, buyer, traffic, transit]);
  const removed = [
    'de-cleanup2026-gymnasiallehrer',
    'de-cleanup2026-foerderschullehrer',
    'de-cleanup2026-heilpaedagoge',
    'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd',
    'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df',
  ];

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 54 role links', () => {
    expect(links).toHaveLength(54);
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
    expect(lateral).toHaveLength(26);
    expect(adjacent).toHaveLength(27);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);
    expect(pair(teacher, 'de-cleanup2026-gymnasiallehrer')).toBeUndefined();
    expect(pair(teacher, 'de-cleanup2026-foerderschullehrer')).toBeUndefined();
    expect(pair(teacher, 'de-cleanup2026-heilpaedagoge')).toBeUndefined();

    expect(pair(host, 'http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(host, 'de-cleanup2026-eventmanager')).toMatchObject({
      fromId: host,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5')).toMatchObject({
      fromId: teacher,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(process, 'de-cleanup2026-techniker-produktionstechnik-datenmanagement')).toMatchObject({
      fromId: process,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(fitter, 'de-cleanup2026-techniker-produktionstechnik-datenmanagement')).toMatchObject({
      fromId: fitter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(property, 'http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(buyer, 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(traffic, transit)).toMatchObject({
      fromId: traffic,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(transit, 'de-cleanup2026-verkehrsplaner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(transit, 'de-cleanup2026-mobilitaetsmanager')).toMatchObject({
      fromId: transit,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
