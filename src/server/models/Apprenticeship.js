const mongoose = require('mongoose');
const { OCCUPATION_DOMAIN_VALUES } = require('../../constants/industries');

/** School certificates that allow starting the apprenticeship. A program can accept more than one. */
const APPRENTICESHIP_ENTRY_LEVELS = [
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

/**
 * German apprenticeship programs (Ausbildung). Separate from CareerPath occupations.
 * Occupation links are references only (`relatedEscoIds`, `iscoGroup`).
 */
const ApprenticeshipSchema = new mongoose.Schema(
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
    shortDescription: {
      type: LocalizedStringSchema,
      default: () => ({ en: '', de: null }),
    },
    durationMonths: { type: Number, default: null, min: 0 },
    iscoGroup: {
      type: String,
      default: null,
      trim: true,
      maxlength: 16,
      index: true,
    },
    entryLevel: {
      type: [
        {
          type: String,
          enum: APPRENTICESHIP_ENTRY_LEVELS,
        },
      ],
      default: [],
      index: true,
    },
    domain: {
      type: String,
      enum: OCCUPATION_DOMAIN_VALUES,
      default: null,
      index: true,
    },
    /** Fine Fachschule fields this occupation opens. */
    orientations: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    /** Neighbouring Fachschule fields that still count as einschlägig. */
    adjacentOrientations: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    /** Berufsoberschule fields. Empty until derived from the fine fields. */
    schoolOrientations: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    /** Fachschule titles this occupation opens. Erzieher stays a separate entrance. */
    fachschuleQualifications: {
      type: [{ type: String, trim: true }],
      default: [],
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
    collection: 'apprenticeships',
  }
);

ApprenticeshipSchema.index({ status: 1, entryLevel: 1 });
ApprenticeshipSchema.index({ status: 1, domain: 1 });
ApprenticeshipSchema.index({ relatedEscoIds: 1 });
ApprenticeshipSchema.index(
  { 'title.en': 'text', 'title.de': 'text' },
  { name: 'apprenticeship_title_text' }
);

module.exports = mongoose.model('Apprenticeship', ApprenticeshipSchema);
module.exports.APPRENTICESHIP_ENTRY_LEVELS = APPRENTICESHIP_ENTRY_LEVELS;
