const {
  prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks,
} = require('../../../scripts/lib/prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks');

describe('prison, clinical informatics, culture, lab, housing, employment, equine, and post role links', () => {
  const links = prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks();
  const prison = 'http://data.europa.eu/esco/occupation/6db9eeae-aef5-4f56-913d-4650e4c720c6';
  const clinical = 'http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5';
  const culture = 'http://data.europa.eu/esco/occupation/6066ed14-ace3-4352-b656-2b621fd7bc88';
  const lab = 'http://data.europa.eu/esco/occupation/f4de7e28-ca67-46cd-b760-30e02b3aa83b';
  const housing = 'http://data.europa.eu/esco/occupation/5cff1eee-9027-4064-8a26-35b1877e4eb3';
  const employment = 'http://data.europa.eu/esco/occupation/070e94a8-a933-4557-9b95-fefe7f4f1763';
  const equine = 'http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a';
  const post = 'http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e';
  const sources = new Set([prison, clinical, culture, lab, housing, employment, equine, post]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 20 role links', () => {
    expect(links).toHaveLength(20);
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
    expect(adjacent).toHaveLength(10);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(prison, 'http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(clinical, 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f')).toMatchObject({
      fromId: clinical,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(culture, 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c')).toBeUndefined();
    expect(pair(lab, 'de-cleanup2026-qualitaetsmanager')).toMatchObject({
      fromId: lab,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(housing, 'de-cleanup2026-facility-manager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(employment, 'http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb')).toBeUndefined();
    expect(pair(equine, 'http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19')).toMatchObject({
      fromId: equine,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(post, 'http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
