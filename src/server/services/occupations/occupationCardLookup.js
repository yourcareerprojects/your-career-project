const mongoose = require('mongoose');
const CareerPath = require('../../models/CareerPath');
const {
  buildLocalizedSkillsResponses,
  validateSkillPayload,
} = require('../careerPathSkillService');
const { applyLocalizedFieldsToCareerPathPayload } = require('../../utils/localizedResponse');
const { mergeSimulationPoolFilter } = require('../simulation/simulationCareerPathPoolFilter');
const logger = require('../../utils/logger');

/** Discover sessions cap at 15 roles. A little headroom covers a resume plus a later unlock. */
const MAX_OCCUPATION_CARD_LOOKUP = 20;

/**
 * Fields the Discover ranking card actually renders.
 * Role vectors are multi-thousand-float embeddings and must stay out of this read.
 */
const OCCUPATION_CARD_PROJECTION = {
  escoId: 1,
  title: 1,
  description: 1,
  domain: 1,
  altTitles: 1,
  hiddenTitles: 1,
  altTitlesDe: 1,
  hiddenTitlesDe: 1,
  requiredSkills: 1,
  optionalSkills: 1,
  'skillModel.core_skills': 1,
  'skillModel.optional_skills': 1,
  seniority: 1,
  keyResponsibilities: 1,
  keyResponsibilitiesDe: 1,
  skillDomains: 1,
};

/**
 * @param {unknown} rawItems
 * @returns {{ items: Array<{ careerPathId: string, escoId: string }> } | { error: string }}
 */
function normalizeLookupItems(rawItems) {
  if (!Array.isArray(rawItems)) {
    return { error: 'items must be an array' };
  }
  if (rawItems.length > MAX_OCCUPATION_CARD_LOOKUP) {
    return { error: `At most ${MAX_OCCUPATION_CARD_LOOKUP} occupations can be looked up at once` };
  }

  const items = rawItems.map((entry) => {
    if (!entry || typeof entry !== 'object') {
      return { careerPathId: '', escoId: '' };
    }
    return {
      careerPathId: entry.careerPathId ? String(entry.careerPathId).trim() : '',
      escoId: entry.escoId ? String(entry.escoId).trim() : '',
    };
  });
  return { items };
}

/**
 * Role-fit copy still reads legacy core/optional skill title lists.
 * Drop skill weights and extraction metadata.
 * @param {object|null|undefined} skillModel
 */
function slimSkillModel(skillModel) {
  if (!skillModel || typeof skillModel !== 'object') return null;
  const core = Array.isArray(skillModel.core_skills) ? skillModel.core_skills : [];
  const optional = Array.isArray(skillModel.optional_skills) ? skillModel.optional_skills : [];
  if (!core.length && !optional.length) return null;
  return {
    core_skills: core,
    optional_skills: optional,
  };
}

/**
 * @param {object} doc
 * @param {object} skills
 * @param {string} lang
 */
function toOccupationCard(doc, skills, lang) {
  const payloadValidation = validateSkillPayload(skills);
  if (!payloadValidation.valid) {
    logger.error(`[occupations.lookup-batch] invalid skill payload: ${payloadValidation.error}`);
  }

  const localized = applyLocalizedFieldsToCareerPathPayload({
    title: doc.title,
    description: doc.description,
    altTitles: doc.altTitles,
    altTitlesDe: doc.altTitlesDe,
    hiddenTitles: doc.hiddenTitles,
    hiddenTitlesDe: doc.hiddenTitlesDe,
    keyResponsibilities: doc.keyResponsibilities,
    keyResponsibilitiesDe: doc.keyResponsibilitiesDe,
  }, lang, { includeSkillDomains: false });

  const id = String(doc._id);
  return {
    _id: id,
    careerPathId: id,
    escoId: doc.escoId || null,
    title: localized.title ?? null,
    description: localized.description ?? null,
    domain: doc.domain || null,
    altTitles: localized.altTitles || [],
    hiddenTitles: localized.hiddenTitles || [],
    seniority: doc.seniority || null,
    keyResponsibilities: localized.keyResponsibilities || null,
    skillModel: slimSkillModel(doc.skillModel),
    requiredSkills: skills.requiredSkills,
    optionalSkills: skills.optionalSkills,
    skillDomains: skills.skillDomains,
  };
}

/**
 * Lean occupation cards for the unlocked-roles popup.
 * One CareerPath query and one shared skill-label lookup for the whole set.
 *
 * @param {unknown} rawItems
 * @param {string} lang
 * @returns {Promise<
 *   | { ok: true, occupations: Array<{ careerPathId: string|null, escoId: string|null, occupation: object|null }> }
 *   | { ok: false, status: number, error: string }
 * >}
 */
async function lookupOccupationCards(rawItems, lang) {
  const parsed = normalizeLookupItems(rawItems);
  if (parsed.error) {
    return { ok: false, status: 400, error: parsed.error };
  }

  const items = parsed.items;
  if (!items.length) {
    return { ok: true, occupations: [] };
  }

  const ids = [];
  const escoIds = [];
  for (const item of items) {
    if (item.careerPathId && mongoose.isValidObjectId(item.careerPathId)) {
      ids.push(item.careerPathId);
    }
    if (item.escoId) escoIds.push(item.escoId);
  }

  let docs = [];
  if (ids.length || escoIds.length) {
    const or = [];
    if (ids.length) or.push({ _id: { $in: ids } });
    if (escoIds.length) or.push({ escoId: { $in: escoIds } });
    docs = await CareerPath.find(
      mergeSimulationPoolFilter({ $or: or }),
      OCCUPATION_CARD_PROJECTION
    ).lean();
  }

  const localizedList = await buildLocalizedSkillsResponses(docs, lang, logger, {
    allowMissingKeys: true,
  });

  /** @type {Map<string, { doc: object, skills: object }>} */
  const byId = new Map();
  /** @type {Map<string, { doc: object, skills: object }>} */
  const byEsco = new Map();
  docs.forEach((doc, index) => {
    const skills = localizedList[index];
    if (!skills) return;
    const match = { doc, skills };
    byId.set(String(doc._id), match);
    if (doc.escoId) byEsco.set(String(doc.escoId), match);
  });

  const occupations = items.map((item) => {
    const id = item.careerPathId && mongoose.isValidObjectId(item.careerPathId)
      ? item.careerPathId
      : '';
    let match = id ? byId.get(id) : null;
    if (!match && item.escoId) match = byEsco.get(item.escoId) || null;
    if (!match) {
      return {
        careerPathId: item.careerPathId || null,
        escoId: item.escoId || null,
        occupation: null,
      };
    }
    return {
      careerPathId: String(match.doc._id),
      escoId: match.doc.escoId || item.escoId || null,
      occupation: toOccupationCard(match.doc, match.skills, lang),
    };
  });

  return { ok: true, occupations };
}

module.exports = {
  MAX_OCCUPATION_CARD_LOOKUP,
  lookupOccupationCards,
};
