const { standaloneReflectionSentence } = require('./standaloneReflectionSentence');

/** PuzzleYOU "How you like to learn" coaching. Not part of the five identity answers. */
const LEARNING_REFLECTION_MAX_LINES = 6;
const LEARNING_REFLECTION_MAX_LINE_LENGTH = 180;

function normalizeLearningReflectionLines(lines) {
  if (!Array.isArray(lines)) return [];
  const out = [];
  const seen = new Set();
  for (const raw of lines) {
    const value = standaloneReflectionSentence(raw).slice(0, LEARNING_REFLECTION_MAX_LINE_LENGTH);
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
    if (out.length >= LEARNING_REFLECTION_MAX_LINES) break;
  }
  return out;
}

/** One display line: a single sentence, with no title in front of it. */
function formatLearningLine(name, meaning) {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim();
  const cleanMeaning = String(meaning || '').replace(/\s+/g, ' ').trim();
  return standaloneReflectionSentence(cleanMeaning || cleanName);
}

module.exports = {
  LEARNING_REFLECTION_MAX_LINES,
  LEARNING_REFLECTION_MAX_LINE_LENGTH,
  normalizeLearningReflectionLines,
  formatLearningLine,
};
