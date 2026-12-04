const {
  maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks,
} = require('../../../scripts/lib/maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks');

describe('Predictive maintenance, pricing, producer, examiner, teacher, recycling, editorial, and labour-policy role links', () => {
  const links = maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks();
  const maintenance = 'de-cleanup2026-predictive-maintenance-spezialist';
  const pricing = 'http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1';
  const producer = 'http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb';
  const examiner = 'de-cleanup2026-pruefer-ausbildung';
  const teacher = 'de-cleanup2026-realschullehrer';
  const recycling = 'http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd';
  const editorial = 'http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab';
  const labour = 'http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb';
  const sources = new Set([maintenance, pricing, producer, examiner, teacher, recycling, editorial, labour]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 40 role links', () => {
    expect(links).toHaveLength(40);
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
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(21);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(maintenance, 'de-cleanup2026-industrie-40-spezialist')).toMatchObject({
      fromId: maintenance,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pricing, 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(producer, 'de-cleanup2026-kuenstleragent')).toMatchObject({
      fromId: producer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(examiner, 'de-cleanup2026-berufsausbilder')).toMatchObject({
      fromId: examiner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(examiner, 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a')).toMatchObject({
      fromId: examiner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(teacher, 'de-cleanup2026-schulsozialarbeiter')).toMatchObject({
      fromId: teacher,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(recycling, 'de-ausbildung-industriemechaniker')).toMatchObject({
      fromId: recycling,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(editorial, 'de-cleanup2026-social-media-manager')).toMatchObject({
      fromId: editorial,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(labour, 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a')).toMatchObject({
      fromId: labour,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a')).toBeUndefined();
    expect(pair(recycling, 'de-ausbildung-berufskraftfahrer')).toBeUndefined();
    expect(pair(teacher, 'de-cleanup2026-gymnasiallehrer')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a')).toBeUndefined();
  });
});
