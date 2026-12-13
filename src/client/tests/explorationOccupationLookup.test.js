const {
  buildExplorationEvaluationRoles,
  clearExplorationOccupationCache,
  fetchOccupationsForExplorationJobs,
  peekCachedExplorationOccupations,
  warmExplorationDiscoverRoles,
} = require('../utils/explorationRoleEvaluation');
const {
  clearRoleFitExplanationCache,
  setRoleFitExplanationPoster,
} = require('../utils/roleFitExplanationClient');

function jsonResponse(body, ok = true) {
  return {
    ok,
    json: async () => body,
  };
}

describe('exploration occupation batch lookup', () => {
  beforeEach(() => {
    clearExplorationOccupationCache();
    clearRoleFitExplanationCache();
    setRoleFitExplanationPoster(async () => ({ success: true, bullets: ['fits'] }));
  });

  afterEach(() => {
    clearExplorationOccupationCache();
    clearRoleFitExplanationCache();
    setRoleFitExplanationPoster(null);
  });

  it('loads every role with one request and reuses the cache', async () => {
    global.fetch = jest.fn(async (_url, init) => {
      const body = JSON.parse(init.body);
      expect(body.lang).toBe('de');
      expect(body.items).toEqual([
        { careerPathId: 'cp-a', escoId: 'esco-a' },
        { escoId: 'esco-b' },
      ]);
      return jsonResponse({
        success: true,
        occupations: [
          { occupation: { _id: 'cp-a', escoId: 'esco-a', title: 'Alpha', description: 'Alpha detail' } },
          { occupation: null },
        ],
      });
    });

    const jobs = [
      { careerPathId: 'cp-a', escoId: 'esco-a', title: 'Job A', profileFit: 0.8 },
      { escoId: 'esco-b', title: 'Job B', profileFit: 0.2 },
    ];

    const roles = await buildExplorationEvaluationRoles(jobs, { sessionId: 'sess', lang: 'de' });
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch.mock.calls[0][0]).toBe('/api/occupations/lookup-batch');
    expect(roles[0].title).toBe('Alpha');
    expect(roles[0].description).toBe('Alpha detail');
    expect(roles[1].title).toBe('Job B');
    expect(peekCachedExplorationOccupations(jobs, 'de')).toEqual([
      { _id: 'cp-a', escoId: 'esco-a', title: 'Alpha', description: 'Alpha detail' },
      null,
    ]);

    const again = await buildExplorationEvaluationRoles(jobs, { sessionId: 'sess', lang: 'de' });
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(again[0].title).toBe('Alpha');
  });

  it('shares one in-flight batch across concurrent callers', async () => {
    let resolveFetch;
    const pending = new Promise((resolve) => {
      resolveFetch = resolve;
    });
    global.fetch = jest.fn(() => pending);

    const jobs = [
      { escoId: 'esco-a', title: 'Job A' },
      { escoId: 'esco-b', title: 'Job B' },
    ];
    const first = fetchOccupationsForExplorationJobs(jobs, 'en');
    const second = fetchOccupationsForExplorationJobs(jobs, 'en');
    expect(global.fetch).toHaveBeenCalledTimes(1);

    resolveFetch(jsonResponse({
      success: true,
      occupations: [
        { occupation: { escoId: 'esco-a', title: 'Alpha' } },
        { occupation: { escoId: 'esco-b', title: 'Beta' } },
      ],
    }));

    const [left, right] = await Promise.all([first, second]);
    expect(left.map((occupation) => occupation.title)).toEqual(['Alpha', 'Beta']);
    expect(right).toEqual(left);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('does not cache a failed batch, so the next open retries', async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce(jsonResponse({ success: false }, false))
      .mockResolvedValueOnce(jsonResponse({
        success: true,
        occupations: [{ occupation: { escoId: 'esco-a', title: 'Alpha' } }],
      }));

    const jobs = [{ escoId: 'esco-a', title: 'Job A' }];
    const first = await buildExplorationEvaluationRoles(jobs, { sessionId: 'sess', lang: 'en' });
    expect(first[0].title).toBe('Job A');
    expect(peekCachedExplorationOccupations(jobs, 'en')).toBeNull();

    const second = await buildExplorationEvaluationRoles(jobs, { sessionId: 'sess', lang: 'en' });
    expect(second[0].title).toBe('Alpha');
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('warms role-fit for the first role that still needs a rating', async () => {
    const poster = jest.fn(async () => ({ success: true, bullets: ['fits'] }));
    setRoleFitExplanationPoster(poster);
    global.fetch = jest.fn(async () => jsonResponse({
      success: true,
      occupations: [
        { occupation: { escoId: 'esco-a', title: 'Alpha', description: 'A' } },
        { occupation: { escoId: 'esco-b', title: 'Beta', description: 'B' } },
      ],
    }));

    await warmExplorationDiscoverRoles(
      [
        { escoId: 'esco-a', title: 'Job A' },
        { escoId: 'esco-b', title: 'Job B' },
      ],
      {
        sessionId: 'sess',
        lang: 'en',
        rankingProgress: {
          phase: 'eval',
          evaluations: { 'exploration-sess-esco-a': 'keep' },
        },
      }
    );

    expect(poster).toHaveBeenCalledTimes(1);
    expect(poster.mock.calls[0][0].role.escoId).toBe('esco-b');
    expect(poster.mock.calls[0][0].simulationScopeId).toBe('exploration-sess');
  });
});
