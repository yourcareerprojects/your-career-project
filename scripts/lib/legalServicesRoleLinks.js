/**
 * Reviewed links for court enforcement, mediation, notaries, guardianship, and consumer advice.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A law degree and the tax-advisor exam are changes of occupation.
 * Berufsbetreuer is an alternate title of Rechtliche Vormund and is not linked separately.
 * Schlichter, Schiedsrichter, and Konfliktmediator are alternate titles of Mediator.
 * Fachanwalt titles and the family-law lawyer are alternate titles of Rechtsanwalt.
 * Familienrichter is an alternate title of Richter.
 * Vollstreckungsbeamte is an alternate title of Gerichtsvollzieher.
 * Unternehmensjurist is already the later post of Rechtsanwalt.
 * Vermögensverwalter is already the later post of Finanzberater.
 * Chefredakteur is already the later post of Journalist.
 * The prison director is already the later post of Justizvollzugsbeamte.
 * Kinderschutzfachkraft is already the later post of Sozialpädagoge.
 * Excluded law lecturer, consumer-policy officer, sports referee, prison instructor,
 * tax clerk, and court-enforcement copy are not used.
 * Rechtspfleger, Notarassessor, Amtsvormund, Verfahrensbeistand, Heilpädagoge,
 * and Leiter Betreuungsverein are not stored.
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

const LINKS = [
  {
    fromId: 'de-ausbildung-justizfachangestellter',
    toId: 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Court-registry training is the earlier post in the same service. Justizfachwirt*in is not stored. The suggestion treated the clerk as a sideways peer. The catalog ranks the bailiff at level 2. Enforcement is the later qualification.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6',
    toId: 'http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Public justice work in another service. One enforces civil judgments, the other works in custody. Leitung Justizvollzugsanstalt is already the later post of the prison officer. The catalog ranks the prison officer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6',
    toId: 'http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from public enforcement to private debt collection. Forderungsmanager*in is not stored. Kreditmanager*in leads bank credit and is a different occupation. The catalog ranks the collector lower. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6',
    toId: 'de-cleanup2026-schuldnerberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from enforcing claims to advising people in debt. Inkassomitarbeiter*in already has its own step to this role. The catalog ranks debt counseling higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6',
    toId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from coercive enforcement to voluntary dispute resolution. Both are catalog level 2. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion treated a law degree as a later step in mediation. Qualifying as a lawyer is its own profession. The catalog ranks the lawyer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    toId: 'http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Family and couples counseling is neighboring work. Familienberater*in, Paarberater*in, and Ehe- und Familientherapeut*in are alternate titles of Eheberater*in. Erziehungsberater*in is not stored. The therapist suggestion was labeled a later step. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    toId: 'de-cleanup2026-change-manager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Organizational conflict is neighboring work. Organisationsentwickler*in and Change-Management-Berater*in are alternate titles. The catalog ranks change management higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    toId: 'http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into counseling with a social focus. No general Sozialarbeiter*in record is active. Sozialpädagog*in is the degree profession and is linked from the guardian. Both are catalog level 2. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    toId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Neutral dispute handling is neighboring work. One mediates between parties, the other is the contact point inside an organization. The catalog ranks the ombudsperson higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification in another office. Fachanwalt*in for inheritance law and property law are alternate titles of Rechtsanwalt*in. Unternehmensjurist*in is already the later post of that record. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548',
    toId: 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification in the courts. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548',
    toId: 'http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification in prosecution. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548',
    toId: 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called this sideways. The tax-advisor exam is its own professional qualification. Both are catalog level 3. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860',
    toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Social support is neighboring work. No general Sozialarbeiter*in record is active, so this degree profession covers that suggestion as well. Kinderschutzfachkraft is already a later post of Sozialpädagog*in. The catalog ranks the social pedagogue higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860',
    toId: 'http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Child welfare outside the birth family is neighboring work. One holds the legal mandate, the other supports foster families. The catalog ranks foster-care support higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into family-law practice. Rechtsanwalt*in für Familienrecht is an alternate title of Rechtsanwalt*in. A law degree is its own profession. The catalog ranks the lawyer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'de-cleanup2026-schuldnerberater',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advice in financial distress is neighboring consumer counseling. The catalog ranks debt counseling higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'http://data.europa.eu/esco/occupation/38d9c76b-1a7b-4d65-879b-733ae7e9364e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called this sideways and described the provider side. Investment advice is a change of occupation. Vermögensverwalter*in is already the later post of Finanzberater*in. The catalog ranks the investment adviser higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'de-cleanup2026-versicherungsberater',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Insurance advice is neighboring consumer counseling. This is the stored advisor. Versicherungsmakler*in is a separate role. The record also lists sales titles under the advisor name. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion treated consumer law as a later step. A law degree is its own profession. No separate consumer-law lawyer is stored. The catalog ranks the lawyer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Redress between consumers and companies is neighboring work. The catalog ranks the ombudsperson higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d',
    toId: 'http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Broader social counseling is neighboring advice. Both are catalog level 2. Neither is a promotion.',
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
  ];
}

const legalServicesRoleLinks = memoize(function legalServicesRoleLinks() {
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
      throw new Error(`Legal services link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate legal services link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedLegalServicesRoleFilter() {
  return {
    $or: legalServicesRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  legalServicesRoleLinks,
  generatedLegalServicesRoleFilter,
};
