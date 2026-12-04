const {
  treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks,
} = require('../../../scripts/lib/treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks');

describe('treasury, battery simulation, quantity surveying, inspection, pattern, calculation, sculpture, and picture editing role links', () => {
  const links = treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks();
  const treasurer = 'http://data.europa.eu/esco/occupation/3e1a2f3c-20d6-4d33-aa6f-63cd2a32698d';
  const battery = 'http://data.europa.eu/esco/occupation/7648d5d9-cfab-4981-ba82-b66a9a41d37e';
  const quantity = 'http://data.europa.eu/esco/occupation/0cca32c2-9308-4927-adb2-14771ab787f0';
  const inspector = 'de-cleanup2026-bauwerkspruefer';
  const pattern = 'http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20';
  const calculation = 'http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad';
  const sculptor = 'http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16';
  const picture = 'http://data.europa.eu/esco/occupation/72add02e-ae39-4dfb-8047-ced4c1a347f5';
  const sources = new Set([treasurer, battery, quantity, inspector, pattern, calculation, sculptor, picture]);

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
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(treasurer, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: treasurer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(battery, calculation)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(quantity, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: quantity,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(inspector, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: inspector,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(quantity, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toBeUndefined();
    expect(pair(pattern, 'http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3')).toMatchObject({
      fromId: pattern,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sculptor, 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7')).toMatchObject({
      fromId: sculptor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(picture, 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb')).toMatchObject({
      fromId: picture,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(picture, 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7')).toMatchObject({
      fromId: picture,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(battery, 'de-cleanup2026-batterieingenieur')).toBeUndefined();
    expect(pair(picture, 'http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e')).toBeUndefined();
  });
});
