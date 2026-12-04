const { woodBuildingProtectionRoleLinks } = require('../../../scripts/lib/woodBuildingProtectionRoleLinks');

describe('Wood and building protection role links', () => {
  const links = woodBuildingProtectionRoleLinks();
  const local = 'de-ausbildung-holz-bautenschuetzer';
  const fach = 'de-ausbildung-fachkraft-holz-bautenschutz';
  const parquet = 'de-ausbildung-parkettleger';
  const heritage = 'de-cleanup2026-denkmalpfleger';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 3 role links', () => {
    expect(links).toHaveLength(3);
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
    expect(lateral).toHaveLength(1);
    expect(adjacent).toHaveLength(1);
    expect(advancement).toHaveLength(1);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);
    expect(adjacent.every((link) => link.directed === true && link.fromId === local)).toBe(true);
    expect(advancement.every((link) => link.directed === true && link.fromId === fach && link.toId === local)).toBe(true);

    expect(pair(fach, local)).toMatchObject({
      fromId: fach,
      toId: local,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(local, parquet)).toMatchObject({
      fromId: local,
      toId: parquet,
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(local, heritage)).toMatchObject({
      fromId: local,
      toId: heritage,
      relationType: 'adjacent',
      directed: true,
    });

    const absent = [
      'de-ausbildung-zimmerer',
      'de-ausbildung-maler-und-lackierer',
      'de-ausbildung-bauwerksabdichter',
      'de-cleanup2026-holzbau-meister',
      'de-cleanup2026-holzbautechniker',
      'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528',
      'de-ausbildung-bodenleger',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });
});
