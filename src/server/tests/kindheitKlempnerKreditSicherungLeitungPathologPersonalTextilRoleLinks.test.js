const {
  kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks,
} = require('../../../scripts/lib/kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks');

describe('childhood pedagogy, plumbing, credit, signalling, line building, pathology, staffing, and textile role links', () => {
  const links = kindheitKlempnerKreditSicherungLeitungPathologPersonalTextilRoleLinks();
  const childhood = 'de-cleanup2026-kindheitspaedagoge';
  const plumber = 'de-ausbildung-klempner';
  const credit = 'http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954';
  const signalling = 'de-cleanup2026-leit-und-sicherungstechniker';
  const lineBuilder = 'de-ausbildung-rohrleitungsbauer';
  const pathology = 'de-cleanup2026-patholog';
  const staffing = 'de-ausbildung-personaldienstleistungskaufmann';
  const textile = 'de-ausbildung-produktpruefer-textil';
  const sources = new Set([childhood, plumber, credit, signalling, lineBuilder, pathology, staffing, textile]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 49 role links', () => {
    expect(links).toHaveLength(49);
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
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(32);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(pathology, 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923')).toBeUndefined();
    expect(pair(signalling, 'de-ausbildung-industrieelektriker')).toBeUndefined();
    expect(pair(childhood, 'http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83')).toBeUndefined();

    expect(pair(childhood, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(childhood, 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a')).toMatchObject({
      fromId: childhood,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(plumber, 'de-ausbildung-anlagenmechaniker-shk')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(plumber, lineBuilder)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(plumber, 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f')).toMatchObject({
      fromId: plumber,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(credit, 'http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(credit, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: credit,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(signalling, 'de-ausbildung-gleisbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(signalling, 'de-cleanup2026-fluglotse')).toMatchObject({
      fromId: signalling,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(lineBuilder, 'de-ausbildung-spezialtiefbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(lineBuilder, 'de-cleanup2026-windenergietechniker')).toMatchObject({
      fromId: lineBuilder,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pathology, 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(pathology, 'http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010')).toMatchObject({
      fromId: pathology,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(staffing, 'de-ausbildung-fachkraft-arbeitsmarktdienstleistungen')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(staffing, 'de-cleanup2026-learning-development-manager')).toMatchObject({
      fromId: staffing,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(textile, 'de-ausbildung-textillaborant')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(textile, 'de-cleanup2026-fashion-buyer')).toMatchObject({
      fromId: textile,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
