const { standaloneReflectionSentence } = require('./standaloneReflectionSentence');

/** PuzzleYOU "My values" coaching. Not part of the five identity answers. */
const VALUES_REFLECTION_MAX_LINES = 6;
const VALUES_REFLECTION_MAX_LINE_LENGTH = 180;

function normalizeValuesReflectionLines(lines) {
  if (!Array.isArray(lines)) return [];
  const out = [];
  const seen = new Set();
  for (const raw of lines) {
    const value = standaloneReflectionSentence(raw).slice(0, VALUES_REFLECTION_MAX_LINE_LENGTH);
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
    if (out.length >= VALUES_REFLECTION_MAX_LINES) break;
  }
  return out;
}

/** One display line: a single sentence, with no title in front of it. */
function formatValueLine(name, meaning) {
  const cleanName = String(name || '').replace(/\s+/g, ' ').trim();
  const cleanMeaning = String(meaning || '').replace(/\s+/g, ' ').trim();
  return standaloneReflectionSentence(cleanMeaning || cleanName);
}

module.exports = {
  VALUES_REFLECTION_MAX_LINES,
  VALUES_REFLECTION_MAX_LINE_LENGTH,
  normalizeValuesReflectionLines,
  formatValueLine,
};
