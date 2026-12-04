const { rankingPuzzleCategory } = require('../components/careerPuzzle/puzzleVisuals');

describe('ranking puzzle categories', () => {
  test('maps ranking cards onto PuzzlePATH colors', () => {
    expect(rankingPuzzleCategory({ category: 'nextSteps' })).toBe('occupation');
    expect(rankingPuzzleCategory({ entityType: 'role', category: 'occupation' })).toBe('occupation');
    expect(rankingPuzzleCategory({ entityType: 'apprenticeship' })).toBe('apprenticeship');
    expect(rankingPuzzleCategory({ entityType: 'studyProgram' })).toBe('university');
    expect(rankingPuzzleCategory({ entityType: 'schoolform' })).toBe('school');
    expect(rankingPuzzleCategory({
      entityType: 'schoolform',
      category: 'further_education',
    })).toBe('further_education');
  });
});