const { computeProfileCompletion } = require('../controllers/profileController').__careerSimulationDepsForEngine;

const fullProfile = {
  desiredWorkReflection: { lines: ['Design products'] },
  structuredUserInfo: {
    skillDomains: { raw_items: ['Product sense'] },
    domains: { raw_items: ['Healthcare'] },
    keyResponsibilities: { raw_items: ['Ship features'] },
    skills: { raw_items: ['JavaScript'] },
    skillsInDevelopment: { raw_items: ['SQL'] },
  },
  seniority: {
    currentStatus: 'employed',
    yearsOfExperience: 0,
    highestDegree: 'master',
    mostSeniorWorkExperience: 'lead',
  },
  documents: [{ type: 'resume', name: 'cv.pdf' }],
  userIdentityAnswers: {
    workEnjoyMost: 'Building products',
    topicsIndustriesInterest: 'Health',
    naturallyGoodAt: 'Analysis',
    workEnvironmentFit: 'Small teams',
    workingLifeAchievement: 'Lead a team',
  },
};

describe('computeProfileCompletion', () => {
  test('counts the eleven checklist items equally and ignores the five coachings', () => {
    expect(computeProfileCompletion(fullProfile).overall).toBe(100);

    const withoutCoachings = {
      ...fullProfile,
      userIdentityAnswers: {
        workEnjoyMost: '',
        topicsIndustriesInterest: '',
        naturallyGoodAt: '',
        workEnvironmentFit: '',
        workingLifeAchievement: '',
      },
    };
    expect(computeProfileCompletion(withoutCoachings)).toEqual(computeProfileCompletion(fullProfile));
  });

  test('leaves the five coaching answers out when nothing else is filled', () => {
    const completion = computeProfileCompletion({
      userIdentityAnswers: fullProfile.userIdentityAnswers,
    });
    expect(completion.overall).toBe(0);
    expect(completion.desiredWork).toBe(0);
  });

  test('counts a saved desired-work phrase, a zero year count, and a CV only', () => {
    const completion = computeProfileCompletion({
      desiredWorkReflection: { lines: ['  ', 'Write clearly'] },
      seniority: { yearsOfExperience: 0 },
      documents: [
        { type: 'certificate', name: 'cert.pdf' },
        { type: 'cv', name: 'cv.pdf' },
      ],
    });
    expect(completion.desiredWork).toBe(100);
    expect(completion.yearsOfExperience).toBe(100);
    expect(completion.documents).toBe(100);
    expect(completion.overall).toBe(27);
  });

  test('does not count blank desired-work lines or a non-CV document', () => {
    const completion = computeProfileCompletion({
      desiredWorkReflection: { lines: ['', '   '] },
      documents: [{ type: 'portfolio', name: 'site.pdf' }],
    });
    expect(completion.desiredWork).toBe(0);
    expect(completion.documents).toBe(0);
    expect(completion.overall).toBe(0);
  });
});
