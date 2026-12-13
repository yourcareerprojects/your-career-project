/**
 * "What work do you want to spend your days doing?"
 * Shown in onboarding, on the profile, and on PuzzleYOU.
 * Not one of the five identity answers. These phrases are the only input to the identity embedding text.
 *
 * Saved as up to five short bullet phrases, not full sentences.
 */
const DESIRED_WORK_MIN_LINES = 3;
const DESIRED_WORK_MAX_LINES = 5;
const DESIRED_WORK_MAX_WORDS = 6;
const DESIRED_WORK_MAX_LINE_LENGTH = 80;

function normalizeDesiredWorkBullet(raw) {
  let value = String(raw || '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-*•\d.)]+/, '')
    .trim();
  value = value.replace(/^(?:ich|i)\s+/i, '').trim();
  value = value.replace(/[.!?]+$/g, '').trim();
  if (!value) return '';
  const words = value.split(/\s+/).filter(Boolean).slice(0, DESIRED_WORK_MAX_WORDS);
  value = words.join(' ').slice(0, DESIRED_WORK_MAX_LINE_LENGTH).trim();
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function normalizeDesiredWorkReflectionLines(lines) {
  if (!Array.isArray(lines)) return [];
  const out = [];
  const seen = new Set();
  for (const raw of lines) {
    const value = normalizeDesiredWorkBullet(raw);
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
    if (out.length >= DESIRED_WORK_MAX_LINES) break;
  }
  return out;
}

module.exports = {
  DESIRED_WORK_MIN_LINES,
  DESIRED_WORK_MAX_LINES,
  DESIRED_WORK_MAX_WORDS,
  DESIRED_WORK_MAX_LINE_LENGTH,
  normalizeDesiredWorkBullet,
  normalizeDesiredWorkReflectionLines,
};
