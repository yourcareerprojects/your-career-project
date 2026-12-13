/** One summary bullet: the sentence itself, without a title in front of a dash. */
function standaloneReflectionSentence(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const parts = clean.split(/\s+(?:—|–|-)\s+/);
  const sentence = (parts.length > 1 ? parts.slice(1).join(' ') : clean).trim();
  const chosen = sentence || clean;
  return chosen.charAt(0).toUpperCase() + chosen.slice(1);
}

module.exports = {
  standaloneReflectionSentence,
};
