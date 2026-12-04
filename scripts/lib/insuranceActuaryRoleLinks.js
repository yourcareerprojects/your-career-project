/**
 * Reviewed links for the insurance actuary.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Aktuar is an alternate title of Versicherungsmathematiker and is not linked separately.
 * The risk-leadership, data-science, and consulting steps already sit on Aktuar.
 * The excluded biometrician is not used.
 * The assistant statistician is not a second statistics target.
 * Chefaktuar is not stored.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');
const { managementRoleLinks } = require('./managementRoleLinks');
const { unlinkedRoleLinks } = require('./unlinkedRoleLinks');
const { threeKindRoleLinks } = require('./threeKindRoleLinks');
const { remainingUnlinkedRoleLinks } = require('./remainingUnlinkedRoleLinks');
const { wildlifeResearchRoleLinks } = require('./wildlifeResearchRoleLinks');
const { vehicleReuseRoleLinks } = require('./vehicleReuseRoleLinks');
const { facilityCaretakerRoleLinks } = require('./facilityCaretakerRoleLinks');
const { blastingDivingRoleLinks } = require('./blastingDivingRoleLinks');
const { dramaturgyRoleLinks } = require('./dramaturgyRoleLinks');
const { militaryOrdnanceRoleLinks } = require('./militaryOrdnanceRoleLinks');
const { consultingDevelopmentRoleLinks } = require('./consultingDevelopmentRoleLinks');
const { educationRoleLinks } = require('./educationRoleLinks');
const { energyTechnologyRoleLinks } = require('./energyTechnologyRoleLinks');
const { treeCareWaterTreatmentRoleLinks } = require('./treeCareWaterTreatmentRoleLinks');
const { modelRoleLinks } = require('./modelRoleLinks');
const { financeSupervisionRoleLinks } = require('./financeSupervisionRoleLinks');
const { coffeeRoasterRoleLinks } = require('./coffeeRoasterRoleLinks');
const { healthcareRoleLinks } = require('./healthcareRoleLinks');
const { eventManagerRoleLinks } = require('./eventManagerRoleLinks');

const LINKS = [
  {
    fromId: 'de-cleanup2026-versicherungsmathematiker',
    toId: 'http://data.europa.eu/esco/occupation/73856e9e-eca2-44c2-bb3c-aaedf4b25979',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post leads insurance product design. Leiter der Produktentwicklung für Versicherungen is an alternate title of Versicherungsproduktmanager. The suggestion called this sideways and named a product developer. No separate developer title is stored. Pricing analysis and underwriting already advance to this role. The catalog ranks the product manager higher.',
  },
  {
    fromId: 'de-cleanup2026-versicherungsmathematiker',
    toId: 'http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Risk assessment outside the insurance core is neighboring work. Risikomanager in Banken is an alternate title of Finanzrisikomanager. Chief Risk Officer is a different suggestion and is already stored on Aktuar. The catalog ranks the financial risk manager higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-versicherungsmathematiker',
    toId: 'de-cleanup2026-quantitative-analyst',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Financial mathematics is neighboring work. One values insurance risk, the other builds models for banks and investments. This is the stored quant role. Finanz-Quantitative Analyst is also an alternate title of Finanzanalyst, which is a separate link. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-versicherungsmathematiker',
    toId: 'http://data.europa.eu/esco/occupation/4975c4cc-a89f-4ea8-82aa-501258dfb2f9',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Insurance risk work is neighboring. One models the portfolio, the other accepts or declines a single case. Underwriter and Risikoprüfer are this role. The catalog ranks the underwriter lower. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-versicherungsmathematiker',
    toId: 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from insurance modelling into securities research and company valuation. The suggestion called this sideways. Finanz-Quantitative Analyst is an alternate title of Finanzanalyst, and the quant role is linked separately. The catalog ranks the financial analyst higher. It is not a promotion.',
  },
];

const insuranceActuaryRoleLinks = memoize(function insuranceActuaryRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
      ...roleRoleLinks(),
      ...neighboringSpecializationLinks(),
      ...managementRoleLinks(),
      ...unlinkedRoleLinks(),
      ...threeKindRoleLinks(),
      ...remainingUnlinkedRoleLinks(),
      ...wildlifeResearchRoleLinks(),
      ...vehicleReuseRoleLinks(),
      ...facilityCaretakerRoleLinks(),
      ...blastingDivingRoleLinks(),
      ...dramaturgyRoleLinks(),
      ...militaryOrdnanceRoleLinks(),
      ...consultingDevelopmentRoleLinks(),
      ...educationRoleLinks(),
      ...energyTechnologyRoleLinks(),
      ...treeCareWaterTreatmentRoleLinks(),
      ...modelRoleLinks(),
      ...financeSupervisionRoleLinks(),
      ...coffeeRoasterRoleLinks(),
      ...healthcareRoleLinks(),
      ...eventManagerRoleLinks(),
    ].map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
    if (!['advancement', 'lateral', 'adjacent'].includes(link.relationType)) {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement, lateral, or adjacent`);
    }
    if (link.relationType === 'lateral' && link.directed !== false) {
      throw new Error(`${link.fromId}|${link.toId}: a sideways link is undirected`);
    }
    if (link.relationType !== 'lateral' && link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: this link is directed`);
    }
    if (link.strength !== 2) {
      throw new Error(`${link.fromId}|${link.toId}: strength must be 2`);
    }
    if (typeof link.reason !== 'string' || link.reason.trim() === '' || link.reason.length > 500) {
      throw new Error(`${link.fromId}|${link.toId}: reason must be 1 to 500 characters`);
    }
    const storedLink = canonicalizeUndirectedLink({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
      directed: link.directed,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    });
    if (storedLink.fromId === storedLink.toId) {
      throw new Error(`A role link cannot connect ${storedLink.fromId} to itself`);
    }
    const pairKey = [storedLink.fromId, storedLink.toId].sort().join('|');
    if (stored.has(pairKey)) {
      throw new Error(`Insurance actuary link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate insurance actuary link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedInsuranceActuaryRoleFilter() {
  return {
    $or: insuranceActuaryRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  insuranceActuaryRoleLinks,
  generatedInsuranceActuaryRoleFilter,
};
