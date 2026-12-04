/**
 * Locked profile pieces share one cool gray. Category color stays on the
 * small chip, so the finished history sits behind the path being planned.
 */
export const PROFILE_HISTORY_FILL = '#F1F4F8';
export const PROFILE_HISTORY_STROKE = '#9AA6B2';

/** Category → accent colors for Career Puzzle pieces (MUI sx friendly). */
export const PUZZLE_CATEGORY_COLORS = {
  school: { bg: '#FFFFFF', border: '#4F46E5', accent: '#4F46E5', profileFill: '#E0E7FF' },
  apprenticeship: { bg: '#FFFFFF', border: '#EA580C', accent: '#EA580C', profileFill: '#FFEDD5' },
  university: { bg: '#FFFFFF', border: '#7C3AED', accent: '#7C3AED', profileFill: '#EDE9FE' },
  further_education: { bg: '#FFFFFF', border: '#4338CA', accent: '#4338CA', profileFill: '#E0F2FE' },
  occupation: { bg: '#FFFFFF', border: '#16A34A', accent: '#16A34A', profileFill: '#DCFCE7' },
};

export function getCategoryColors(category) {
  return (
    PUZZLE_CATEGORY_COLORS[category] || {
      bg: '#FFFFFF',
      border: '#475569',
      accent: '#475569',
      profileFill: '#F8FAFC',
    }
  );
}

/**
 * PuzzlePATH category for a ranking card.
 * Roles are occupations. Catalog saves use their stored category, then their type.
 * @param {object|null|undefined} item
 * @returns {keyof typeof PUZZLE_CATEGORY_COLORS}
 */
export function rankingPuzzleCategory(item) {
  const explicit = String(item?.category || '').trim();
  if (PUZZLE_CATEGORY_COLORS[explicit]) return explicit;
  const entityType = item?.entityType;
  if (entityType === 'studyProgram') return 'university';
  if (entityType === 'apprenticeship') return 'apprenticeship';
  if (entityType === 'schoolform') return 'school';
  return 'occupation';
}
