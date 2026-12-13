const {
  normalizeCoachingCvContext,
  formatCoachingCvContextBlock,
  hasCoachingCvContext,
  buildCvAwareFirstQuestionTurnHint,
} = require('../services/profile/coachingCvContext');

const COACHING_KEYS = [
  'workEnjoy',
  'topics',
  'strengths',
  'workEnvironment',
  'workingLifeAchievement',
  'values',
  'learning',
  'futureLife',
  'roleModels',
  'slowdown',
  'desiredWork',
];

describe('coachingCvContext', () => {
  const sampleContext = {
    documentId: 'doc-1',
    seniority: {
      currentStatus: 'employed',
      yearsOfExperience: 8,
      highestDegree: 'masters',
      mostSeniorWorkExperience: 'senior',
    },
    structuredUserInfo: {
      skillDomains: ['Strategy'],
      skills: [{ name: 'Python' }],
      domains: ['Healthcare'],
      keyResponsibilities: ['Leading cross-functional teams'],
      skillsInDevelopment: [{ name: 'AI Product Strategy' }],
    },
    identityHints: {
      workEnjoyMost: 'Building products\nLeading launches',
      topicsIndustriesInterest: 'SaaS\nHealthcare',
      naturallyGoodAt: 'Communication\nPrioritization',
      workEnvironmentFit: 'Collaborative\nStructured teams',
      workingLifeAchievement: 'Move into leadership\nGrow impact',
    },
  };

  it('normalizes and size-limits cv context', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    expect(normalized.documentId).toBe('doc-1');
    expect(normalized.structuredUserInfo.domains).toEqual(['Healthcare']);
    expect(normalized.identityHints.workEnjoyMost).toContain('Building products');
  });

  it('returns null for empty context', () => {
    expect(normalizeCoachingCvContext(null)).toBeNull();
    expect(hasCoachingCvContext(null)).toBe(false);
  });

  it('formats per-coaching CV blocks', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    for (const key of COACHING_KEYS) {
      const block = formatCoachingCvContextBlock(key, normalized, 'en');
      expect(typeof block).toBe('string');
      expect(block.length).toBeGreaterThan(0);
    }
  });

  it('uses CV situations for values questions and leaves identity hints out', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    const block = formatCoachingCvContextBlock('values', normalized, 'en');
    expect(block).toContain('Situations from the CV');
    expect(block).toContain('Leading cross-functional teams');
    expect(block).toContain('Do not ask whether a job title');
    expect(block).not.toContain('Building products');
    expect(block).not.toContain('Move into leadership');
  });

  it('uses learning situations from the CV and does not treat skills as methods', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    const block = formatCoachingCvContextBlock('learning', normalized, 'en');
    expect(block).toContain('Situations from the CV');
    expect(block).toContain('Leading cross-functional teams');
    expect(block).toContain('Skills they are still building');
    expect(block).toContain('AI Product Strategy');
    expect(block).toContain('Do not ask whether a skill');
    expect(block).not.toContain('Building products');
    expect(block).not.toContain('Python');
  });

  it('uses today’s workday for future-life questions and leaves career goals out', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    const block = formatCoachingCvContextBlock('futureLife', normalized, 'en');
    expect(block).toContain('What today’s workday looks like');
    expect(block).toContain('Leading cross-functional teams');
    expect(block).toContain('Do not ask them to name a future job title');
    expect(block).not.toContain('Move into leadership');
    expect(block).not.toContain('Building products');
  });

  it('uses nearby people for role-model questions and leaves identity goals out', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    const block = formatCoachingCvContextBlock('roleModels', normalized, 'en');
    expect(block).toContain('Places where other people were visible');
    expect(block).toContain('Leading cross-functional teams');
    expect(block).toContain('Do not ask them to name a famous person');
    expect(block).not.toContain('Move into leadership');
    expect(block).not.toContain('Building products');
  });

  it('uses stalling situations for slowdown questions and leaves identity goals out', () => {
    const normalized = normalizeCoachingCvContext(sampleContext);
    const block = formatCoachingCvContextBlock('slowdown', normalized, 'en');
    expect(block).toContain('Situations where work can stall');
    expect(block).toContain('Leading cross-functional teams');
    expect(block).toContain('Do not ask whether a job title or a skill');
    expect(block).not.toContain('Move into leadership');
    expect(block).not.toContain('Building products');
  });

  it('returns empty block when context is absent', () => {
    expect(formatCoachingCvContextBlock('workEnjoy', null, 'en')).toBe('');
  });

  it('formats work-enjoy block from seniority-only CV context', () => {
    const seniorityOnly = normalizeCoachingCvContext({
      seniority: {
        currentStatus: 'employed',
        yearsOfExperience: 8,
        highestDegree: 'masters',
        mostSeniorWorkExperience: 'senior',
      },
    });
    const block = formatCoachingCvContextBlock('workEnjoy', seniorityOnly, 'de');
    expect(block).toContain('Lebenslauf');
    expect(block).toContain('Berufserfahrung');
    expect(block).toContain('Hypothese');
  });

  it('adds first-question turn hint when CV context is present', () => {
    const hint = buildCvAwareFirstQuestionTurnHint('de', normalizeCoachingCvContext({
      seniority: { currentStatus: 'employed', yearsOfExperience: 5 },
    }));
    expect(hint).toContain('CV-Detail');
  });
});
