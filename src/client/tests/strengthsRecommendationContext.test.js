const {
  buildSkillDomainRecommendationContext,
  buildLearningGoalRecommendationContext,
  collectProfilePathTitles,
} = require('../utils/strengthsRecommendationContext');

describe('strengths recommendation context', () => {
  const cvSnapshot = {
    workExperience: [{ title: 'Driving instructor', company: 'Fahrschule Nord' }],
    education: [{ institution: 'University of Hamburg', degree: 'Bachelor', field: 'Education' }],
    structuredUserInfo: {
      skillDomains: ['Instruction'],
      skills: [{ name: 'Lesson planning' }],
      domains: ['Education'],
      keyResponsibilities: ['Plan driving lessons'],
    },
    identityHints: {
      naturallyGoodAt: 'Explaining routes clearly',
    },
  };

  it('includes the uploaded CV, desired work, and profile path', () => {
    const texts = buildSkillDomainRecommendationContext(
      {
        seniority: { currentStatus: 'employed', yearsOfExperience: 6 },
        userIdentity: {},
        structuredUserInfo: {},
      },
      {
        desiredWork: {
          phase: 'summary',
          lines: ['Teach people to drive'],
          messages: [
            { role: 'user', content: 'I like teaching in a car' },
            { role: 'assistant', content: 'What kind of teaching?' },
          ],
        },
      },
      {
        cvSnapshot,
        profilePathTitles: ['Driving instructor', 'Driving instructor'],
      }
    );

    expect(texts).toEqual(expect.arrayContaining([
      'employed',
      '6',
      'Teach people to drive',
      'I like teaching in a car',
      'Driving instructor',
      'Fahrschule Nord',
      'University of Hamburg',
      'Bachelor',
      'Education',
      'Instruction',
      'Lesson planning',
      'Plan driving lessons',
      'Explaining routes clearly',
    ]));
    expect(texts).not.toContain('What kind of teaching?');
    expect(texts.filter((text) => text === 'Driving instructor')).toHaveLength(1);
    expect(texts.filter((text) => text === 'Education')).toHaveLength(1);
  });

  it('reads CV work history stored on the review profile', () => {
    const texts = buildSkillDomainRecommendationContext({
      structuredUserInfo: {
        workExperience: [{ title: 'Product manager', company: 'Northwind' }],
        keyResponsibilities: ['Own the roadmap'],
      },
    }, {});
    expect(texts).toEqual(expect.arrayContaining([
      'Product manager',
      'Northwind',
      'Own the roadmap',
    ]));
  });

  it('ranks learning goals from direction and stated goals, without current skills', () => {
    const texts = buildLearningGoalRecommendationContext(
      {
        structuredUserInfo: {
          skills: [{ name: 'Lesson planning' }],
          domains: ['Education'],
          keyResponsibilities: ['Plan driving lessons'],
        },
      },
      {
        desiredWork: {
          phase: 'summary',
          lines: ['Teach advanced driving'],
        },
      },
      {
        cvSnapshot: {
          ...cvSnapshot,
          structuredUserInfo: {
            ...cvSnapshot.structuredUserInfo,
            skillsInDevelopment: ['Driver assessment'],
          },
        },
        profilePathTitles: ['Driving instructor'],
      }
    );
    expect(texts).toEqual(expect.arrayContaining([
      'Teach advanced driving',
      'Driving instructor',
      'Plan driving lessons',
      'Education',
      'Driver assessment',
    ]));
    expect(texts).not.toContain('Lesson planning');
  });

  it('does not change learning-goal context when selected learning goals change', () => {
    const extras = {
      cvSnapshot,
      profilePathTitles: ['Driving instructor'],
    };
    const withoutGoals = buildLearningGoalRecommendationContext(
      {
        structuredUserInfo: {
          skills: [{ name: 'Lesson planning' }],
          domains: ['Education'],
        },
      },
      {},
      extras
    );
    const withGoals = buildLearningGoalRecommendationContext(
      {
        structuredUserInfo: {
          skills: [{ name: 'Lesson planning' }],
          domains: ['Education'],
          skillsInDevelopment: ['Driver assessment', 'Route coaching'],
        },
      },
      {},
      extras
    );
    expect(withGoals).toEqual(withoutGoals);
    expect(withGoals).not.toContain('Driver assessment');
    expect(withGoals).not.toContain('Route coaching');
  });

  it('collects profile path titles in both languages', () => {
    const titles = collectProfilePathTitles({
      paths: [{
        isFavorite: false,
        nodes: [{
          snapshot: { title: { en: 'Driving instructor', de: 'Fahrlehrer' } },
        }],
      }],
    });
    expect(titles).toEqual(['Driving instructor', 'Fahrlehrer']);
  });
});
