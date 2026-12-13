const { advanceSlowdownCoaching, parseSlowdownBrakesFromText } = require('../services/profile/slowdownCoachingService');
const { buildQuestionSystemPrompt, buildSummarySystemPrompt } = require('../prompts/slowdownCoachingPrompts');
const { normalizeSlowdownReflectionLines } = require('../../constants/slowdownReflection');

const SAMPLE_BRAKES = [
  { name: 'Unklarer Sinn', meaning: 'ohne ein Wozu bleibe ich stehen' },
  { name: 'Zu viel Kontrolle', meaning: 'ich verliere den Antrieb, wenn jeder Schritt geprüft wird' },
  { name: 'Kein Echo', meaning: 'ohne Rückmeldung weiß ich nicht, ob es sich lohnt' },
  { name: 'Alles auf einmal', meaning: 'ich brauche einen nächsten Schritt, sonst fange ich nicht an' },
];

describe('slowdownCoachingService', () => {
  it('formats model JSON into short brakes and what they mean', () => {
    const lines = parseSlowdownBrakesFromText(JSON.stringify({ brakes: SAMPLE_BRAKES }));
    expect(lines).toEqual([
      'Ohne ein Wozu bleibe ich stehen',
      'Ich verliere den Antrieb, wenn jeder Schritt geprüft wird',
      'Ohne Rückmeldung weiß ich nicht, ob es sich lohnt',
      'Ich brauche einen nächsten Schritt, sonst fange ich nicht an',
    ]);
  });

  it('caps stored lines and drops blanks', () => {
    const lines = normalizeSlowdownReflectionLines([
      '  No purpose — I stall without a why  ',
      'no purpose — i stall without a why',
      '',
      'One next step',
    ]);
    expect(lines).toEqual([
      'I stall without a why',
      'One next step',
    ]);
  });

  describe('advanceSlowdownCoaching', () => {
    const seniority = {
      currentStatus: 'employed',
      highestDegree: 'bachelors',
      yearsOfExperience: 6,
      mostSeniorWorkExperience: 'mid_level',
    };

    it('asks the first question from an empty history', async () => {
      const result = await advanceSlowdownCoaching({
        seniority,
        messages: [],
        lang: 'en',
        llm: async () => ({ text: 'When did you last get stuck on something — and what was actually going on?' }),
      });
      expect(result.phase).toBe('question');
      expect(result.questionIndex).toBe(1);
      expect(result.message.content).toContain('what was actually going on');
    });

    it('returns brakes after three answers and does not ask for another turn first', async () => {
      const messages = [
        { role: 'assistant', content: 'Question 1?' },
        { role: 'user', content: 'I froze on a report once every paragraph had to be approved.' },
        { role: 'assistant', content: 'Question 2?' },
        { role: 'user', content: 'I lose drive when nobody says whether it mattered.' },
        { role: 'assistant', content: 'Question 3?' },
        { role: 'user', content: 'I need one next step and a reason. I should stop saying yes to work with no owner.' },
      ];
      const result = await advanceSlowdownCoaching({
        seniority,
        messages,
        lang: 'de',
        llm: async () => ({ text: JSON.stringify({ brakes: SAMPLE_BRAKES }) }),
      });
      expect(result.phase).toBe('summary');
      expect(result.complete).toBe(true);
      expect(result.brakes).toHaveLength(4);
      expect(result.brakes[0]).toContain('Ohne ein Wozu bleibe ich stehen');
      expect(result.brakes[3]).toContain('nächsten Schritt');
    });

    it('rejects another question before the user answers', async () => {
      await expect(advanceSlowdownCoaching({
        seniority,
        messages: [{ role: 'assistant', content: 'Question 1?' }],
        lang: 'en',
        llm: async () => ({ text: 'unused' }),
      })).rejects.toThrow(/answer the current/i);
    });
  });

  it('keeps questions off diagnoses and the summary on what the brake means', () => {
    const question = buildQuestionSystemPrompt({
      audience: 'mid_career',
      lang: 'en',
      seniority: { currentStatus: 'employed' },
      questionNumber: 1,
      cvContext: null,
    });
    expect(question).toContain('what slows them down');
    expect(question).toContain('not a diagnosis');
    expect(question).toContain('Do not ask for a list of weaknesses');

    const summary = buildSummarySystemPrompt({
      audience: 'mid_career',
      lang: 'de',
      seniority: { currentStatus: 'employed' },
      cvContext: null,
    });
    expect(summary).toContain('ausschließlich aus den Chat-Antworten');
    expect(summary).toContain('Keine Diagnose');
    expect(summary).toContain('was sie braucht');
    expect(summary).toContain('"brakes"');
  });
});
