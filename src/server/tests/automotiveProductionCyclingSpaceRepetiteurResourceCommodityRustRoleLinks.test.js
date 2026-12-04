const {
  automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks,
} = require('../../../scripts/lib/automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks');

describe('automotive production, cycling planning, space systems, répétiteur, resource management, commodity trading, and corrosion protection role links', () => {
  const links = automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks();
  const automotive = 'de-cleanup2026-produktionsmechaniker-automobil';
  const cycling = 'de-cleanup2026-radverkehrsplaner';
  const space = 'de-cleanup2026-raumfahrtsystemingenieur';
  const repetiteur = 'http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0';
  const economy = 'http://data.europa.eu/esco/occupation/9f12704c-5e6c-47b0-a866-3b92663e6a4b';
  const sustainability = 'de-cleanup2026-ressourcenmanager';
  const commodity = 'http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3';
  const rust = 'http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268';
  const sources = new Set([automotive, cycling, space, repetiteur, economy, sustainability, commodity, rust]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 63 role links', () => {
    expect(links).toHaveLength(63);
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
    expect(advancement).toHaveLength(6);
    expect(lateral).toHaveLength(27);
    expect(adjacent).toHaveLength(30);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(automotive, 'de-cleanup2026-industriemeister')).toMatchObject({
      fromId: automotive,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(rust, 'de-cleanup2026-industriemeister')).toMatchObject({
      fromId: rust,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(cycling, 'de-cleanup2026-mobilitaetsmanager')).toMatchObject({
      fromId: cycling,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(repetiteur, 'http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96')).toMatchObject({
      fromId: repetiteur,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(sustainability, 'de-cleanup2026-kreislaufwirtschaftsmanager')).toMatchObject({
      fromId: sustainability,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(commodity, 'de-cleanup2026-fondsmanager')).toMatchObject({
      fromId: commodity,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(economy, 'http://data.europa.eu/esco/occupation/5ccb2c34-e860-43a5-9869-342487518115')).toMatchObject({
      fromId: economy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sustainability, 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce')).toBeUndefined();
    expect(pair(sustainability, 'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74')).toMatchObject({
      fromId: sustainability,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(space, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toBeUndefined();
    expect(pair(economy, 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed')).toBeUndefined();
    expect(pair(economy, 'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74')).toBeUndefined();
    expect(pair(space, 'de-cleanup2026-luft-und-raumfahrtingenieur')).toBeUndefined();
    expect(pair(commodity, 'http://data.europa.eu/esco/occupation/3b6d4443-4518-4fb3-ae44-188a958e328d')).toBeUndefined();
    expect(pair(commodity, 'http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4')).toBeUndefined();
    expect(pair(rust, 'de-ausbildung-maler-und-lackierer')).toBeUndefined();
  });
});
