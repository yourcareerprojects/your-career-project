const { EXPLORATION_MEANINGFUL_CHANGE_SCORE } = require('../../constants/explorationPresentationConfig');
const {
  applyExplorationProgressScoreFloor,
  clearExplorationProgressScoreFloor,
  holdExplorationProgressScore,
  progressPercentForChangeScore,
  withAccumulatedExplorationProgress,
} = require('../hooks/useCareerIdentityQueries');

describe('exploration progress percent', () => {
  afterEach(() => {
    clearExplorationProgressScoreFloor();
  });

  it('maps a partial change score onto the bar and fills it at the unlock goal', () => {
    expect(progressPercentForChangeScore(0, 20)).toBe(0);
    expect(progressPercentForChangeScore(5, 20)).toBe(25);
    expect(progressPercentForChangeScore(12, 20)).toBe(60);
    expect(progressPercentForChangeScore(20, 20)).toBe(100);
    expect(progressPercentForChangeScore(40, 20)).toBe(100);
    expect(EXPLORATION_MEANINGFUL_CHANGE_SCORE).toBeGreaterThan(5);
  });

  it('keeps an in-progress score when a slower identity response is still at 0%', () => {
    const progress = {
      hasBaseline: true,
      phase: 'accumulating',
      changeScore: 0,
      threshold: 20,
      progressPercent: 0,
    };

    const next = withAccumulatedExplorationProgress(progress, 8, 20);
    expect(next.phase).toBe('accumulating');
    expect(next.changeScore).toBe(8);
    expect(next.progressPercent).toBe(40);
    expect(next.progressPercent).toBeGreaterThan(0);
    expect(next.progressPercent).toBeLessThan(100);

    holdExplorationProgressScore(8);
    const stale = applyExplorationProgressScoreFloor({
      explorationProgress: progress,
      explorationNotification: { hasUnreadExploration: false },
    });
    expect(stale.explorationProgress.progressPercent).toBe(40);

    const caughtUp = applyExplorationProgressScoreFloor({
      explorationProgress: { ...progress, changeScore: 8, progressPercent: 40 },
      explorationNotification: { hasUnreadExploration: false },
    });
    expect(caughtUp.explorationProgress.changeScore).toBe(8);
  });
});
