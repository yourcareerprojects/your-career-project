const {
  bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks,
} = require('../../../scripts/lib/bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks');

describe('BIM, choreographer, clinical, commercial, roofer, destination, and drugstore role links', () => {
  const links = bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks();
  const bim = 'de-cleanup2026-bim-manager';
  const choreographer = 'http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e';
  const research = 'de-cleanup2026-clinical-research-manager';
  const trial = 'de-cleanup2026-clinical-trial-manager';
  const commercial = 'http://data.europa.eu/esco/occupation/2d3d7188-47ab-49b9-9045-e452d9db06f1';
  const roofer = 'http://data.europa.eu/esco/occupation/66dc9349-6ca3-4ce4-9865-40686234d752';
  const destination = 'http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff';
  const drugstore = 'http://data.europa.eu/esco/occupation/d871af8b-f6d7-4377-b609-d422afe3b5de';
  const regulatory = 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f';
  const sources = new Set([bim, choreographer, research, trial, commercial, roofer, destination, drugstore]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 21 role links', () => {
    expect(links).toHaveLength(21);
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
    expect(lateral).toHaveLength(10);
    expect(adjacent).toHaveLength(11);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(bim, 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b')).toMatchObject({
      fromId: bim,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(choreographer, 'http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(research, trial)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(research, regulatory)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(trial, regulatory)).toMatchObject({
      fromId: trial,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(trial, 'de-cleanup2026-pharmakovigilanz-spezialist')).toMatchObject({
      fromId: trial,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(commercial, 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321')).toMatchObject({
      fromId: commercial,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(roofer, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: roofer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(destination, 'de-cleanup2026-nachhaltigkeitsmanager-tourismus')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(drugstore, 'http://data.europa.eu/esco/occupation/3a4c4e33-ee34-4abe-ba5c-26f9037d292f')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(trial, 'de-cleanup2026-clinical-research-associate')).toBeUndefined();
    expect(pair(commercial, 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c')).toBeUndefined();
    expect(pair(destination, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toBeUndefined();
    expect(pair(destination, 'de-cleanup2026-tourismusentwickler')).toBeUndefined();
    expect(pair(choreographer, 'http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68')).toBeUndefined();
  });
});
