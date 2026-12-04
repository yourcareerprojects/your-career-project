const {
  stageChocolateDataArtistRailReceptionDemolitionRoleLinks,
} = require('../../../scripts/lib/stageChocolateDataArtistRailReceptionDemolitionRoleLinks');

describe('Stage, chocolate, data, artist, rail, reception, and demolition role links', () => {
  const links = stageChocolateDataArtistRailReceptionDemolitionRoleLinks();
  const stage = 'http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd';
  const choc = 'http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c';
  const data = 'http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0';
  const dba = 'http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc';
  const artist = 'http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f';
  const rail = 'http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa';
  const desk = 'http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82';
  const demo = 'de-cleanup2026-rueckbau-baustoffrecycling';
  const sources = new Set([stage, choc, data, dba, artist, rail, desk, demo]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 58 role links', () => {
    expect(links).toHaveLength(58);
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
    expect(lateral).toHaveLength(14);
    expect(adjacent).toHaveLength(44);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(stage, 'http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219')).toMatchObject({
      fromId: stage,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(stage, 'de-ausbildung-fachkraft-veranstaltungstechnik')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(choc, 'de-cleanup2026-lebensmitteltechnologe')).toMatchObject({
      fromId: choc,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(choc, 'de-ausbildung-konditor')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(choc, 'http://data.europa.eu/esco/occupation/8f10ea9b-bfdf-4a4c-9fa7-b6e02daa93e5')).toBeUndefined();
    expect(pair(data, 'de-cleanup2026-machine-learning-ingenieur')).toMatchObject({
      fromId: data,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(data, dba)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(data, 'http://data.europa.eu/esco/occupation/8d9ec84d-cf2d-4179-87bc-335cda54a427')).toBeUndefined();
    expect(pair(dba, 'http://data.europa.eu/esco/occupation/f0ca39a8-1e30-487c-95f9-ef2d5e734adc')).toMatchObject({
      fromId: dba,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(dba, 'http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7')).toBeUndefined();
    expect(pair(artist, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toMatchObject({
      fromId: artist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(artist, 'http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(rail, 'http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52')).toMatchObject({
      fromId: rail,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(rail, 'de-ausbildung-gleisbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(desk, 'http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69')).toMatchObject({
      fromId: desk,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(desk, 'de-ausbildung-kaufmann-frau-bueromanagement')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(demo, 'http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f')).toMatchObject({
      fromId: demo,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(demo, 'de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(demo, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(demo, 'http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905')).toBeUndefined();
  });
});
