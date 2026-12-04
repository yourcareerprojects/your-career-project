/**
 * Reviewed links for the court specialist, the municipal social planner,
 * the local politician, the crime analyst, the criminological expert,
 * and the artist agent.
 * Kommunalpolitiker*in is the same occupation as Stadtrat*in.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The mayor is already the later city office of the councillor.
 * The member of parliament, the parliamentary assistant, and public affairs
 * are already linked from that councillor.
 * Kulturprogrammmanager*in sits on Kulturveranstaltungsmanager.
 * Veranstaltungsmanager*in sits on Eventmanager.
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
const { socialWorkCriminologyRoleLinks } = require('./socialWorkCriminologyRoleLinks');
const { technologyLeadershipRoleLinks } = require('./technologyLeadershipRoleLinks');
const { professionalAthleteRoleLinks } = require('./professionalAthleteRoleLinks');
const { biogasTechnicianRoleLinks } = require('./biogasTechnicianRoleLinks');
const { mountainGuideParkRoleLinks } = require('./mountainGuideParkRoleLinks');
const { furnitureDesignerRoleLinks } = require('./furnitureDesignerRoleLinks');
const { agileMedicalBatteryConstructionRoleLinks } = require('./agileMedicalBatteryConstructionRoleLinks');
const { arboristMerchantHealthActuaryRoleLinks } = require('./arboristMerchantHealthActuaryRoleLinks');
const { documentalistDramaturgyEnergyParentingRoleLinks } = require('./documentalistDramaturgyEnergyParentingRoleLinks');
const { safetyCivicsVehicleFinanceFranchiseRoleLinks } = require('./safetyCivicsVehicleFinanceFranchiseRoleLinks');
const { gamesHospitalityPartyHealthWholesaleRoleLinks } = require('./gamesHospitalityPartyHealthWholesaleRoleLinks');
const { curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks } = require('./curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks');

const JUSTICE = 'de-cleanup2026-justizfachwirt';
const RECHTSPFLEGER = 'de-cleanup2026-rechtspfleger';
const BAILIFF = 'http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6';
const LAW_CLERK = 'de-ausbildung-rechtsanwaltsfachangestellter';
const ADMIN = 'de-cleanup2026-verwaltungswirt';
const COMPANY_LAWYER = 'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e';
const PLANNER = 'de-cleanup2026-kommunaler-sozialplaner';
const URBAN = 'de-cleanup2026-stadtplaner';
const HEALTH = 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434';
const RESEARCHER = 'http://data.europa.eu/esco/occupation/3af4d6be-90b5-41f6-be06-3330dab3df73';
const COUNCIL = 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f';
const LANDRAT = 'de-cleanup2026-landrat';
const CIVICS = 'de-cleanup2026-fachkraft-politische-bildung';
const ANALYST = 'de-cleanup2026-kriminalanalyst';
const EXPERT = 'de-cleanup2026-kriminologischer-sachverstaendiger';
const DETECTIVE = 'http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0';
const INTEL = 'http://data.europa.eu/esco/occupation/4ca8ba6c-dc55-40c0-ae6c-d55c94dd2e03';
const DATA = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const AML = 'de-cleanup2026-geldwaesche-spezialist';
const CYBER = 'http://data.europa.eu/esco/occupation/0ce5a9f4-e00a-4bbe-b255-3c63407167a4';
const COMPLIANCE = 'de-cleanup2026-compliance-manager';
const SECURITY = 'http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d';
const GROUP_LEAD = 'de-cleanup2026-forschungsgruppenleitung';
const SOCIOLOGIST = 'http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59';
const PREVENTION = 'de-cleanup2026-praeventionsleitung';
const OFFENDER = 'http://data.europa.eu/esco/occupation/9aa2115d-83cb-4db1-af1d-b426c87c2393';
const AGENT = 'de-cleanup2026-kuenstleragent';
const CULTURE_EVENTS = 'de-cleanup2026-kulturveranstaltungsmanager';
const EVENTS = 'de-cleanup2026-eventmanager';
const COMMS = 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b';
const LAWYER = 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53';

const LINKS = [
  {
    fromId: JUSTICE,
    toId: RECHTSPFLEGER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A degree for independent court decisions is a change of occupation. Justizamtsrät*in is a grade of this specialist and is not stored. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: JUSTICE,
    toId: BAILIFF,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Enforcement is neighboring court work. The court clerk already advances to this bailiff. The catalog ranks the bailiff lower. Neither is a promotion.',
  },
  {
    fromId: JUSTICE,
    toId: LAW_CLERK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'A law-office apprenticeship is neighboring legal administration. The employed clerk record is excluded. The catalog ranks the apprenticeship lower. Neither is a promotion.',
  },
  {
    fromId: JUSTICE,
    toId: ADMIN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Qualified general administration follows the same career logic. Verwaltungsfachangestellte*r is the apprenticeship and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: JUSTICE,
    toId: COMPANY_LAWYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a company\'s legal work. The advocate already advances to this lawyer and is not a second target. The catalog ranks the company lawyer higher. It is not a promotion.',
  },
  {
    fromId: PLANNER,
    toId: URBAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Urban planning is neighboring public planning. Quartiersmanager*in is not stored. This planner covers districts and social needs. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: PLANNER,
    toId: HEALTH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Planning local health services is neighboring public planning. Gesundheitsplaner*in sits on this policy officer. The catalog ranks the officer higher. Neither is a promotion.',
  },
  {
    fromId: PLANNER,
    toId: RESEARCHER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Research for planning is neighboring social analysis. Sozialwissenschaftler*in sits on this researcher. The sociologist already sits sideways and is not a second target. The catalog ranks the researcher lower. Neither is a promotion.',
  },
  {
    fromId: PLANNER,
    toId: COUNCIL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a local mandate. Kommunalpolitiker*in is the same occupation as this councillor. The catalog ranks the councillor higher. It is not a promotion.',
  },
  {
    fromId: COUNCIL,
    toId: LANDRAT,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading a rural district is a usual later elected office. The mayor is already the later city office. The public-administration manager already sits sideways and runs the administration. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: COUNCIL,
    toId: ADMIN,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into carrying out administrative files. The public-administration manager already sits sideways and leads the authority. Verwaltungsfachangestellte*r is the apprenticeship and is not a second target. The catalog ranks the officer lower. It is not a promotion.',
  },
  {
    fromId: COUNCIL,
    toId: CIVICS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching political processes. The catalog ranks the educator lower. It is not a promotion.',
  },
  {
    fromId: ANALYST,
    toId: EXPERT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Court opinions are neighboring criminological work. The suggestion called this a promotion. The return from the expert is neighboring analysis. An undirected link reads both ways. The catalog ranks the expert higher. Neither is a promotion.',
  },
  {
    fromId: ANALYST,
    toId: DETECTIVE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Investigation is neighboring police work. Kriminalkommissar*in sits on the excluded police commissioner. This detective investigates offences. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ANALYST,
    toId: INTEL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Intelligence analysis is neighboring analytical work. Analyst*in für kriminalistische Informationen sits on this officer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ANALYST,
    toId: DATA,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into general data analysis. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ANALYST,
    toId: AML,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Financial-crime analysis is neighboring offence analysis. Geldwäschebeauftragte*r and Analyst*in für Finanzkriminalität sit on this specialist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ANALYST,
    toId: CYBER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Watching digital threats is neighboring analysis. SOC-Analyst*in sits on this responder. The cybersecurity engineer already sits sideways and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ANALYST,
    toId: COMPLIANCE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preventing rule breaches in a company. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: ANALYST,
    toId: SECURITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising organisations on risk. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: EXPERT,
    toId: GROUP_LEAD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading a research group. The suggestion called this a promotion. The catalog ranks the research lead higher. It is not a promotion.',
  },
  {
    fromId: EXPERT,
    toId: SOCIOLOGIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Sociology is the broader neighboring field. Rechtssoziolog*in is not stored separately. Sozialwissenschaftler*in sits on the social-work researcher, who already sits sideways with this sociologist. The catalog ranks the sociologist lower. Neither is a promotion.',
  },
  {
    fromId: EXPERT,
    toId: PREVENTION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Prevention work is neighboring criminology. A prevention officer is not stored separately. This record leads prevention programmes. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: EXPERT,
    toId: OFFENDER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into practical work with offenders. Prison social work and probation sit on this social worker. Bewährungshelfer*in already sits sideways and is not a second target. The catalog ranks the social worker lower. It is not a promotion.',
  },
  {
    fromId: AGENT,
    toId: CULTURE_EVENTS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Booking artists and tours is neighboring live culture. Kulturprogrammmanager*in sits on this events manager. The separate programme-manager record is not a second target. The suggestion called this a promotion. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: AGENT,
    toId: EVENTS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Organising events is neighboring live culture. Veranstaltungsmanager*in sits on this event manager. The event-management apprenticeship already advances here and is not a second target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: AGENT,
    toId: COMMS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Public communication for artists is neighboring. Pressereferent*in and Manager*in für Öffentlichkeitsarbeit sit on this manager. The public-relations manager is excluded. The catalog ranks this manager higher. Neither is a promotion.',
  },
  {
    fromId: AGENT,
    toId: LAWYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advice on contracts and copyright. Rechtsanwalt*in für Urheber- und Medienrecht sits on this lawyer. The catalog ranks the lawyer lower. It is not a promotion.',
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
    ...socialWorkCriminologyRoleLinks(),
    ...technologyLeadershipRoleLinks(),
    ...professionalAthleteRoleLinks(),
    ...biogasTechnicianRoleLinks(),
    ...mountainGuideParkRoleLinks(),
    ...furnitureDesignerRoleLinks(),
    ...agileMedicalBatteryConstructionRoleLinks(),
    ...arboristMerchantHealthActuaryRoleLinks(),
    ...documentalistDramaturgyEnergyParentingRoleLinks(),
    ...safetyCivicsVehicleFinanceFranchiseRoleLinks(),
    ...gamesHospitalityPartyHealthWholesaleRoleLinks(),
    ...curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks(),
  ];
}

const justiceSocialPoliticsCrimeArtistRoleLinks = memoize(function justiceSocialPoliticsCrimeArtistRoleLinks() {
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
      throw new Error(`Justice social politics crime artist link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate justice social politics crime artist link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedJusticeSocialPoliticsCrimeArtistRoleFilter() {
  return {
    $or: justiceSocialPoliticsCrimeArtistRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  justiceSocialPoliticsCrimeArtistRoleLinks,
  generatedJusticeSocialPoliticsCrimeArtistRoleFilter,
};
