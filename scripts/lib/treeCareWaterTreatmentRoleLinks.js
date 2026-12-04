/**
 * Reviewed links for tree care and water treatment.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The environmental-science Baumpfleger is the same occupation and is not linked separately.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-baumpfleger',
    toId: 'de-ausbildung-gaertner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Tree care and landscape gardening share green-space work. One looks after individual trees, the other builds and maintains planted areas. Landschaftsgärtner is an alternate title of Garten- und Landschaftsbauer. The catalog ranks that role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-baumpfleger',
    toId: 'de-ausbildung-forstwirt',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Tree care and forestry work share trees and chainsaw work. One works in towns, the other in the forest. The catalog ranks Forstwirt as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fad4abdf-fe1b-4751-8253-aef40b49afe0',
    toId: 'de-ausbildung-umwelttechnologe-wasserversorgung',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Desalination and drinking-water supply are neighboring water treatment. One treats seawater, the other drinking water and supply networks. Fachkraft für Wasserversorgungstechnik is stored as Umwelttechnologe für Wasserversorgung. The catalog ranks that role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fad4abdf-fe1b-4751-8253-aef40b49afe0',
    toId: 'de-ausbildung-umwelttechnologe-abwasserbewirtschaftung',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Desalination and wastewater treatment share water-treatment processes. Fachkraft für Abwassertechnik is stored as Umwelttechnologe für Abwasserbewirtschaftung. The catalog ranks that role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-baumpfleger',
    toId: 'de-cleanup2026-landschaftsarchitekt',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from carrying out tree work into landscape planning. That step usually needs a degree. Landschaftsplaner is an alternate title of Landschaftsarchitekt. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-baumpfleger',
    toId: 'de-cleanup2026-umweltberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from tree care into environmental advice for authorities and consultancies. The catalog ranks the environmental consultant higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fad4abdf-fe1b-4751-8253-aef40b49afe0',
    toId: 'de-cleanup2026-verfahrensingenieur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Designing a treatment process needs a degree. The suggestion called this a promotion. It is a change of occupation from operating a desalination plant. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fad4abdf-fe1b-4751-8253-aef40b49afe0',
    toId: 'http://data.europa.eu/esco/occupation/534d18fe-eae4-4a02-af4d-f78e92faa5d5',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from desalination into agricultural irrigation. The catalog ranks the irrigation technician lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fad4abdf-fe1b-4751-8253-aef40b49afe0',
    toId: 'de-ausbildung-chemikant',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from water treatment into chemical production. The catalog ranks Chemikant as an apprenticeship. It is not a promotion.',
  },
];

const treeCareWaterTreatmentRoleLinks = memoize(function treeCareWaterTreatmentRoleLinks() {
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
      throw new Error(`Tree care and water treatment link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate tree care and water treatment link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedTreeCareWaterTreatmentRoleFilter() {
  return {
    $or: treeCareWaterTreatmentRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  treeCareWaterTreatmentRoleLinks,
  generatedTreeCareWaterTreatmentRoleFilter,
};
