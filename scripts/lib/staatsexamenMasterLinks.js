/**
 * Reviewed links from a first Staatsexamen to a master.
 * Strength 3: the master is the same qualification in federal states that use bachelor and master.
 * Strength 2: a recognized route into that master, or a partial overlap with the same-subject master.
 * Strength 1: a broader route that is not a listed prior degree.
 * Medicine, pharmacy, dentistry, and veterinary medicine stay on the next section.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');

const SAME_SUBJECT_ALTERNATIVE = 'Same academic qualification: the state exam in some federal states, the master in others.';
const THEOLOGY_ALTERNATIVE = 'Both are full academic forms of this subject. The church examination is a separate exam and is not in the catalog.';
const SPORT_ALTERNATIVE = 'The state exam is the sports-teaching form. The master also covers sports psychology, so the overlap is partial.';
const TEACHING_TO_EDUCATION = 'The first state examination in this teaching subject is a broader route into a master in education science.';

const TEACHER_SUBJECTS = [
  'arbeitslehre-wirtschaftslehre',
  'berufs-und-wirtschaftspaedagogik',
  'berufsbezogene-fremdsprachenausbildung',
  'ev-religionspaedagogik-kirchliche-bildungsarbeit',
  'grundschul-primaerstufenpaedagogik',
  'kunstpaedagogik',
  'lernbereich-geisteswissenschaften',
  'lernbereich-gesellschaftslehre',
  'lernbereich-naturwissenschaft-sachunterricht',
  'lernbereich-technik',
  'musikpaedagogik',
  'sachunterricht-einschliesslich-schulgarten',
  'schulpaedagogik',
  'sonderpaedagogik',
  'sozialkunde',
  'werken-technisch-technologie',
  'werkerziehung',
  'wirtschaftspaedagogik',
];

const PARTIAL_SAME_SUBJECT = [
  {
    subject: 'evangelische-theologie-religionslehre',
    reason: THEOLOGY_ALTERNATIVE,
  },
  {
    subject: 'islamische-studien-islamische-theologie',
    reason: THEOLOGY_ALTERNATIVE,
  },
  {
    subject: 'katholische-theologie',
    reason: THEOLOGY_ALTERNATIVE,
  },
  {
    subject: 'sportpaedagogik-sportpsychologie',
    reason: SPORT_ALTERNATIVE,
  },
];

function examKey(subject) {
  return `stud.${subject}.staatsexamen`;
}

function masterKey(subject) {
  return `stud.${subject}.master`;
}

function row(fromId, toId, relationType, directed, strength, reason) {
  return {
    fromType: 'studyProgram',
    fromId,
    toType: 'studyProgram',
    toId,
    relationType,
    directed,
    source: 'manual',
    strength,
    reason,
  };
}

const LINKS = [
  ...TEACHER_SUBJECTS.map((subject) => row(
    examKey(subject),
    masterKey(subject),
    'alternative',
    false,
    3,
    SAME_SUBJECT_ALTERNATIVE
  )),
  ...PARTIAL_SAME_SUBJECT.map((item) => row(
    examKey(item.subject),
    masterKey(item.subject),
    'alternative',
    false,
    2,
    item.reason
  )),
  row(
    'stud.evangelische-theologie-religionslehre.staatsexamen',
    'stud.diakoniewissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Evangelische Theologie, Religionslehre is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.evangelische-theologie-religionslehre.staatsexamen',
    'stud.religionswissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Evangelische Theologie, Religionslehre is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.islamische-studien-islamische-theologie.staatsexamen',
    'stud.islamwissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Islamische Studien / Islamische Theologie is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.islamische-studien-islamische-theologie.staatsexamen',
    'stud.religionswissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Islamische Studien / Islamische Theologie is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.katholische-theologie.staatsexamen',
    'stud.caritaswissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Katholische Theologie is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.katholische-theologie.staatsexamen',
    'stud.religionswissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Katholische Theologie is a recognized route into this master. The first state examination covers that bachelor.'
  ),
  row(
    'stud.rechtswissenschaft.staatsexamen',
    'stud.wirtschaftsrecht.master',
    'leads_to',
    true,
    2,
    'The first state examination in law is a recognized entry into a business-law master. Law has no bachelor in this catalog. The usual next step remains the second state examination.'
  ),
  row(
    'stud.sportpaedagogik-sportpsychologie.staatsexamen',
    'stud.sportwissenschaft.master',
    'leads_to',
    true,
    2,
    'The bachelor in Sportpädagogik / Sportpsychologie is a recognized route into this master. The first state examination is the sports-teaching form of that subject.'
  ),
  row(
    'stud.rechtswissenschaft.staatsexamen',
    'stud.verwaltungswissenschaft-wesen.master',
    'leads_to',
    true,
    1,
    'Some public-administration masters accept the first law exam. This catalog\'s recognized entries are the administrative bachelors.'
  ),
  row(
    'stud.lebensmittelchemie.staatsexamen',
    'stud.chemie.master',
    'leads_to',
    true,
    1,
    'The first food-chemistry exam is a full chemistry qualification. A chemistry master usually asks for a chemistry bachelor, and the usual next step is the second examination.'
  ),
  row(
    'stud.lebensmittelchemie.staatsexamen',
    'stud.lebensmitteltechnologie.master',
    'leads_to',
    true,
    1,
    'Food technology is a neighboring subject. This catalog\'s recognized entries are nutrition science and brewing technology.'
  ),
  ...TEACHER_SUBJECTS.map((subject) => row(
    examKey(subject),
    'stud.erziehungswissenschaften-paedagogik.master',
    'leads_to',
    true,
    1,
    TEACHING_TO_EDUCATION
  )),
];

function staatsexamenMasterLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const stored = canonicalizeUndirectedLink({ ...link });
    const key = `${stored.fromId}|${stored.toId}|${stored.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate Staatsexamen master link: ${key}`);
    seen.add(key);
    if (![1, 2, 3].includes(stored.strength)) {
      throw new Error(`${key}: strength must be 1, 2, or 3`);
    }
    return stored;
  });
}

function generatedStaatsexamenMasterFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'studyProgram',
    source: 'manual',
    reason: { $in: [...new Set(LINKS.map((link) => link.reason))] },
  };
}

module.exports = {
  TEACHER_SUBJECTS,
  SAME_SUBJECT_ALTERNATIVE,
  THEOLOGY_ALTERNATIVE,
  SPORT_ALTERNATIVE,
  TEACHING_TO_EDUCATION,
  staatsexamenMasterLinks,
  generatedStaatsexamenMasterFilter,
};
