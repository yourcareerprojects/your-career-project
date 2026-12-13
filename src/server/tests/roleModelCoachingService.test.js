const { advanceRoleModelCoaching, parseRoleModelInsightsFromText } = require('../services/profile/roleModelCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/roleModelCoachingPrompts');
const { normalizeRoleModelReflectionLines } = require('../../constants/roleModelReflection');

const SAMPLE_INSIGHTS = [
  { name: 'Ruhig bleiben', meaning: 'ich bleibe gern klar, wenn es spannend wird' },
  { name: 'Für andere einstehen', meaning: 'das will ich können, wenn es zählt' },
  { name: 'Eigenen Weg gehen', meaning: 'das zeigt mir, dass ein eigener Weg möglich ist' },
  { name: 'Nahbar bleiben', meaning: 'Anerkennung zählt für mich nur mit Menschlichkeit' },
];

describe('roleModelCoachingService', () => {
  it('formats model JSON into short insights about the user', () => {
    const lines = parseRoleModelInsightsFromText(JSON.stringify({ insights: SAMPLE_INSIGHTS }));
    expect(lines).toEqual([
      'Ich bleibe gern klar, wenn es spannend wird',
      'Das will ich können, wenn es zählt',
      'Das zeigt mir, dass ein eigener Weg möglich ist',
      'Anerkennung zählt für mich nur mit Menschlichkeit',
    ]);
  });

  it('caps stored lines and drops blanks', () => {
    const lines = normalizeRoleModelReflectionLines([
      '  Stay steady — I want that calm under pressure  ',
      'stay steady — i want that calm under pressure',
      '',
      'Stay human',
    ]);
    expect(lines).toEqual([
      'I want that calm under pressure',
      'Stay human',
    ]);
  });

  describe('advanceRoleModelCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceRoleModelCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'Who comes to mind when you think of someone you look up to?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('someone you look up to');
    });

    it('returns insights after three answers and does not ask for another turn first', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'My aunt stays calm when everyone else panics, and I still think about that.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'A teacher who stood up for a quiet student, even when it cost them.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'I already speak up for people. I want the calm, not their job.' },
      ];
      const result = await advanceRoleModelCoaching({
        seniority,
        messages,
        lang: 'de',
        llm: async () => ({ text: JSON.stringify({ insights: SAMPLE_INSIGHTS }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.insights).toHaveLength(4);
      expect(result.insights[0]).toContain('Ich bleibe gern klar, wenn es spannend wird');
      expect(result.insights.join(' ')).not.toContain('aunt');
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceRoleModelCoaching({
        seniority,
        messages: [{ role: 'assistant', content: 'Question 1?' }],
        lang: 'en',
        llm: async () => ({ text: 'unused' }),
      })).rejects.toThrow(/answer the current/i);
    });
  });

  it('keeps questions off celebrity lists and the summary about the user', () => {
    const question = buildQuestionSystemPrompt({
      audience: 'mid_career',
      lang: 'en',
      seniority: { currentStatus: 'employed' },
      questionNumber: 1,
      cvContext: null,
    });
    expect(question).toContain('what that says about them');
    expect(question).toContain('not a list of famous names');
    expect(question).toContain('Do not ask for a list of celebrities');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('kein Personenname');
    expect(summary).toContain('"insights"');
  });
});
