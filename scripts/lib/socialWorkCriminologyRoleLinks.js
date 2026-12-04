/**
 * Reviewed links for clinical social work, criminology, social-work research, and social enterprise.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Leitung Sozialdienste is already the later post of Sozialpädagoge.
 * A social-work supervisor, healthcare case manager, crime analyst, and commercial founder are not stored.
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
const { demographyLiteratureRoleLinks } = require('./demographyLiteratureRoleLinks');

const CLINICAL = 'http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775';
const CRIMINOLOGIST = 'http://data.europa.eu/esco/occupation/0611f232-b30e-46c7-9c26-2d59b1448e79';
const RESEARCHER = 'http://data.europa.eu/esco/occupation/3af4d6be-90b5-41f6-be06-3330dab3df73';
const FOUNDER = 'http://data.europa.eu/esco/occupation/73b10c97-b003-45dc-a36d-c1d585c04be1';
const THERAPIST = 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d';
const FAMILY = 'http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f';
const ADDICTION = 'http://data.europa.eu/esco/occupation/d6bffef4-f09a-4711-9ecb-92ec04353b21';
const SCHOOL = 'de-cleanup2026-schulsozialarbeiter';
const PEDAGOGUE = 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400';
const DEVELOPMENT = 'de-cleanup2026-learning-development-manager';
const LECTURER = 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923';
const POLICE = 'http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0';
const SOCIOLOGIST = 'http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59';
const PROBATION = 'http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925';
const PRISON = 'http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312';
const OFFENDER = 'http://data.europa.eu/esco/occupation/9aa2115d-83cb-4db1-af1d-b426c87c2393';
const ADVISER = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const FRAUD = 'http://data.europa.eu/esco/occupation/a04eedcf-8424-475a-8dc5-f30a9da4b151';
const EVALUATION = 'http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6';
const PROGRAMME = 'de-cleanup2026-ngo-programmmanager';
const FUNDRAISING = 'http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82';
const SUSTAINABILITY = 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce';
const INNOVATION = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';

const LINKS = [
  {
    fromId: CLINICAL,
    toId: PEDAGOGUE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General social work is neighboring practice. An allgemeiner Sozialer Dienst is not stored. Sozialpädagog*in is the degree profession and covers that title. Leitung Sozialdienste is already its later post. The catalog ranks the clinical social worker higher. Neither is a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: ADDICTION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Counselling on dependence is neighboring clinical social work. Suchtsozialarbeiter*in is an alternate title. The catalog ranks the clinical social worker higher. Neither is a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: SCHOOL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Social support at school is neighboring clinical work. Sozialarbeiter*in an Schulen is an alternate title. The catalog ranks the school social worker lower. Neither is a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: SOCIOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Crime and social structure are neighboring social research. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: PROBATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Work with people under sentence is neighboring justice practice. Sozialarbeiter*in im Justizvollzug is an alternate title. The catalog ranks the probation officer lower. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: PEDAGOGUE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Practice and research in social work are neighboring. No general Sozialarbeiter*in is active. Sozialpädagog*in covers that title. The catalog ranks the social pedagogue higher. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: SOCIOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Social-work research and sociology are neighboring empirical work. Sozialwissenschaftler*in is an alternate title of this researcher. The catalog ranks the sociologist higher. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: EVALUATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Measuring programme effects is neighboring research work. Evaluator*in is an alternate title. Monitoring- und Evaluationsmanager*in is already the later post. The catalog ranks the evaluator higher. Neither is a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: PROGRAMME,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running an established nonprofit programme is neighboring mission work. Programmleiter*in einer gemeinnützigen Organisation is an alternate title. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: FUNDRAISING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Raising money is neighboring work for a social organisation. Fundraiser*in is an alternate title. Fundraising-Assistent*in already advances here. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: THERAPIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into psychotherapy. That step needs its own qualification. Klinische*r Psychologe*in is a different profession. The suggestion called this a promotion. The catalog ranks the psychotherapist lower. It is not a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: FAMILY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into family counselling. Familientherapeut*in is an alternate title. A systemic counsellor is not stored. The suggestion called this sideways. The catalog ranks the counsellor lower. It is not a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: RESEARCHER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from clinical practice into social-work research. The catalog ranks the researcher lower. It is not a promotion.',
  },
  {
    fromId: CLINICAL,
    toId: DEVELOPMENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing employees. Manager*in Personalentwicklung is an alternate title. HR Business Partner is not stored. HR-Direktor*in sits on Personalmanager*in, which is not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: LECTURER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. A research-group lead is not stored. Professor*in is an alternate title of Universitätsdozent*in. A criminology lecturer is not stored. The lecturer already advances to Universitätsdekan*in. The suggestion called this a promotion. The catalog ranks the criminologist higher. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: POLICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into criminal investigation. A crime analyst and a prevention lead are not stored. Detektivsuperintendent*in and Leitende*r Detektiv*in are alternate titles of Kriminalpolizist*in. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: PRISON,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into custody work. The suggestion called this sideways. Leitung Justizvollzugsanstalt is already the later post. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: OFFENDER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from analysis into direct support. Sozialarbeiter*in in der Bewährung is an alternate title of this role. Bewährungshelfer*in is the probation office and is the sideways link. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing political decisions. Politikberater*in is not stored. Lobbyist*in is an alternate title of Politische Referent*in. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: CRIMINOLOGIST,
    toId: FRAUD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into investigating financial fraud. Betrugsanalyst*in is an alternate title. Compliance Manager*in checks company rules and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: LECTURER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. Dozent*in für Sozialarbeit is excluded. Professor*in is an alternate title of Universitätsdozent*in. Leiter*in der Sozialarbeitsforschung is an alternate title of this researcher. The lecturer already advances to Universitätsdekan*in. The suggestion called this a promotion. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing political decisions. Politikberater*in is not stored. Lobbyist*in is an alternate title of Politische Referent*in. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: PROGRAMME,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading nonprofit programmes. Projektmanager*in Entwicklungszusammenarbeit is an alternate title. The catalog ranks the programme manager higher. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: SUSTAINABILITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into embedding social and environmental effects in companies. The suggestion called this sideways. Chief Sustainability Officer is an alternate title. Sector copies are not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: INNOVATION,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing new products and business models. The suggestion called this sideways. The catalog ranks the innovation manager higher. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: PEDAGOGUE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction back into direct work with people. No general Sozialarbeiter*in is active. Sozialpädagog*in covers that title. The catalog ranks the social pedagogue lower. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing political decisions. Politikberater*in and Kommunalpolitiker*in are not stored. Lobbyist*in is an alternate title of Politische Referent*in. The catalog ranks the adviser the same. It is not a promotion.',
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
    ...demographyLiteratureRoleLinks(),
  ];
}

const socialWorkCriminologyRoleLinks = memoize(function socialWorkCriminologyRoleLinks() {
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
      throw new Error(`Social-work and criminology link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate social-work and criminology link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedSocialWorkCriminologyRoleFilter() {
  return {
    $or: socialWorkCriminologyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  socialWorkCriminologyRoleLinks,
  generatedSocialWorkCriminologyRoleFilter,
};
