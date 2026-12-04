const {
  sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks,
} = require('../../../scripts/lib/sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks');

describe('munitions, statistics, deputy executive, construction diving, vehicle testing, garment sewing, animal shelter, and animal training role links', () => {
  const links = sprengstoffStatistikStellvertretungTaucherTestfahrerModeschneiderTierheimTiertrainerRoleLinks();
  const explosives = 'http://data.europa.eu/esco/occupation/fdc8adfb-1807-4146-98ae-3a26fbe19996';
  const statistician = 'http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955';
  const deputy = 'http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3';
  const diver = 'http://data.europa.eu/esco/occupation/5a596834-bc8f-4273-8d09-006957b60347';
  const driver = 'http://data.europa.eu/esco/occupation/295dbed9-0330-42af-8650-f9296c6eb195';
  const tailor = 'de-ausbildung-textil-und-modeschneider';
  const shelter = 'de-cleanup2026-tierheimleiter';
  const trainer = 'http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908';
  const sources = new Set([explosives, statistician, deputy, diver, driver, tailor, shelter, trainer]);
  const chief = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';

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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(5);
    expect(adjacent).toHaveLength(34);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(explosives, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(explosives, 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab')).toBeUndefined();
    expect(pair(statistician, 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2')).toBeUndefined();
    expect(pair(deputy, chief)).toBeUndefined();
    expect(pair(diver, 'de-ausbildung-wasserbauer')).toBeUndefined();
    expect(pair(diver, 'http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b')).toBeUndefined();
    expect(pair(driver, 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234')).toBeUndefined();
    expect(pair(driver, 'de-cleanup2026-kfz-sachverstaendiger')).toBeUndefined();
    expect(pair(tailor, 'http://data.europa.eu/esco/occupation/2bf5169b-2c89-451a-9274-e2b4bc1f9487')).toBeUndefined();
    expect(pair(shelter, chief)).toBeUndefined();
    expect(pair(shelter, 'de-ausbildung-tierpfleger')).toBeUndefined();

    expect(pair(explosives, 'http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6')).toMatchObject({
      fromId: explosives,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(explosives, 'http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e')).toMatchObject({
      fromId: explosives,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(statistician, 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30')).toMatchObject({
      fromId: statistician,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(deputy, 'http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2')).toMatchObject({
      fromId: deputy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(diver, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: diver,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(diver, 'de-ausbildung-spezialtiefbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(diver, 'de-cleanup2026-servicetechniker-windenergieanlagen')).toMatchObject({
      fromId: diver,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(driver, 'de-cleanup2026-fahrzeugentwickler')).toMatchObject({
      fromId: driver,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(driver, 'de-ausbildung-kraftfahrzeugmechatroniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tailor, 'de-ausbildung-massschneider')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(shelter, 'http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029')).toMatchObject({
      fromId: shelter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(trainer, shelter)).toMatchObject({
      fromId: trainer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(trainer, 'de-ausbildung-tierpfleger')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
