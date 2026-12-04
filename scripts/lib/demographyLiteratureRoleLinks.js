/**
 * Reviewed links for the demographer and the literary scholar.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A research-group lead, a head of population statistics, and a publishing director are not stored.
 * Professor and Hochschuldozent sit on Universitätsdozent, who already advances to the dean.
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
const { treeCareWaterTreatmentRoleLinks } = require('./treeCareWaterTreatmentRoleLinks');
const { modelRoleLinks } = require('./modelRoleLinks');
const { financeSupervisionRoleLinks } = require('./financeSupervisionRoleLinks');
const { coffeeRoasterRoleLinks } = require('./coffeeRoasterRoleLinks');
const { healthcareRoleLinks } = require('./healthcareRoleLinks');
const { eventManagerRoleLinks } = require('./eventManagerRoleLinks');
const { insuranceActuaryRoleLinks } = require('./insuranceActuaryRoleLinks');
const { legalServicesRoleLinks } = require('./legalServicesRoleLinks');
const { manufacturingRoleLinks } = require('./manufacturingRoleLinks');
const { stageAndSoundRoleLinks } = require('./stageAndSoundRoleLinks');
const { solderingAndSmithingRoleLinks } = require('./solderingAndSmithingRoleLinks');
const { transportRoleLinks } = require('./transportRoleLinks');
const { naturalSciencesRoleLinks } = require('./naturalSciencesRoleLinks');
const { nonprofitRoleLinks } = require('./nonprofitRoleLinks');
const { pharmaceuticalRoleLinks } = require('./pharmaceuticalRoleLinks');
const { astronautRoleLinks } = require('./astronautRoleLinks');
const { publicSectorRoleLinks } = require('./publicSectorRoleLinks');
const { publicOfficeRoleLinks } = require('./publicOfficeRoleLinks');
const { retailRoleLinks } = require('./retailRoleLinks');
const { timberTraderRoleLinks } = require('./timberTraderRoleLinks');
const { frameMakerRoleLinks } = require('./frameMakerRoleLinks');

const DEMOGRAPHER = 'http://data.europa.eu/esco/occupation/ff656b3a-65a8-4b4f-b04e-9db12936519b';
const SCHOLAR = 'http://data.europa.eu/esco/occupation/f3d8bc61-f812-4106-afd2-a356e4c11fce';
const LECTURER = 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923';
const STATISTICIAN = 'http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955';
const SOCIOLOGIST = 'http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59';
const DATA_SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const MARKET = 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1';
const EPIDEMIOLOGIST = 'http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9';
const PLANNER = 'de-cleanup2026-stadtplaner';
const ADVISER = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const ACTUARY = 'de-cleanup2026-versicherungsmathematiker';
const EDITOR = 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26';
const LINGUIST = 'http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5';
const LIBRARIAN = 'http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1';
const DRAMATURG = 'de-cleanup2026-dramaturg';
const CULTURE = 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c';
const CONTENT = 'http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027';
const COMMUNICATIONS = 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b';

const LINKS = [
  {
    fromId: DEMOGRAPHER,
    toId: STATISTICIAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Modelling and estimation are neighboring quantitative work. A head of population statistics is not stored. Datenanalyst*in is already the later post of this statistician and is not a second target. The catalog ranks the statistician lower. Neither is a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: SOCIOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Population processes and social structure are neighboring social research. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: EPIDEMIOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Population data, mortality, and risk are neighboring methods in health. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: EDITOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Editorial reading is neighboring work with literary research. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: LINGUIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Language structure and literature are neighboring scholarship. Computerlinguist*in is a separate role. Computational Linguist*in is also an alternate title of Linguist*in, so it is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: LIBRARIAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Working with sources and collections is neighboring research support. Archivar*in is not stored. The catalog ranks the librarian higher. Neither is a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: DRAMATURG,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Text work for the stage is neighboring literary work. The deprecated dramaturg copy is the same occupation and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: LECTURER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. A research-group lead is not stored. Professor*in and Hochschuldozent*in are alternate titles of Universitätsdozent*in. Subject lecturers are excluded. The lecturer already advances to Universitätsdekan*in. The suggestion called this a promotion. The catalog ranks the researcher higher. It is not a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: DATA_SCIENTIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data science for business and technology. The suggestion called this sideways. Industrial Data Scientist is the production specialty and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: MARKET,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into audience research for companies. Demografische*r Marketer*in is an alternate title. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: PLANNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning cities and housing from population forecasts. Raumplaner*in is not stored separately. Flächenplaner*in lists Stadtplaner*in and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing political decisions. Politikberater*in is not stored. Lobbyist*in is an alternate title of Politische Referent*in. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: DEMOGRAPHER,
    toId: ACTUARY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into insurance mathematics. Mortality tables are the bridge. Aktuar*in is an alternate title of Versicherungsmathematiker*in. The separate Aktuar record is the same occupation and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: LECTURER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. A research-group lead is not stored. Professor*in and Hochschuldozent*in are alternate titles of Universitätsdozent*in. Subject lecturers are excluded. The lecturer already advances to Universitätsdekan*in. The suggestion called this a promotion. The catalog ranks the researcher higher. It is not a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: CULTURE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running literary programmes and organisations. The suggestion called this sideways. Kulturprogrammmanager*in and Kulturreferent*in already advance to this role. Directing a cultural centre is its later post. The catalog ranks the culture manager higher. It is not a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: CONTENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning text for brands and websites. Texter*in writes lyrics. Werbetexter*in is the advertising copywriter and is not a second target. The catalog ranks the content manager higher. It is not a promotion.',
  },
  {
    fromId: SCHOLAR,
    toId: COMMUNICATIONS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into corporate communication. Pressevertreter*in is an alternate title. The catalog ranks the communications manager higher. It is not a promotion.',
  },
];

function earlierRoleLinks() {
  return [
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
    ...treeCareWaterTreatmentRoleLinks(),
    ...modelRoleLinks(),
    ...financeSupervisionRoleLinks(),
    ...coffeeRoasterRoleLinks(),
    ...healthcareRoleLinks(),
    ...eventManagerRoleLinks(),
    ...insuranceActuaryRoleLinks(),
    ...legalServicesRoleLinks(),
    ...manufacturingRoleLinks(),
    ...stageAndSoundRoleLinks(),
    ...solderingAndSmithingRoleLinks(),
    ...transportRoleLinks(),
    ...naturalSciencesRoleLinks(),
    ...nonprofitRoleLinks(),
    ...pharmaceuticalRoleLinks(),
    ...astronautRoleLinks(),
    ...publicSectorRoleLinks(),
    ...publicOfficeRoleLinks(),
    ...retailRoleLinks(),
    ...timberTraderRoleLinks(),
    ...frameMakerRoleLinks(),
  ];
}

const demographyLiteratureRoleLinks = memoize(function demographyLiteratureRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    earlierRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Demography and literature link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate demography and literature link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedDemographyLiteratureRoleFilter() {
  return {
    $or: demographyLiteratureRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  demographyLiteratureRoleLinks,
  generatedDemographyLiteratureRoleFilter,
};
