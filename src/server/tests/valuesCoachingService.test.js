const { advanceValuesCoaching, parseValuesFromText } = require('../services/profile/valuesCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/valuesCoachingPrompts');
const { normalizeValuesReflectionLines } = require('../../constants/valuesReflection');

const SAMPLE_VALUES = [
  { name: 'Selbst bestimmen', meaning: 'die Aufgabe selbst wählen' },
  { name: 'Ehrlich bleiben', meaning: 'auch dann, wenn es unbequem ist' },
  { name: 'Für jemanden da sein', meaning: 'wenn es wirklich zählt' },
  { name: 'Tiefe statt Tempo', meaning: 'eine Sache richtig machen' },
];

describe('valuesCoachingService', () => {
  it('formats model JSON into short value lines', () => {
    const lines = parseValuesFromText(JSON.stringify({ values: SAMPLE_VALUES }));
    expect(lines).toEqual([
      'Die Aufgabe selbst wählen',
      'Auch dann, wenn es unbequem ist',
      'Wenn es wirklich zählt',
      'Eine Sache richtig machen',
    ]);
  });

  it('caps stored lines and drops blanks', () => {
    const lines = normalizeValuesReflectionLines([
      '  Autonomy — choosing the work  ',
      'autonomy — choosing the work',
      '',
      'Care',
    ]);
    expect(lines).toEqual([
      'Choosing the work',
      'Care',
    ]);
  });

  describe('advanceValuesCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceValuesCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'When did you last think: this is who I want to be?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('who I want to be');
    });

    it('returns values after three answers and does not ask for another turn first', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'I stayed late to finish a lesson that actually helped someone.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'I shut down when I had to pretend a number mattered more than the person.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'I would turn down a louder title if the work became shallow.' },
      ];
      const result = await advanceValuesCoaching({
        seniority,
        messages,
        lang: 'de',
        llm: async () => ({ text: JSON.stringify({ values: SAMPLE_VALUES }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.values).toHaveLength(4);
      expect(result.values[0]).toContain('Die Aufgabe selbst wählen');
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceValuesCoaching({
        seniority,
        messages: [{ role: 'assistant', content: 'Question 1?' }],
        lang: 'en',
        llm: async () => ({ text: 'unused' }),
      })).rejects.toThrow(/answer the current/i);
    });
  });

  it('keeps the question prompt off job titles and the summary off the CV', () => {
    const question = buildQuestionSystemPrompt({
      audience: 'mid_career',
      lang: 'en',
      seniority: { currentStatus: 'employed' },
      questionNumber: 1,
      cvContext: null,
    });
    expect(question).toContain('what intrinsically moves them');
    expect(question).toContain('Do not ask about job titles');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('"values"');
  });
});
