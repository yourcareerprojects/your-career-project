/**
 * Certificate gates from a school form to an apprenticeship or a first degree.
 * One directed leads_to link per pair. Strength 1 means the certificate is enough to enter.
 * Vocational routes, master programs, and professional titles stay out of this pass.
 */

const QUALIFICATION_ORDER = [
  'hauptschulabschluss',
  'realschulabschluss',
  'fachabitur',
  'fachgebundene_hochschulreife',
  'abitur',
];

/** School qualification → apprenticeship entryLevel value. */
const APPRENTICESHIP_ENTRY_BY_QUALIFICATION = {
  hauptschulabschluss: 'hauptschule',
  realschulabschluss: 'realschule',
  fachabitur: 'fachabitur',
  fachgebundene_hochschulreife: 'abitur',
  abitur: 'abitur',
};

/** School qualification → study-program route type. First degrees only. */
const STUDY_ROUTE_BY_QUALIFICATION = {
  fachabitur: 'fachabitur',
  fachgebundene_hochschulreife: 'abitur',
  abitur: 'abitur',
};

const FIRST_DEGREE_LEVELS = new Set(['bachelor', 'staatsexamen']);

const QUALIFICATION_LABELS = {
  hauptschulabschluss: 'Hauptschulabschluss',
  realschulabschluss: 'Realschulabschluss',
  fachabitur: 'Fachabitur',
  fachgebundene_hochschulreife: 'fachgebundene Hochschulreife',
  abitur: 'Abitur',
};

const CERTIFICATE_GATE_REASON_MARK = 'meets the entrance requirement for this';

function article(label) {
  return /^[aeiou]/i.test(label) ? 'an' : 'a';
}

function qualificationList(qualifications) {
  const labels = qualifications.map((qualification) => {
    const label = QUALIFICATION_LABELS[qualification];
    if (!label) throw new Error(`No label for qualification "${qualification}"`);
    return `${article(label)} ${label}`;
  });
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} or ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, or ${labels[labels.length - 1]}`;
}

function certificateGateReason(qualifications, targetKind) {
  const list = qualificationList(qualifications);
  const sentence = `${list.charAt(0).toUpperCase()}${list.slice(1)} from this school ${CERTIFICATE_GATE_REASON_MARK} ${targetKind}.`;
  if (sentence.length > 500) {
    throw new Error(`Certificate-gate reason is longer than 500 characters: ${sentence}`);
  }
  return sentence;
}

function orderedQualifications(qualifications) {
  const present = new Set(qualifications);
  return QUALIFICATION_ORDER.filter((qualification) => present.has(qualification));
}

function matchingQualifications(schoolQualifications, accepted) {
  return orderedQualifications(schoolQualifications).filter((qualification) => accepted.has(qualification));
}

/**
 * @param {Array<{key: string, qualifications: string[]}>} schools
 * @param {Array<{key: string, entryLevel: string[]}>} apprenticeships
 * @param {Array<{key: string, degreeLevel: string, routes: Array<{type: string}>}>} studyPrograms
 * @returns {object[]}
 */
function certificateGateLinks(schools, apprenticeships, studyPrograms) {
  const links = [];
  const seen = new Set();

  function add(link) {
    const id = [link.fromId, link.toType, link.toId].join('|');
    if (seen.has(id)) {
      throw new Error(`Duplicate certificate gate: ${id}`);
    }
    seen.add(id);
    links.push(link);
  }

  for (const school of schools) {
    const qualifications = Array.isArray(school.qualifications) ? school.qualifications : [];
    if (!school.key) throw new Error('A school form is missing its key');

    for (const apprenticeship of apprenticeships) {
      const entry = new Set(Array.isArray(apprenticeship.entryLevel) ? apprenticeship.entryLevel : []);
      const accepted = new Set();
      for (const qualification of qualifications) {
        const level = APPRENTICESHIP_ENTRY_BY_QUALIFICATION[qualification];
        if (level && entry.has(level)) accepted.add(qualification);
      }
      const matched = matchingQualifications(qualifications, accepted);
      if (matched.length === 0) continue;
      if (!apprenticeship.key) throw new Error('An apprenticeship is missing its key');
      add({
        fromType: 'schoolform',
        fromId: school.key,
        toType: 'apprenticeship',
        toId: apprenticeship.key,
        relationType: 'leads_to',
        directed: true,
        source: 'manual',
        strength: 1,
        reason: certificateGateReason(matched, 'apprenticeship'),
      });
    }

    for (const program of studyPrograms) {
      if (!FIRST_DEGREE_LEVELS.has(program.degreeLevel)) continue;
      const routeTypes = new Set(
        (Array.isArray(program.routes) ? program.routes : []).map((route) => route && route.type)
      );
      const accepted = new Set();
      for (const qualification of qualifications) {
        const routeType = STUDY_ROUTE_BY_QUALIFICATION[qualification];
        if (routeType && routeTypes.has(routeType)) accepted.add(qualification);
      }
      const matched = matchingQualifications(qualifications, accepted);
      if (matched.length === 0) continue;
      if (!program.key) throw new Error('A study program is missing its key');
      add({
        fromType: 'schoolform',
        fromId: school.key,
        toType: 'studyProgram',
        toId: program.key,
        relationType: 'leads_to',
        directed: true,
        source: 'manual',
        strength: 1,
        reason: certificateGateReason(matched, 'study program'),
      });
    }
  }

  return links;
}

function generatedCertificateGateFilter() {
  return {
    fromType: 'schoolform',
    toType: { $in: ['apprenticeship', 'studyProgram'] },
    relationType: 'leads_to',
    source: 'manual',
    strength: 1,
    reason: {
      $regex: `${CERTIFICATE_GATE_REASON_MARK} (apprenticeship|study program)\\.$`,
    },
  };
}

module.exports = {
  QUALIFICATION_ORDER,
  APPRENTICESHIP_ENTRY_BY_QUALIFICATION,
  STUDY_ROUTE_BY_QUALIFICATION,
  FIRST_DEGREE_LEVELS,
  CERTIFICATE_GATE_REASON_MARK,
  certificateGateReason,
  certificateGateLinks,
  generatedCertificateGateFilter,
};
