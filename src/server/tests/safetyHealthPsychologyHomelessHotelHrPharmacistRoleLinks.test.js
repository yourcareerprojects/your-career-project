const {
  safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks,
} = require('../../../scripts/lib/safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks');

describe('safety, health psychology, homelessness, hotel, housing, HR, and pharmacist role links', () => {
  const links = safetyHealthPsychologyHomelessHotelHrPharmacistRoleLinks();
  const safety = 'http://data.europa.eu/esco/occupation/2b31f745-f04f-4d2c-9692-4715e1448f80';
  const psych = 'http://data.europa.eu/esco/occupation/976c7f50-7f9e-4347-bbb9-f0dc842046a3';
  const inspector = 'http://data.europa.eu/esco/occupation/43d49e27-302b-439d-bce6-86555527edb5';
  const homeless = 'http://data.europa.eu/esco/occupation/6a6ce738-b049-4521-b402-8e1f346c7eca';
  const hotel = 'de-ausbildung-kaufmann-frau-hotelmanagement';
  const housing = 'http://data.europa.eu/esco/occupation/4edbde9f-218e-49c7-812f-c45262fb4128';
  const hr = 'http://data.europa.eu/esco/occupation/d8ed1703-9c03-4ea0-83cc-b6169bc54ffd';
  const pharmacist = 'http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7';
  const sources = new Set([safety, psych, inspector, homeless, hotel, housing, hr, pharmacist]);
  const removed = [
    'de-cleanup2026-case-manager-gesundheitswesen',
    'http://data.europa.eu/esco/occupation/a6e8a6bf-9209-4d19-a131-a8b6431e0f75',
    'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
    'http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62',
    'de-cleanup2026-fachkraft-arbeitssicherheit',
    'de-cleanup2026-apotheker',
    'de-cleanup2026-hotelbetriebsleiter',
  ];

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 58 role links', () => {
    expect(links).toHaveLength(58);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(44);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);

    expect(pair(safety, 'http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a')).toMatchObject({
      fromId: safety,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(safety, 'http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(psych, 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d')).toMatchObject({
      fromId: psych,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(inspector, 'http://data.europa.eu/esco/occupation/36494988-69d2-4420-9db4-eb56605ac983')).toMatchObject({
      fromId: inspector,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(homeless, 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(hotel, 'http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(hotel, hr)).toMatchObject({
      fromId: hotel,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(housing, 'http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74')).toMatchObject({
      fromId: housing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(hr, 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb')).toMatchObject({
      fromId: hr,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(pharmacist, 'http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pharmacist, 'de-cleanup2026-lebensmittelwissenschaftler')).toMatchObject({
      fromId: pharmacist,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
