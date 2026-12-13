const { applyExplorationRankingProgress } = require('../utils/explorationRoleEvaluation');

describe('applyExplorationRankingProgress', () => {
  it('returns to rating when a later unlock adds an unevaluated role', () => {
    const result = applyExplorationRankingProgress(
      [
        { id: 'a', userEvaluation: null },
        { id: 'b', userEvaluation: null },
      ],
      {
        phase: 'ranked',
        evaluations: { a: 'keep' },
        rankedOrder: [{ id: 'a', userEvaluation: 'keep' }],
        evaluatedCount: 1,
        totalCount: 1,
      }
    );

    expect(result.phase).toBe('eval');
    expect(result.rankedRows).toBeNull();
    expect(result.roles.map((role) => role.userEvaluation)).toEqual(['keep', null]);
  });
});
