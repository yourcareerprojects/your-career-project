/**
 * Reviewed links for military service and ordnance.
 * Weiterentwicklung is a directed advancement.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The military instructor link to Erwachsenenbildner*in was removed on review.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/bd5a2f44-fc06-45fd-909b-3a4001c8b8a3',
    toId: 'http://data.europa.eu/esco/occupation/853698f5-0f1e-42ae-9301-e5411a26dae2',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Training recruits is a usual later duty for an experienced infantry soldier. The catalog ranks both roles at the same level. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/853698f5-0f1e-42ae-9301-e5411a26dae2',
    toId: 'de-cleanup2026-berufsausbilder',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Military instruction and vocational training are neighboring work. Both teach practical skills, one inside the armed forces and the other in civilian apprenticeships. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/555235ce-8c45-409b-a6c9-83e69c2d2bce',
    toId: 'de-cleanup2026-maschinenbauingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Defense-equipment engineering and mechanical engineering share the same technical base. The catalog ranks the mechanical engineer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/555235ce-8c45-409b-a6c9-83e69c2d2bce',
    toId: 'de-cleanup2026-luft-und-raumfahrtingenieur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Defense-equipment engineering and aerospace engineering overlap on vehicles, propulsion, and systems. The catalog ranks the aerospace engineer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/bd5a2f44-fc06-45fd-909b-3a4001c8b8a3',
    toId: 'http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Police service is its own qualification and rests on a different legal basis. The suggestion called this sideways. It is a change of occupation. The catalog ranks the police officer lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/bd5a2f44-fc06-45fd-909b-3a4001c8b8a3',
    toId: 'http://data.europa.eu/esco/occupation/31808988-fc0a-4bc3-9e47-27216d6759f5',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from infantry service into close protection. Sicherheitsfachkraft is an alternate title of Personenschützer, not a second role. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/bd5a2f44-fc06-45fd-909b-3a4001c8b8a3',
    toId: 'de-cleanup2026-rettungssanitaeter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from infantry service into emergency medical response. That qualification is separate. The catalog ranks the emergency medical responder lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/853698f5-0f1e-42ae-9301-e5411a26dae2',
    toId: 'de-cleanup2026-learning-development-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from direct military instruction into planning qualification. Personalentwickler is not stored. Learning & Development Manager is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4ca8ba6c-dc55-40c0-ae6c-d55c94dd2e03',
    toId: 'de-cleanup2026-it-sicherheitsberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from intelligence analysis into civilian IT security. IT-Sicherheitsanalyst is not stored. IT-Sicherheitsberater is the closest title. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4ca8ba6c-dc55-40c0-ae6c-d55c94dd2e03',
    toId: 'de-cleanup2026-compliance-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from intelligence assessment into corporate compliance. Risikoanalyst is not stored. Compliance Manager is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/fdc8adfb-1807-4146-98ae-3a26fbe19996',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from bomb disposal into occupational safety. Fachkraft für Arbeitssicherheit is not stored. Sicherheitsingenieur is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
];

const militaryOrdnanceRoleLinks = memoize(function militaryOrdnanceRoleLinks() {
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
      throw new Error(`Military and ordnance link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate military and ordnance link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedMilitaryOrdnanceRoleFilter() {
  return {
    $or: militaryOrdnanceRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  militaryOrdnanceRoleLinks,
  generatedMilitaryOrdnanceRoleFilter,
};
