/**
 * Reviewed links for coffee roasting.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Röstmeister is an alternate title of Kaffeeröster and is not linked separately.
 * The excluded cocoa roaster is a different occupation.
 * Grünkaffee-Einkäufer is excluded and is not used.
 * A café owner is not stored. Restaurant management is a different job and is not used.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'de-cleanup2026-produktionsleiter',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for production, quality, and a team is a usual later post from roasting. A roastery manager is not stored. Produktionsleiter is the closest title. That role already advances to the general Betriebsleiter, so Betriebsleiter is not a second target. The catalog ranks the production manager higher. It is not the only path.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'de-ausbildung-brauer-maelzer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Coffee roasting and malting share temperature control and sensory checks. Brewing is the wider trade around that step. The catalog ranks Brauer und Mälzer as an apprenticeship. The excluded brew-house operator is not used. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'de-ausbildung-fachkraft-lebensmitteltechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Coffee roasting and food-technology work share plant operation and quality checks. The apprenticeship covers a wider range of products. Lebensmitteltechniker is an alternate of this apprenticeship, not of Lebensmitteltechnolog. The catalog ranks it as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Coffee roasting and barista work share the same product. One produces the roast, the other prepares it for guests. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'de-cleanup2026-lebensmitteltechnologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving from roasting into process development needs a degree or further training. The suggestion called this a promotion. It is a change of occupation. Fachkraft für Lebensmitteltechnologie is an alternate of Lebensmitteltechnolog and is not the food-technology apprenticeship. The catalog ranks the technologist higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'http://data.europa.eu/esco/occupation/8606c0fd-c7cb-404d-887f-3a30ef7a81b4',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from roasting into sensory testing for product development and quality. Lebensmittelsensoriker is not stored. Sensorwissenschaftler is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kaffeeroester',
    toId: 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from judging green coffee into buying raw materials. Grünkaffee-Einkäufer is excluded and is not used. Einkäufer is the closest active title. The catalog ranks that role higher. It is not a promotion.',
  },
];

const coffeeRoasterRoleLinks = memoize(function coffeeRoasterRoleLinks() {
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
      throw new Error(`Coffee roaster link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate coffee roaster link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedCoffeeRoasterRoleFilter() {
  return {
    $or: coffeeRoasterRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  coffeeRoasterRoleLinks,
  generatedCoffeeRoasterRoleFilter,
};
