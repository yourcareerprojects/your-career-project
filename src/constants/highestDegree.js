/**
 * Allowed values for profile.seniority.highestDegree (API, Mongoose, express-validator, UI).
 * School-form Abschlüsse come from SCHOOL_FORM_QUALIFICATIONS.
 * Study degrees stay selectable because a school form does not award them.
 * Legacy slugs stay valid for profiles saved before this list.
 */
const { SCHOOL_FORM_QUALIFICATIONS } = require('./schoolFormQualifications');

const SCHOOL_FORM_QUALIFICATION_LABELS = {
  none: 'No qualification',
  hauptschulabschluss: 'Hauptschulabschluss',
  realschulabschluss: 'Realschulabschluss',
  schulischer_berufsabschluss: 'School-based vocational qualification',
  anerkannter_ausbildungsberuf: 'Recognized vocational qualification',
  fachabitur: 'Fachabitur',
  fachgebundene_hochschulreife: 'Subject-restricted university entrance qualification',
  abitur: 'Abitur',
  techniker: 'Techniker',
  meister: 'Meister',
  fachwirt: 'Fachwirt',
  staatlich_gepruefter_betriebswirt: 'Staatlich geprüfte*r Betriebswirt*in',
  staatlich_anerkannter_erzieher: 'Staatlich anerkannte*r Erzieher*in',
};

const HIGHER_EDUCATION_DEGREE_OPTIONS = [
  { value: 'bachelors', label: "Bachelor's" },
  { value: 'masters', label: "Master's" },
  { value: 'phd', label: 'PhD' },
  { value: 'staatsexamen', label: 'Staatsexamen' },
];

const HIGHEST_DEGREE_OPTIONS = [
  ...SCHOOL_FORM_QUALIFICATIONS.map((value) => ({
    value,
    label: SCHOOL_FORM_QUALIFICATION_LABELS[value],
  })),
  ...HIGHER_EDUCATION_DEGREE_OPTIONS,
];

/** Stored on older profiles. Valid on read and save, omitted from the selector. */
const LEGACY_HIGHEST_DEGREE_OPTIONS = [
  { value: 'high_school', label: 'High school' },
  { value: 'ausbildung', label: 'Ausbildung' },
  { value: 'associate', label: 'Associate' },
  { value: 'professional', label: 'Professional degree' },
];

const HIGHEST_DEGREE_ALLOWED = [
  ...HIGHEST_DEGREE_OPTIONS.map((option) => option.value),
  ...LEGACY_HIGHEST_DEGREE_OPTIONS.map((option) => option.value),
];

const HIGHEST_DEGREE_ENUM_WITH_EMPTY = ['', ...HIGHEST_DEGREE_ALLOWED];

const HIGHEST_DEGREE_LABEL_BY_VALUE = Object.fromEntries(
  [...HIGHEST_DEGREE_OPTIONS, ...LEGACY_HIGHEST_DEGREE_OPTIONS].map((option) => [option.value, option.label])
);

function highestDegreeLabel(value) {
  const key = String(value || '').trim();
  if (!key) return '';
  return HIGHEST_DEGREE_LABEL_BY_VALUE[key] || key;
}

/** Selector options, plus the current stored value when it is a legacy slug. */
function highestDegreeOptionsForValue(currentValue) {
  const value = String(currentValue || '').trim();
  if (!value || HIGHEST_DEGREE_OPTIONS.some((option) => option.value === value)) {
    return HIGHEST_DEGREE_OPTIONS;
  }
  const legacy = LEGACY_HIGHEST_DEGREE_OPTIONS.find((option) => option.value === value);
  if (!legacy) return [...HIGHEST_DEGREE_OPTIONS, { value, label: highestDegreeLabel(value) }];
  return [...HIGHEST_DEGREE_OPTIONS, legacy];
}

/** Map free text or LLM output to a dropdown value (aligned with server document extraction). */
function inferHighestDegreeFromText(value) {
  const existing = String(value || '').trim();
  if (existing && HIGHEST_DEGREE_ALLOWED.includes(existing)) return existing;
  const t = String(value || '').toLowerCase();
  if (/\bph\.?d\b|doctorate|doctoral/.test(t)) return 'phd';
  if (/\bmaster\b|msc|m\.?sc|mba/.test(t)) return 'masters';
  if (/\bbachelor\b|bsc|b\.?sc|ba\b/.test(t)) return 'bachelors';
  if (/staatsexamen|state examination/.test(t)) return 'staatsexamen';
  if (/fachgebundene[nrs]? hochschulreife/.test(t)) return 'fachgebundene_hochschulreife';
  if (/allgemeine[nrs]? hochschulreife/.test(t)) return 'abitur';
  if (/fachabitur|fachhochschulreife/.test(t)) return 'fachabitur';
  if (/\babitur\b|\bhochschulreife\b/.test(t)) return 'abitur';
  if (/\bmeister/.test(t)) return 'meister';
  if (/\btechniker/.test(t)) return 'techniker';
  if (/fachwirt/.test(t)) return 'fachwirt';
  if (/betriebswirt/.test(t)) return 'staatlich_gepruefter_betriebswirt';
  if (/erzieher/.test(t)) return 'staatlich_anerkannter_erzieher';
  if (/schulischer berufsabschluss|berufsfachschule/.test(t)) return 'schulischer_berufsabschluss';
  if (/anerkannter ausbildungsberuf|\bausbildung\b|berufsausbildung|\blehre\b/.test(t)) {
    return 'anerkannter_ausbildungsberuf';
  }
  if (/realschulabschluss|mittlerer schulabschluss|mittlere reife|realschule/.test(t)) return 'realschulabschluss';
  if (/hauptschulabschluss|hauptschule/.test(t)) return 'hauptschulabschluss';
  if (/associate/.test(t)) return 'associate';
  if (/high school|secondary/.test(t)) return 'abitur';
  if (/professional degree/.test(t)) return 'professional';
  return '';
}

module.exports = {
  HIGHEST_DEGREE_OPTIONS,
  HIGHEST_DEGREE_ALLOWED,
  HIGHEST_DEGREE_ENUM_WITH_EMPTY,
  HIGHEST_DEGREE_LABEL_BY_VALUE,
  highestDegreeLabel,
  highestDegreeOptionsForValue,
  inferHighestDegreeFromText,
};
