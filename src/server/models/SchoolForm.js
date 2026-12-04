const mongoose = require('mongoose');
const { SCHOOL_FORM_QUALIFICATIONS } = require('../../constants/schoolFormQualifications');

/** One classification. Allgemeinbildend, beruflich, or Zweiter Bildungsweg. */
const SCHOOL_FORM_CATEGORIES = [
  'allgemeinbildend',
  'beruflich',
  'zweiter_bildungsweg',
];

/** School certificates that allow starting this school form. A form can accept more than one. */
const SCHOOL_FORM_ENTRY_LEVELS = [
  'none',
  'hauptschule',
  'realschule',
  'fachabitur',
  'abitur',
];

const LocalizedStringSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    de: { type: String, default: null, trim: true },
  },
  { _id: false }
);

function isEmptyOrThreeBullets(value) {
  if (!Array.isArray(value) || value.length === 0) return true;
  return value.length === 3 && value.every((item) => typeof item === 'string' && item.trim());
}

function isEmptyOrShortBulletList(value) {
  if (!Array.isArray(value) || value.length === 0) return true;
  return value.length <= 5 && value.every((item) => typeof item === 'string' && item.trim());
}

/** Optional localized text. Empty until it is filled in. */
const OptionalLocalizedStringSchema = new mongoose.Schema(
  {
    en: { type: String, default: '', trim: true },
    de: { type: String, default: '', trim: true },
  },
  { _id: false }
);

/** Up to five notes. Empty when there is nothing further to say. */
const OptionalLocalizedBulletListSchema = new mongoose.Schema(
  {
    en: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrShortBulletList,
    },
    de: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrShortBulletList,
    },
  },
  { _id: false }
);

/** Three highlights of the school form. Empty until descriptions are filled in. */
const LocalizedBulletListSchema = new mongoose.Schema(
  {
    en: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrThreeBullets,
    },
    de: {
      type: [{ type: String, trim: true }],
      default: [],
      validate: isEmptyOrThreeBullets,
    },
  },
  { _id: false }
);

/**
 * German school types (Schulformen). Separate from StudyProgram (Studiengänge)
 * and from Apprenticeship (Ausbildung).
 * Occupation links are references only (`relatedEscoIds`).
 */
const SchoolFormSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 128,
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
    /** What the school form is and which certificates it can lead to. */
    shortDescription: {
      type: LocalizedBulletListSchema,
      default: () => ({ en: [], de: [] }),
    },
    category: {
      type: String,
      enum: SCHOOL_FORM_CATEGORIES,
      default: null,
      index: true,
    },
    durationMonths: { type: Number, default: null, min: 0 },
    /** Usual full course in plain language, beside the month count. */
    usualCourse: {
      type: OptionalLocalizedStringSchema,
      default: () => ({ en: '', de: '' }),
    },
    /** Exceptions to the usual course. Empty when the month count already covers it. */
    specialities: {
      type: OptionalLocalizedBulletListSchema,
      default: () => ({ en: [], de: [] }),
      validate: {
        validator(value) {
          const de = Array.isArray(value?.de) ? value.de : [];
          const en = Array.isArray(value?.en) ? value.en : [];
          return de.length === en.length;
        },
        message: 'specialities must have the same number of German and English bullets',
      },
    },
    entryLevel: {
      type: [
        {
          type: String,
          enum: SCHOOL_FORM_ENTRY_LEVELS,
        },
      ],
      default: [],
      index: true,
    },
    /** Further conditions for starting, shown with the entry certificates. */
    entryRequirement: {
      type: OptionalLocalizedStringSchema,
      default: () => ({ en: '', de: '' }),
    },
    qualifications: {
      type: [
        {
          type: String,
          enum: SCHOOL_FORM_QUALIFICATIONS,
        },
      ],
      default: [],
      index: true,
      validate: {
        validator(values) {
          return new Set(values).size === values.length;
        },
        message: 'qualifications must not contain duplicates',
      },
    },
    /** CareerPath.escoId values this school form leads to. References only. */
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
    collection: 'schoolforms',
  }
);

SchoolFormSchema.index({ status: 1, category: 1 });
SchoolFormSchema.index({ status: 1, entryLevel: 1 });
SchoolFormSchema.index({ status: 1, qualifications: 1 });
SchoolFormSchema.index({ relatedEscoIds: 1 });
SchoolFormSchema.index({ synonyms: 1 });
SchoolFormSchema.index(
  { 'title.en': 'text', 'title.de': 'text', synonyms: 'text' },
  { name: 'schoolform_title_text' }
);

module.exports = mongoose.model('SchoolForm', SchoolFormSchema);
module.exports.SCHOOL_FORM_CATEGORIES = SCHOOL_FORM_CATEGORIES;
module.exports.SCHOOL_FORM_ENTRY_LEVELS = SCHOOL_FORM_ENTRY_LEVELS;
module.exports.SCHOOL_FORM_QUALIFICATIONS = SCHOOL_FORM_QUALIFICATIONS;
