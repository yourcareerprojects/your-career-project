const {
  aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks,
} = require('../../../scripts/lib/aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks');

describe('After-sales, fiber, tourism, underwriting, compensation, pricing, VFX, and wellness role links', () => {
  const links = aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks();
  const aftersales = 'http://data.europa.eu/esco/occupation/98e58946-3227-4f6c-a5d1-5892fe76883d';
  const fiber = 'de-cleanup2026-breitband-glasfasernetztechniker';
  const tourism = 'de-cleanup2026-tourismusentwickler';
  const underwriter = 'http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8';
  const compensation = 'http://data.europa.eu/esco/occupation/1fce1be0-bf52-449b-9a2b-3f2cc710290a';
  const pricing = 'de-cleanup2026-versicherungspricing-analyst';
  const vfx = 'de-cleanup2026-vfx-artist';
  const wellness = 'de-cleanup2026-wellness-therapeut';
  const sources = new Set([aftersales, fiber, tourism, underwriter, compensation, pricing, vfx, wellness]);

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
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(11);
    expect(adjacent).toHaveLength(16);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(tourism, 'http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff')).toMatchObject({
      fromId: tourism,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(pricing, 'de-cleanup2026-versicherungsmathematiker')).toMatchObject({
      fromId: pricing,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(aftersales, 'de-cleanup2026-qualitaetsingenieur-automobil')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(fiber, 'de-cleanup2026-netzwerkingenieur')).toMatchObject({
      fromId: fiber,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(underwriter, 'http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a')).toMatchObject({
      fromId: underwriter,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(compensation, 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f')).toMatchObject({
      fromId: compensation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(vfx, 'de-cleanup2026-motion-designer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(wellness, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      fromId: wellness,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(aftersales, 'http://data.europa.eu/esco/occupation/1663e9d9-857b-4efa-9ab6-886c7fc763f6')).toBeUndefined();
    expect(pair(fiber, 'de-cleanup2026-telekommunikationstechniker')).toBeUndefined();
    expect(pair(tourism, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toBeUndefined();
    expect(pair(underwriter, 'http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff')).toBeUndefined();
    expect(pair(compensation, 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb')).toBeUndefined();
    expect(pair(pricing, 'http://data.europa.eu/esco/occupation/73856e9e-eca2-44c2-bb3c-aaedf4b25979')).toBeUndefined();
    expect(pair(vfx, 'http://data.europa.eu/esco/occupation/00030d09-2b3a-4efd-87cc-c4ea39d27c34')).toBeUndefined();
    expect(pair(vfx, 'http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a')).toBeUndefined();
    expect(pair(wellness, 'http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994')).toBeUndefined();
    expect(pair(wellness, 'http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f')).toBeUndefined();
  });
});
