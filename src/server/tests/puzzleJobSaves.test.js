const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');
const User = require('../models/User');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const {
  applyEscoEvaluation,
  listSaves,
  maxPuzzleJobOverviewCount,
  saveStartsExploration,
  setSave,
} = require('../services/careerPuzzle/puzzleJobSaveService');
const { listCoolEscoIds } = require('../services/careerPuzzle/puzzleLinkWalk');

function flowWithRoles(roles) {
  return {
    phases: { nextSteps: 'ranked', outsideTheBox: 'ranked' },
    roles,
  };
}

describe('saveStartsExploration', () => {
  test('starts proposals for Cool added outside the ranking', () => {
    expect(saveStartsExploration(null, {})).toBe(true);
    expect(saveStartsExploration({ fromRanking: true }, { fromRanking: false })).toBe(true);
  });

  test('does not start proposals when the Cool mark comes from ranking', () => {
    expect(saveStartsExploration(null, { fromRanking: true })).toBe(false);
    expect(saveStartsExploration({ fromRanking: true }, {})).toBe(false);
    expect(saveStartsExploration({ fromRanking: true }, { fromRanking: true })).toBe(false);
  });
});

describe('applyEscoEvaluation', () => {
  test('sets Cool on a role that is already in the flow and does not insert a missing role', () => {
    const flow = flowWithRoles([
      { id: 'a', escoId: 'esco-baker', userEvaluation: null, category: 'nextSteps' },
      { id: 'b', escoId: 'esco-other', userEvaluation: 'skip', category: 'nextSteps' },
    ]);

    const kept = applyEscoEvaluation(flow, 'esco-baker', 'keep');
    expect(kept.matched).toBe(true);
    expect(kept.changed).toBe(true);
    expect(kept.flow.roles).toHaveLength(2);
    expect(kept.flow.roles[0].userEvaluation).toBe('keep');
    expect(kept.flow.roles[1].userEvaluation).toBe('skip');

    const missing = applyEscoEvaluation(flow, 'esco-missing', 'keep');
    expect(missing.matched).toBe(false);
    expect(missing.flow.roles).toHaveLength(2);
    expect(missing.flow.roles.map((role) => role.escoId)).toEqual(['esco-baker', 'esco-other']);
  });

  test('clears Cool and leaves Don\'t know and Uncool in place', () => {
    const flow = flowWithRoles([
      { id: 'a', escoId: 'esco-baker', userEvaluation: 'keep', category: 'nextSteps' },
      { id: 'b', escoId: 'esco-skip', userEvaluation: 'skip', category: 'nextSteps' },
      { id: 'c', escoId: 'esco-no', userEvaluation: 'dislike', category: 'outsideTheBox' },
    ]);

    const cleared = applyEscoEvaluation(flow, 'ESCO-BAKER', null);
    expect(cleared.changed).toBe(true);
    expect(cleared.flow.roles[0].userEvaluation).toBeNull();

    const skip = applyEscoEvaluation(flow, 'esco-skip', null);
    expect(skip.matched).toBe(true);
    expect(skip.changed).toBe(false);
    expect(skip.flow.roles[1].userEvaluation).toBe('skip');

    const dislike = applyEscoEvaluation(flow, 'esco-no', null);
    expect(dislike.changed).toBe(false);
    expect(dislike.flow.roles[2].userEvaluation).toBe('dislike');
  });

  test('updates a ranked row that wraps the role', () => {
    const flow = {
      ranked: {
        nextSteps: [
          { userEvaluation: null, step: { escoId: 'esco-baker', title: { en: 'Baker' } } },
        ],
      },
    };
    const applied = applyEscoEvaluation(flow, 'esco-baker', 'keep');
    expect(applied.changed).toBe(true);
    expect(applied.flow.ranked.nextSteps[0].userEvaluation).toBe('keep');
    expect(applied.flow.ranked.nextSteps[0].step.userEvaluation).toBe('keep');
  });
});

describe('puzzle job saves', () => {
  async function seedCatalog() {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
      shortDescription: {
        en: ['Prepares for university.', 'Covers academic subjects.', 'Ends with the Abitur.'],
        de: ['Bereitet auf ein Studium vor.', 'Umfasst akademische Fächer.', 'Endet mit dem Abitur.'],
      },
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker training', de: 'Bäckerausbildung' },
      shortDescription: { en: 'Bakery training', de: 'Ausbildung in der Bäckerei' },
      domain: 'Healthcare',
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      standardSemesters: 6,
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
      checks: ['numerus_clausus'],
      domain: 'Healthcare',
      shortDescription: {
        en: ['Studies software.', 'Writes programs.', 'Builds systems.'],
        de: ['Behandelt Software.', 'Schreibt Programme.', 'Baut Systeme.'],
      },
    });
    await CareerPath.create({
      escoId: 'esco-baker',
      title: { en: 'Baker', de: 'Bäcker' },
      description: { en: 'Bakes bread.', de: 'Backt Brot.' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
    await CareerPath.create({
      escoId: 'esco-only-saved',
      title: { en: 'Guide', de: 'Guide' },
      description: { en: 'Shows the way.', de: 'Zeigt den Weg.' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
  }

  async function createUser(extra = {}) {
    return User.create({
      email: `saves-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      ...extra,
    });
  }

  beforeEach(seedCatalog);

  test('saves each catalog kind once and refreshes the same row', async () => {
    const user = await createUser();
    const kinds = [
      ['schoolform', 'school.gymnasium', 'school'],
      ['apprenticeship', 'appr.baker', 'apprenticeship'],
      ['studyProgram', 'stud.informatik.bachelor', 'university'],
      ['role', 'esco-only-saved', 'occupation'],
    ];

    for (const [entityType, entityId] of kinds) {
      await setSave(user._id, { entityType, entityId, saved: true });
    }
    await setSave(user._id, {
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      saved: true,
    });

    const stored = await User.findById(user._id).select('puzzleJobSaves').lean();
    expect(stored.puzzleJobSaves).toHaveLength(4);
    expect(stored.puzzleJobSaves.map((row) => `${row.entityType}:${row.entityId}`).sort()).toEqual([
      'apprenticeship:appr.baker',
      'role:esco-only-saved',
      'schoolform:school.gymnasium',
      'studyProgram:stud.informatik.bachelor',
    ]);
    const study = stored.puzzleJobSaves.find((row) => row.entityType === 'studyProgram');
    expect(study.degreeLevel).toBe('bachelor');
    expect(study.category).toBe('university');
    expect(study.title.en).toBe('Computer science');
    expect(study.userEvaluation).toBe('keep');
  });

  test('moves a catalog save between Cool, don\'t know, and Uncool', async () => {
    const user = await createUser();
    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
    });
    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
      userEvaluation: 'skip',
    });
    let stored = await User.findById(user._id).select('puzzleJobSaves').lean();
    expect(stored.puzzleJobSaves).toHaveLength(1);
    expect(stored.puzzleJobSaves[0].userEvaluation).toBe('skip');

    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
      userEvaluation: 'dislike',
    });
    stored = await User.findById(user._id).select('puzzleJobSaves').lean();
    expect(stored.puzzleJobSaves[0].userEvaluation).toBe('dislike');

    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: false,
    });
    stored = await User.findById(user._id).select('puzzleJobSaves').lean();
    expect(stored.puzzleJobSaves).toHaveLength(0);
  });

  test('marks a role Cool in the current simulation and does not add a role that is not there', async () => {
    const user = await createUser({
      lastSimulationResult: {
        results: {
          simulationId: 'sim-last',
          evaluationFlow: flowWithRoles([
            { id: 'a', escoId: 'esco-baker', userEvaluation: null, category: 'nextSteps' },
          ]),
        },
      },
      simulationResults: [{
        id: 'sim-saved',
        name: 'Saved',
        profileCompletion: 80,
        profileSnapshot: { name: 'Test' },
        results: {
          simulationId: 'sim-saved',
          evaluationFlow: flowWithRoles([
            { id: 'saved-role', escoId: 'esco-baker', userEvaluation: 'skip', category: 'nextSteps' },
          ]),
        },
      }],
    });

    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      simulationId: 'sim-saved',
    });

    const stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves).toHaveLength(1);
    expect(stored.simulationResults[0].results.evaluationFlow.roles[0].userEvaluation).toBe('keep');
    expect(stored.lastSimulationResult.results.evaluationFlow.roles[0].userEvaluation).toBe('keep');
    expect(stored.lastSimulationResult.results.evaluationFlow.roles).toHaveLength(1);

    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-only-saved',
      saved: true,
    });
    const afterMissing = await User.findById(user._id).lean();
    expect(afterMissing.puzzleJobSaves.map((row) => row.entityId).sort()).toEqual([
      'esco-baker',
      'esco-only-saved',
    ]);
    expect(afterMissing.lastSimulationResult.results.evaluationFlow.roles).toHaveLength(1);
    expect(afterMissing.lastSimulationResult.results.evaluationFlow.roles[0].escoId).toBe('esco-baker');
  });

  test('removing Cool clears a keep and drops the save', async () => {
    const user = await createUser({
      lastSimulationResult: {
        results: {
          evaluationFlow: flowWithRoles([
            { id: 'a', escoId: 'esco-baker', userEvaluation: 'keep', category: 'nextSteps' },
            { id: 'b', escoId: 'esco-only-saved', userEvaluation: 'dislike', category: 'nextSteps' },
          ]),
        },
      },
    });
    await setSave(user._id, { entityType: 'role', entityId: 'esco-baker', saved: true });
    const removed = await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: false,
    });

    expect(removed.saves.map((row) => row.entityId)).not.toContain('esco-baker');
    const stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves).toHaveLength(0);
    expect(stored.lastSimulationResult.results.evaluationFlow.roles[0].userEvaluation).toBeNull();
    expect(stored.lastSimulationResult.results.evaluationFlow.roles[1].userEvaluation).toBe('dislike');
  });

  test('lists a ranking Cool role before it is stored, and saved roles count as Cool', async () => {
    const user = await createUser({
      lastSimulationResult: {
        results: {
          evaluationFlow: {
            ranked: {
              nextSteps: [
                { userEvaluation: 'keep', step: { escoId: 'esco-baker', title: { en: 'Baker' } } },
              ],
            },
          },
        },
      },
    });

    const listed = await listSaves(user._id);
    expect(listed.map((row) => row.entityId)).toEqual(['esco-baker']);

    await setSave(user._id, { entityType: 'role', entityId: 'esco-only-saved', saved: true });
    const ids = await listCoolEscoIds(user._id);
    expect(ids.has('esco-baker')).toBe(true);
    expect(ids.has('esco-only-saved')).toBe(true);
  });

  test('stores a manual add without changing the swipe ranking', async () => {
    const user = await createUser({
      lastSimulationResult: {
        results: {
          evaluationFlow: flowWithRoles([
            { id: 'a', escoId: 'esco-baker', userEvaluation: null, category: 'nextSteps' },
          ]),
        },
      },
    });

    const added = await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      origin: 'manual',
      syncRanking: false,
      userEvaluation: 'keep',
    });
    let stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves[0].origin).toBe('manual');
    expect(stored.lastSimulationResult.results.evaluationFlow.roles[0].userEvaluation).toBeNull();
    expect(added.saves.find((row) => row.entityId === 'esco-baker').origin).toBe('manual');

    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      userEvaluation: 'skip',
      syncRanking: false,
    });
    stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves[0].origin).toBe('manual');
    expect(stored.puzzleJobSaves[0].userEvaluation).toBe('skip');
    expect(stored.lastSimulationResult.results.evaluationFlow.roles[0].userEvaluation).toBeNull();

    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
      origin: 'manual',
      userEvaluation: 'keep',
    });
    stored = await User.findById(user._id).lean();
    const apprenticeship = stored.puzzleJobSaves.find((row) => row.entityType === 'apprenticeship');
    expect(apprenticeship.origin).toBe('manual');
    expect(apprenticeship.userEvaluation).toBe('keep');
  });

  test('a Cool mark from ranking does not become an outside Cool signal', async () => {
    const user = await createUser();
    const ranked = await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      origin: 'manual',
      syncRanking: false,
      fromRanking: true,
      userEvaluation: 'keep',
    });
    expect(ranked.scheduleExploration).toBe(false);
    let stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves[0].fromRanking).toBe(true);

    const stillRanking = await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      syncRanking: false,
      userEvaluation: 'keep',
    });
    expect(stillRanking.scheduleExploration).toBe(false);
    stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves[0].fromRanking).toBe(true);

    const fromSearch = await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      origin: 'manual',
      syncRanking: false,
      fromRanking: false,
      userEvaluation: 'keep',
    });
    expect(fromSearch.scheduleExploration).toBe(true);
    stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves[0].fromRanking).not.toBe(true);
  });

  test('rejects an unknown catalog item', async () => {
    const user = await createUser();
    await expect(setSave(user._id, {
      entityType: 'schoolform',
      entityId: 'school.missing',
      saved: true,
    })).rejects.toMatchObject({ status: 400 });
  });

  function filledSaves(count) {
    const groups = ['keep', 'skip', 'dislike'];
    return Array.from({ length: count }, (_, index) => ({
      entityType: index % 2 === 0 ? 'schoolform' : 'apprenticeship',
      entityId: `extra.${index}`,
      title: { en: `Item ${index}` },
      category: index % 2 === 0 ? 'school' : 'apprenticeship',
      userEvaluation: groups[index % 3],
      origin: 'manual',
    }));
  }

  function completedFlow(roles) {
    return flowWithRoles(roles.map((role, index) => ({
      ...role,
      category: role.category || (index === 0 ? 'nextSteps' : 'outsideTheBox'),
    })));
  }

  test('stops a new item once Cool, don\'t know, and Uncool add up to 99', async () => {
    const user = await createUser({ puzzleJobSaves: filledSaves(98) });
    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
      origin: 'manual',
      userEvaluation: 'skip',
    });
    expect(maxPuzzleJobOverviewCount(await User.findById(user._id))).toBe(99);

    await expect(setSave(user._id, {
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      saved: true,
      origin: 'manual',
    })).rejects.toMatchObject({ status: 409, code: 'OVERVIEW_LIMIT' });

    await setSave(user._id, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      saved: true,
      userEvaluation: 'dislike',
    });
    let stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves).toHaveLength(99);
    expect(stored.puzzleJobSaves.find((row) => row.entityId === 'appr.baker').userEvaluation).toBe('dislike');

    await setSave(user._id, {
      entityType: 'schoolform',
      entityId: 'extra.0',
      saved: false,
    });
    await setSave(user._id, {
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      saved: true,
      origin: 'manual',
      userEvaluation: 'keep',
    });
    stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves.some((row) => row.entityId === 'stud.informatik.bachelor')).toBe(true);
    expect(maxPuzzleJobOverviewCount(stored)).toBe(99);
  });

  test('counts a ranked role once, including when it was also added by hand', async () => {
    const user = await createUser({
      puzzleJobSaves: [
        ...filledSaves(97),
        {
          entityType: 'role',
          entityId: 'esco-baker',
          origin: 'manual',
          userEvaluation: 'keep',
          title: { en: 'Baker' },
          category: 'occupation',
        },
      ],
      lastSimulationResult: {
        results: {
          evaluationFlow: completedFlow([
            { id: 'a', escoId: 'ESCO-Baker', userEvaluation: 'dislike' },
            { id: 'b', escoId: 'esco-only-saved', userEvaluation: 'skip' },
          ]),
        },
      },
    });

    expect(maxPuzzleJobOverviewCount(user)).toBe(99);
    await expect(setSave(user._id, {
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      saved: true,
      origin: 'manual',
    })).rejects.toMatchObject({ status: 409, code: 'OVERVIEW_LIMIT' });

    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      userEvaluation: 'keep',
      syncRanking: false,
    });
    const stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves.some((row) => row.entityId === 'esco-baker')).toBe(true);
  });

  test('ignores simulation roles until that overview is open', async () => {
    const user = await createUser({
      puzzleJobSaves: filledSaves(98),
      lastSimulationResult: {
        results: {
          evaluationFlow: {
            phases: { nextSteps: 'evaluate', outsideTheBox: 'evaluate' },
            roles: [
              { id: 'a', escoId: 'esco-baker', userEvaluation: 'keep', category: 'nextSteps' },
              { id: 'b', escoId: 'esco-only-saved', userEvaluation: 'dislike', category: 'outsideTheBox' },
            ],
          },
        },
      },
    });

    expect(maxPuzzleJobOverviewCount(user)).toBe(98);
    await setSave(user._id, {
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      saved: true,
      origin: 'manual',
    });
    expect(maxPuzzleJobOverviewCount(await User.findById(user._id))).toBe(99);
  });

  test('lets a role save that is not on the overview through a full board', async () => {
    const user = await createUser({ puzzleJobSaves: filledSaves(99) });
    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-only-saved',
      saved: true,
      syncRanking: false,
    });
    const stored = await User.findById(user._id).lean();
    expect(stored.puzzleJobSaves).toHaveLength(100);
    expect(maxPuzzleJobOverviewCount(stored)).toBe(99);

    await expect(setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      origin: 'manual',
      syncRanking: false,
    })).rejects.toMatchObject({ status: 409, code: 'OVERVIEW_LIMIT' });
  });

  test('blocks an add that would overflow a larger saved simulation', async () => {
    const user = await createUser({
      puzzleJobSaves: filledSaves(90),
      lastSimulationResult: {
        results: {
          evaluationFlow: completedFlow([
            { id: 'a', escoId: 'esco-baker', userEvaluation: 'keep' },
            { id: 'b', escoId: 'esco-only-saved', userEvaluation: 'skip' },
          ]),
        },
      },
      simulationResults: [{
        id: 'sim-large',
        name: 'Large',
        profileCompletion: 80,
        profileSnapshot: { name: 'Test' },
        results: {
          evaluationFlow: completedFlow([
            { id: 'n0', escoId: 'esco-0', userEvaluation: 'keep' },
            ...Array.from({ length: 8 }, (_, index) => ({
              id: `n${index + 1}`,
              escoId: `esco-${index + 1}`,
              userEvaluation: index % 2 === 0 ? 'skip' : 'dislike',
            })),
          ]),
        },
      }],
    });

    expect(maxPuzzleJobOverviewCount(user)).toBe(99);
    await expect(setSave(user._id, {
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
      saved: true,
      origin: 'manual',
    })).rejects.toMatchObject({ status: 409, code: 'OVERVIEW_LIMIT' });
  });

  test('a role hidden on the overview frees its slot and returns when added again', async () => {
    const hiddenFlow = completedFlow([
      {
        id: 'a',
        escoId: 'esco-baker',
        userEvaluation: 'keep',
        removedFromOverview: true,
        category: 'nextSteps',
      },
      {
        id: 'b',
        escoId: 'esco-only-saved',
        userEvaluation: 'dislike',
        category: 'outsideTheBox',
      },
    ]);
    const user = await createUser({
      puzzleJobSaves: filledSaves(97),
      lastSimulationResult: {
        results: {
          simulationId: 'sim-last',
          evaluationFlow: hiddenFlow,
        },
      },
      simulationResults: [{
        id: 'sim-saved',
        name: 'Saved',
        profileCompletion: 80,
        profileSnapshot: { name: 'Test' },
        results: {
          simulationId: 'sim-saved',
          evaluationFlow: completedFlow([
            {
              id: 'saved-a',
              escoId: 'esco-baker',
              userEvaluation: 'skip',
              removedFromOverview: true,
              category: 'nextSteps',
            },
            {
              id: 'saved-b',
              escoId: 'esco-only-saved',
              userEvaluation: 'keep',
              category: 'outsideTheBox',
            },
          ]),
        },
      }],
    });

    expect(maxPuzzleJobOverviewCount(user)).toBe(98);

    await setSave(user._id, {
      entityType: 'role',
      entityId: 'esco-baker',
      saved: true,
      origin: 'manual',
      userEvaluation: 'skip',
      syncRanking: false,
    });

    const stored = await User.findById(user._id).lean();
    const latest = stored.lastSimulationResult.results.evaluationFlow.roles[0];
    const saved = stored.simulationResults[0].results.evaluationFlow.roles[0];
    expect(latest.userEvaluation).toBe('keep');
    expect(latest.removedFromOverview).toBe(false);
    expect(saved.userEvaluation).toBe('skip');
    expect(saved.removedFromOverview).toBe(false);
    expect(maxPuzzleJobOverviewCount(stored)).toBe(99);
  });
});
