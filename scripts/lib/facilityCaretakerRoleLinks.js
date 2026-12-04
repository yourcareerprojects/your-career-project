/**
 * Reviewed links for facility management and caretaking.
 * Weiterentwicklung is a directed advancement.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The real-estate Facility Manager is the stored title. The cleaning-domain copy is the same occupation.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    toId: 'de-cleanup2026-facility-manager',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Facility management is a usual later post from practical caretaking into coordination and planning. It is not a Meister exam and not the only path.',
  },
  {
    fromId: 'de-cleanup2026-facility-manager',
    toId: 'de-ausbildung-immobilienkaufmann-frau',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Facility management and real-estate administration share the same buildings. Letting and administration are the commercial focus. The catalog ranks Immobilienkaufmann as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-facility-manager',
    toId: 'de-cleanup2026-immobilienverwalter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Facility management and property management are neighboring building roles. A head of facility management is not stored. The catalog ranks both at the same level. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-facility-manager',
    toId: 'de-cleanup2026-techniker-gebaeudesystemtechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Technical care of building systems and coordination of service providers are neighboring facility roles. Gebäudetechniker is not stored. Techniker für Gebäudesystemtechnik is the closest title. The catalog ranks the technician lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    toId: 'de-ausbildung-gebaeudereiniger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Caretaking and building cleaning share the same building. Cleaning is the narrower focus. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-facility-manager',
    toId: 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from commissioning building services into purchasing. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    toId: 'de-cleanup2026-elektroniker-energie-gebaeudetechnik',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Building-services electronics is its own trade. Caretaker experience can lead into it, but that qualification is a change of occupation, not a promotion. The stored title is Elektroniker für Energie- und Gebäudetechnik. The catalog ranks that title higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    toId: 'de-ausbildung-gaertner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from caretaking into landscape gardening. Grounds care is often part of the caretaker role. A separate Gärtner title is not stored. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    toId: 'de-ausbildung-fachkraft-schutz-sicherheit',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from caretaking into site security. Sicherheitsmitarbeiter is not stored. Fachkraft für Schutz und Sicherheit is the closest security occupation. It is not a promotion.',
  },
];

const facilityCaretakerRoleLinks = memoize(function facilityCaretakerRoleLinks() {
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
      throw new Error(`Facility caretaker link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate facility caretaker link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedFacilityCaretakerRoleFilter() {
  return {
    $or: facilityCaretakerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  facilityCaretakerRoleLinks,
  generatedFacilityCaretakerRoleFilter,
};
