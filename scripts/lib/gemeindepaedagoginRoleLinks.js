/**
 * Reviewed links for Gemeindepädagog*in.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const {
  technischerZeichnerEngineeringDrafterRoleLinks,
  earlierTechnischerZeichnerRoleLinks,
} = require('./technischerZeichnerEngineeringDrafterRoleLinks');

const GEMEINDE = 'http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a';

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    toId: GEMEINDE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Congregational education and adult education are neighboring teaching. Dozent*in für Erwachsenenbildung sits on the adult educator. The catalog ranks the adult educator higher. Neither is a promotion.',
  },
  {
    fromId: GEMEINDE,
    toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Social pedagogy is neighboring pedagogical work. Sozialarbeiter*in sits on this pedagogue. The catalog ranks the social pedagogue higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kulturpaedagoge',
    toId: GEMEINDE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Education outside school is neighboring work. One teaches in a congregation, the other in cultural programmes. Kunstpädagog*in sits on the cultural educator. Museumspädagog*in is already sideways with that educator and is not a second target. The catalog ranks the cultural educator higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-kindheitspaedagoge',
    toId: GEMEINDE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Early-childhood education is neighboring pedagogical work. Church children\'s work is not the childhood-educator license. The catalog ranks the childhood educator higher. Neither is a promotion.',
  },
  {
    fromId: GEMEINDE,
    toId: 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Church youth work is neighboring youth-programme leadership. No Jugendreferent*in is stored. Streetworker*in is outreach and is not this target. The catalog ranks the director at seniority 5. Neither is a promotion.',
  },
  {
    fromId: GEMEINDE,
    toId: 'de-cleanup2026-schulsozialarbeiter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from congregational education into social support at school. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: GEMEINDE,
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from congregational education into running an education programme. Programmleiter*in einer gemeinnützigen Organisation sits on this manager. The catalog ranks the role at seniority 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83',
    toId: GEMEINDE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from early-years teaching into congregational education. The recognized further license of this teacher is Kindheitspädagog*in, a different record. Catalog level 2 is not a promotion.',
  },
];

const gemeindepaedagoginRoleLinks = memoize(function gemeindepaedagoginRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
      ...earlierTechnischerZeichnerRoleLinks(),
      ...technischerZeichnerEngineeringDrafterRoleLinks(),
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
      throw new Error(`Gemeindepädagog*in link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate Gemeindepädagog*in link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedGemeindepaedagoginRoleLinksFilter() {
  return {
    $or: gemeindepaedagoginRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  gemeindepaedagoginRoleLinks,
  generatedGemeindepaedagoginRoleLinksFilter,
};
