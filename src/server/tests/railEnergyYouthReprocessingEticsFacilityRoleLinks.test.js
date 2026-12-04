const {
  railEnergyYouthReprocessingEticsFacilityRoleLinks,
} = require('../../../scripts/lib/railEnergyYouthReprocessingEticsFacilityRoleLinks');

describe('railway, energy, youth, reprocessing, facade, and facility role links', () => {
  const links = railEnergyYouthReprocessingEticsFacilityRoleLinks();
  const rail = 'http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9';
  const trader = 'http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4';
  const informatics = 'de-cleanup2026-energieinformatiker';
  const infrastructure = 'de-cleanup2026-energieinfrastruktur-ingenieur';
  const youth = 'http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5';
  const reprocessing = 'http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463';
  const insulation = 'de-cleanup2026-fachkraft-wdvs';
  const facility = 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43';
  const sources = new Set([rail, trader, informatics, infrastructure, youth, reprocessing, insulation, facility]);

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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(25);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(youth, 'http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef')).toMatchObject({
      fromId: youth,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(insulation, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: insulation,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(facility, 'de-cleanup2026-leiter-facility-management')).toMatchObject({
      fromId: facility,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(trader, 'de-cleanup2026-key-account-manager')).toMatchObject({
      fromId: trader,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(informatics, trader)).toMatchObject({
      fromId: informatics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(facility, 'de-cleanup2026-immobilienverwalter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(facility, 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1')).toMatchObject({
      fromId: facility,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(rail, 'de-cleanup2026-bahnverkehrsplaner')).toBeUndefined();
    expect(pair(trader, 'http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3')).toBeUndefined();
    expect(pair(youth, 'de-cleanup2026-schulsozialarbeiter')).toBeUndefined();
    expect(pair(reprocessing, 'de-cleanup2026-medizintechniker')).toBeUndefined();
    expect(pair(insulation, 'de-ausbildung-maler-und-lackierer')).toBeUndefined();
    expect(pair('de-cleanup2026-facility-manager', 'de-cleanup2026-leiter-facility-management')).toBeUndefined();
  });
});
