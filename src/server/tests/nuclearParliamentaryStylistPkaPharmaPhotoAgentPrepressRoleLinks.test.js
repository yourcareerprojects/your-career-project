const {
  nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks,
} = require('../../../scripts/lib/nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks');

describe('nuclear medicine, parliamentary, stylist, PKA, pharma process, photo, agent, and prepress role links', () => {
  const links = nuclearParliamentaryStylistPkaPharmaPhotoAgentPrepressRoleLinks();
  const nuke = 'de-cleanup2026-nuklearmediziner';
  const assistant = 'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd';
  const stylist = 'http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a';
  const pka = 'de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter';
  const process = 'de-cleanup2026-verfahrenstechniker-pharma';
  const photo = 'http://data.europa.eu/esco/occupation/480d2853-db07-43d4-847f-7ffdd8d368f5';
  const agent = 'de-cleanup2026-spielerberater';
  const prepress = 'http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39';
  const sources = new Set([nuke, assistant, stylist, pka, process, photo, agent, prepress]);
  const removed = [
    'http://data.europa.eu/esco/occupation/e139b0a3-3bc5-4c33-bfbf-51ac20ac12fa',
    'de-cleanup2026-kardiolog',
    'de-cleanup2026-neurolog',
    'http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a',
    'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
    'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    'de-cleanup2026-polymerchemiker',
    'de-ausbildung-mediengestalter-digital-und-print',
    'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    'http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7',
  ];

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 35 role links', () => {
    expect(links).toHaveLength(35);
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
    expect(lateral).toHaveLength(8);
    expect(adjacent).toHaveLength(27);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(removed.every((id) => !links.some((link) => link.fromId === id || link.toId === id))).toBe(true);

    expect(pair(nuke, 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(nuke, 'de-cleanup2026-studienarzt')).toMatchObject({
      fromId: nuke,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(assistant, 'de-cleanup2026-nachhaltigkeitspolitikbeauftragter')).toMatchObject({
      fromId: assistant,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(stylist, 'de-cleanup2026-fashion-merchandiser')).toMatchObject({
      fromId: stylist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pka, 'de-cleanup2026-apotheker')).toMatchObject({
      fromId: pka,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(process, 'http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(process, 'http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a')).toMatchObject({
      fromId: process,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(photo, 'http://data.europa.eu/esco/occupation/72add02e-ae39-4dfb-8047-ced4c1a347f5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(agent, 'de-cleanup2026-kuenstleragent')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(prepress, 'http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(prepress, 'de-cleanup2026-motion-designer')).toMatchObject({
      fromId: prepress,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
