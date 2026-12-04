const {
  paperParquetPatentPlantPhysicsUpholsteryRoleLinks,
} = require('../../../scripts/lib/paperParquetPatentPlantPhysicsUpholsteryRoleLinks');

describe('Paper, parquet, patent, plant, physics, and upholstery role links', () => {
  const links = paperParquetPatentPlantPhysicsUpholsteryRoleLinks();
  const paper = 'de-ausbildung-papiertechnologe';
  const parkett = 'de-ausbildung-parkettleger';
  const patent = 'de-ausbildung-patentanwaltsfachangestellter';
  const plant = 'de-ausbildung-pflanzentechnologe';
  const physics = 'de-ausbildung-physiklaborant';
  const sewer = 'de-ausbildung-polster-und-dekorationsnaeher';
  const upholster = 'de-ausbildung-polsterer';
  const sources = new Set([paper, parkett, patent, plant, physics, sewer, upholster]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 47 role links', () => {
    expect(links).toHaveLength(47);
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
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(24);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(paper, 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f')).toMatchObject({
      fromId: paper,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(paper, 'de-cleanup2026-technischer-vertriebsmitarbeiter')).toBeUndefined();
    expect(pair(parkett, 'de-ausbildung-bodenleger')).toBeUndefined();
    expect(pair(parkett, 'de-cleanup2026-holztechniker')).toMatchObject({
      fromId: parkett,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(patent, 'http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d')).toBeUndefined();
    expect(pair(patent, 'de-cleanup2026-patentreferent')).toMatchObject({
      fromId: patent,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(plant, 'de-ausbildung-landwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(plant, 'http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8')).toBeUndefined();
    expect(pair(physics, 'de-ausbildung-mikrotechnologe')).toBeUndefined();
    expect(pair(physics, 'http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21')).toMatchObject({
      fromId: physics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sewer, upholster)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
