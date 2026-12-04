const {
  timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks,
} = require('../../../scripts/lib/timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks');

describe('timber, wood, homologation, farrier, hydrology, illustration, and commissioning role links', () => {
  const links = timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks();
  const timber = 'de-cleanup2026-holzbauingenieur';
  const painter = 'http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1';
  const grader = 'http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437';
  const homologation = 'http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4';
  const farrier = 'http://data.europa.eu/esco/occupation/bcffa133-c499-4db4-8e4f-b2d95da3b0fc';
  const hydrology = 'de-cleanup2026-hydrologe';
  const illustrator = 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5';
  const commissioning = 'http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a';
  const commissioningTechnician = 'http://data.europa.eu/esco/occupation/08f5481e-9233-4ef2-9e4b-945224879ce5';
  const sources = new Set([
    timber,
    painter,
    grader,
    homologation,
    farrier,
    hydrology,
    illustrator,
    commissioning,
    commissioningTechnician,
  ]);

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
    expect(advancement).toHaveLength(2);
    expect(lateral).toHaveLength(29);
    expect(adjacent).toHaveLength(16);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(hydrology, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: hydrology,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(illustrator, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toMatchObject({
      fromId: illustrator,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(painter, 'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(grader, 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273')).toMatchObject({
      fromId: grader,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(painter, 'de-ausbildung-maler-und-lackierer')).toBeUndefined();
    expect(pair(illustrator, 'de-cleanup2026-motion-designer')).toBeUndefined();
    expect(pair(homologation, 'de-cleanup2026-qualitaetsingenieur-automobil')).toBeUndefined();
    expect(pair(farrier, 'http://data.europa.eu/esco/occupation/fccecd5d-ad90-41a8-bb89-96d7595abca3')).toBeUndefined();
    expect(pair(commissioning, 'http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3')).toBeUndefined();
    expect(pair(commissioningTechnician, commissioning)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(commissioningTechnician, 'de-cleanup2026-instandhaltungstechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(commissioningTechnician, 'de-cleanup2026-automatisierungstechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(commissioningTechnician, 'de-cleanup2026-technischer-vertriebsmitarbeiter')).toMatchObject({
      fromId: commissioningTechnician,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(commissioningTechnician, 'de-cleanup2026-sps-programmierer')).toMatchObject({
      fromId: commissioningTechnician,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(commissioningTechnician, 'de-cleanup2026-fachkraft-arbeitssicherheit')).toMatchObject({
      fromId: commissioningTechnician,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
