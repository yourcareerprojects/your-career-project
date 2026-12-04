/**
 * Reviewed links for retail selling.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * E-Commerce-Manager is an alternate title of Online Shop Manager.
 * The separate e-commerce manager stays the later post of the e-commerce apprenticeship.
 * Geschäftsführer stays the generic chief executive.
 * A franchisee, a wholesaler, and a food-truck operator are not stored.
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
const { insuranceActuaryRoleLinks } = require('./insuranceActuaryRoleLinks');
const { legalServicesRoleLinks } = require('./legalServicesRoleLinks');
const { manufacturingRoleLinks } = require('./manufacturingRoleLinks');
const { stageAndSoundRoleLinks } = require('./stageAndSoundRoleLinks');
const { solderingAndSmithingRoleLinks } = require('./solderingAndSmithingRoleLinks');
const { transportRoleLinks } = require('./transportRoleLinks');
const { naturalSciencesRoleLinks } = require('./naturalSciencesRoleLinks');
const { nonprofitRoleLinks } = require('./nonprofitRoleLinks');
const { pharmaceuticalRoleLinks } = require('./pharmaceuticalRoleLinks');
const { astronautRoleLinks } = require('./astronautRoleLinks');
const { publicSectorRoleLinks } = require('./publicSectorRoleLinks');
const { publicOfficeRoleLinks } = require('./publicOfficeRoleLinks');

const OWNER = 'http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33';
const MARKET = 'http://data.europa.eu/esco/occupation/c822ca35-6c36-4eab-97fa-90f2775091c3';
const SHOP = 'de-cleanup2026-online-shop-manager';
const BRANCH = 'http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457';
const BUYER = 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1';
const VISUAL = 'http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277';
const FIELD = 'de-cleanup2026-aussendienstmitarbeiter';
const RESTAURANT = 'http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const CLERK = 'de-ausbildung-kaufmann-frau-einzelhandel';
const EVENT = 'de-cleanup2026-eventmanager';
const FARMER = 'de-ausbildung-landwirt';
const PERFORMANCE = 'de-cleanup2026-performance-marketing-manager';
const CATEGORY = 'http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const LOGISTICS = 'de-cleanup2026-logistikmanager';
const CX = 'de-cleanup2026-customer-experience-manager';
const GROWTH = 'http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521';
const DATA = 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2';
const UX = 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c';

const LINKS = [
  {
    fromId: MARKET,
    toId: OWNER,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'A fixed shop is a usual later step from selling at a stall. Both are catalog level 3. It is not the only path.',
  },
  {
    fromId: OWNER,
    toId: BRANCH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a branch uses the same shop work: assortment, staff, and sales. Ownership is not a promotion from store management. The catalog ranks the branch manager higher. Neither is a promotion.',
  },
  {
    fromId: OWNER,
    toId: BUYER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Buying is part of running a shop. Kategoriemanager*in is already the later post of Einkäufer*in and is not a second target. The catalog ranks the buyer higher. Neither is a promotion.',
  },
  {
    fromId: OWNER,
    toId: SHOP,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Selling in a shop and selling online are neighboring retail work. E-Commerce-Manager*in is an alternate title of the online shop manager and is not a second target. The catalog ranks the online shop manager higher. Neither is a promotion.',
  },
  {
    fromId: MARKET,
    toId: SHOP,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Selling online is neighboring retail work. The suggestion called this a promotion. The catalog ranks the online shop manager higher. Neither is a promotion.',
  },
  {
    fromId: OWNER,
    toId: VISUAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Shop display is a specialization of presenting goods. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SHOP,
    toId: PERFORMANCE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Campaigns and conversion are neighboring work. Online-Marketing-Manager*in is an alternate title of Performance Marketing Manager*in. Digital Marketing Manager*in is the broader marketing lead and is not a second target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: SHOP,
    toId: CATEGORY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Assortment strategy is neighboring retail work. Produktmanager*in is a separate change of occupation below. The catalog ranks the category manager higher. Neither is a promotion.',
  },
  {
    fromId: SHOP,
    toId: CX,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The shopping experience is neighboring work. A customer-service lead is not stored. Kundenbeziehungsmanager*in is already the later post of customer service and is not this target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: OWNER,
    toId: FIELD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling for a company. Handelsvertreter*in is an alternate title of Außendienstmitarbeiter*in. Key Account Manager*in is already the later post of that role. Vertriebsleiter*in is not stored. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: OWNER,
    toId: RESTAURANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running a food business. Gastronom*in is not stored. Restaurantmanager*in runs a restaurant. Food-&-Beverage-Manager*in leads hotel food service and is not a second target. The catalog ranks the restaurant manager higher. It is not a promotion.',
  },
  {
    fromId: OWNER,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising organisations. A retail-only consultant is not stored. Unternehmensberater*in is an alternate title of other records and is not used. The catalog ranks the consultant higher. It is not a promotion.',
  },
  {
    fromId: MARKET,
    toId: CLERK,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the employed retail apprenticeship. Einzelhandelskaufmann/frau is an alternate title. Verkäufer*in already advances to this apprenticeship and is not a second target. The suggestion called this sideways. The catalog ranks the market trader higher. It is not a promotion.',
  },
  {
    fromId: MARKET,
    toId: FIELD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling for a company. Handelsvertreter*in is an alternate title. Key Account Manager*in is already the later post of field sales and is not a second target. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: MARKET,
    toId: EVENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into organising markets and events. Veranstaltungskaufmann/frau already advances to Veranstaltungsmanager*in. That record is the same occupation as Eventmanager*in, so the apprenticeship is not a second target. The catalog ranks the event manager higher. It is not a promotion.',
  },
  {
    fromId: MARKET,
    toId: FARMER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into producing food. A direct-marketing farmer is not stored separately. Betriebsleiter*in Landwirtschaft is already the later post of Landwirt*in and is not a second target. The catalog ranks the market trader higher. It is not a promotion.',
  },
  {
    fromId: SHOP,
    toId: GROWTH,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into finding new markets. Business Development Manager*in is not stored. Business Developer already advances to Sales Manager*in, so that lead is not a second target. The suggestion called this a promotion. The catalog ranks the shop manager higher. It is not a promotion.',
  },
  {
    fromId: SHOP,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into shaping a product portfolio. The suggestion called this sideways and grouped it with category management. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: SHOP,
    toId: LOGISTICS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into warehouse, delivery, and returns. Supply Chain Manager*in already advances to Logistikmanager*in and is not a second target. The suggestion called this sideways. The catalog ranks the logistics manager higher. It is not a promotion.',
  },
  {
    fromId: SHOP,
    toId: DATA,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data analysis. A web analyst is not stored. Shop figures are the bridge. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: SHOP,
    toId: UX,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into designing how people move through a digital product. The catalog ranks the shop manager higher. It is not a promotion.',
  },
];

function earlierRoleLinks() {
  return [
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
    ...insuranceActuaryRoleLinks(),
    ...legalServicesRoleLinks(),
    ...manufacturingRoleLinks(),
    ...stageAndSoundRoleLinks(),
    ...solderingAndSmithingRoleLinks(),
    ...transportRoleLinks(),
    ...naturalSciencesRoleLinks(),
    ...nonprofitRoleLinks(),
    ...pharmaceuticalRoleLinks(),
    ...astronautRoleLinks(),
    ...publicSectorRoleLinks(),
    ...publicOfficeRoleLinks(),
  ];
}

const retailRoleLinks = memoize(function retailRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    earlierRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Retail link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate retail link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedRetailRoleFilter() {
  return {
    $or: retailRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  retailRoleLinks,
  generatedRetailRoleFilter,
};
