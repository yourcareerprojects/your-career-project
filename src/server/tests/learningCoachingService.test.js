const { advanceLearningCoaching, parseLearningApproachesFromText } = require('../services/profile/learningCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/learningCoachingPrompts');
const { normalizeLearningReflectionLines } = require('../../constants/learningReflection');

const SAMPLE_APPROACHES = [
  { name: 'Erst ausprobieren', meaning: 'ich verstehe es, wenn ich es selbst mache' },
  { name: 'Überblick zuerst', meaning: 'das große Bild, bevor die Details kommen' },
  { name: 'Mit jemandem', meaning: 'es sitzt, wenn ich es erklären kann' },
  { name: 'An einer echten Aufgabe', meaning: 'Übungen ohne Zusammenhang bleiben nicht' },
];

describe('learningCoachingService', () => {
  it('formats model JSON into short learning lines', () => {
    const lines = parseLearningApproachesFromText(JSON.stringify({ approaches: SAMPLE_APPROACHES }));
    expect(lines).toEqual([
      'Ich verstehe es, wenn ich es selbst mache',
      'Das große Bild, bevor die Details kommen',
      'Es sitzt, wenn ich es erklären kann',
      'Übungen ohne Zusammenhang bleiben nicht',
    ]);
  });

  it('caps stored lines and drops blanks', () => {
    const lines = normalizeLearningReflectionLines([
      '  Try it first — I learn by doing  ',
      'try it first — i learn by doing',
      '',
      'Big picture first',
    ]);
    expect(lines).toEqual([
      'I learn by doing',
      'Big picture first',
    ]);
  });

  describe('advanceLearningCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceLearningCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'When did you last learn something new — and how did you get into it?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('how did you get into it');
    });

    it('returns approaches after three answers and does not ask for another turn first', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'I click around until something works, then I look up why.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'I need a quiet block. If someone quizzes me too early I shut down.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'I know it when I can show someone else on a real task.' },
      ];
      const result = await advanceLearningCoaching({
        seniority,
        messages,
        lang: 'de',
        llm: async () => ({ text: JSON.stringify({ approaches: SAMPLE_APPROACHES }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.approaches).toHaveLength(4);
      expect(result.approaches[0]).toContain('Ich verstehe es, wenn ich es selbst mache');
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceLearningCoaching({
        seniority,
        messages: [{ role: 'assistant', content: 'Question 1?' }],
        lang: 'en',
        llm: async () => ({ text: 'unused' }),
      })).rejects.toThrow(/answer the current/i);
    });
  });

  it('keeps questions off learning-style labels and the summary off the CV', () => {
    const question = buildQuestionSystemPrompt({
      audience: 'mid_career',
      lang: 'en',
      seniority: { currentStatus: 'employed' },
      questionNumber: 1,
      cvContext: null,
    });
    expect(question).toContain('how they like to approach something new');
    expect(question).toContain('Do not assign a learning style');
    expect(question).toContain('Do not ask which learning type they are');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('keinen Lerntyp');
    expect(summary).toContain('"approaches"');
  });
});
