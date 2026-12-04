const {
  climateTrialProofreaderCostCultureFoodRoleLinks,
} = require('../../../scripts/lib/climateTrialProofreaderCostCultureFoodRoleLinks');

describe('Climate, trial, proofreading, cost, culture, and food role links', () => {
  const links = climateTrialProofreaderCostCultureFoodRoleLinks();
  const climate = 'de-cleanup2026-klimaschutzbeauftragter';
  const trial = 'http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7';
  const proofreader = 'http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780';
  const cost = 'http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84';
  const programme = 'http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54';
  const affairs = 'http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699';
  const inspector = 'de-cleanup2026-lebensmittelkontrolleur';
  const grader = 'http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c';
  const sources = new Set([climate, trial, proofreader, cost, programme, affairs, inspector, grader]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 45 role links', () => {
    expect(links).toHaveLength(45);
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
    expect(advancement).toHaveLength(4);
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(18);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(climate, 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce')).toMatchObject({
      fromId: climate,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(trial, 'de-cleanup2026-clinical-trial-manager')).toMatchObject({
      fromId: trial,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(proofreader, 'http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e')).toMatchObject({
      fromId: proofreader,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(cost, 'http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b')).toMatchObject({
      fromId: cost,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(inspector, grader)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(cost, 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85')).toMatchObject({
      fromId: cost,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(climate, 'de-cleanup2026-klimaschutzmanager')).toBeUndefined();
    expect(pair(trial, 'de-cleanup2026-clinical-research-associate')).toBeUndefined();
    expect(pair(proofreader, 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26')).toBeUndefined();
    expect(pair(cost, 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f')).toBeUndefined();
    expect(pair(programme, affairs)).toBeUndefined();
    expect(pair(programme, 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c')).toBeUndefined();
    expect(pair(affairs, 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c')).toBeUndefined();
    expect(pair(inspector, 'http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd')).toBeUndefined();
    expect(pair(grader, 'de-cleanup2026-qualitaetsmanager-lebensmittel')).toBeUndefined();
  });
});
