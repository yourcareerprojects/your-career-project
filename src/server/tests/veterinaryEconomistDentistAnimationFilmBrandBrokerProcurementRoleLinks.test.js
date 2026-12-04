const {
  veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks,
} = require('../../../scripts/lib/veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks');

describe('Veterinary, economics, dentistry, animation, film, brand, brokerage, and procurement role links', () => {
  const links = veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks();
  const vet = 'http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029';
  const econ = 'http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb';
  const dent = 'http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba';
  const anim = 'http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268';
  const assistant = 'http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a';
  const brand = 'http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c';
  const broker = 'de-cleanup2026-broker';
  const buyer = 'http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01';
  const sources = new Set([vet, econ, dent, anim, assistant, brand, broker, buyer]);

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
    expect(lateral).toHaveLength(24);
    expect(adjacent).toHaveLength(23);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(vet, 'http://data.europa.eu/esco/occupation/557f9ccc-4e46-4bb2-8d20-272cd978b152')).toMatchObject({
      fromId: vet,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(vet, 'de-cleanup2026-lebensmittelkontrolleur')).toBeUndefined();
    expect(pair(vet, 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6')).toBeUndefined();
    expect(pair(dent, 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(econ, 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923')).toMatchObject({
      fromId: econ,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(anim, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toMatchObject({
      fromId: anim,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(anim, 'http://data.europa.eu/esco/occupation/30b25ee4-da97-4167-8592-460217f6bdcc')).toBeUndefined();
    expect(pair(assistant, 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93')).toBeUndefined();
    expect(pair(assistant, 'http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb')).toMatchObject({
      fromId: assistant,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(brand, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(broker, 'de-cleanup2026-fondsmanager')).toMatchObject({
      fromId: broker,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(broker, 'http://data.europa.eu/esco/occupation/3b6d4443-4518-4fb3-ae44-188a958e328d')).toBeUndefined();
    expect(pair(buyer, 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(buyer, 'http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49')).toBeUndefined();
    expect(pair(vet, 'http://data.europa.eu/esco/occupation/4ce42c3c-8a46-40b6-9274-1f5cee3c5cba')).toBeUndefined();
    expect(pair(assistant, 'http://data.europa.eu/esco/occupation/4f2f2539-3e38-4393-9dac-a9a48af7cd32')).toBeUndefined();
  });
});
