const { masterRoleLinks } = require('../../../scripts/lib/masterRoleLinks');

describe('Master role links', () => {
  const links = masterRoleLinks();

  test('keeps the reviewed set of 2362 directed leads_to links', () => {
    expect(links).toHaveLength(2362);
    expect(links.every((link) => (
      link.fromType === 'studyProgram'
      && link.toType === 'role'
      && link.relationType === 'leads_to'
      && link.directed === true
      && link.source === 'manual'
      && link.fromId.endsWith('.master')
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}`);
    expect(new Set(pairs).size).toBe(links.length);

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 1: 2045, 2: 315, 3: 2 });
  });

  test('puts strength 3 on the master that opens the protected title', () => {
    const strength3 = links
      .filter((link) => link.strength === 3)
      .map((link) => `${link.fromId} -> ${link.toId}`);
    expect(strength3).toEqual([
      'stud.architektur.master -> http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b',
      'stud.innenarchitektur.master -> http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d',
    ]);
  });
});
