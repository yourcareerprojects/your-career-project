const mongoose = require('mongoose');
const CareerPath = require('./CareerPath');
const Apprenticeship = require('./Apprenticeship');
const SchoolForm = require('./SchoolForm');
const StudyProgram = require('./StudyProgram');
const {
  LINK_ENTITY_TYPES,
  LINK_RELATION_TYPES,
  LINK_SOURCES,
  canonicalizeUndirectedLink,
  isAllowedLinkCombination,
  isSelfLink,
} = require('../../constants/entityLinks');

/**
 * Which document and which field `fromId` / `toId` point at.
 * role uses CareerPath.escoId. The other catalogs use `key`.
 */
const LINK_ENTITY_SPECS = {
  role: { model: CareerPath, idField: 'escoId' },
  apprenticeship: { model: Apprenticeship, idField: 'key' },
  schoolform: { model: SchoolForm, idField: 'key' },
  studyProgram: { model: StudyProgram, idField: 'key' },
};

const ENDPOINT_FIELDS = ['fromType', 'fromId', 'toType', 'toId', 'directed'];
const GUARDED_FIELDS = [...ENDPOINT_FIELDS, 'relationType'];

/**
 * Directed or undirected connection between catalog entities.
 * One document is one connection. See src/constants/entityLinks.js.
 */
const LinkSchema = new mongoose.Schema(
  {
    fromType: {
      type: String,
      required: true,
      enum: LINK_ENTITY_TYPES,
    },
    fromId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 512,
    },
    toType: {
      type: String,
      required: true,
      enum: LINK_ENTITY_TYPES,
    },
    toId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 512,
    },
    relationType: {
      type: String,
      required: true,
      enum: LINK_RELATION_TYPES,
    },
    directed: {
      type: Boolean,
      required: true,
    },
    reason: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    strength: {
      type: Number,
      min: 1,
      max: 3,
      validate: {
        validator(value) {
          return value == null || Number.isInteger(value);
        },
        message: 'strength must be a whole number from 1 to 3',
      },
    },
    source: {
      type: String,
      enum: LINK_SOURCES,
      default: 'manual',
    },
  },
  {
    timestamps: true,
    collection: 'links',
  }
);

LinkSchema.index(
  { fromType: 1, fromId: 1, toType: 1, toId: 1, relationType: 1 },
  { unique: true, name: 'link_endpoints_relation_unique' }
);
LinkSchema.index({ fromType: 1, fromId: 1 }, { name: 'link_from_lookup' });
LinkSchema.index({ toType: 1, toId: 1 }, { name: 'link_to_lookup' });

function hasOwn(object, field) {
  return Boolean(object) && Object.prototype.hasOwnProperty.call(object, field);
}

function isCompleteLink(link) {
  return Boolean(link)
    && LINK_ENTITY_TYPES.includes(link.fromType)
    && LINK_ENTITY_TYPES.includes(link.toType)
    && LINK_RELATION_TYPES.includes(link.relationType)
    && typeof link.directed === 'boolean'
    && typeof link.fromId === 'string'
    && link.fromId.trim() !== ''
    && typeof link.toId === 'string'
    && link.toId.trim() !== '';
}

async function entityExists(type, id) {
  const spec = LINK_ENTITY_SPECS[type];
  if (!spec || typeof id !== 'string' || id.trim() === '') return false;
  const found = await spec.model.exists({ [spec.idField]: id });
  return Boolean(found);
}

/**
 * Normalizes undirected endpoints and checks self-links, the allowed matrix,
 * and that both referenced entities exist. Incomplete values are left for
 * schema validators. Returns whether those checks ran.
 * @param {object} link
 * @returns {Promise<boolean>}
 */
async function assertLinkCanBeStored(link) {
  if (typeof link.fromId === 'string') link.fromId = link.fromId.trim();
  if (typeof link.toId === 'string') link.toId = link.toId.trim();
  if (!isCompleteLink(link)) return false;

  canonicalizeUndirectedLink(link);

  if (isSelfLink(link)) {
    throw new Error('A link cannot connect an entity to itself');
  }
  if (!isAllowedLinkCombination(link.fromType, link.toType, link.relationType)) {
    throw new Error('This fromType, toType, and relationType combination is not allowed');
  }
  if (!(await entityExists(link.fromType, link.fromId))) {
    throw new Error(`No ${link.fromType} exists for id "${link.fromId}"`);
  }
  if (!(await entityExists(link.toType, link.toId))) {
    throw new Error(`No ${link.toType} exists for id "${link.toId}"`);
  }
  return true;
}

const REPLACE_OPS = new Set(['replaceOne', 'findOneAndReplace']);

function readUpdateFields(update) {
  const fields = {};
  if (!update || typeof update !== 'object' || Array.isArray(update)) return fields;

  for (const field of GUARDED_FIELDS) {
    if (hasOwn(update, field)) fields[field] = update[field];
  }
  if (update.$set && typeof update.$set === 'object' && !Array.isArray(update.$set)) {
    for (const field of GUARDED_FIELDS) {
      if (hasOwn(update.$set, field)) fields[field] = update.$set[field];
    }
  }
  return fields;
}

function writeEndpoints(query, next) {
  if (REPLACE_OPS.has(query.op)) {
    const update = query.getUpdate() || {};
    update.fromType = next.fromType;
    update.fromId = next.fromId;
    update.toType = next.toType;
    update.toId = next.toId;
    update.directed = next.directed;
    update.relationType = next.relationType;
    query.setUpdate(update);
    return;
  }

  query.set({
    fromType: next.fromType,
    fromId: next.fromId,
    toType: next.toType,
    toId: next.toId,
    directed: next.directed,
    relationType: next.relationType,
  });
}

function copyEndpoints(link) {
  return {
    fromType: link.fromType,
    fromId: link.fromId,
    toType: link.toType,
    toId: link.toId,
    directed: link.directed,
    relationType: link.relationType,
  };
}

async function enforceLinkQueryUpdate() {
  const update = this.getUpdate();
  if (!update || typeof update !== 'object') return;
  if (Array.isArray(update)) {
    throw new Error('Aggregation pipeline updates are not supported for links');
  }
  if (update.$unset && GUARDED_FIELDS.some((field) => hasOwn(update.$unset, field))) {
    throw new Error('Link endpoints, directed, and relationType cannot be unset');
  }

  this.setOptions({ runValidators: true });
  const fields = readUpdateFields(update);

  if (this.op === 'updateMany') {
    if (ENDPOINT_FIELDS.some((field) => hasOwn(fields, field))) {
      throw new Error(
        'updateMany cannot change link endpoints or directed. Update each link on its own so undirected links stay in canonical order.'
      );
    }
    if (!hasOwn(fields, 'relationType')) return;
    const docs = await this.model.find(this.getFilter()).select('fromType toType').lean();
    for (const doc of docs) {
      if (!isAllowedLinkCombination(doc.fromType, doc.toType, fields.relationType)) {
        throw new Error('This fromType, toType, and relationType combination is not allowed');
      }
    }
    return;
  }

  const existing = await this.model.findOne(this.getFilter()).lean();
  if (!existing && !this.getOptions().upsert) return;

  const next = existing ? copyEndpoints(existing) : {
    fromType: undefined,
    fromId: undefined,
    toType: undefined,
    toId: undefined,
    directed: undefined,
    relationType: undefined,
  };
  for (const field of GUARDED_FIELDS) {
    if (hasOwn(fields, field)) next[field] = fields[field];
  }

  const checked = await assertLinkCanBeStored(next);
  if (!checked) return;

  writeEndpoints(this, next);
}

LinkSchema.pre('validate', async function enforceLinkDocument() {
  await assertLinkCanBeStored(this);
});

LinkSchema.pre('findOneAndUpdate', enforceLinkQueryUpdate);
LinkSchema.pre('updateOne', enforceLinkQueryUpdate);
LinkSchema.pre('updateMany', enforceLinkQueryUpdate);
LinkSchema.pre('replaceOne', enforceLinkQueryUpdate);
LinkSchema.pre('findOneAndReplace', enforceLinkQueryUpdate);

module.exports = mongoose.model('Link', LinkSchema);
module.exports.LINK_ENTITY_TYPES = LINK_ENTITY_TYPES;
module.exports.LINK_RELATION_TYPES = LINK_RELATION_TYPES;
module.exports.LINK_SOURCES = LINK_SOURCES;
module.exports.assertLinkCanBeStored = assertLinkCanBeStored;
