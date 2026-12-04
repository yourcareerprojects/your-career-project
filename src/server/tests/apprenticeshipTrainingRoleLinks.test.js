const {
  apprenticeshipTrainingRoleLinks,
  TRAINING_ROLE_REASON,
} = require('../../../scripts/lib/apprenticeshipTrainingRoleLinks');

describe('apprenticeship training-role links', () => {
  const roles = ['de-ausbildung-baker', 'de-ausbildung-lab'];

  test('links each apprenticeship to its own training occupation', () => {
    const plan = apprenticeshipTrainingRoleLinks([
      { key: 'appr.baker', relatedEscoIds: ['de-ausbildung-baker'] },
      { key: 'appr.lab', relatedEscoIds: ['de-ausbildung-lab', 'some-other-role'] },
      { key: 'appr.open', relatedEscoIds: [] },
    ], roles);

    expect(plan.skipped).toEqual(['appr.open']);
    expect(plan.links).toEqual([
      {
        fromType: 'apprenticeship',
        fromId: 'appr.baker',
        toType: 'role',
        toId: 'de-ausbildung-baker',
        relationType: 'leads_to',
        directed: true,
        source: 'suggested',
        strength: 3,
        reason: TRAINING_ROLE_REASON,
      },
      {
        fromType: 'apprenticeship',
        fromId: 'appr.lab',
        toType: 'role',
        toId: 'de-ausbildung-lab',
        relationType: 'leads_to',
        directed: true,
        source: 'suggested',
        strength: 3,
        reason: TRAINING_ROLE_REASON,
      },
    ]);
  });

  test('skips a deprecated apprenticeship instead of linking its training occupation', () => {
    const plan = apprenticeshipTrainingRoleLinks([
      { key: 'appr.old', status: 'deprecated', relatedEscoIds: ['de-ausbildung-baker'] },
      { key: 'appr.baker', status: 'active', relatedEscoIds: ['de-ausbildung-baker'] },
    ], roles);

    expect(plan.skipped).toEqual(['appr.old']);
    expect(plan.links.map((link) => link.fromId)).toEqual(['appr.baker']);
  });

  test('rejects a missing role, two training occupations, or two apprenticeships for one role', () => {
    expect(() => apprenticeshipTrainingRoleLinks([
      { key: 'appr.baker', relatedEscoIds: ['de-ausbildung-missing'] },
    ], roles)).toThrow('No role exists for id "de-ausbildung-missing"');

    expect(() => apprenticeshipTrainingRoleLinks([
      { key: 'appr.baker', relatedEscoIds: ['de-ausbildung-baker', 'de-ausbildung-lab'] },
    ], roles)).toThrow('more than one training occupation');

    expect(() => apprenticeshipTrainingRoleLinks([
      { key: 'appr.baker', relatedEscoIds: ['de-ausbildung-baker'] },
      { key: 'appr.baker-2', relatedEscoIds: ['de-ausbildung-baker'] },
    ], roles)).toThrow('both point at de-ausbildung-baker');
  });
});
