/**
 * Vocational gates from the Fachschule to a bachelor or Staatsexamen.
 * A route becomes a link only when it names a title that school awards:
 * Meister, Techniker, Fachwirt, staatlich geprüfter Betriebswirt, or staatlich anerkannter Erzieher.
 * A generic Fortbildungsabschluss stays as route text.
 * One directed leads_to link per study program, strength 1.
 */

const FACHSCHULE_KEY = 'school.fachschule';

const FIRST_DEGREE_LEVELS = new Set(['bachelor', 'staatsexamen']);

/** Sentence start used to find and replace the vocational part of a reason. */
const VOCATIONAL_GATE_MARK = 'The Fachschule awards ';

const TITLE_RULES = [
  { qualification: 'meister', label: 'Meister', pattern: /meister/i },
  { qualification: 'techniker', label: 'Techniker', pattern: /techniker/i },
  { qualification: 'fachwirt', label: 'Fachwirt', pattern: /fachwirt/i },
  {
    qualification: 'staatlich_gepruefter_betriebswirt',
    label: 'staatlich geprüfter Betriebswirt',
    pattern: /betriebswirt/i,
  },
  {
    qualification: 'staatlich_anerkannter_erzieher',
    label: 'staatlich anerkannter Erzieher',
    pattern: /erzieher/i,
  },
];

function article(label) {
  return /^[aeiou]/i.test(label) ? 'an' : 'a';
}

function awardedQualifications(school) {
  return new Set(Array.isArray(school && school.qualifications) ? school.qualifications : []);
}

function titlesInPhrase(phrase, awarded) {
  if (typeof phrase !== 'string' || phrase.trim() === '') return [];
  return TITLE_RULES.filter(
    (rule) => awarded.has(rule.qualification) && rule.pattern.test(phrase)
  ).map((rule) => rule.qualification);
}

function titleList(qualifications) {
  const labels = qualifications.map((qualification) => {
    const rule = TITLE_RULES.find((item) => item.qualification === qualification);
    if (!rule) throw new Error(`No Fachschule title for "${qualification}"`);
    return `${article(rule.label)} ${rule.label}`;
  });
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} or ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, or ${labels[labels.length - 1]}`;
}

function vocationalGateReason(qualifications, phrases) {
  const uniquePhrases = [...new Set(phrases)];
  const routeWord = uniquePhrases.length === 1 ? 'Route' : 'Routes';
  const sentence = `${VOCATIONAL_GATE_MARK}${titleList(qualifications)}, which is enough to enter this study program. ${routeWord}: ${uniquePhrases.join('; ')}.`;
  if (sentence.length > 500) {
    throw new Error(`Vocational-gate reason is longer than 500 characters: ${sentence}`);
  }
  return sentence;
}

function withVocationalReason(existingReason, vocationalReason) {
  const existing = typeof existingReason === 'string' ? existingReason.trim() : '';
  const index = existing.indexOf(VOCATIONAL_GATE_MARK);
  const certificate = index === -1 ? existing : existing.slice(0, index).trim();
  if (!certificate) return vocationalReason;
  const merged = `${certificate} ${vocationalReason}`;
  if (merged.length > 500) {
    throw new Error(`Merged gate reason is longer than 500 characters: ${merged}`);
  }
  return merged;
}

function withoutVocationalReason(reason) {
  if (typeof reason !== 'string') return '';
  const index = reason.indexOf(VOCATIONAL_GATE_MARK);
  if (index === -1) return reason.trim();
  return reason.slice(0, index).trim();
}

/**
 * @param {{ key: string, qualifications: string[] }} school
 * @param {Array<{ key: string, degreeLevel: string, routes: Array<{ type: string, label?: { de?: string } }> }>} studyPrograms
 */
function vocationalGatePlan(school, studyPrograms) {
  if (!school || school.key !== FACHSCHULE_KEY) {
    throw new Error(`Vocational gates require ${FACHSCHULE_KEY}`);
  }
  const awarded = awardedQualifications(school);
  const links = [];
  const phraseCounts = new Map();

  function notePhrase(phrase, titles) {
    const current = phraseCounts.get(phrase) || { phrase, titles, count: 0 };
    current.count += 1;
    phraseCounts.set(phrase, current);
  }

  for (const program of studyPrograms) {
    if (!FIRST_DEGREE_LEVELS.has(program.degreeLevel)) continue;
    const routes = Array.isArray(program.routes) ? program.routes : [];
    const phrases = [];
    const titles = new Set();

    for (const route of routes) {
      if (!route || route.type !== 'vocational') continue;
      const phrase = route.label && route.label.de;
      if (typeof phrase !== 'string' || phrase.trim() === '') {
        throw new Error(`${program.key} has a vocational route without a German label`);
      }
      const matched = titlesInPhrase(phrase, awarded);
      notePhrase(phrase.trim(), matched);
      if (matched.length === 0) continue;
      matched.forEach((title) => titles.add(title));
      phrases.push(phrase.trim());
    }

    if (phrases.length === 0) continue;
    if (!program.key) throw new Error('A study program is missing its key');
    const orderedTitles = TITLE_RULES.map((rule) => rule.qualification).filter((title) => titles.has(title));
    links.push({
      fromType: 'schoolform',
      fromId: school.key,
      toType: 'studyProgram',
      toId: program.key,
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: 1,
      reason: vocationalGateReason(orderedTitles, phrases),
    });
  }

  return {
    links,
    phrases: [...phraseCounts.values()].sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase)),
  };
}

function generatedVocationalGateFilter() {
  return {
    fromType: 'schoolform',
    fromId: FACHSCHULE_KEY,
    toType: 'studyProgram',
    relationType: 'leads_to',
    source: 'manual',
    strength: 1,
    reason: { $regex: VOCATIONAL_GATE_MARK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') },
  };
}

module.exports = {
  FACHSCHULE_KEY,
  VOCATIONAL_GATE_MARK,
  titlesInPhrase,
  vocationalGateReason,
  withVocationalReason,
  withoutVocationalReason,
  vocationalGatePlan,
  generatedVocationalGateFilter,
};
