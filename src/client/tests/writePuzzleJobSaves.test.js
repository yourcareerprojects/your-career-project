const { queryClient } = require('../queryClient');
const {
  getCareerPuzzleQueryKeyFull,
  stagePuzzleJobSaves,
  writePuzzleJobSaves,
} = require('../hooks/useCareerPuzzleQueries');

describe('writePuzzleJobSaves', () => {
  const puzzleKey = getCareerPuzzleQueryKeyFull();

  beforeEach(() => {
    queryClient.clear();
  });

  afterAll(() => {
    queryClient.clear();
  });

  test('does not mark the puzzle workspace loaded when ranking saves land first', () => {
    writePuzzleJobSaves([
      { entityType: 'role', entityId: 'esco-1', saved: true, userEvaluation: 'keep' },
    ]);

    expect(queryClient.getQueryState(puzzleKey)).toBeUndefined();
    expect(queryClient.getQueryData(['puzzle-job-saves'])).toEqual([
      expect.objectContaining({ entityType: 'role', entityId: 'esco-1' }),
    ]);
  });

  test('keeps the loaded path when cool saves update', () => {
    queryClient.setQueryData(puzzleKey, {
      activePath: { pathId: 'draft-1', nodes: [{ instanceId: 'n1' }] },
      paths: [{ pathId: 'draft-1' }],
      saves: [],
    });

    writePuzzleJobSaves([
      { entityType: 'role', entityId: 'esco-1', saved: true },
    ]);

    const puzzle = queryClient.getQueryData(puzzleKey);
    expect(puzzle.activePath.pathId).toBe('draft-1');
    expect(puzzle.activePath.nodes).toHaveLength(1);
    expect(puzzle.saves).toEqual([
      expect.objectContaining({ entityId: 'esco-1' }),
    ]);
  });

  test('stagePuzzleJobSaves does not create an empty workspace', () => {
    stagePuzzleJobSaves([{
      entityType: 'role',
      entityId: 'esco-keep',
      saved: true,
      userEvaluation: 'keep',
      title: 'Keep',
      category: 'occupation',
    }]);

    expect(queryClient.getQueryState(puzzleKey)).toBeUndefined();
    expect(queryClient.getQueryData(['puzzle-job-saves'])).toEqual([
      expect.objectContaining({ entityId: 'esco-keep', userEvaluation: 'keep' }),
    ]);
  });
});
