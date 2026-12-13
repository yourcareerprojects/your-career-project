const { advanceDesiredWorkCoaching, parseDesiredWorkFromText } = require('../services/profile/desiredWorkCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/desiredWorkCoachingPrompts');
const { normalizeDesiredWorkReflectionLines } = require('../../constants/desiredWorkReflection');

const SAMPLE_LINES = [
  'Coaching one learner',
  'Practising the route together',
  'New drivers and their roads',
  'Two people in the car',
  'Feedback on the same drive',
];

describe('desiredWorkCoachingService', () => {
  it('formats model JSON into work lines', () => {
    const lines = parseDesiredWorkFromText(JSON.stringify({ lines: SAMPLE_LINES }));
    expect(lines).toEqual(SAMPLE_LINES);
  });

  it('keeps short phrases, drops sentence endings, and caps at five', () => {
    const lines = normalizeDesiredWorkReflectionLines([
      '  I teach one person until they can drive the route alone.  ',
      'Coaching one learner',
      'coaching one learner',
      '',
      'One learner in the car',
      'Feedback during the drive',
      'Quiet pace with one person',
      'Extra point that should be dropped',
    ]);
    expect(lines).toEqual([
      'Teach one person until they can',
      'Coaching one learner',
      'One learner in the car',
      'Feedback during the drive',
      'Quiet pace with one person',
    ]);
  });

  describe('advanceDesiredWorkCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceDesiredWorkCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'What would you be doing with your hands or your head on a good Tuesday?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('good Tuesday');
    });

    it('returns up to five short bullets after three answers', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'I would sit with one learner and practice the route until they can do it alone.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'It is about new drivers and the roads they are still unsure of.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'A good day is in the car, one person beside me, and I see the result on that same drive.' },
      ];
      const result = await advanceDesiredWorkCoaching({
        seniority,
        messages,
        lang: 'en',
        llm: async () => ({ text: JSON.stringify({ lines: SAMPLE_LINES }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.lines).toEqual(SAMPLE_LINES);
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceDesiredWorkCoaching({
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
    expect(question).toContain('work they want to spend their days doing');
    expect(question).toContain('Do not ask for a job title');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('keine vollständigen Sätze');
    expect(summary).toContain('"lines"');
  });
});
