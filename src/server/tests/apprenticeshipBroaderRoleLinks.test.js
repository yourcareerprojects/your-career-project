const { apprenticeshipBroaderRoleLinks } = require('../../../scripts/lib/apprenticeshipBroaderRoleLinks');

describe('apprenticeship broader role links', () => {
  const links = apprenticeshipBroaderRoleLinks();

  test('keeps the reviewed set of 1433 directed leads_to links', () => {
    expect(links).toHaveLength(1433);
    expect(links.every((link) => (
      link.fromType === 'apprenticeship'
      && link.toType === 'role'
      && link.relationType === 'leads_to'
      && link.directed === true
      && link.source === 'manual'
      && link.strength === 1
      && link.fromId.startsWith('appr.')
      && link.toId !== `de-ausbildung-${link.fromId.slice('appr.'.length)}`
      && link.reason.startsWith('A broader option.')
      && link.reason.length <= 500
    ))).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}`);
    expect(new Set(pairs).size).toBe(links.length);
    expect(new Set(links.map((link) => link.fromId)).size).toBe(310);
  });
});
