const {
  droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks,
} = require('../../../scripts/lib/droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks');

describe('drone, commerce, learning, education, electrical, environment, equine, and event role links', () => {
  const links = droneCommerceLearningEducationElectricalEnvironmentEquineEventRoleLinks();
  const drone = 'de-cleanup2026-drohneningenieur';
  const commerce = 'de-ausbildung-kaufmann-frau-e-commerce';
  const elearn = 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9';
  const edu = 'http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820';
  const electro = 'de-ausbildung-elektroanlagenmonteur';
  const env = 'de-cleanup2026-umweltwissenschaftler';
  const yard = 'http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a';
  const event = 'http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79';
  const principal = 'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac';
  const sources = new Set([drone, commerce, elearn, edu, electro, env, yard, event]);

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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(46);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);
    expect(adjacent.every((link) => link.directed === true)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(drone, 'de-cleanup2026-avionikingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(commerce, 'de-cleanup2026-fashion-merchandiser')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(elearn, 'de-cleanup2026-frontend-entwickler')).toMatchObject({
      fromId: elearn,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(elearn, 'http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b')).toBeUndefined();
    expect(pair(elearn, 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5')).toBeUndefined();
    expect(pair('de-cleanup2026-gymnasiallehrer', elearn)).toMatchObject({
      fromId: 'de-cleanup2026-gymnasiallehrer',
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair('de-cleanup2026-realschullehrer', elearn)).toMatchObject({
      fromId: 'de-cleanup2026-realschullehrer',
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(principal, edu)).toMatchObject({
      fromId: principal,
      toId: edu,
      relationType: 'adjacent',
      directed: true,
    });
    expect(links.find((link) => link.fromId === edu && link.toId === principal)).toBeUndefined();
    expect(pair(edu, elearn)).toMatchObject({
      fromId: edu,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(electro, 'http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a')).toMatchObject({
      fromId: electro,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(electro, 'de-cleanup2026-elektroniker-energie-gebaeudetechnik')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(env, 'de-cleanup2026-umweltchemiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(yard, 'http://data.europa.eu/esco/occupation/93dfef83-579c-4bef-b0ba-d41ee9cbda85')).toMatchObject({
      fromId: yard,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(event, 'de-cleanup2026-kulturveranstaltungsmanager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(event, 'http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c')).toMatchObject({
      fromId: event,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
