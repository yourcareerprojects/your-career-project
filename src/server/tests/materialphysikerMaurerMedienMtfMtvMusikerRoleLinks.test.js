const {
  materialphysikerMaurerMedienMtfMtvMusikerRoleLinks,
} = require('../../../scripts/lib/materialphysikerMaurerMedienMtfMtvMusikerRoleLinks');

describe('materials, masonry, image-and-sound, functional diagnostics, veterinary laboratory, and musician role links', () => {
  const links = materialphysikerMaurerMedienMtfMtvMusikerRoleLinks();
  const materials = 'de-cleanup2026-materialphysiker';
  const mason = 'http://data.europa.eu/esco/occupation/046574a1-9bb3-4a80-8a7b-83dc7db1dae2';
  const media = 'de-ausbildung-mediengestalter-bild-und-ton';
  const mtf = 'de-cleanup2026-medizinischer-technologe-funktionsdiagnostik';
  const mtv = 'de-cleanup2026-medizinischer-technologe-veterinaermedizin';
  const musician = 'http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16';
  const sources = new Set([materials, mason, media, mtf, mtv, musician]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 40 role links', () => {
    expect(links).toHaveLength(40);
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
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(25);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(mtv, 'http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e')).toBeUndefined();
    expect(pair(materials, 'http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49')).toBeUndefined();
    expect(pair(materials, 'http://data.europa.eu/esco/occupation/8606c0fd-c7cb-404d-887f-3a30ef7a81b4')).toBeUndefined();
    expect(pair(mason, 'http://data.europa.eu/esco/occupation/ba3bacd4-73e9-4861-a9c0-f89f1f28055a')).toBeUndefined();
    expect(pair(media, 'de-ausbildung-fotomedienfachmann-frau')).toBeUndefined();
    expect(pair(mtf, 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa')).toBeUndefined();
    expect(pair(musician, 'http://data.europa.eu/esco/occupation/7dc05fcc-b079-45ed-b5d4-74c75f99976c')).toBeUndefined();
    expect(pair(musician, 'http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df')).toBeUndefined();
    expect(pair(musician, 'http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473')).toBeUndefined();

    expect(pair(materials, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: materials,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(materials, 'de-cleanup2026-photonikingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(materials, 'http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(materials, 'de-cleanup2026-elektroingenieur-mikroelektronik')).toMatchObject({
      fromId: materials,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(media, 'http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e')).toMatchObject({
      fromId: media,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(mtf, 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(mtv, 'http://data.europa.eu/esco/occupation/f4de7e28-ca67-46cd-b760-30e02b3aa83b')).toMatchObject({
      fromId: mtv,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(musician, 'http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9')).toMatchObject({
      fromId: musician,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
