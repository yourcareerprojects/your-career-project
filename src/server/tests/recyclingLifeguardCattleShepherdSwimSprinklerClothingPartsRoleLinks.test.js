const {
  recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks,
} = require('../../../scripts/lib/recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks');

describe('Recycling, lifeguarding, cattle, shepherding, swimming, sprinkler, clothing, and parts role links', () => {
  const links = recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks();
  const recycling = 'de-cleanup2026-recyclingtechniker';
  const lifeguard = 'http://data.europa.eu/esco/occupation/4779055b-f769-4c6d-8e0e-088bb74cfce9';
  const cattle = 'http://data.europa.eu/esco/occupation/701f9161-72e4-4ff3-a9e8-8e6352664ef0';
  const shepherd = 'de-cleanup2026-schaefer';
  const swim = 'http://data.europa.eu/esco/occupation/62975936-0853-4a5d-9f59-bf943aca3cc6';
  const sprinkler = 'http://data.europa.eu/esco/occupation/02ff199e-38b3-45fd-b659-68846cfeeb92';
  const clothing = 'http://data.europa.eu/esco/occupation/f444e8ec-5eed-4777-866e-7127aa06ce4f';
  const parts = 'http://data.europa.eu/esco/occupation/099a901f-91a7-4d26-af2e-f385247dcf20';
  const sources = new Set([recycling, lifeguard, cattle, shepherd, swim, sprinkler, clothing, parts]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 60 role links', () => {
    expect(links).toHaveLength(60);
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
    expect(lateral).toHaveLength(20);
    expect(adjacent).toHaveLength(37);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(recycling, 'de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(recycling, 'http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b')).toMatchObject({
      fromId: recycling,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(recycling, 'de-cleanup2026-kreislaufwirtschaftsmanager')).toBeUndefined();
    expect(pair(lifeguard, swim)).toMatchObject({
      fromId: lifeguard,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(lifeguard, 'de-ausbildung-fachkraft-baederbetriebe')).toBeUndefined();
    expect(pair(cattle, 'http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19')).toMatchObject({
      fromId: cattle,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(cattle, shepherd)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(shepherd, 'http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19')).toMatchObject({
      fromId: shepherd,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(shepherd, 'de-ausbildung-tierwirt')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(shepherd, 'de-ausbildung-textilreiniger')).toBeUndefined();
    expect(pair(swim, 'de-ausbildung-fachkraft-baederbetriebe')).toBeUndefined();
    expect(pair(swim, 'http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052')).toMatchObject({
      fromId: swim,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sprinkler, 'de-cleanup2026-installateur-heizungsbauermeister')).toMatchObject({
      fromId: sprinkler,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sprinkler, 'de-ausbildung-anlagenmechaniker-shk')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clothing, 'de-cleanup2026-produktionsleiter')).toMatchObject({
      fromId: clothing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(clothing, 'de-cleanup2026-textiltechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(parts, 'de-ausbildung-automobilkaufmann')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(parts, 'de-cleanup2026-key-account-manager')).toMatchObject({
      fromId: parts,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(parts, 'de-cleanup2026-warehouse-manager')).toBeUndefined();
  });
});
