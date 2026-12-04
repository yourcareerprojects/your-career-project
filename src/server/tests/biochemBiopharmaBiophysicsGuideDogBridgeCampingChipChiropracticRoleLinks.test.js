const {
  biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks,
} = require('../../../scripts/lib/biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks');

describe('biochemical engineering, biopharma, biophysics, guide dog, bridge, camping, chip, and chiropractic role links', () => {
  const links = biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks();
  const biochem = 'http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1';
  const biopharma = 'de-cleanup2026-biopharmazeutischer-wissenschaftler';
  const biophysics = 'http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7';
  const guideDog = 'http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da';
  const bridge = 'http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7';
  const camping = 'http://data.europa.eu/esco/occupation/6aef7360-8c4a-4e1a-a402-b1e207101dc8';
  const chip = 'http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246';
  const chiro = 'http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7';
  const sources = new Set([biochem, biopharma, biophysics, guideDog, bridge, camping, chip, chiro]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 35 role links', () => {
    expect(links).toHaveLength(35);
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
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(12);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(biochem, 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f')).toMatchObject({
      fromId: biochem,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(biochem, biopharma)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(biophysics, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: biophysics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(biophysics, 'http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1')).toBeUndefined();
    expect(pair(guideDog, 'http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908')).toBeUndefined();
    expect(pair(bridge, 'de-cleanup2026-bauwerkspruefer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(bridge, 'http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb')).toBeUndefined();
    expect(pair(camping, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(camping, 'http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae')).toBeUndefined();
    expect(pair(chip, 'http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chip, 'http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21')).toBeUndefined();
    expect(pair(chip, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toMatchObject({
      fromId: chip,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(chiro, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(chiro, 'http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844')).toBeUndefined();
    expect(pair(chiro, 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5')).toMatchObject({
      fromId: chiro,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
