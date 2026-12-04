/**
 * Reviewed links for consulting and development roles.
 * Weiterentwicklung is a directed advancement.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Duplicate catalog titles are not linked to each other.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-informationsmanager',
    toId: 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for data and information strategy is a usual later post from information management. Leiter Wissensmanagement is not stored. Chief Data Officer is the closest title. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5ccb2c34-e860-43a5-9869-342487518115',
    toId: 'http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Steering a programme is a usual later post from supporting projects in a PMO. The catalog ranks the programme manager higher. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97',
    toId: 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Consulting and internal strategy work are neighboring analysis of business questions. One advises from outside, the other works inside the organisation. The catalog ranks the strategy manager higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-informationsmanager',
    toId: 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Information management and data analysis are neighboring work with data. One structures and governs information, the other evaluates it. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-informationsmanager',
    toId: 'http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Information management and librarianship share the same logic of ordering and describing information. Dokumentar is not stored. Bibliothekar is the closest title. The catalog ranks the librarian higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8',
    toId: 'http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Licensing and contract management are neighboring work with agreements and rights. One is limited to licences, the other covers contracts more broadly. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-moebeldesigner',
    toId: 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Furniture design and industrial design share the same design method. Produktdesigner is not stored as a general title. Industriedesigner is the closest. Technischer Produktdesigner is an apprenticeship drafter and is not used. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-moebeldesigner',
    toId: 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Furniture design and interior architecture both connect objects and rooms. One focuses on pieces, the other on the room. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5ccb2c34-e860-43a5-9869-342487518115',
    toId: 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'PMO reporting and financial control are neighboring work with budgets and indicators. Controller is not stored as a general title. Finanzcontroller is the closest. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba',
    toId: 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Company strategy and product management are neighboring direction-setting. One works at company level, the other at product level. The catalog ranks the strategy manager higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b9711647-463f-4991-a858-d5de66ff2f83',
    toId: 'de-ausbildung-immobilienkaufmann-frau',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Property development and real-estate agency work share the same property market. One develops projects, the other handles letting, sales, and administration. The catalog ranks the agency role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97',
    toId: 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from external consulting into owning a product. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-informationsmanager',
    toId: 'http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from information management into data protection. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8',
    toId: 'http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from licence management into intellectual-property advice. Patentreferent is not stored. IP-Berater is the closest title. Patentanwalt is a regulated profession and is not used. The catalog ranks the IP consultant lower. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-moebeldesigner',
    toId: 'de-ausbildung-tischler',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Cabinetmaking is its own trade. Moving from furniture design into making pieces is a change of occupation. The catalog ranks Tischler as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-moebeldesigner',
    toId: 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from furniture design into product planning. The catalog ranks the product manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5ccb2c34-e860-43a5-9869-342487518115',
    toId: 'de-cleanup2026-change-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from supporting projects into guiding organisational change. The catalog ranks the change manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b9711647-463f-4991-a858-d5de66ff2f83',
    toId: 'de-cleanup2026-stadtplaner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from property development into public planning. The catalog ranks the urban planner lower. It is not a promotion.',
  },
];

const consultingDevelopmentRoleLinks = memoize(function consultingDevelopmentRoleLinks() {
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
      throw new Error(`Consulting and development link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate consulting and development link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedConsultingDevelopmentRoleFilter() {
  return {
    $or: consultingDevelopmentRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  consultingDevelopmentRoleLinks,
  generatedConsultingDevelopmentRoleFilter,
};
