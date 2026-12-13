jest.mock('../services/jobAnalysis/roleIdentityComposer', () => ({
  openaiProvider: jest.fn(async () => JSON.stringify({
    user_identity_text: 'Generated identity text from the desired work phrases.',
  })),
}));

jest.mock('../services/ai/normalizeForEmbedding', () => ({
  normalizeForEmbedding: jest.fn(async (input) => String(input || '').trim()),
}));

const { openaiProvider } = require('../services/jobAnalysis/roleIdentityComposer');
const { normalizeForEmbedding } = require('../services/ai/normalizeForEmbedding');
const {
  FALLBACK_IDENTITY_TEXT,
  computeDesiredWorkIdentityFingerprint,
  resolveUserIdentityEmbeddingText,
} = require('../services/embedding/userIdentityEmbeddingTextService');

const FIVE_ANSWERS = {
  workEnjoyMost: 'Building useful products',
  topicsIndustriesInterest: 'Healthcare',
  naturallyGoodAt: 'Structuring ambiguity',
  workEnvironmentFit: 'Collaborative teams',
  workingLifeAchievement: 'Improve patient outcomes',
};

const DESIRED_WORK_LINES = ['Coach one learner', 'Practice the route alone'];

describe('userIdentityEmbeddingTextService desired-work source', () => {
  const previousApiKey = process.env.OPENAI_API_KEY;

  beforeEach(() => {
    process.env.OPENAI_API_KEY = 'test-key';
    normalizeForEmbedding.mockImplementation(async (input) => String(input || '').trim());
    openaiProvider.mockImplementation(async () => JSON.stringify({
      user_identity_text: 'Generated identity text from the desired work phrases.',
    }));
  });

  afterAll(() => {
    if (previousApiKey == null) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousApiKey;
  });

  test('uses the cached text when its fingerprint matches the desired-work phrases', async () => {
    const fingerprint = computeDesiredWorkIdentityFingerprint(DESIRED_WORK_LINES);
    const text = await resolveUserIdentityEmbeddingText({
      identityEmbeddingText: 'I build healthcare data products with clear user value and pragmatic execution.',
      embeddingOptimizedUserIdentityText: 'cached from desired work',
      embeddingUserIdentitySourceFingerprint: fingerprint,
      desiredWorkLines: DESIRED_WORK_LINES,
      userIdentityAnswers: FIVE_ANSWERS,
    });

    expect(text).toBe('cached from desired work');
    expect(openaiProvider).not.toHaveBeenCalled();
  });

  test('generates from desired-work phrases and ignores the five answers and who_are_you text', async () => {
    const text = await resolveUserIdentityEmbeddingText({
      identityEmbeddingText: 'I build healthcare data products with clear user value and pragmatic execution.',
      embeddingOptimizedUserIdentityText: 'cached from the five answers',
      embeddingUserIdentitySourceFingerprint: 'five-answer-fingerprint',
      desiredWorkLines: DESIRED_WORK_LINES,
      userIdentityAnswers: FIVE_ANSWERS,
    });

    expect(text).toBe('Generated identity text from the desired work phrases.');
    const userMessage = JSON.parse(openaiProvider.mock.calls[0][0][1].content);
    expect(userMessage.desired_work_points).toEqual(DESIRED_WORK_LINES);
    expect(userMessage.work_enjoy_most).toBeUndefined();
  });

  test('returns the limited-profile fallback when desired-work phrases are missing', async () => {
    const text = await resolveUserIdentityEmbeddingText({
      identityEmbeddingText: 'I build healthcare data products with clear user value and pragmatic execution.',
      embeddingOptimizedUserIdentityText: 'cached from the five answers',
      embeddingUserIdentitySourceFingerprint: 'five-answer-fingerprint',
      desiredWorkLines: [],
      userIdentityAnswers: FIVE_ANSWERS,
    });

    expect(text).toBe(FALLBACK_IDENTITY_TEXT);
    expect(openaiProvider).not.toHaveBeenCalled();
  });
});
