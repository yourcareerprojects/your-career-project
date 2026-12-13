const mongoose = require('mongoose');
const { LINK_ENTITY_TYPES } = require('../../constants/entityLinks');
const { endpointPairIsComplete } = require('../../constants/catalogEndpoint');

const pathEndpointPairValidator = {
  validator() {
    return endpointPairIsComplete(this);
  },
  message: 'entityType and entityId must both be set or both be empty',
};

const SnapshotEndDateSchema = new mongoose.Schema(
  {
    month: { type: Number, min: 1, max: 12, default: null },
    year: { type: Number, min: 1900, max: 2100, default: null },
  },
  { _id: false }
);

const SnapshotCredentialSchema = new mongoose.Schema(
  {
    qualification: { type: String, default: null, trim: true },
    orientation: { type: String, default: null, trim: true },
    /** Fachschule Techniker or Betriebswirt course that also awards the Fachabitur. */
    includesFachabitur: { type: Boolean },
    /** Fachoberschule entered directly because the apprenticeship matches the field. */
    directEntry: { type: Boolean },
  },
  { _id: false }
);

const SnapshotSchema = new mongoose.Schema(
  {
    title: {
      en: { type: String, default: '' },
      de: { type: String, default: null },
    },
    shortDescription: {
      en: { type: String, default: '' },
      de: { type: String, default: null },
    },
    category: { type: String, default: '' },
    endDate: { type: SnapshotEndDateSchema, default: null },
    /** Leaving certificate and Fachrichtung, when this step is a school form. */
    credential: { type: SnapshotCredentialSchema, default: null },
  },
  { _id: false }
);

const PuzzleNodeSchema = new mongoose.Schema(
  {
    instanceId: { type: String, required: true },
    /**
     * Shared id for one profile step. The same step on every career path
     * carries this id, so the profile page and PuzzlePATH stay one path.
     */
    profileStepId: { type: String, default: null },
    pieceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PuzzlePiece',
      required: true,
    },
    pieceKey: { type: String, required: true, trim: true },
    /**
     * Catalog item this step stands for. Same ids as the links collection.
     * Null for narrative seeds (edu.*, exp.*, profile.custom) that are not a
     * school form, apprenticeship, study program, or role.
     */
    entityType: {
      type: String,
      enum: LINK_ENTITY_TYPES,
      default: null,
      validate: pathEndpointPairValidator,
    },
    entityId: {
      type: String,
      default: null,
      trim: true,
      maxlength: 512,
      validate: pathEndpointPairValidator,
    },
    parentInstanceId: { type: String, default: null },
    locked: { type: Boolean, default: false },
    source: {
      type: String,
      enum: ['profile', 'user', 'ai_suggestion'],
      default: 'user',
    },
    addedAt: { type: Date, default: Date.now },
    snapshot: { type: SnapshotSchema, default: () => ({}) },
  },
  { _id: false }
);

const PuzzlePathSchema = new mongoose.Schema(
  {
    pathId: { type: String, required: true },
    title: { type: String, default: null },
    isFavorite: { type: Boolean, default: false },
    /**
     * Set on a temporary working copy of a saved path. Edits land here until
     * the user saves over the original, saves a copy, or discards them.
     */
    editSourcePathId: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    /**
     * Open hole in the spine. The step `gapBeforeInstanceId` stays on the path,
     * and new pieces are inserted after `gapAfterInstanceId` until one of them
     * reaches that step. Both are null when the path is connected.
     */
    gapBeforeInstanceId: { type: String, default: null },
    gapAfterInstanceId: { type: String, default: null },
    /**
     * Set when the user adds, edits, or removes a profile step.
     * CV seeding only replaces a path that is still the automatic education/experience seed.
     */
    profileStepsUserEdited: { type: Boolean, default: false },
    nodes: { type: [PuzzleNodeSchema], default: [] },
  },
  { _id: false }
);

const CareerPuzzleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    market: {
      type: String,
      default: 'dach',
    },
    language: {
      type: String,
      enum: ['en', 'de'],
      default: 'de',
    },
    activePathId: {
      type: String,
      required: true,
    },
    paths: {
      type: [PuzzlePathSchema],
      default: [],
    },
    comparisonPathIds: {
      type: [String],
      default: [],
    },
    uiMode: {
      type: String,
      enum: ['spine', 'timeline', 'graph'],
      default: 'spine',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CareerPuzzle', CareerPuzzleSchema);
