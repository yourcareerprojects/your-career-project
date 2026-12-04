const {
  fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks,
} = require('../../../scripts/lib/fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks');

describe('Fundraising, teaching, healthcare IT, concierge, mortgage, influencer, investment, and AI product role links', () => {
  const links = fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks();
  const fundraising = 'http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5';
  const teacher = 'de-cleanup2026-gymnasiallehrer';
  const healthIt = 'http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3';
  const concierge = 'http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6';
  const mortgage = 'http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5';
  const influencer = 'de-cleanup2026-influencer-marketing-manager';
  const analyst = 'http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036';
  const aiProduct = 'de-cleanup2026-ki-produktmanager';
  const sources = new Set([fundraising, teacher, healthIt, concierge, mortgage, influencer, analyst, aiProduct]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 46 role links', () => {
    expect(links).toHaveLength(46);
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
    expect(lateral).toHaveLength(23);
    expect(adjacent).toHaveLength(21);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(influencer, 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321')).toMatchObject({
      fromId: influencer,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(aiProduct, 'http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95')).toMatchObject({
      fromId: aiProduct,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(teacher, 'de-cleanup2026-realschullehrer')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923')).toBeUndefined();
    expect(pair(teacher, 'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac')).toBeUndefined();
    expect(pair(fundraising, 'http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82')).toBeUndefined();
    expect(pair(mortgage, 'de-cleanup2026-immobilienfinanzierungsberater')).toBeUndefined();
    expect(pair(analyst, 'de-cleanup2026-fondsmanager')).toBeUndefined();
    expect(pair(aiProduct, 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063')).toBeUndefined();
    expect(pair(healthIt, 'de-cleanup2026-ki-produktmanager')).toMatchObject({
      fromId: healthIt,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
