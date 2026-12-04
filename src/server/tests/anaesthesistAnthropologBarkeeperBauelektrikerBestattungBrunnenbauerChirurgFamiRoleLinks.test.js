const {
  anaesthesistAnthropologBarkeeperBauelektrikerBestattungBrunnenbauerChirurgFamiRoleLinks,
} = require('../../../scripts/lib/anaesthesistAnthropologBarkeeperBauelektrikerBestattungBrunnenbauerChirurgFamiRoleLinks');

describe('anaesthesia, anthropology, bar, electrical, funeral, well, surgery, and media role links', () => {
  const links = anaesthesistAnthropologBarkeeperBauelektrikerBestattungBrunnenbauerChirurgFamiRoleLinks();
  const anaesthetist = 'de-cleanup2026-anaesthesist';
  const surgeon = 'de-cleanup2026-chirurg';
  const anthropologist = 'http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6';
  const bartender = 'http://data.europa.eu/esco/occupation/2f5e38a0-6578-4665-bdbd-e2ab505be140';
  const electrician = 'http://data.europa.eu/esco/occupation/269c47e7-9017-4aa6-bce8-49e89a696a64';
  const funeral = 'de-ausbildung-bestattungsfachkraft';
  const well = 'de-ausbildung-brunnenbauer';
  const media = 'de-ausbildung-fachkraft-medien-informationsdienste';
  const sources = new Set([anaesthetist, surgeon, anthropologist, bartender, electrician, funeral, well, media]);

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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(38);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(anaesthetist, 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094')).toBeUndefined();
    expect(pair(anaesthetist, 'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779')).toBeUndefined();
    expect(pair(surgeon, 'de-cleanup2026-gynaekologe')).toBeUndefined();
    expect(pair(surgeon, 'de-cleanup2026-hno-arzt')).toBeUndefined();
    expect(pair(surgeon, 'de-cleanup2026-augenarzt')).toBeUndefined();
    expect(pair(surgeon, 'de-cleanup2026-neurolog')).toBeUndefined();
    expect(pair(surgeon, 'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779')).toBeUndefined();

    expect(pair(anaesthetist, 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa')).toMatchObject({
      fromId: anaesthetist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(surgeon, 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(anthropologist, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: anthropologist,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(bartender, 'de-cleanup2026-food-beverage-manager')).toMatchObject({
      fromId: bartender,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(media, 'http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
