/**
 * Reviewed links for energy technology.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Duplicate battery, hydrogen, and medical-physics titles are not linked separately.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-ausbildung-mechatroniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Battery work and mechatronics both connect electrical, mechanical, and control systems. Mechatronics has the wider field of use. The catalog ranks Mechatroniker as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-cleanup2026-wasserstoffingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Battery systems and hydrogen systems are neighboring electrochemical energy storage. The storage medium differs. The long fuel-cell title is the same occupation as Wasserstoffingenieur. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-wasserstoffingenieur',
    toId: 'de-cleanup2026-verfahrensingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Hydrogen engineering and process engineering share the same process work. One is limited to hydrogen, the other is not. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f14194e2-8e7f-4fc9-9c8c-78d9ae2e7284',
    toId: 'http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Nuclear engineering and power generation share the same generation work. Energietechnikingenieur is not stored. Ingenieur für Stromerzeugung is the closest title. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-techniker-energie-messtechnik',
    toId: 'de-ausbildung-elektroniker-automatisierungstechnik',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Energy measurement and automation electronics share measurement and control work. Automation has the wider industrial field. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-techniker-energie-messtechnik',
    toId: 'de-ausbildung-anlagenmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Energy measurement and plant mechanics share technical installations. One measures the plant, the other installs it. The catalog ranks Anlagenmechaniker as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-cleanup2026-batterieingenieur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Development of battery systems needs further training or a degree. The suggestion called this a promotion. It is a change of occupation. Leiter Batteriefertigung is not stored. Batterieingenieur is the closest title. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-cleanup2026-hochvolt-techniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from battery systems into high-voltage work on electric vehicles. Kfz-Mechatroniker (Hochvolt) is not stored. Hochvolt-Techniker is the closest title. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-batterietechniker',
    toId: 'de-ausbildung-chemielaborant',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from battery work into a chemical laboratory. That qualification is separate. The catalog ranks Chemielaborant as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-wasserstoffingenieur',
    toId: 'http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from hydrogen engineering into energy advice. The stored advisor works with households. A company or municipal energy advisor is not stored. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f14194e2-8e7f-4fc9-9c8c-78d9ae2e7284',
    toId: 'de-cleanup2026-medizinphysiker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from nuclear engineering into medical physics. That step needs its own qualification. The healthcare copy of Medizinphysiker is the same occupation and is not linked separately. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f14194e2-8e7f-4fc9-9c8c-78d9ae2e7284',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from nuclear engineering into occupational safety. Fachkraft für Arbeitssicherheit is not stored. Sicherheitsingenieur is the closest title. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-techniker-energie-messtechnik',
    toId: 'http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving from energy measurement into steering energy use needs further training. The suggestion called this a promotion. It is a change of occupation. The catalog ranks both roles at the same level. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-techniker-energie-messtechnik',
    toId: 'http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from energy measurement into household energy advice. The stored advisor works with households. The catalog ranks that role higher. It is not a promotion.',
  },
];

const energyTechnologyRoleLinks = memoize(function energyTechnologyRoleLinks() {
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
      throw new Error(`Energy technology link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate energy technology link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedEnergyTechnologyRoleFilter() {
  return {
    $or: energyTechnologyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  energyTechnologyRoleLinks,
  generatedEnergyTechnologyRoleFilter,
};
