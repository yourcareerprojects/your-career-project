/**
 * Localized degree name, such as Bachelor or Master.
 * @param {Function} t
 * @param {string|null|undefined} degreeLevel
 */
export function degreeLevelLabel(t, degreeLevel) {
  if (!degreeLevel) return '';
  return t(`careerPuzzle.editDialog.degreeLevels.${degreeLevel}`, {
    defaultValue: String(degreeLevel),
  });
}

/**
 * Study program name followed by its degree, with no brackets.
 * @param {string} title
 * @param {string} degreeLabel
 */
export function titleWithDegree(title, degreeLabel) {
  const name = String(title || '').trim();
  const degree = String(degreeLabel || '').trim();
  if (name && degree) return `${name} ${degree}`;
  return name || degree;
}
