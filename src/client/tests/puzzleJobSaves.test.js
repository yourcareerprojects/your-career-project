import {
  applyManualRoleGroups,
  collectEscoEvaluations,
  coolSaveChanges,
  catalogCoolSaves,
  displayPuzzleJobSaves,
  isPuzzleItemSaved,
  manualRoleOverviewRows,
  puzzleJobBoardMembership,
  puzzleSaveKey,
  puzzleSaveTarget,
  puzzleWorkspaceWithSaves,
} from '../utils/puzzleJobSaves';

describe('puzzle job save helpers', () => {
  test('reads a save target from a path piece or a placed node', () => {
    expect(puzzleSaveTarget({
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
    })).toEqual({
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
    });
    expect(puzzleSaveTarget({ escoId: 'esco-baker' })).toEqual({
      entityType: 'role',
      entityId: 'esco-baker',
    });
    expect(puzzleSaveTarget({ entityType: 'further_education', entityId: 'x' })).toBeNull();
    expect(puzzleSaveTarget({
      pieceKey: 'profile.custom',
      entityType: 'role',
      entityId: 'esco-baker',
    })).toBeNull();
    expect(puzzleSaveTarget({
      pieceKey: 'edu.abitur',
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
      locked: true,
      source: 'profile',
    })).toBeNull();
    expect(puzzleSaveTarget({
      pieceKey: 'role.baker',
      entityType: 'role',
      entityId: 'esco-baker',
      locked: false,
      source: 'user',
    })).toEqual({
      entityType: 'role',
      entityId: 'esco-baker',
    });
  });

  test('treats a ranking Cool role as saved', () => {
    const saves = [{ entityType: 'role', entityId: 'ESCO-Baker' }];
    expect(isPuzzleItemSaved(saves, { entityType: 'role', entityId: 'esco-baker' })).toBe(true);
    expect(isPuzzleItemSaved(saves, { entityType: 'schoolform', entityId: 'school.gymnasium' })).toBe(false);
    expect(isPuzzleItemSaved(
      [{ entityType: 'studyProgram', entityId: 'stud.informatik', userEvaluation: 'skip' }],
      { entityType: 'studyProgram', entityId: 'stud.informatik' }
    )).toBe(false);
    expect(isPuzzleItemSaved(
      [{ entityType: 'apprenticeship', entityId: 'appr.baker', userEvaluation: 'keep' }],
      { entityType: 'apprenticeship', entityId: 'appr.baker' }
    )).toBe(true);
  });

  test('turns a new Cool into a save and an Uncool into a removal', () => {
    const before = collectEscoEvaluations({
      roles: [
        { escoId: 'esco-baker', userEvaluation: null },
        { escoId: 'esco-guide', userEvaluation: 'keep' },
      ],
    });
    const after = collectEscoEvaluations({
      roles: [
        { escoId: 'esco-baker', userEvaluation: 'keep' },
        { escoId: 'esco-guide', userEvaluation: 'dislike' },
      ],
    });
    expect(coolSaveChanges(before, after)).toEqual([
      expect.objectContaining({
        entityId: 'esco-baker',
        saved: true,
        syncRanking: false,
        fromRanking: true,
      }),
      expect.objectContaining({
        entityId: 'esco-guide',
        saved: false,
        syncRanking: false,
        fromRanking: true,
      }),
    ]);
  });

  test('keeps Cool marks when a path update has no save list', () => {
    const cool = [{ entityType: 'apprenticeship', entityId: 'appr.baker' }];
    const updated = puzzleWorkspaceWithSaves({ id: 'path', nodes: [] }, cool);
    expect(updated.saves).toEqual(cool);
    expect(updated.id).toBe('path');
    expect(puzzleWorkspaceWithSaves({ id: 'path', saves: [] }, cool).saves).toEqual([]);
  });

  test('lets the open ranking hide a save that is no longer Cool', () => {
    const rows = displayPuzzleJobSaves(
      [
        { entityType: 'role', entityId: 'esco-baker', title: { en: 'Baker' } },
        { entityType: 'schoolform', entityId: 'school.gymnasium', title: { en: 'Gymnasium' } },
      ],
      {
        roles: [{ escoId: 'esco-baker', userEvaluation: 'skip' }],
      }
    );
    expect(rows.map((row) => row.entityId)).toEqual(['school.gymnasium']);
  });

  test('lists cool study programs, apprenticeships, and school forms for the ranking', () => {
    const rows = catalogCoolSaves(
      [
        { entityType: 'role', entityId: 'esco-baker', title: { en: 'Baker' } },
        { entityType: 'schoolform', entityId: 'school.gymnasium', title: { en: 'Gymnasium' } },
        { entityType: 'studyProgram', entityId: 'stud.informatik', title: { en: 'Informatics' } },
        { entityType: 'apprenticeship', entityId: 'appr.baker', title: { en: 'Baker' } },
      ],
      null
    );
    expect(rows.map((row) => row.entityType)).toEqual([
      'studyProgram',
      'apprenticeship',
      'schoolform',
    ]);
  });

  test('keeps a manually added role in the group the person chose', () => {
    const ranked = [{
      id: 'esco-baker',
      userEvaluation: 'dislike',
      escoId: 'esco-baker',
      step: { escoId: 'esco-baker', title: 'Baker', userEvaluation: 'dislike' },
    }];
    const saves = [{
      entityType: 'role',
      entityId: 'esco-baker',
      origin: 'manual',
      userEvaluation: 'keep',
    }];
    const overridden = applyManualRoleGroups(ranked, saves);
    expect(overridden[0].userEvaluation).toBe('keep');
    expect(overridden[0].addedByUser).toBe(true);
    expect(overridden[0].step.userEvaluation).toBe('keep');
    expect(manualRoleOverviewRows(saves, overridden)).toEqual([]);
    expect(manualRoleOverviewRows([
      { entityType: 'role', entityId: 'esco-guide', origin: 'manual', userEvaluation: 'skip' },
    ], overridden).map((row) => row.entityId)).toEqual(['esco-guide']);
  });

  test('treats catalog saves and manual roles as already on the overview', () => {
    const saves = [
      { entityType: 'studyProgram', entityId: 'stud.informatik', userEvaluation: 'skip' },
      { entityType: 'role', entityId: 'esco-guide', origin: 'manual', userEvaluation: 'keep' },
    ];
    const membership = puzzleJobBoardMembership({
      saves,
      rankedRows: [{
        userEvaluation: 'dislike',
        step: { escoId: 'esco-baker' },
      }],
      includeRanked: true,
    });
    expect(membership.get(puzzleSaveKey('studyProgram', 'stud.informatik'))).toEqual({
      group: 'skip',
      source: 'save',
    });
    expect(membership.get(puzzleSaveKey('role', 'esco-guide'))).toEqual({
      group: 'keep',
      source: 'save',
    });
    expect(membership.get(puzzleSaveKey('role', 'esco-baker'))).toEqual({
      group: 'dislike',
      source: 'ranked',
    });

    const hidden = puzzleJobBoardMembership({
      saves,
      rankedRows: [{ userEvaluation: 'dislike', step: { escoId: 'esco-baker' } }],
      includeRanked: false,
    });
    expect(hidden.has(puzzleSaveKey('role', 'esco-baker'))).toBe(false);
  });

  test('counts Cool, don\'t know, and Uncool once across every origin', () => {
    const membership = puzzleJobBoardMembership({
      saves: [
        { entityType: 'studyProgram', entityId: 'stud.informatik', userEvaluation: 'skip' },
        { entityType: 'apprenticeship', entityId: 'appr.baker', userEvaluation: 'dislike' },
        { entityType: 'role', entityId: 'esco-guide', origin: 'manual', userEvaluation: 'keep' },
        { entityType: 'role', entityId: 'esco-baker', origin: 'manual', userEvaluation: 'keep' },
      ],
      rankedRows: [
        { userEvaluation: 'dislike', step: { escoId: 'esco-baker' } },
        { userEvaluation: 'skip', step: { escoId: 'esco-other' } },
      ],
      includeRanked: true,
    });
    expect(membership.size).toBe(5);
  });
});
