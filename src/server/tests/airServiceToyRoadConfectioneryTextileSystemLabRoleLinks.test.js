const {
  airServiceToyRoadConfectioneryTextileSystemLabRoleLinks,
} = require('../../../scripts/lib/airServiceToyRoadConfectioneryTextileSystemLabRoleLinks');

describe('Air service, toy, road, confectionery, textile, system, and lab role links', () => {
  const links = airServiceToyRoadConfectioneryTextileSystemLabRoleLinks();
  const service = 'de-ausbildung-servicekaufmann-luftverkehr';
  const toy = 'de-ausbildung-spielzeughersteller';
  const road = 'de-ausbildung-strassenwaerter';
  const sweet = 'de-ausbildung-suesswarentechnologe';
  const make = 'de-ausbildung-technischer-konfektionaer';
  const system = 'de-ausbildung-technischer-systemplaner';
  const craft = 'de-ausbildung-textilgestalter-handwerk';
  const lab = 'de-ausbildung-textillaborant';
  const sources = new Set([service, toy, road, sweet, make, system, craft, lab]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 71 role links', () => {
    expect(links).toHaveLength(71);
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
    expect(lateral).toHaveLength(31);
    expect(adjacent).toHaveLength(40);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(service, 'de-ausbildung-luftverkehrskaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(service, 'http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8')).toMatchObject({
      fromId: service,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(service, 'de-cleanup2026-fluglotse')).toMatchObject({
      fromId: service,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(toy, 'de-ausbildung-holzspielzeugmacher')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(toy, 'de-cleanup2026-produktdesigner')).toMatchObject({
      fromId: toy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(road, 'de-ausbildung-strassenbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(road, 'de-ausbildung-fachkraft-strassen-verkehrstechnik')).toBeUndefined();
    expect(pair(sweet, 'de-ausbildung-konditor')).toBeUndefined();
    expect(pair(sweet, 'de-ausbildung-baecker')).toBeUndefined();
    expect(pair(sweet, 'de-cleanup2026-lebensmitteltechnologe')).toMatchObject({
      fromId: sweet,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(make, lab)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(system, 'de-ausbildung-technischer-produktdesigner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(system, 'de-ausbildung-bauzeichner')).toBeUndefined();
    expect(pair(craft, 'de-ausbildung-produktgestalter-textil')).toBeUndefined();
    expect(pair(lab, 'de-ausbildung-pharmakant')).toMatchObject({
      fromId: lab,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
