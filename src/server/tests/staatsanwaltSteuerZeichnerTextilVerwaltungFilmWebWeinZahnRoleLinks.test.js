const {
  staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks,
} = require('../../../scripts/lib/staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks');

describe('prosecutor, tax clerk, product designer, textile printer, administration, film editor, web designer, wine adviser, and dental assistant role links', () => {
  const links = staatsanwaltSteuerZeichnerTextilVerwaltungFilmWebWeinZahnRoleLinks();
  const prosecutor = 'http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4';
  const taxClerk = 'de-ausbildung-steuerfachangestellter';
  const designer = 'de-ausbildung-technischer-produktdesigner';
  const printer = 'http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414';
  const administration = 'http://data.europa.eu/esco/occupation/044d78cc-f62f-4532-83a5-8e04f2889652';
  const editor = 'http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027';
  const webDesigner = 'http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e';
  const wineAdviser = 'http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65';
  const dentalAssistant = 'de-ausbildung-zahnmedizinischer-fachangestellter';
  const sources = new Set([
    prosecutor,
    taxClerk,
    designer,
    printer,
    administration,
    editor,
    webDesigner,
    wineAdviser,
    dentalAssistant,
  ]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 48 role links', () => {
    expect(links).toHaveLength(48);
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
    expect(lateral).toHaveLength(14);
    expect(adjacent).toHaveLength(34);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(prosecutor, 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923')).toBeUndefined();
    expect(pair(taxClerk, 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723')).toBeUndefined();
    expect(pair(webDesigner, 'de-cleanup2026-frontend-entwickler')).toBeUndefined();
    expect(pair(dentalAssistant, 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00')).toBeUndefined();
    expect(pair(dentalAssistant, 'de-ausbildung-tiermedizinische-fachangestellte')).toBeUndefined();

    expect(pair(prosecutor, 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(prosecutor, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: prosecutor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(taxClerk, 'http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(taxClerk, 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85')).toMatchObject({
      fromId: taxClerk,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(designer, 'de-ausbildung-bauzeichner')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(designer, 'http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b')).toMatchObject({
      fromId: designer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(printer, 'de-cleanup2026-textiltechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(printer, 'http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef')).toMatchObject({
      fromId: printer,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(administration, 'http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(administration, 'de-cleanup2026-eventmanager')).toMatchObject({
      fromId: administration,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(editor, 'de-ausbildung-mediengestalter-bild-und-ton')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(editor, 'http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5')).toMatchObject({
      fromId: editor,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(webDesigner, 'http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(webDesigner, 'http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef')).toMatchObject({
      fromId: webDesigner,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(wineAdviser, 'de-ausbildung-winzer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(wineAdviser, 'de-cleanup2026-pflanzenschutzberater')).toMatchObject({
      fromId: wineAdviser,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(dentalAssistant, 'de-ausbildung-zahntechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(dentalAssistant, 'de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter')).toMatchObject({
      fromId: dentalAssistant,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
