/**
 * Reviewed role-to-role links in three kinds.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-agrardatenanalyst",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Precision farming is a usual later application of agricultural data analysis. The catalog ranks the specialist lower. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d",
    "toId": "de-cleanup2026-bim-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "BIM management is a usual later post from BIM consulting. The catalog ranks both at the same level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/489b9a38-89a2-425c-95b9-79cec66379e1",
    "toId": "http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a salon is a usual later post from foot care. The catalog has no separate owner title for a foot-care studio."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aerodynamics and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/05a55bb3-68d6-4ff0-83fd-46a68a45a598",
    "toId": "http://data.europa.eu/esco/occupation/5979893a-0a30-447b-8f33-1ea405600583",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aerodynamics and powertrain engineering are neighboring vehicle-development titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrardatenanalyst",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural data analysis and general data analysis are the same kind of work in two fields. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrardatenanalyst",
    "toId": "http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The technician and the data analyst are neighboring agricultural roles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "BIM consulting and site leadership are neighboring construction roles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1c5a45b9-440e-4726-b565-16a952abd341",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Computer vision and machine learning are neighboring AI-engineering titles. Neither is a promotion. The other computer-vision catalog entry already has this link."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5979893a-0a30-447b-8f33-1ea405600583",
    "toId": "de-cleanup2026-elektromobilitaetsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fahrzeugentwicklerin is not in the catalog. Electromobility engineering is the stored neighboring vehicle-development title. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/489b9a38-89a2-425c-95b9-79cec66379e1",
    "toId": "de-ausbildung-kosmetiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Foot care and cosmetics are neighboring beauty treatments. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/489b9a38-89a2-425c-95b9-79cec66379e1",
    "toId": "http://data.europa.eu/esco/occupation/bced9b86-d4e7-42f8-bb47-acb2001b9bd0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Foot care and nail design are neighboring beauty treatments. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Specimen preparation and the biology-lab apprenticeship are neighboring practical roles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Synthetic materials and materials engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "toId": "de-cleanup2026-chemieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Synthetic materials and chemical engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analytical chemistry and the general chemist title are the same occupation. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    "toId": "de-cleanup2026-lebensmittelchemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analytical chemistry and food chemistry are neighboring chemistry titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrardatenanalyst",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction into geographic information work. It is not a promotion inside agricultural analysis."
  },
  {
    "fromId": "de-cleanup2026-agrardatenanalyst",
    "toId": "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Umweltdatenanalystin is not in the catalog. Air-quality analysis is the closest stored environmental-data role. It is a change of direction."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d",
    "toId": "http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT- and digitalization consultant is not a stored title. Digital transformation management is the closest change of direction."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1c5a45b9-440e-4726-b565-16a952abd341",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering is a different occupation from computer vision. This is a change of direction, not a sideways move inside AI."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1c5a45b9-440e-4726-b565-16a952abd341",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from computer vision into data science. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1c5a45b9-440e-4726-b565-16a952abd341",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Medizintechnik-Softwareentwickler is not in the catalog. Biomedical engineering is the closest stored move into medical technology."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5979893a-0a30-447b-8f33-1ea405600583",
    "toId": "de-cleanup2026-wasserstoffingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from powertrain engineering into hydrogen engineering. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/489b9a38-89a2-425c-95b9-79cec66379e1",
    "toId": "http://data.europa.eu/esco/occupation/cf9b6da9-3a59-4780-bec9-500b148b8878",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Podiatry is a separate health qualification. It needs its own training and is not a promotion from cosmetic foot care."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Museumspädagoge is not in the catalog. Cultural education is the closest stored change of direction."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from materials development into quality engineering. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction into regulatory affairs. It usually needs further training and is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from bench chemistry into quality management. It is not a promotion."
  }
];

const threeKindRoleLinks = memoize(function threeKindRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [...roleRoleLinks(), ...neighboringSpecializationLinks(), ...managementRoleLinks(), ...unlinkedRoleLinks()]
      .map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Three-kind link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate three-kind link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedThreeKindRoleFilter() {
  return {
    $or: threeKindRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  threeKindRoleLinks,
  generatedThreeKindRoleFilter,
};
