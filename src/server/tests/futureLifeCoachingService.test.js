const { advanceFutureLifeCoaching, parseFutureLifeWishesFromText } = require('../services/profile/futureLifeCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/futureLifeCoachingPrompts');
const { normalizeFutureLifeReflectionLines } = require('../../constants/futureLifeReflection');

const SAMPLE_WISHES = [
  { name: 'Nahe bei Menschen', meaning: 'der Tag beginnt mit denen, die dazugehören' },
  { name: 'Kurze Wege', meaning: 'Leben und Arbeit im selben Radius' },
  { name: 'Eigene Zeit', meaning: 'der Feierabend ist wirklich frei' },
  { name: 'Arbeit im Tag', meaning: 'sie füllt ihn, ohne ihn aufzufressen' },
];

describe('futureLifeCoachingService', () => {
  it('formats model JSON into short wishes for a future day', () => {
    const lines = parseFutureLifeWishesFromText(JSON.stringify({ wishes: SAMPLE_WISHES }));
    expect(lines).toEqual([
      'Der Tag beginnt mit denen, die dazugehören',
      'Leben und Arbeit im selben Radius',
      'Der Feierabend ist wirklich frei',
      'Sie füllt ihn, ohne ihn aufzufressen',
    ]);
  });

  it('caps stored lines and drops blanks', () => {
    const lines = normalizeFutureLifeReflectionLines([
      '  Close to people — the day starts with them  ',
      'close to people — the day starts with them',
      '',
      'Work fits the day',
    ]);
    expect(lines).toEqual([
      'The day starts with them',
      'Work fits the day',
    ]);
  });

  describe('advanceFutureLifeCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceFutureLifeCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'If you picture an ordinary Tuesday ten years from now — how does the day start?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('how does the day start');
    });

    it('returns wishes after three answers and does not ask for another turn first', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'I wake up near the people I love and the morning is slow.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'I need evenings that are actually mine, even if the title is smaller.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'Work can fill the middle of the day, but it has to end.' },
      ];
      const result = await advanceFutureLifeCoaching({
        seniority,
        messages,
        lang: 'de',
        llm: async () => ({ text: JSON.stringify({ wishes: SAMPLE_WISHES }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.wishes).toHaveLength(4);
      expect(result.wishes[0]).toContain('Der Tag beginnt mit denen, die dazugehören');
      expect(result.wishes[3]).toContain('Sie füllt ihn, ohne ihn aufzufressen');
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceFutureLifeCoaching({
        seniority,
        messages: [{ role: 'assistant', content: 'Question 1?' }],
        lang: 'en',
        llm: async () => ({ text: 'unused' }),
      })).rejects.toThrow(/answer the current/i);
    });
  });

  it('keeps questions off career targets and the summary off the CV', () => {
    const question = buildQuestionSystemPrompt({
      audience: 'mid_career',
      lang: 'en',
      seniority: { currentStatus: 'employed' },
      questionNumber: 1,
      cvContext: null,
    });
    expect(question).toContain('ordinary day ten years from now');
    expect(question).toContain('not a career goal');
    expect(question).toContain('Do not ask about job titles');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('wo die Arbeit in diesem Tag sitzt');
    expect(summary).toContain('"wishes"');
  });
});
