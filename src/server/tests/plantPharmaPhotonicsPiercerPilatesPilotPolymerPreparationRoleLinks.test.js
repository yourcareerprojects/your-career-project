const {
  plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks,
} = require('../../../scripts/lib/plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks');

describe('plant protection, pharmaceutical engineering, photonics, piercing, pilates, air-force, polymer, and preparation role links', () => {
  const links = plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks();
  const plant = 'de-cleanup2026-pflanzenschutzberater';
  const pharma = 'http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085';
  const photonics = 'de-cleanup2026-photonikingenieur';
  const piercer = 'de-cleanup2026-piercer';
  const pilates = 'http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824';
  const pilot = 'http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802';
  const polymer = 'de-cleanup2026-polymerchemiker';
  const preparation = 'de-cleanup2026-praeparationstechnischer-assistent';
  const sources = new Set([plant, pharma, photonics, piercer, pilates, pilot, polymer, preparation]);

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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(21);
    expect(adjacent).toHaveLength(35);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(pilot, 'http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b')).toMatchObject({
      fromId: pilot,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(polymer, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: polymer,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(pharma, 'http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9')).toMatchObject({
      fromId: pharma,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(plant, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toBeUndefined();
    expect(pair(plant, 'http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });

    expect(pair(photonics, 'http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49')).toBeUndefined();
    expect(pair(piercer, 'de-cleanup2026-taetowierer')).toBeUndefined();
    expect(pair(pilates, 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7')).toBeUndefined();
    expect(pair(pilot, 'http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497')).toBeUndefined();
    expect(pair(pilot, 'http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02')).toBeUndefined();
    expect(pair(polymer, 'de-cleanup2026-chemiker')).toBeUndefined();
    expect(pair(preparation, 'http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143')).toBeUndefined();
  });
});
