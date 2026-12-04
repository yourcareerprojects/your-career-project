/**
 * Reviewed links for Wissenschaftliche*r Mitarbeiter*in.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const {
  technischerZeichnerEngineeringDrafterRoleLinks,
  earlierTechnischerZeichnerRoleLinks,
} = require('./technischerZeichnerEngineeringDrafterRoleLinks');
const { gemeindepaedagoginRoleLinks } = require('./gemeindepaedagoginRoleLinks');

const RESEARCH = 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1';

const LINKS = [
  {
    fromId: RESEARCH,
    toId: 'de-cleanup2026-forschungsgruppenleitung',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading a research group is a usual later post of this university research. Professor*in sits on Universitätsdozent*in, a different record. It is not the only path.',
  },
  {
    fromId: RESEARCH,
    toId: 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'University teaching is neighboring academic work. Professor*in and Hochschuldozent*in sit on this lecturer. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: RESEARCH,
    toId: 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Explaining research to the public is a change of occupation. Wissenschaftsjournalist*in sits on Journalist*in. A separate science communicator is not stored. Catalog level 3 is not a promotion.',
  },
  {
    fromId: RESEARCH,
    toId: 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Applied survey research is a change from university research. A market researcher is this analyst. The market-research apprenticeship is a different record. Catalog level 3 is not a promotion.',
  },
  {
    fromId: RESEARCH,
    toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Working with research data outside the university is a change of occupation. Datenanalyst*in is the business-analysis record. Catalog level 3 is not a promotion.',
  },
];

const wissenschaftlicherMitarbeiterRoleLinks = memoize(
  function wissenschaftlicherMitarbeiterRoleLinks() {
    const seen = new Set();
    const stored = new Set(
      [
        ...earlierTechnischerZeichnerRoleLinks(),
        ...technischerZeichnerEngineeringDrafterRoleLinks(),
        ...gemeindepaedagoginRoleLinks(),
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
        throw new Error(`Wissenschaftliche*r Mitarbeiter*in link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate Wissenschaftliche*r Mitarbeiter*in link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedWissenschaftlicherMitarbeiterRoleLinksFilter() {
  return {
    $or: wissenschaftlicherMitarbeiterRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  wissenschaftlicherMitarbeiterRoleLinks,
  generatedWissenschaftlicherMitarbeiterRoleLinksFilter,
};
