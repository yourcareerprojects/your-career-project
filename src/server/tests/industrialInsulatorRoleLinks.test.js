const { industrialInsulatorRoleLinks } = require('../../../scripts/lib/industrialInsulatorRoleLinks');

describe('Industrial insulator role links', () => {
  const links = industrialInsulatorRoleLinks();
  const local = 'de-ausbildung-industrie-isolierer';
  const trade = 'de-ausbildung-waerme-kaelte-schallschutzisolierer';
  const worker = 'de-ausbildung-isolierfacharbeiter';
  const vessel = 'de-ausbildung-behaelter-apparatebauer';
  const plant = 'de-ausbildung-anlagenmechaniker';
  const master = 'http://data.europa.eu/esco/occupation/0181835d-dd00-49e2-9fc4-e1382a65957f';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 5 role links', () => {
    expect(links).toHaveLength(5);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (link.fromId === local || link.toId === local)
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    const advancement = links.filter((link) => link.relationType === 'advancement');
    expect(lateral).toHaveLength(3);
    expect(adjacent).toHaveLength(1);
    expect(advancement).toHaveLength(1);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);
    expect(adjacent.every((link) => link.directed === true && link.fromId === local)).toBe(true);
    expect(advancement.every((link) => link.directed === true && link.fromId === local)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);

    expect(pair(local, trade)).toMatchObject({ relationType: 'lateral', directed: false });
    expect(pair(local, worker)).toMatchObject({ relationType: 'lateral', directed: false });
    expect(pair(local, vessel)).toMatchObject({
      fromId: vessel,
      toId: local,
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, plant)).toMatchObject({
      fromId: local,
      toId: plant,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(local, master)).toMatchObject({
      fromId: local,
      toId: master,
      relationType: 'advancement',
      directed: true,
    });

    const absent = [
      'de-ausbildung-dachdecker',
      'de-ausbildung-stuckateur',
      'de-ausbildung-trockenbaumonteur',
      'de-ausbildung-anlagenmechaniker-shk',
      'de-cleanup2026-fachkraft-wdvs',
      'de-ausbildung-mechatroniker-kaeltetechnik',
      'de-ausbildung-klempner',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });
});
