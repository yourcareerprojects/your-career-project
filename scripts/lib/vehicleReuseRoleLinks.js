/**
 * Reviewed links for vehicle detailing, reuse, and test driving.
 * Weiterentwicklung is a directed advancement.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ec62c2e-30c9-434e-bf36-5277a0840450',
    toId: 'http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Garage management is a usual later post from component refurbishing. A remanufacturing production lead is not stored. It is not the only path.',
  },
  {
    fromId: 'de-cleanup2026-fahrzeugaufbereiter',
    toId: 'de-ausbildung-gebaeudereiniger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Vehicle detailing and building cleaning are neighboring surface-care trades in different settings. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-recyclingtechniker-automobil',
    toId: 'http://data.europa.eu/esco/occupation/0ec62c2e-30c9-434e-bf36-5277a0840450',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Automotive recycling and component refurbishing are neighboring reuse roles. One recovers materials, the other refurbishes parts. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-recyclingtechniker-automobil',
    toId: 'http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Automotive recycling and waste management share the same recovery logic. The catalog ranks the waste-management role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ec62c2e-30c9-434e-bf36-5277a0840450',
    toId: 'de-ausbildung-kraftfahrzeugmechatroniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Component refurbishing and motor-vehicle mechatronics share a technical base. The stored title is Kraftfahrzeugmechatroniker, ranked as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/295dbed9-0330-42af-8650-f9296c6eb195',
    toId: 'de-cleanup2026-kfz-sachverstaendiger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Test driving and vehicle assessment are neighboring ways of judging a vehicle. Fahrzeugprüfer and Prüfingenieur are not stored. Kfz-Sachverständige is the closest assessment title. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-fahrzeugaufbereiter',
    toId: 'de-ausbildung-fahrzeuglackierer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Vehicle painting is its own trade. Detailing can lead into it, but that apprenticeship is a change of occupation, not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-fahrzeugaufbereiter',
    toId: 'de-ausbildung-karosserie-fahrzeugbaumechaniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Body repair is its own trade. It is a change of direction from vehicle detailing, not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-fahrzeugaufbereiter',
    toId: 'de-ausbildung-automobilkaufmann',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from vehicle detailing into automotive sales. Automobilverkäufer is not stored. Automobilkaufmann is the closest dealership-sales title. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-recyclingtechniker-automobil',
    toId: 'http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from automotive recycling into environmental technology. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ec62c2e-30c9-434e-bf36-5277a0840450',
    toId: 'de-ausbildung-industriemechaniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from vehicle-part refurbishing into industrial maintenance and manufacturing. The catalog ranks Industriemechaniker as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/295dbed9-0330-42af-8650-f9296c6eb195',
    toId: 'http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from driving tests into test engineering. That usually needs a degree. Versuchsingenieur Fahrzeugentwicklung is not stored. Test engineer is the closest title. It is not a promotion.',
  },
];

const vehicleReuseRoleLinks = memoize(function vehicleReuseRoleLinks() {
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
      throw new Error(`Vehicle reuse link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate vehicle reuse link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedVehicleReuseRoleFilter() {
  return {
    $or: vehicleReuseRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  vehicleReuseRoleLinks,
  generatedVehicleReuseRoleFilter,
};
