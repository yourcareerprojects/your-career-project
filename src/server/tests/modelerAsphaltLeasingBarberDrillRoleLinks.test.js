const {
  modelerAsphaltLeasingBarberDrillRoleLinks,
} = require('../../../scripts/lib/modelerAsphaltLeasingBarberDrillRoleLinks');

describe('Modeler, asphalt, leasing, barber, machinery, beauty, and drill role links', () => {
  const links = modelerAsphaltLeasingBarberDrillRoleLinks();
  const model = 'http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a';
  const arch = 'de-cleanup2026-architekturmodellbauer';
  const asphalt = 'http://data.europa.eu/esco/occupation/00634fc4-802a-461b-8af0-499273756f99';
  const lease = 'http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d';
  const barber = 'de-cleanup2026-barber';
  const machine = 'de-cleanup2026-baumaschinen-mechatroniker';
  const beauty = 'de-cleanup2026-beauty-berater';
  const drill = 'http://data.europa.eu/esco/occupation/364e61ab-1631-4fe1-a170-e88797aad6f9';
  const sources = new Set([model, arch, asphalt, lease, barber, machine, beauty, drill]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 57 role links', () => {
    expect(links).toHaveLength(57);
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
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(40);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(model, 'http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(model, 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775')).toMatchObject({
      fromId: model,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(model, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toBeUndefined();
    expect(pair(arch, 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d')).toMatchObject({
      fromId: arch,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(arch, 'de-ausbildung-technischer-modellbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(asphalt, 'http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a')).toMatchObject({
      fromId: asphalt,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(asphalt, 'de-ausbildung-baustoffpruefer')).toBeUndefined();
    expect(pair(lease, 'de-cleanup2026-fuhrpark-flottenmanager')).toMatchObject({
      fromId: lease,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(lease, 'de-ausbildung-automobilkaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(barber, 'http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2')).toMatchObject({
      fromId: barber,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(barber, 'de-ausbildung-friseur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(machine, 'de-ausbildung-baugeraetefuehrer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(machine, 'de-cleanup2026-servicetechniker-windenergieanlagen')).toMatchObject({
      fromId: machine,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(machine, 'http://data.europa.eu/esco/occupation/b0480558-269d-4903-9bc7-f390cd6a6964')).toBeUndefined();
    expect(pair(beauty, 'http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457')).toMatchObject({
      fromId: beauty,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(beauty, 'de-ausbildung-kosmetiker')).toMatchObject({
      fromId: beauty,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drill, 'http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6')).toMatchObject({
      fromId: drill,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(drill, 'de-ausbildung-brunnenbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(drill, 'de-ausbildung-bergbautechnologe')).toBeUndefined();
  });
});
