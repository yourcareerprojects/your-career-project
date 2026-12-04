const {
  travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks,
} = require('../../../scripts/lib/travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks');

describe('Travel, risk, SDR, welding, photovoltaic, content, social, and dance role links', () => {
  const links = travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks();
  const travel = 'de-cleanup2026-reiseproduktmanager';
  const risk = 'http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd';
  const sdr = 'de-cleanup2026-sales-development-representative';
  const weld = 'http://data.europa.eu/esco/occupation/f7ddb68a-beba-4aa9-b5cb-d174d70ea724';
  const solar = 'de-cleanup2026-servicetechniker-photovoltaikanlagen';
  const content = 'de-cleanup2026-social-media-content-creator';
  const social = 'http://data.europa.eu/esco/occupation/4fa660b3-ab97-4a99-ad73-ce3c2612f2c3';
  const dance = 'http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68';
  const sources = new Set([travel, risk, sdr, weld, solar, content, social, dance]);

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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(22);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(sdr, 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c')).toMatchObject({
      fromId: sdr,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(travel, 'http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(risk, 'de-cleanup2026-versicherungsmathematiker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(weld, 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(solar, 'de-cleanup2026-servicetechniker-windenergieanlagen')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(content, 'http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c')).toMatchObject({
      fromId: content,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(social, 'http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(dance, 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93')).toMatchObject({
      fromId: dance,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(travel, 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce')).toBeUndefined();
    expect(pair(travel, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toBeUndefined();
    expect(pair(risk, 'http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0')).toBeUndefined();
    expect(pair(sdr, 'de-cleanup2026-key-account-manager')).toBeUndefined();
    expect(pair(weld, 'http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3')).toBeUndefined();
    expect(pair(solar, 'http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647')).toBeUndefined();
    expect(pair(content, 'de-cleanup2026-social-media-manager')).toBeUndefined();
    expect(pair(content, 'de-cleanup2026-influencer-marketing-manager')).toBeUndefined();
    expect(pair(social, 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400')).toBeUndefined();
    expect(pair(dance, 'http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e')).toBeUndefined();
  });
});
