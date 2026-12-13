const { USER_IDENTITY_FIELDS } = require('../constants/userIdentityFields');
const {
  AI_COACHING_KIND,
  AI_COACHINGS,
  DESIRED_WORK_COACHING_ID,
  EVERYDAY_IN_TEN_YEARS_COACHING_ID,
  HOW_YOU_LEARN_COACHING_ID,
  MY_VALUES_COACHING_ID,
  WHAT_SLOWS_YOU_DOWN_COACHING_ID,
  YOUR_ROLE_MODELS_COACHING_ID,
  coachingGridSpan,
  findAiCoachingById,
  identityAnswerPreview,
  isIdentityCoachingAnswered,
  partitionAiCoachings,
  readAiCoachingResultLines,
  readFutureLifeReflectionLines,
  readRoleModelReflectionLines,
  readSlowdownReflectionLines,
  readDesiredWorkReflectionLines,
  readIdentityAnswer,
  readLearningReflectionLines,
  readValuesReflectionLines,
} = require('../constants/aiCoachings');
const {
  buildIdentityAnswersPayload,
  identityCoachingSaveErrorMessage,
} = require('../utils/saveIdentityCoachingResult');

describe('aiCoachings catalog', () => {
  it('lists desired work first, then the five identity chats, then the PuzzleYOU-only chats', () => {
    expect(AI_COACHINGS[0]).toMatchObject({
      id: DESIRED_WORK_COACHING_ID,
      kind: AI_COACHING_KIND.DESIRED_WORK,
      titleKey: 'identityQuestions.desiredWork',
      titleNs: 'onboarding',
    });
    expect(AI_COACHINGS[0].fieldKey).toBeUndefined();

    const identityCoachings = AI_COACHINGS.filter((item) => item.kind === AI_COACHING_KIND.IDENTITY);
    expect(identityCoachings.map((item) => item.id)).toEqual(
      USER_IDENTITY_FIELDS.map((field) => field.key)
    );
    identityCoachings.forEach((item, index) => {
      expect(item.fieldKey).toBe(USER_IDENTITY_FIELDS[index].key);
      expect(item.titleKey).toBe(USER_IDENTITY_FIELDS[index].questionKey);
      expect(item.titleNs).toBe('onboarding');
    });

    const values = AI_COACHINGS.find((item) => item.id === MY_VALUES_COACHING_ID);
    expect(values?.kind).toBe(AI_COACHING_KIND.VALUES);
    expect(values?.fieldKey).toBeUndefined();
    expect(values?.titleNs).toBe('dashboard');

    const learning = AI_COACHINGS.find((item) => item.id === HOW_YOU_LEARN_COACHING_ID);
    expect(learning?.kind).toBe(AI_COACHING_KIND.LEARNING);
    expect(learning?.fieldKey).toBeUndefined();
    expect(learning?.titleNs).toBe('dashboard');

    const futureLife = AI_COACHINGS.find((item) => item.id === EVERYDAY_IN_TEN_YEARS_COACHING_ID);
    expect(futureLife?.kind).toBe(AI_COACHING_KIND.FUTURE_LIFE);
    expect(futureLife?.fieldKey).toBeUndefined();
    expect(futureLife?.titleNs).toBe('dashboard');

    const roleModels = AI_COACHINGS.find((item) => item.id === YOUR_ROLE_MODELS_COACHING_ID);
    expect(roleModels?.kind).toBe(AI_COACHING_KIND.ROLE_MODELS);
    expect(roleModels?.fieldKey).toBeUndefined();
    expect(roleModels?.titleNs).toBe('dashboard');

    const slowdown = AI_COACHINGS.find((item) => item.id === WHAT_SLOWS_YOU_DOWN_COACHING_ID);
    expect(slowdown?.kind).toBe(AI_COACHING_KIND.SLOWDOWN);
    expect(slowdown?.fieldKey).toBeUndefined();
    expect(slowdown?.titleNs).toBe('dashboard');
    expect(AI_COACHINGS.at(-1)?.id).toBe(WHAT_SLOWS_YOU_DOWN_COACHING_ID);
  });

  it('finds a coaching by id and ignores unknown ids', () => {
    expect(findAiCoachingById('desiredWork')?.kind).toBe(AI_COACHING_KIND.DESIRED_WORK);
    expect(findAiCoachingById('workEnjoyMost')?.fieldKey).toBe('workEnjoyMost');
    expect(findAiCoachingById('myValues')?.kind).toBe(AI_COACHING_KIND.VALUES);
    expect(findAiCoachingById('howYouLearn')?.kind).toBe(AI_COACHING_KIND.LEARNING);
    expect(findAiCoachingById('everydayInTenYears')?.kind).toBe(AI_COACHING_KIND.FUTURE_LIFE);
    expect(findAiCoachingById('yourRoleModels')?.kind).toBe(AI_COACHING_KIND.ROLE_MODELS);
    expect(findAiCoachingById('whatSlowsYouDown')?.kind).toBe(AI_COACHING_KIND.SLOWDOWN);
    expect(findAiCoachingById('  topicsIndustriesInterest  ')?.id).toBe('topicsIndustriesInterest');
    expect(findAiCoachingById('not-a-coaching')).toBeNull();
    expect(findAiCoachingById('')).toBeNull();
  });

  it('treats a non-empty identity string as answered', () => {
    expect(isIdentityCoachingAnswered('')).toBe(false);
    expect(isIdentityCoachingAnswered('   ')).toBe(false);
    expect(isIdentityCoachingAnswered(null)).toBe(false);
    expect(isIdentityCoachingAnswered('Helping people learn')).toBe(true);

    const profileData = {
      userIdentity: {
        workEnjoyMost: 'Teaching',
        topicsIndustriesInterest: ' ',
      },
    };
    expect(readIdentityAnswer(profileData, 'workEnjoyMost')).toBe('Teaching');
    expect(isIdentityCoachingAnswered(readIdentityAnswer(profileData, 'topicsIndustriesInterest'))).toBe(false);
    expect(readIdentityAnswer({ userIdentityAnswers: { naturallyGoodAt: 'Writing' } }, 'naturallyGoodAt')).toBe('Writing');
    expect(identityAnswerPreview('Line one\n  Line two')).toBe('Line one Line two');
  });

  it('splits completed coachings from ones that are still open', () => {
    const profileData = {
      userIdentity: {
        workEnjoyMost: 'Teaching',
        naturallyGoodAt: 'Explaining',
        workingLifeAchievement: ' ',
      },
      valuesReflection: { lines: ['Care — showing up', ' '] },
    };

    const { completed, open } = partitionAiCoachings(AI_COACHINGS, profileData);

    expect(completed.map((item) => item.id)).toEqual([
      'workEnjoyMost',
      'naturallyGoodAt',
      MY_VALUES_COACHING_ID,
    ]);
    expect(open.map((item) => item.id)).toEqual([
      DESIRED_WORK_COACHING_ID,
      'topicsIndustriesInterest',
      'workEnvironmentFit',
      'workingLifeAchievement',
      HOW_YOU_LEARN_COACHING_ID,
      EVERYDAY_IN_TEN_YEARS_COACHING_ID,
      YOUR_ROLE_MODELS_COACHING_ID,
      WHAT_SLOWS_YOU_DOWN_COACHING_ID,
    ]);
    expect(partitionAiCoachings(AI_COACHINGS, {}).open.map((item) => item.id)).toEqual(
      AI_COACHINGS.map((item) => item.id)
    );
    expect(partitionAiCoachings(null, profileData)).toEqual({ completed: [], open: [] });
  });

  it('keeps a lone last tile at the width it would have beside a partner', () => {
    expect(coachingGridSpan(0, 1)).toBe(7);
    expect([coachingGridSpan(0, 2), coachingGridSpan(1, 2)]).toEqual([7, 5]);
    expect([
      coachingGridSpan(0, 3),
      coachingGridSpan(1, 3),
      coachingGridSpan(2, 3),
    ]).toEqual([7, 5, 5]);
    expect(coachingGridSpan(4, 5)).toBe(7);
    expect([
      coachingGridSpan(0, 4),
      coachingGridSpan(1, 4),
      coachingGridSpan(2, 4),
      coachingGridSpan(3, 4),
    ]).toEqual([7, 5, 5, 7]);
  });

  it('reads saved desired-work lines without treating them as identity answers', () => {
    const profileData = {
      userIdentity: { workEnjoyMost: 'Teaching' },
      desiredWorkReflection: { lines: ['Teach the route.', ' ', 'One learner in the car'] },
    };
    expect(readDesiredWorkReflectionLines(profileData)).toEqual([
      'Teach the route',
      'One learner in the car',
    ]);
    expect(readIdentityAnswer(profileData, 'desiredWork')).toBe('');
    expect(readIdentityAnswer(profileData, 'workEnjoyMost')).toBe('Teaching');
    expect(readAiCoachingResultLines(findAiCoachingById('desiredWork'), profileData)).toEqual([
      'Teach the route',
      'One learner in the car',
    ]);
    expect(readDesiredWorkReflectionLines({})).toEqual([]);
  });

  it('reads saved values lines without treating them as identity answers', () => {
    const profileData = {
      userIdentity: { workEnjoyMost: 'Teaching' },
      valuesReflection: { lines: ['Care — showing up', ' ', 'Autonomy'] },
    };
    expect(readValuesReflectionLines(profileData)).toEqual(['Showing up', 'Autonomy']);
    expect(readIdentityAnswer(profileData, 'myValues')).toBe('');
    expect(readValuesReflectionLines({})).toEqual([]);

    const learningProfile = {
      userIdentity: { workEnjoyMost: 'Teaching' },
      learningReflection: { lines: ['Try it — by doing', ' ', 'Explain it'] },
    };
    expect(readLearningReflectionLines(learningProfile)).toEqual(['By doing', 'Explain it']);
    expect(readIdentityAnswer(learningProfile, 'howYouLearn')).toBe('');
    expect(readLearningReflectionLines({})).toEqual([]);
    expect(readAiCoachingResultLines(findAiCoachingById('howYouLearn'), learningProfile)).toEqual([
      'By doing',
      'Explain it',
    ]);
    expect(readAiCoachingResultLines(findAiCoachingById('workEnjoyMost'), learningProfile)).toBeNull();

    const futureLifeProfile = {
      userIdentity: { workingLifeAchievement: 'Lead a team' },
      futureLifeReflection: { lines: ['Close to people — mornings together', ' ', 'Work fits the day'] },
    };
    expect(readFutureLifeReflectionLines(futureLifeProfile)).toEqual([
      'Mornings together',
      'Work fits the day',
    ]);
    expect(readIdentityAnswer(futureLifeProfile, 'everydayInTenYears')).toBe('');
    expect(readIdentityAnswer(futureLifeProfile, 'workingLifeAchievement')).toBe('Lead a team');
    expect(readFutureLifeReflectionLines({})).toEqual([]);
    expect(readAiCoachingResultLines(findAiCoachingById('everydayInTenYears'), futureLifeProfile)).toEqual([
      'Mornings together',
      'Work fits the day',
    ]);

    const roleModelProfile = {
      userIdentity: { naturallyGoodAt: 'Listening' },
      roleModelReflection: { lines: ['Stay steady — I want that calm', ' ', 'Speak up'] },
    };
    expect(readRoleModelReflectionLines(roleModelProfile)).toEqual([
      'I want that calm',
      'Speak up',
    ]);
    expect(readIdentityAnswer(roleModelProfile, 'yourRoleModels')).toBe('');
    expect(readIdentityAnswer(roleModelProfile, 'naturallyGoodAt')).toBe('Listening');
    expect(readRoleModelReflectionLines({})).toEqual([]);
    expect(readAiCoachingResultLines(findAiCoachingById('yourRoleModels'), roleModelProfile)).toEqual([
      'I want that calm',
      'Speak up',
    ]);

    const slowdownProfile = {
      userIdentity: { naturallyGoodAt: 'Listening' },
      slowdownReflection: { lines: ['No purpose — I stall without a why', ' ', 'One next step'] },
    };
    expect(readSlowdownReflectionLines(slowdownProfile)).toEqual([
      'I stall without a why',
      'One next step',
    ]);
    expect(readIdentityAnswer(slowdownProfile, 'whatSlowsYouDown')).toBe('');
    expect(readIdentityAnswer(slowdownProfile, 'naturallyGoodAt')).toBe('Listening');
    expect(readSlowdownReflectionLines({})).toEqual([]);
    expect(readAiCoachingResultLines(findAiCoachingById('whatSlowsYouDown'), slowdownProfile)).toEqual([
      'I stall without a why',
      'One next step',
    ]);
  });
});

describe('saveIdentityCoachingResult payloads', () => {
  const currentAnswers = {
    workEnjoyMost: 'Teaching',
    topicsIndustriesInterest: 'Education',
    naturallyGoodAt: 'Explaining',
    workEnvironmentFit: 'Quiet rooms',
    workingLifeAchievement: 'Help students',
  };

  it('sends only the coaching that was just confirmed', () => {
    const payload = buildIdentityAnswersPayload(currentAnswers, {
      workEnjoyMost: '  Coaching teams  ',
    });
    expect(payload).toEqual({
      workEnjoyMost: 'Coaching teams',
    });
  });

  it('prefers the first validation error over a generic failure message', () => {
    const message = identityCoachingSaveErrorMessage({
      response: {
        data: {
          message: 'Validation failed',
          errors: [{ msg: 'This field is required' }],
        },
      },
      message: 'Request failed with status code 400',
    }, 'Could not save this coaching.');
    expect(message).toBe('This field is required');
  });
});
