/**
 * Reviewed links for battery systems, additive manufacturing, paper engineering, and production management.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * An engineering degree is a change of occupation.
 * The energy battery technician is the record under review.
 * The manufacturing battery assembler is a different occupation.
 * Mechatroniker, Hochvolt-Techniker, and Batterieingenieur are already stored on the energy record.
 * Energy-storage technician is an alternate title of the energy battery technician.
 * Prozessingenieur is an alternate title of Verfahrensingenieur.
 * Industriemeister Elektrotechnik is an alternate title of Industriemeister.
 * Einkaufsleiter is an alternate title of Einkäufer.
 * Logistikleiter is an alternate title of Logistikmanager.
 * The chief operating officer is already the later post of Operations Manager.
 * Betriebsleiter is already the later post of Produktionsleiter and of Produktionsmanager.
 * Excluded packing-machinery engineer, materials tester, dental technician, and model maker are not used.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-ausbildung-elektroniker-betriebstechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial electrics is neighboring work. This is the plant-electronics apprenticeship. Mechatroniker*in is already the other trade link. Industriemeister*in Elektrotechnik is an alternate title of Industriemeister*in, and this apprenticeship already advances there. The catalog ranks the battery technician higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Testing cells and modules is neighboring work. Qualitätsingenieur*in für Batterien and Qualitätstechnologe*in are alternate titles. The manufacturing Qualitätsmanager*in is already the later post of this engineer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-cleanup2026-photovoltaik-techniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'PV systems and battery storage are neighboring installation work. Techniker*in für Batteriespeicher is an alternate title of this battery technician. Solartechniker*in repeats the PV titles and already advances to the solar-plant lead. The catalog ranks the battery technician higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-cleanup2026-recyclingingenieur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from building and testing batteries to recovering the materials. Ingenieur*in für Rohstoffrückgewinnung is an alternate title. Kreislaufwirtschaftsmanager*in is the later post of the circular-economy apprenticeship. Both are catalog level 3. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-industriemechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Mechanical manufacturing is neighboring work. This is the industrial-mechanic apprenticeship. It already advances to Industriemeister*in, and that master already advances to Produktionsleiter*in. The catalog ranks the additive technician higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-zerspanungsmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Conventional machining is neighboring production work. The catalog ranks the additive technician higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-technischer-produktdesigner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'CAD construction is neighboring work on the design side of the same product. Konstrukteur*in (CAD) is an alternate title. The catalog ranks the additive technician higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-werkstoffpruefer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Materials testing is neighboring quality work. This is the active apprenticeship. The ESCO materials-testing technician is excluded. The catalog ranks the additive technician higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion treated an engineering degree as a later step in additive manufacturing. A degree is its own profession. The catalog ranks the manufacturing engineer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Mechanical engineering technology is neighboring work. The suggestion called the state-certified technician a later step. Both are catalog level 2. The Meister is Industriemeister*in, already the later post of Industriemechaniker*in. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-zahntechniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into dental laboratory work, including dental 3D printing. This is the active apprenticeship. The ESCO dental technician is excluded. The catalog ranks the dental apprenticeship lower. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'de-ausbildung-technischer-modellbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Prototypes and short runs are neighboring work. Prototypenbauer*in is an alternate title. The ESCO model maker is excluded. Architekturmodellbauer*in builds architectural models. The catalog ranks the additive technician higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb',
    toId: 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from running the printer to shaping the product. Produktdesigner*in and 3D-CAD design are alternate titles of the industrial designer. The CAD apprenticeship is a separate link. The catalog ranks the designer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'de-cleanup2026-verfahrensingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Process engineering in another industry is neighboring work. Prozessingenieur*in is an alternate title of Verfahrensingenieur*in. The ESCO process-engineer record is production-inspection staff and lists Produktionsleiter*in. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'de-cleanup2026-chemieingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Chemical process work is neighboring. Chemieprozessingenieur*in is an alternate title. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'de-cleanup2026-produktionsmanager',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post carries operational responsibility for manufacturing. Fertigungsmanager*in is an alternate title. Betriebsleiter*in is the later post of this production role and is linked from there. The catalog ranks production operations higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into resources and circular business practice. Chief Sustainability Officer is an alternate title. Umweltingenieur*in mixes geology, surveying, and environmental science. The catalog ranks the sustainability manager higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Quality and standards are neighboring mill work. The manufacturing Qualitätsmanager*in is already the later post of this engineer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Materials development is neighboring research work. Ingenieur*in für fortschrittliche Werkstoffe is an alternate title. The general Entwicklungsingenieur*in is a different design role. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'de-cleanup2026-technischer-vertriebsmitarbeiter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into technical advice and sales. Vertriebsingenieur*in is an alternate title. Vertriebstechniker*in is vehicle sales and is already the later post of this record. The catalog ranks the sales role lower. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f',
    toId: 'de-cleanup2026-lebensmitteltechnologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into food process technology. Lebensmittelprozesstechnolog*in is an alternate title. Both are catalog level 3. This is a change of occupation.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post leads the site. No separate Werksleiter*in or Standortleiter*in is stored. Betriebsdirektor*in and operations director are alternate titles. Produktionsleiter*in already advances to this role. Both are catalog level 5.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Supply-chain leadership is neighboring work outside the production hall. Manager*in Supply Chain is an alternate title. The English record name says assistant. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'de-cleanup2026-logistikmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Material and goods flow is neighboring work. Logistikleiter*in is an alternate title. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Quality leadership is neighboring work in the same plant. This is the manufacturing quality manager. Qualitätsingenieur*in already advances to it. The economy Qualitätsmanager*in is a separate record. The catalog ranks production operations higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Improving production flow is neighboring work. Manager*in für kontinuierliche Verbesserung and Kaizen Manager*in are alternate titles. The catalog ranks production operations higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'de-cleanup2026-operations-manager',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post covers operating responsibility beyond one factory. Stellvertretende*r Geschäftsführer*in is the chief operating officer and is already the later post of this operations role. Both are catalog level 5.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the procurement side. Einkaufsleiter*in is an alternate title of Einkäufer*in. The catalog ranks production operations higher. This is a change of occupation.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising manufacturing firms. Berater*in für Geschäftsprozesse is an alternate title. No separate operations-consultancy title is stored. The catalog ranks production operations higher. This is a change of occupation.',
  },
  {
    fromId: 'de-cleanup2026-produktionsmanager',
    toId: 'http://data.europa.eu/esco/occupation/57e87533-e523-4ee5-bf21-94a39fcc279b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into health, safety, and environment. Corporate HSE manager is an alternate title. Sicherheitsingenieur*in already advances to this role. The catalog ranks production operations higher. This is a change of occupation.',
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
  ];
}

const manufacturingRoleLinks = memoize(function manufacturingRoleLinks() {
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
      throw new Error(`Manufacturing link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate manufacturing link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedManufacturingRoleFilter() {
  return {
    $or: manufacturingRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  manufacturingRoleLinks,
  generatedManufacturingRoleFilter,
};
