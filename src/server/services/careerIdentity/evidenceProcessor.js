/**
 * EvidenceProcessor — turns coaching, profile, CV, and cool-mark signals
 * into normalized IdentityEvidence records keyed by trait id.
 *
 * Trait discovery runs through the unified pipeline in evidenceAggregation.js.
 * Extension point: future AI sources plug in via processAdditionalEvidence().
 */

const crypto = require('crypto');
const { aggregateSemanticEvidence } = require('./evidenceAggregation');
const { pushEvidence, textBlob, stableId } = require('./evidenceTextUtils');
const {
  getEvaluationFlow,
  isExplorationRankingRole,
  listEvaluationFlowRoles,
} = require('../../utils/evaluationFlowRoles');

/**
 * Future AI / coaching / journal sources can call this with pre-shaped evidence.
 * @param {Map<string, Array>} bucket
 * @param {{ traitId: string, evidence: object }[]} items
 */
function processAdditionalEvidence(bucket, items) {
  for (const item of items || []) {
    if (!item?.traitId || !item?.evidence) continue;
    pushEvidence(bucket, item.traitId, item.evidence);
  }
}

/**
 * Run all evidence sources through the unified semantic pipeline.
 * @returns {Promise<{ evidenceByTrait: Map<string, Array> }>}
 */
async function processUserEvidence(user, options = {}) {
  const { evidenceByTrait } = await aggregateSemanticEvidence(user, options);

  if (Array.isArray(options.additionalEvidence) && options.additionalEvidence.length) {
    processAdditionalEvidence(evidenceByTrait, options.additionalEvidence);
  }

  return { evidenceByTrait };
}

function coolRoleIds(result) {
  const flow = getEvaluationFlow(result);
  if (!flow) return [];
  const ids = [];
  for (const role of listEvaluationFlowRoles(flow)) {
    const key = String(role?.userEvaluation || '').trim().toLowerCase();
    if (key !== 'keep' && key !== 'cool') continue;
    if (isExplorationRankingRole(role)) continue;
    const id = role.escoId || role.id || role.stepId || role.careerPathId || '';
    if (id) ids.push(String(id));
  }
  return ids.sort();
}

/**
 * Fingerprint of user fields that should trigger a refresh when changed.
 */
function computeSourceFingerprint(user) {
  const profile = user?.profile || {};
  const payload = {
    coaching: {
      workEnjoyMost: profile.userIdentityAnswers?.workEnjoyMost || '',
      topicsIndustriesInterest: profile.userIdentityAnswers?.topicsIndustriesInterest || '',
      naturallyGoodAt: profile.userIdentityAnswers?.naturallyGoodAt || '',
      workEnvironmentFit: profile.userIdentityAnswers?.workEnvironmentFit || '',
      workingLifeAchievement: profile.userIdentityAnswers?.workingLifeAchievement || '',
      desiredWork: profile.desiredWorkReflection?.lines || [],
      values: profile.valuesReflection?.lines || [],
      learning: profile.learningReflection?.lines || [],
      futureLife: profile.futureLifeReflection?.lines || [],
      roleModels: profile.roleModelReflection?.lines || [],
      slowdown: profile.slowdownReflection?.lines || [],
    },
    structured: profile.structuredUserInfo || {},
    seniority: profile.seniority || {},
    docs: (profile.documents || []).map((d) => ({
      id: d._id || d.path,
      status: d.extractionStatus,
      semantic: d.semanticEnrichmentStatus,
    })),
    simCount: Array.isArray(user?.simulationResults) ? user.simulationResults.length : 0,
    coolMarks: (user?.puzzleJobSaves || [])
      .filter((row) => row?.fromRanking !== true)
      .map((row) => ({
        entityType: row?.entityType || '',
        entityId: row?.entityId || '',
        userEvaluation: row?.userEvaluation || 'keep',
        title: row?.title || null,
      })),
    lastSim: user?.lastSimulationResult?._id || user?.lastSimulationResult?.updatedAt || null,
    lastSimCool: coolRoleIds(user?.lastSimulationResult),
    savedSimCool: (user?.simulationResults || []).slice(-5).map((sim) => ({
      id: sim.id || sim._id || null,
      cool: coolRoleIds(sim),
    })),
    simRatings: (user?.simulationResults || []).slice(-5).map((sim) => ({
      id: sim.id || sim._id,
      updatedAt: sim.updatedAt || sim.timestamp || null,
      evals: [
        ...(sim.results?.nextSteps || []),
        ...(sim.results?.outsideTheBox || []),
      ]
        .slice(0, 40)
        .map((role) => ({
          id: role.stepId || role.escoId || role.id,
          eval: role.userEvaluation || null,
        })),
    })),
  };
  return crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

module.exports = {
  processUserEvidence,
  processAdditionalEvidence,
  computeSourceFingerprint,
  textBlob,
  stableId,
};
