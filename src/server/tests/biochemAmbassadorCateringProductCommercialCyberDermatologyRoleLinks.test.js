const {
  biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks,
} = require('../../../scripts/lib/biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks');

describe('biochemistry, ambassador, catering, product, commercial, cyber, and dermatology role links', () => {
  const links = biochemAmbassadorCateringProductCommercialCyberDermatologyRoleLinks();
  const biochemist = 'http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1';
  const ambassador = 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353';
  const catering = 'de-cleanup2026-cateringmanager';
  const product = 'http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95';
  const research = 'de-cleanup2026-clinical-research-manager';
  const commercial = 'http://data.europa.eu/esco/occupation/2d3d7188-47ab-49b9-9045-e452d9db06f1';
  const cyber = 'http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f';
  const dermatologist = 'de-cleanup2026-dermatolog';
  const sources = new Set([biochemist, ambassador, catering, product, research, commercial, cyber, dermatologist]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 29 role links', () => {
    expect(links).toHaveLength(29);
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
    expect(lateral).toHaveLength(5);
    expect(adjacent).toHaveLength(24);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(biochemist, 'de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter')).toBeUndefined();
    expect(pair(dermatologist, 'de-cleanup2026-permanent-make-up-artist')).toBeUndefined();
    expect(pair(research, product)).toBeUndefined();
    expect(pair(commercial, 'de-cleanup2026-treasury-manager')).toBeUndefined();
    expect(pair(cyber, 'http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a')).toBeUndefined();

    expect(pair(biochemist, research)).toMatchObject({
      fromId: biochemist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(product, commercial)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(catering, 'http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff')).toMatchObject({
      fromId: catering,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cyber, 'http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(dermatologist, 'http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421')).toMatchObject({
      fromId: dermatologist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ambassador, 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter')).toMatchObject({
      fromId: ambassador,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
