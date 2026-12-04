/**
 * Reviewed links for activism and volunteer management.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Kampagnenleiter is an alternate title of the activism officer.
 * Volunteer-programme leadership is an alternate title of the volunteer manager.
 * Geschäftsführer stays on the general-management ladder.
 * Lobbyist and the advocacy adviser are alternate titles of Politische Referent.
 * The parliamentary assistant already advances to Politische Referent.
 * Fundraiser is an alternate title of Fundraising-Manager.
 * No general Sozialarbeiter record is active.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Fundraising is neighboring persuasion for the same cause. Fundraiser*in is an alternate title of this manager. Fundraising-Assistent*in already advances here and is not a second target. The catalog ranks the fundraiser higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Winning and keeping people is neighboring work. A mobilization manager is not stored. This is the online community role. It already advances to a digital-marketing lead. The catalog ranks the community manager higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'External communication is neighboring work. Pressesprecher*in sits on the excluded public-relations manager. This is the stored communications role. It already advances toward heading marketing. The catalog ranks communications higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into strategic advocacy. The suggestion called this a later step. Manager*in für Policy-Advocacy is an alternate title. Public Affairs Manager*in is already sideways from this role. The catalog ranks the policy manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into institutional politics. Lobbyist*in and Referent*in für Advocacy are alternate titles. Parlamentarische*r Assistent*in already advances here and is not a second target. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from mobilizing into teaching. A political-education officer is not stored. This is the adult-education role. Fachkraft für Umweltbildung is the environmental slice and is not a second target. The catalog ranks the educator higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    toId: 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into independent reporting. A society, environment, or politics beat is not stored separately. Politikjournalist*in is excluded. Journalist*in is the title. The catalog ranks the journalist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Programme leadership in a nonprofit is neighboring work. Programmleiter*in einer gemeinnützigen Organisation is an alternate title. Leading volunteer programmes is already this volunteer manager. The suggestion called the programme role a later step. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Building a community is neighboring work. In-person community engagement is already an alternate title of this volunteer manager. The stored community manager works online. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Looking after people is neighboring work. Personalreferent*in is an alternate title. The human-resources apprenticeship already advances here. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into hiring for employers. Talent Acquisition Manager*in is already the later post of this recruiter. Personalrekrutierer*in sits on Personalmanager*in. The catalog ranks the volunteer manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'de-cleanup2026-eventmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into organising events. Sporteventmanager*in is the sports title and is not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into corporate responsibility. The employee-volunteering coordinator is excluded. Chief Sustainability Officer is an alternate title of this sustainability manager. Sector copies are not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into social work. That step needs the degree. No general Sozialarbeiter*in record is active, so Sozialpädagog*in covers that title. Clinical, school, and hospital social work are settings. The catalog ranks the volunteer manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching adults. Training volunteers is the transferable part. The corporate trainer is excluded. Learning-and-development leadership is already the later post. The catalog ranks the volunteer manager higher. It is not a promotion.',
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
  ];
}

const nonprofitRoleLinks = memoize(function nonprofitRoleLinks() {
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
      throw new Error(`Nonprofit link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate nonprofit link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedNonprofitRoleFilter() {
  return {
    $or: nonprofitRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  nonprofitRoleLinks,
  generatedNonprofitRoleFilter,
};
