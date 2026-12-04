const {
  nurseryContractorBimGuideConcreteEnergyEducationRoleLinks,
} = require('../../../scripts/lib/nurseryContractorBimGuideConcreteEnergyEducationRoleLinks');

describe('nursery, contractor, BIM, guide, concrete, energy, and education role links', () => {
  const links = nurseryContractorBimGuideConcreteEnergyEducationRoleLinks();
  const nursery = 'de-cleanup2026-baumschulgaertner';
  const contractor = 'http://data.europa.eu/esco/occupation/ba3bacd4-73e9-4861-a9c0-f89f1f28055a';
  const bim = 'http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d';
  const guide = 'http://data.europa.eu/esco/occupation/86e8e172-234d-4e85-b9ae-6a4aecc2c321';
  const concrete = 'de-ausbildung-beton-stahlbetonbauer';
  const plant = 'de-cleanup2026-betriebsfuehrer-energieanlagen';
  const solar = 'http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647';
  const research = 'http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156';
  const wedding = 'http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff';
  const sales = 'http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d';
  const sources = new Set([nursery, contractor, bim, guide, concrete, plant, solar, research]);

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
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(12);
    expect(adjacent).toHaveLength(46);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(nursery, wedding)).toBeUndefined();
    expect(pair(contractor, sales)).toBeUndefined();
    expect(pair(solar, sales)).toBeUndefined();

    expect(pair(nursery, 'de-cleanup2026-foerster')).toMatchObject({
      fromId: nursery,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(contractor, concrete)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(contractor, bim)).toMatchObject({
      fromId: contractor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(bim, 'de-cleanup2026-fassadenplaner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(guide, 'http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(concrete, 'de-ausbildung-wasserbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(plant, solar)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(solar, 'de-cleanup2026-photonikingenieur')).toMatchObject({
      fromId: solar,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(research, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toMatchObject({
      fromId: research,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
