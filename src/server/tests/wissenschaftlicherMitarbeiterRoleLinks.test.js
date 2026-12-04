const {
  wissenschaftlicherMitarbeiterRoleLinks,
} = require('../../../scripts/lib/wissenschaftlicherMitarbeiterRoleLinks');

describe('Wissenschaftliche*r Mitarbeiter*in role links', () => {
  const links = wissenschaftlicherMitarbeiterRoleLinks();
  const research = 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1';
  const groupLead = 'de-cleanup2026-forschungsgruppenleitung';
  const lecturer = 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923';
  const journalist = 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234';
  const market = 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1';
  const dataScientist = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 5 role links', () => {
    expect(links).toHaveLength(5);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (link.fromId === research || link.toId === research)
      && link.reason.length > 0
      && link.reason.length <= 500
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(1);
    expect(adjacent).toHaveLength(3);
    expect(advancement.every((link) => link.directed === true && link.fromId === research)).toBe(true);
    expect(adjacent.every((link) => link.directed === true && link.fromId === research)).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(research, groupLead)).toMatchObject({
      fromId: research,
      toId: groupLead,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(research, lecturer)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(research, journalist)).toMatchObject({
      fromId: research,
      toId: journalist,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(research, market)).toMatchObject({
      fromId: research,
      toId: market,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(research, dataScientist)).toMatchObject({
      fromId: research,
      toId: dataScientist,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
