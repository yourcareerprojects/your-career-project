const {
  ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks,
} = require('../../../scripts/lib/ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks');

describe('Testing, restoration, rental, window, finance, fishery, vegetable, and facade role links', () => {
  const links = ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks();
  const ndt = 'http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb';
  const restore = 'http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5';
  const rent = 'http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5';
  const windowMaker = 'http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50';
  const ops = 'http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a';
  const fish = 'http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864';
  const veg = 'de-cleanup2026-gemuesebauer';
  const glass = 'de-cleanup2026-glas-und-fassadenreiniger';
  const sources = new Set([ndt, restore, rent, windowMaker, ops, fish, veg, glass]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 50 role links', () => {
    expect(links).toHaveLength(50);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(34);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(ndt, 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273')).toMatchObject({
      fromId: ndt,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ndt, 'de-ausbildung-werkstoffpruefer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(ndt, 'http://data.europa.eu/esco/occupation/fdb16700-109e-4d02-949e-3213f278df93')).toBeUndefined();
    expect(pair(restore, 'de-cleanup2026-kfz-sachverstaendiger')).toMatchObject({
      fromId: restore,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(restore, 'de-ausbildung-karosserie-fahrzeugbaumechaniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(restore, 'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528')).toBeUndefined();
    expect(pair(rent, 'de-cleanup2026-fuhrpark-flottenmanager')).toMatchObject({
      fromId: rent,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(rent, 'de-ausbildung-automobilkaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(rent, 'http://data.europa.eu/esco/occupation/38395ab3-766c-4c6c-8d96-430eff19ec8d')).toBeUndefined();
    expect(pair(windowMaker, 'de-cleanup2026-holztechniker')).toMatchObject({
      fromId: windowMaker,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(windowMaker, 'de-ausbildung-tischler')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(windowMaker, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(ops, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: ops,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ops, 'de-ausbildung-bankkaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(ops, 'http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7')).toBeUndefined();
    expect(pair(fish, 'de-ausbildung-fischwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fish, 'http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b')).toMatchObject({
      fromId: fish,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(fish, 'http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217')).toBeUndefined();
    expect(pair(veg, 'de-ausbildung-landwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(veg, 'de-cleanup2026-obstbaugaertner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(veg, 'http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8')).toBeUndefined();
    expect(pair(glass, 'de-cleanup2026-objektleiter-gebaeudereinigung')).toMatchObject({
      fromId: glass,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(glass, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: glass,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(glass, 'de-ausbildung-gebaeudereiniger')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(glass, 'http://data.europa.eu/esco/occupation/ac7c07d1-bc11-4f19-bca5-e468e9b1a53c')).toBeUndefined();
  });
});
