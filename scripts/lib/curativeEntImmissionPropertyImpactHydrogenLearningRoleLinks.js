/**
 * Reviewed links for the curative educator, the immission-control officer,
 * the property developer, the impact investor, the hydrogen engineer,
 * and the instructional designer.
 * The ENT physician adds no new link. Augenärzt*in is already sideways.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The long fuel-cell title is the same occupation as Wasserstoffingenieur.
 * The cleanup Instructional Designer is the same occupation as Didaktische*r Designer.
 * The Economy developer at catalog level 3 is the same occupation as the Real Estate developer.
 * Leiter*in Umweltmanagement sits on Umweltmanager.
 * The HSE manager is already the later post of the safety officer.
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

const HEIL = 'de-cleanup2026-heilpaedagoge';
const INCLUSION = 'de-cleanup2026-inklusionsberater';
const FAMILY = 'http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f';
const SPECIAL_TEACHER = 'de-cleanup2026-foerderschullehrer';
const SOCIAL = 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400';
const EARLY = 'http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83';
const PARENTING = 'de-cleanup2026-erziehungsberater';
const IMMISSION = 'de-cleanup2026-immissionsschutzbeauftragter';
const ENVIRONMENT = 'de-cleanup2026-umweltmanager';
const ADVICE = 'de-cleanup2026-umweltberater';
const SAFETY = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const ENERGY = 'de-cleanup2026-energieberater-unternehmen-kommunen';
const DEVELOPER = 'http://data.europa.eu/esco/occupation/b9711647-463f-4991-a858-d5de66ff2f83';
const AGENT = 'http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab';
const APPRAISER = 'http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5';
const IMPACT = 'de-cleanup2026-impact-investor';
const FUND = 'de-cleanup2026-fondsmanager';
const VENTURE = 'http://data.europa.eu/esco/occupation/659b0ffd-337c-4a1f-82e3-2730812279de';
const EQUITY = 'de-cleanup2026-private-equity-manager';
const WEALTH = 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8';
const SOCIAL_FOUNDER = 'http://data.europa.eu/esco/occupation/73b10c97-b003-45dc-a36d-c1d585c04be1';
const HYDROGEN = 'de-cleanup2026-wasserstoffingenieur';
const RESEARCH = 'de-cleanup2026-forschungsgruppenleitung';
const ENERGY_ENG = 'de-cleanup2026-energietechnikingenieur';
const POWER = 'de-cleanup2026-elektroingenieur-energietechnik';
const VEHICLE = 'de-cleanup2026-fahrzeugentwickler';
const TECHNICAL_SALES = 'de-cleanup2026-technischer-vertriebsmitarbeiter';
const DESIGN = 'http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e';
const ADULT = 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a';
const WRITER = 'http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c';
const AGILE = 'de-cleanup2026-agile-coach';

const LINKS = [
  {
    fromId: HEIL,
    toId: INCLUSION,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising schools and organisations. Fachberater*in für Inklusion sits on this consultant. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: HEIL,
    toId: FAMILY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A therapeutic qualification is a change of occupation. Familientherapeut*in sits on Eheberater. A heilpädagogische Therapie is not stored separately. The suggestion called this a promotion. The catalog ranks the counsellor lower. It is not a promotion.',
  },
  {
    fromId: HEIL,
    toId: SPECIAL_TEACHER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'School special education is neighboring support. Sonderpädagog*in im Schuldienst sits on this teacher. The other Sonderpädagog*in record lists the head of a special school. The catalog ranks the teacher lower. Neither is a promotion.',
  },
  {
    fromId: HEIL,
    toId: SOCIAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Broader social work is neighboring support. Sozialarbeiter*in sits on this pedagogue. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: HEIL,
    toId: EARLY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Work in a regular early-years setting is neighboring support. The catalog ranks the teacher lower. Neither is a promotion.',
  },
  {
    fromId: HEIL,
    toId: PARENTING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advice, away from daily support. The catalog ranks the counsellor lower. It is not a promotion.',
  },
  {
    fromId: IMMISSION,
    toId: ENVIRONMENT,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for the company\'s environmental management is a usual later post. Leiter*in Umweltmanagement sits on this record. The sideways suggestion named this same role. The catalog ranks it higher. It is not the only path.',
  },
  {
    fromId: IMMISSION,
    toId: ADVICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into independent environmental advice. Umweltgutachter*in sits on this consultant. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: IMMISSION,
    toId: SAFETY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Workplace safety is neighboring statutory protection, with the focus on people. This officer already advances to the HSE manager, so that broader post is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: IMMISSION,
    toId: ENERGY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advice on energy use and emissions. The household energy adviser is a different occupation. The catalog ranks the corporate adviser higher. It is not a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: AGENT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Selling property is neighboring real-estate work. The Economy record at catalog level 3 is the same developer. The catalog ranks the agent lower. Neither is a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: APPRAISER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Valuing property is neighboring real-estate work. Immobiliengutachter*in is excluded. The catalog ranks the appraiser lower. Neither is a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: IMPACT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the capital side, with a social or environmental aim. The catalog ranks the developer higher. It is not a promotion.',
  },
  {
    fromId: IMPACT,
    toId: FUND,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for a fund is a usual later post in the same investment work. An impact-only fund partner is not stored. This is the fund manager. The catalog ranks it higher. It is not the only path.',
  },
  {
    fromId: IMPACT,
    toId: VENTURE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Venture capital is neighboring investment work, without the impact aim. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: IMPACT,
    toId: EQUITY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Buying into established companies is neighboring investment work. The catalog ranks the private-equity manager higher. Neither is a promotion.',
  },
  {
    fromId: IMPACT,
    toId: WEALTH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Looking after a client\'s assets is neighboring investment work. Anlageberater*in sits on this wealth manager. The catalog ranks the wealth manager higher. Neither is a promotion.',
  },
  {
    fromId: IMPACT,
    toId: SOCIAL_FOUNDER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into creating the impact instead of financing it. The catalog ranks the entrepreneur higher. It is not a promotion.',
  },
  {
    fromId: HYDROGEN,
    toId: RESEARCH,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading a research group. The long fuel-cell title is the same occupation. The suggestion called this a promotion. The catalog ranks the research lead higher. It is not a promotion.',
  },
  {
    fromId: HYDROGEN,
    toId: ENERGY_ENG,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Broader energy technology is neighboring engineering. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: HYDROGEN,
    toId: POWER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Renewable electrical systems are neighboring energy engineering. Ingenieur*in für erneuerbare Energiesysteme sits on this power engineer. The excluded offshore engineer is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: HYDROGEN,
    toId: VEHICLE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Vehicle drives are neighboring engineering. A powertrain engineer already changes into this hydrogen role. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: HYDROGEN,
    toId: TECHNICAL_SALES,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling technical systems. Vertriebsingenieur*in sits on this sales role. The catalog ranks it lower. It is not a promotion.',
  },
  {
    fromId: DESIGN,
    toId: ADULT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Teaching adults is neighboring learning work. The cleanup Instructional Designer is the same occupation. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DESIGN,
    toId: WRITER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into explaining complex material. Technische*r Redakteur*in sits on this communicator. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: DESIGN,
    toId: AGILE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into guiding how a team learns. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks = memoize(function curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks() {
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
      throw new Error(`Curative immission property impact hydrogen learning link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate curative immission property impact hydrogen learning link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedCurativeEntImmissionPropertyImpactHydrogenLearningRoleFilter() {
  return {
    $or: curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks,
  generatedCurativeEntImmissionPropertyImpactHydrogenLearningRoleFilter,
};
