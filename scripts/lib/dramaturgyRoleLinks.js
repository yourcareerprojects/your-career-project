/**
 * Reviewed links for dramaturgy.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Links sit on de-cleanup2026-dramaturg.
 * The deprecated ESCO copy is the same occupation and is not linked separately.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Dramaturgy and stage direction are neighboring work on the same production. One shapes the text and concept, the other the staging. The catalog ranks the director higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Dramaturgy and editorial reading are neighboring text work. One sits in the theatre, the other in publishing. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Dramaturgy and theatre education are neighboring theatre roles. One works on the piece, the other on mediation and audiences. The catalog ranks the educator higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/ebe936e2-64e7-4777-94d6-42caa5a12409',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from dramaturgy into screenwriting for film and series. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from dramaturgy into content work for brands and media. Content-Stratege is not stored. Content-Manager is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
];

const dramaturgyRoleLinks = memoize(function dramaturgyRoleLinks() {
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
      throw new Error(`Dramaturgy link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate dramaturgy link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedDramaturgyRoleFilter() {
  return {
    $or: dramaturgyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  dramaturgyRoleLinks,
  generatedDramaturgyRoleFilter,
};
