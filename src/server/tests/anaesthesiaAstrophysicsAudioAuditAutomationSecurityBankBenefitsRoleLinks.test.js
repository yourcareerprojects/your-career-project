const {
  anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks,
} = require('../../../scripts/lib/anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks');

describe('Anaesthesia, astrophysics, audio, audit, automation, security, bank, and benefits role links', () => {
  const links = anaesthesiaAstrophysicsAudioAuditAutomationSecurityBankBenefitsRoleLinks();
  const ata = 'http://data.europa.eu/esco/occupation/16e65196-3449-4c88-b379-0aa98f43db2b';
  const astro = 'http://data.europa.eu/esco/occupation/57a12047-4f1e-40ed-add5-9736923f231b';
  const audio = 'http://data.europa.eu/esco/occupation/ce7d3362-5383-47d1-b66f-57b021c3d862';
  const audit = 'http://data.europa.eu/esco/occupation/1f665529-96e9-46c1-99f4-9ffbf9ffa036';
  const auto = 'http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04';
  const screen = 'http://data.europa.eu/esco/occupation/933d02c0-3dfa-418f-9c2d-470b525cc42c';
  const bank = 'http://data.europa.eu/esco/occupation/5e4d156a-1f05-4b2c-b0f0-5abb82d52ed6';
  const benefits = 'http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488';
  const sources = new Set([ata, astro, audio, audit, auto, screen, bank, benefits]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 33 role links', () => {
    expect(links).toHaveLength(33);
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
    expect(advancement).toHaveLength(3);
    expect(lateral).toHaveLength(19);
    expect(adjacent).toHaveLength(11);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(astro, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: astro,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(audit, 'http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21')).toMatchObject({
      fromId: audit,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(benefits, 'http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd')).toMatchObject({
      fromId: benefits,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(bank, benefits)).toMatchObject({
      fromId: bank,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(audio, 'http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219')).toMatchObject({
      fromId: audio,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(screen, 'http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(bank, 'de-cleanup2026-firmenkundenberater')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
