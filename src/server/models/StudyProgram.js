const mongoose = require('mongoose');
const { OCCUPATION_DOMAIN_VALUES } = require('../../constants/industries');

/**
 * staatsexamen is the first state examination, or the only one when a subject
 * is not split. staatsexamen-2 and staatsexamen-3 are later examinations.
 * Their entry is the previous examination.
 */
const STUDY_PROGRAM_DEGREE_LEVELS = [
  'bachelor',
  'master',
  'staatsexamen',
  'staatsexamen-2',
  'staatsexamen-3',
  'diplom',
];

/** Kind of route into one degree. The label names the certificate, the occupation, or the prior degree. */
const STUDY_PROGRAM_ENTRY_ROUTE_TYPES = [
  'abitur',
  'fachabitur',
  'vocational',
  'prior_degree',
];

/** Extra hurdles that are typical for the subject. The university sets the details. */
const STUDY_PROGRAM_ENTRY_CHECKS = [
  'university_specifics',
  'numerus_clausus',
  'aptitude',
  'internship',
  'central_allocation',
];

const LocalizedStringSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    de: { type: String, default: null, trim: true },
  },
  { _id: false }
);

function isEmptyOrBulletList(value) {
  if (!Array.isArray(value) || value.length === 0) return true;
  return value.length >= 3
    && value.length <= 5
    && value.every((item) => typeof item === 'string' && item.trim());
}

/** One way to start a degree, in German and English. */
const EntryRouteLabelSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    de: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const EntryRouteSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: STUDY_PROGRAM_ENTRY_ROUTE_TYPES,
    },
    label: { type: EntryRouteLabelSchema, required: true },
    /** Certificates this route accepts, such as fachabitur or techniker. */
    qualifications: { type: [String], default: [] },
    /** School Fachrichtung or vocational field. Empty when the route is not limited to one. */
    orientations: { type: [String], default: [] },
  },
  { _id: false }
);

const PRIOR_DEGREE_LEVELS = new Set(['master', 'staatsexamen-2', 'staatsexamen-3']);

function routesMatchDegree(routes, degreeLevel) {
  if (!Array.isArray(routes) || routes.length === 0) return true;
  const keys = routes.map((route) => `${route.type}|${route.label && route.label.de}`);
  if (new Set(keys).size !== keys.length) return false;
  if (PRIOR_DEGREE_LEVELS.has(degreeLevel)) {
    return routes.every((route) => route.type === 'prior_degree');
  }
  return routes[0].type === 'abitur'
    && routes.every((route) => route.type !== 'prior_degree');
}

/** Three to five study highlights. Empty until descriptions are filled in. */
const LocalizedBulletListSchema = new mongoose.Schema(
  {
    en: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrBulletList,
    },
    de: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrBulletList,
    },
  },
  { _id: false }
);

/**
 * One German degree (Studiengang). A subject with a bachelor and a master is two
 * documents, joined by subjectKey. key is `${subjectKey}.${degreeLevel}`.
 * Separate from CareerPath occupations and from Apprenticeship (Ausbildung).
 * Occupation links are references only (`relatedEscoIds`, `iscoGroup`).
 */
const StudyProgramSchema = new mongoose.Schema(
  {
    /** Shared id for every degree of one subject, such as stud.informatik. */
    subjectKey: {
      type: String,
      required: true,
      trim: true,
      maxlength: 128,
      index: true,
    },
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 160,
      index: true,
    },
    title: { type: LocalizedStringSchema, required: true },
    /** Alternate names. Free text, more than one allowed. */
    synonyms: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: 128,
        },
      ],
      default: [],
      validate: {
        validator(values) {
          if (!Array.isArray(values)) return false;
          if (values.some((value) => typeof value !== 'string' || !value.trim())) return false;
          return new Set(values).size === values.length;
        },
        message: 'synonyms must be non-empty unique strings',
      },
    },
    /** What the subject covers and what students study, in German and English. */
    shortDescription: {
      type: LocalizedBulletListSchema,
      default: () => ({ en: [], de: [] }),
    },
    /** The one degree this document describes. */
    degreeLevel: {
      type: String,
      required: true,
      enum: STUDY_PROGRAM_DEGREE_LEVELS,
      index: true,
    },
    /** Regelstudienzeit for this degree, in semesters. Empty until it is filled in. */
    standardSemesters: {
      type: Number,
      default: null,
      validate: {
        validator(value) {
          return value == null || (Number.isInteger(value) && value >= 1 && value <= 16);
        },
        message: 'standardSemesters must be a whole number from 1 to 16',
      },
    },
    iscoGroup: {
      type: String,
      default: null,
      trim: true,
      maxlength: 16,
      index: true,
    },
    /**
     * Ways to start this degree.
     * A first degree lists the Abitur and, where they fit, a Fachabitur and a vocational route.
     * A master lists the bachelor degrees that qualify. The same subject comes first.
     * Further subjects are listed where a bachelor in another field commonly qualifies.
     * A broad area, such as any engineering bachelor, stays as text here.
     * A later state examination lists the previous examination in the same subject.
     */
    routes: {
      type: [EntryRouteSchema],
      default: [],
      validate: {
        validator(routes) {
          return routesMatchDegree(routes, this.degreeLevel);
        },
        message: 'routes must list real ways into this degree, without duplicates',
      },
    },
    checks: {
      type: [
        {
          type: String,
          enum: STUDY_PROGRAM_ENTRY_CHECKS,
        },
      ],
      default: [],
      validate: {
        validator(checks) {
          return new Set(checks).size === checks.length;
        },
        message: 'checks must not contain duplicates',
      },
    },
    domain: {
      type: String,
      enum: OCCUPATION_DOMAIN_VALUES,
      default: null,
      index: true,
    },
    /** CareerPath.escoId values this program leads to. References only. */
    relatedEscoIds: { type: [String], default: [] },
    externalId: {
      type: String,
      default: null,
      trim: true,
      maxlength: 128,
      index: true,
    },
    source: { type: String, default: null, trim: true, maxlength: 64 },
    sourceVersion: { type: String, default: null, trim: true, maxlength: 64 },
    status: {
      type: String,
      enum: ['active', 'deprecated'],
      default: 'active',
      index: true,
    },
  },
  {
    timestamps: true,
    collection: 'studyprograms',
  }
);

StudyProgramSchema.pre('validate', function alignStudyProgramKey() {
  if (typeof this.subjectKey !== 'string' || typeof this.degreeLevel !== 'string') return;
  const expected = `${this.subjectKey}.${this.degreeLevel}`;
  if (this.key !== expected) {
    this.invalidate('key', `key must be ${expected}`);
  }
});

StudyProgramSchema.index(
  { subjectKey: 1, degreeLevel: 1 },
  { unique: true, name: 'studyprogram_subject_degree_unique' }
);
StudyProgramSchema.index({ status: 1, degreeLevel: 1 });
StudyProgramSchema.index({ status: 1, 'routes.type': 1 });
StudyProgramSchema.index({ status: 1, checks: 1 });
StudyProgramSchema.index({ status: 1, domain: 1 });
StudyProgramSchema.index({ relatedEscoIds: 1 });
StudyProgramSchema.index(
  { 'title.en': 'text', 'title.de': 'text' },
  { name: 'studyprogram_title_text' }
);

module.exports = mongoose.model('StudyProgram', StudyProgramSchema);
module.exports.STUDY_PROGRAM_DEGREE_LEVELS = STUDY_PROGRAM_DEGREE_LEVELS;
module.exports.STUDY_PROGRAM_ENTRY_ROUTE_TYPES = STUDY_PROGRAM_ENTRY_ROUTE_TYPES;
module.exports.STUDY_PROGRAM_ENTRY_CHECKS = STUDY_PROGRAM_ENTRY_CHECKS;
