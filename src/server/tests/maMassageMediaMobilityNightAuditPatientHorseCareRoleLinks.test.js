const {
  maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks,
} = require('../../../scripts/lib/maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks');

describe('Mergers, massage, media, mobility, night audit, patient transport, horse care, and care assistance role links', () => {
  const links = maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks();
  const mergers = 'http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a';
  const massage = 'http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f';
  const media = 'http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e';
  const mobility = 'de-cleanup2026-mobilitaetsberater';
  const night = 'http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a';
  const transport = 'http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f';
  const horse = 'http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba';
  const care = 'http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7';
  const sources = new Set([mergers, massage, media, mobility, night, transport, horse, care]);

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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(25);
    expect(adjacent).toHaveLength(17);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(mobility, 'de-cleanup2026-verkehrsplaner')).toMatchObject({
      fromId: mobility,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(night, 'de-cleanup2026-hotelbetriebsleiter')).toMatchObject({
      fromId: night,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(transport, 'http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e')).toMatchObject({
      fromId: transport,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(mergers, 'de-cleanup2026-private-equity-manager')).toMatchObject({
      fromId: mergers,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(mobility, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: mobility,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(care, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(mergers, 'http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff')).toBeUndefined();
    expect(pair(mergers, 'http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036')).toBeUndefined();
    expect(pair(massage, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toBeUndefined();
    expect(pair(media, 'http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432')).toBeUndefined();
    expect(pair(mobility, 'de-cleanup2026-mobilitaetsmanager')).toBeUndefined();
    expect(pair(night, 'http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f')).toBeUndefined();
    expect(pair(transport, 'de-cleanup2026-rettungssanitaeter')).toBeUndefined();
    expect(pair(horse, 'de-ausbildung-pferdewirt')).toBeUndefined();
    expect(pair(care, 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba')).toBeUndefined();
  });
});
