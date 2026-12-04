const { bachelorRoleLinks } = require('../../../scripts/lib/bachelorRoleLinks');

describe('Bachelor role links', () => {
  const links = bachelorRoleLinks();

  test('keeps the reviewed set of 1587 directed leads_to links', () => {
    expect(links).toHaveLength(1587);
    expect(links.every((link) => (
      link.fromType === 'studyProgram'
      && link.toType === 'role'
      && link.relationType === 'leads_to'
      && link.directed === true
      && link.source === 'manual'
      && link.fromId.endsWith('.bachelor')
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}`);
    expect(new Set(pairs).size).toBe(links.length);

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 1: 1369, 2: 209, 3: 9 });
  });

  test('puts strength 3 on the bachelor that opens the profession', () => {
    const strength3 = links
      .filter((link) => link.strength === 3)
      .map((link) => `${link.fromId} -> ${link.toId}`);
    expect(strength3).toEqual([
      'stud.kindheitspaedagogik.bachelor -> de-cleanup2026-kindheitspaedagoge',
      'stud.augenoptik.bachelor -> http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5',
      'stud.ergotherapie.bachelor -> http://data.europa.eu/esco/occupation/f9395e4d-d66f-49ce-a8f5-721991139e79',
      'stud.hebammenwissenschaft.bachelor -> http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02',
      'stud.logopaedie-sprachtherapie.bachelor -> http://data.europa.eu/esco/occupation/8021f3a2-e3de-43c0-b366-075da74dc5b7',
      'stud.physiotherapie.bachelor -> http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533',
      'stud.soziale-arbeit.bachelor -> http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
      'stud.sozialpaedagogik.bachelor -> http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
      'stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.bachelor -> http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a',
    ]);
  });
});
