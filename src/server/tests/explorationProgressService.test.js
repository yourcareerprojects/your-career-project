const mongoose = require('mongoose');
const CareerIdentityProfile = require('../models/CareerIdentityProfile');
const IdentityExplorationSession = require('../models/IdentityExplorationSession');
const { saveSnapshot } = require('../services/careerIdentity/snapshotService');
const { EXPLORATION_MEANINGFUL_CHANGE_SCORE } = require('../../constants/explorationPresentationConfig');
const {
  getIdentityExplorationProgress,
  resolveExplorationProgressPhase,
} = require('../services/careerIdentity/explorationProgressService');

function piece(traitId, confidence, category, layer = 'emerging') {
  return { traitId, confidence, category, layer };
}

describe('explorationProgressService', () => {
  let userId;

  beforeEach(async () => {
    userId = new mongoose.Types.ObjectId();
    await CareerIdentityProfile.deleteMany({ userId });
    await IdentityExplorationSession.deleteMany({ userId });
  });

  afterEach(async () => {
    await CareerIdentityProfile.deleteMany({ userId });
    await IdentityExplorationSession.deleteMany({ userId });
  });

  it('returns an empty progress state when no baseline exists', async () => {
    const progress = await getIdentityExplorationProgress(userId, { nodes: [] }, { language: 'en' });

    expect(progress).toEqual({
      hasBaseline: false,
      phase: 'accumulating',
      changeScore: 0,
      cappedChangeScore: 0,
      threshold: EXPLORATION_MEANINGFUL_CHANGE_SCORE,
      progressPercent: 0,
      remainingScore: EXPLORATION_MEANINGFUL_CHANGE_SCORE,
      isReady: false,
      reasons: [],
      baselineCapturedAt: null,
      latestSessionStatus: null,
    });
  });

  it('measures capped progress from the saved exploration baseline', async () => {
    await saveSnapshot(userId, [
      piece('leadership', 0.7, 'leadership', 'confirmed'),
      piece('teamwork', 0.45, 'social_orientation', 'emerging'),
    ]);

    const progress = await getIdentityExplorationProgress(
      userId,
      {
        nodes: [
          { id: 'leadership', category: 'leadership', confidence: 0.76, layer: 'confirmed' },
          { id: 'teamwork', category: 'social_orientation', confidence: 0.52, layer: 'emerging' },
        ],
      },
      { language: 'en' }
    );

    expect(progress.hasBaseline).toBe(true);
    expect(progress.phase).toBe('accumulating');
    expect(progress.isReady).toBe(false);
    expect(progress.threshold).toBe(EXPLORATION_MEANINGFUL_CHANGE_SCORE);
    expect(progress.changeScore).toBeGreaterThan(0);
    expect(progress.changeScore).toBeLessThan(EXPLORATION_MEANINGFUL_CHANGE_SCORE);
    expect(progress.cappedChangeScore).toBe(progress.changeScore);
    expect(progress.progressPercent).toBeGreaterThan(0);
    expect(progress.progressPercent).toBeLessThan(100);
    expect(progress.remainingScore).toBeGreaterThan(0);
    expect(progress.reasons.length).toBeGreaterThan(0);
    expect(progress.baselineCapturedAt).toBeTruthy();
  });

  it('caps display progress even when raw change score exceeds the threshold', async () => {
    await saveSnapshot(userId, [
      piece('leadership', 0.5, 'leadership', 'confirmed'),
    ]);

    const progress = await getIdentityExplorationProgress(
      userId,
      {
        nodes: [
          { id: 'leadership', category: 'leadership', confidence: 0.95, layer: 'confirmed' },
          { id: 'analytical_thinking', category: 'thinking_style', confidence: 0.82, layer: 'confirmed' },
          { id: 'teamwork', category: 'social_orientation', confidence: 0.7, layer: 'confirmed' },
        ],
      },
      { language: 'en' }
    );

    expect(progress.changeScore).toBeGreaterThan(EXPLORATION_MEANINGFUL_CHANGE_SCORE);
    expect(progress.cappedChangeScore).toBe(EXPLORATION_MEANINGFUL_CHANGE_SCORE);
    expect(progress.progressPercent).toBe(100);
    expect(progress.remainingScore).toBe(0);
    expect(progress.phase).toBe('ready');
  });

  it('keeps the bar full while unread roles are waiting, even if the baseline already reset', async () => {
    const pieces = [
      piece('leadership', 0.7, 'leadership', 'confirmed'),
      piece('teamwork', 0.45, 'social_orientation', 'emerging'),
    ];
    await saveSnapshot(userId, pieces);

    const progress = await getIdentityExplorationProgress(
      userId,
      {
        nodes: [
          { id: 'leadership', category: 'leadership', confidence: 0.7, layer: 'confirmed' },
          { id: 'teamwork', category: 'social_orientation', confidence: 0.45, layer: 'emerging' },
        ],
      },
      { language: 'en', hasUnreadExploration: true }
    );

    expect(progress.phase).toBe('delivered');
    expect(progress.changeScore).toBe(0);
    expect(progress.progressPercent).toBe(100);
    expect(progress.remainingScore).toBe(0);
  });

  it('uses delivered phase when unread exploration is available', () => {
    expect(
      resolveExplorationProgressPhase({
        changeScore: 12,
        threshold: 5,
        hasUnreadExploration: true,
        latestSession: { status: 'completed', createdAt: new Date() },
        baselineCapturedAt: new Date(Date.now() - 60_000),
      })
    ).toBe('delivered');
  });

  it('stays in preparing at threshold after an empty-pool search (does not imply 0%)', () => {
    expect(
      resolveExplorationProgressPhase({
        changeScore: 8,
        threshold: 5,
        hasUnreadExploration: false,
        latestSession: {
          status: 'skipped_empty_pool',
          createdAt: new Date(),
        },
        baselineCapturedAt: new Date(Date.now() - 60_000),
      })
    ).toBe('preparing');
  });
});
