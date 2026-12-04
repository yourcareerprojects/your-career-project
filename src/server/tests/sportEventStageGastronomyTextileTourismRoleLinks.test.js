const {
  sportEventStageGastronomyTextileTourismRoleLinks,
} = require('../../../scripts/lib/sportEventStageGastronomyTextileTourismRoleLinks');

describe('sport-event, stage, gastronomy, textile, and tourism role links', () => {
  const links = sportEventStageGastronomyTextileTourismRoleLinks();
  const sportEvent = 'de-cleanup2026-sporteventmanager';
  const program = 'http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e';
  const painter = 'de-ausbildung-buehnenmaler-plastiker';
  const gastro = 'de-ausbildung-fachkraft-systemgastronomie';
  const cleaner = 'de-ausbildung-textilreiniger';
  const master = 'de-cleanup2026-textilreinigungsmeister';
  const tourism = 'de-ausbildung-tourismuskaufmann';
  const guide = 'http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074';
  const sources = new Set([sportEvent, program, painter, gastro, cleaner, master, tourism, guide]);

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
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(33);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(tourism, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toMatchObject({
      fromId: tourism,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sportEvent, program)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(sportEvent, tourism)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tourism, guide)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(gastro, 'de-cleanup2026-franchisenehmer')).toMatchObject({
      fromId: gastro,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cleaner, 'http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463')).toMatchObject({
      fromId: cleaner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(painter, 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(master, 'http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3')).toMatchObject({
      fromId: master,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(guide, 'http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44')).toMatchObject({
      fromId: guide,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cleaner, master)).toBeUndefined();
    expect(pair(master, 'http://data.europa.eu/esco/occupation/0da51178-e386-4534-ae71-15ba789ad756')).toBeUndefined();
  });
});
