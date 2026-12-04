/**
 * Reviewed links for education roles.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The cleanup Instructional Designer is the same occupation as Didaktische Designer.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156',
    toId: 'http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Educational research and education administration are neighboring work in the same field. One studies education, the other runs the administrative systems of an institution. The catalog ranks the administrator lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156',
    toId: 'http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Educational research and sociology share empirical social-science methods. One studies education, the other studies society more broadly. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Education administration and adult education are neighboring work. One runs an institution, the other teaches adults. The catalog ranks the adult educator higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392',
    toId: 'de-cleanup2026-learning-development-manager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Business coaching and learning-and-development work both concern employee skills. One coaches from outside, the other plans qualification inside an organisation. Personalentwickler is not stored. Learning & Development Manager is the closest title. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392',
    toId: 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Individual coaching and business consulting are neighboring advisory work. One works with a person, the other with an organisation\'s questions. Organisationsberater is not stored. Business Consultant is the closest title. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Instructional design and e-learning development are neighboring work. One shapes the learning concept, the other the technical build. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e',
    toId: 'de-ausbildung-mediengestalter-digital-und-print',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Instructional design and media design both connect content and visual form. Mediengestalter Bild und Ton is not used. The catalog ranks the media designer as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Language-school teaching and adult education are neighboring teaching. One focuses on language, the other on adult learning more broadly. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156',
    toId: 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from educational research into data analysis. The catalog ranks the data analyst higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392',
    toId: 'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from business coaching into clinical psychology. That step needs its own degree. No general psychologist is stored. Klinische Psychologe is the closest title. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from coaching one person into teaching adult groups. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e',
    toId: 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from instructional design into user-experience design. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310',
    toId: 'de-cleanup2026-schulsozialarbeiter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from special-needs teaching into social support at school. A general Sozialarbeiter is not stored. Schulsozialarbeiter is the closest title. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e',
    toId: 'http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from language teaching into translation. Dolmetscher is already the sideways neighbor of Übersetzer and is not a second target. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96',
    toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from theatre teaching into social pedagogy. The catalog ranks the social pedagogue lower. It is not a promotion.',
  },
];

const educationRoleLinks = memoize(function educationRoleLinks() {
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
      throw new Error(`Education link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate education link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedEducationRoleFilter() {
  return {
    $or: educationRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  educationRoleLinks,
  generatedEducationRoleFilter,
};
