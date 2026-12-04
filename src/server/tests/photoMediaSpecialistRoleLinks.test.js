const { photoMediaSpecialistRoleLinks } = require('../../../scripts/lib/photoMediaSpecialistRoleLinks');

describe('Photo media specialist role links', () => {
  const links = photoMediaSpecialistRoleLinks();
  const local = 'de-ausbildung-fotomedienfachmann-frau';
  const photo = 'de-ausbildung-fotograf';
  const retail = 'de-ausbildung-kaufmann-frau-einzelhandel';
  const design = 'de-ausbildung-mediengestalter-digital-und-print';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 3 role links', () => {
    expect(links).toHaveLength(3);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (link.fromId === local || link.toId === local)
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(lateral).toHaveLength(2);
    expect(adjacent).toHaveLength(1);
    expect(links.filter((link) => link.relationType === 'advancement')).toHaveLength(0);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);
    expect(adjacent.every((link) => link.directed === true && link.fromId === local)).toBe(true);

    expect(pair(local, photo)).toMatchObject({
      fromId: photo,
      toId: local,
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, retail)).toMatchObject({
      fromId: local,
      toId: retail,
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, design)).toMatchObject({
      fromId: local,
      toId: design,
      relationType: 'adjacent',
      directed: true,
    });

    const absent = [
      'http://data.europa.eu/esco/occupation/480d2853-db07-43d4-847f-7ffdd8d368f5',
      'http://data.europa.eu/esco/occupation/72add02e-ae39-4dfb-8047-ced4c1a347f5',
      'http://data.europa.eu/esco/occupation/6fed206a-ac4d-492b-a81a-5a3a0f2b67bc',
      'de-ausbildung-verkaeufer',
      'de-ausbildung-medientechnologe-druck',
      'de-ausbildung-mediengestalter-bild-und-ton',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });
});
