const {
  explorationRolesToOverviewSaves,
} = require('../utils/publishExplorationRolesToPuzzleJobOverview');

describe('explorationRolesToOverviewSaves', () => {
  it('keeps each rated occupation once, with the rating the user chose', () => {
    const saves = explorationRolesToOverviewSaves([
      { escoId: 'esco-keep', userEvaluation: 'keep', title: 'Keep', careerPathId: 'cp1' },
      { escoId: 'esco-skip', userEvaluation: 'skip', title: { en: 'Skip' } },
      { id: 'exploration-1', userEvaluation: 'dislike', step: { escoId: 'esco-no' } },
      { escoId: 'esco-keep', userEvaluation: 'dislike' },
      { id: 'no-esco', userEvaluation: 'keep' },
      { escoId: 'esco-empty', userEvaluation: null },
    ]);

    expect(saves).toEqual([
      expect.objectContaining({
        entityType: 'role',
        entityId: 'esco-keep',
        userEvaluation: 'keep',
        origin: 'manual',
        syncRanking: false,
        fromRanking: true,
        saved: true,
        careerPathId: 'cp1',
      }),
      expect.objectContaining({
        entityId: 'esco-skip',
        userEvaluation: 'skip',
        origin: 'manual',
        syncRanking: false,
      }),
      expect.objectContaining({
        entityId: 'esco-no',
        userEvaluation: 'dislike',
        origin: 'manual',
        syncRanking: false,
      }),
    ]);
  });
});
