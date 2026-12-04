/**
 * Reviewed links for the biogas technician.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The biogas plant manager is excluded. The stored plant lead is the renewable-plant operations lead.
 * Process design, energy advice, environmental compliance, and farming are changes of occupation.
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

const BIOGAS = 'http://data.europa.eu/esco/occupation/6eb85dd0-1188-4081-bf54-1345fb5de3ca';
const PLANT = 'de-cleanup2026-betriebsfuehrer-energieanlagen';
const PROCESS = 'de-cleanup2026-verfahrensingenieur';
const WIND = 'de-cleanup2026-windenergietechniker';
const ELECTRIC = 'de-ausbildung-elektroniker-betriebstechnik';
const MECHATRONICS = 'de-ausbildung-mechatroniker';
const WASTE = 'de-ausbildung-umwelttechnologe-abwasserbewirtschaftung';
const SOLAR = 'de-cleanup2026-solartechniker';
const ADVICE = 'http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd';
const OFFICER = 'de-cleanup2026-umweltbeauftragter';
const FARM = 'de-ausbildung-landwirt';

const LINKS = [
  {
    fromId: BIOGAS,
    toId: PLANT,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Running the plant is a usual later post. Betriebsleiter*in für Biogasanlagen is excluded. Betriebsführer*in von Energieanlagen is the stored renewable-plant lead. Servicetechniker*in für Energieanlagen already advances here and is not a second target. It is not a protected exam.',
  },
  {
    fromId: WIND,
    toId: BIOGAS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wind-turbine maintenance is neighboring plant work. The energy source differs. Servicetechniker*in für Windenergieanlagen is already the later post of this technician and is not a second target. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: ELECTRIC,
    toId: BIOGAS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Plant electrics is neighboring work on the electrical and control parts. This apprenticeship already advances to Industriemeister*in. The catalog ranks the biogas technician higher. Neither is a promotion.',
  },
  {
    fromId: MECHATRONICS,
    toId: BIOGAS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Mechatronics joins mechanics, electrics, and control. The ESCO mechatronics technician is excluded. This apprenticeship already advances to Industriemeister*in. The catalog ranks the biogas technician higher. Neither is a promotion.',
  },
  {
    fromId: WASTE,
    toId: BIOGAS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wastewater treatment shares biological process work, including digestion and sewage gas. Fachkraft für Abwassertechnik is stored as Umwelttechnolog*in für Abwasserbewirtschaftung. This apprenticeship already advances to the wastewater plant lead. The catalog ranks it as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: SOLAR,
    toId: BIOGAS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Solar installation is neighboring renewable-plant work. Photovoltaikmonteur*in is an alternate title. Servicetechniker*in für Photovoltaikanlagen already advances to the solar plant lead and is not a second target. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: BIOGAS,
    toId: PROCESS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into process design. That step needs a degree. A separate environmental or energy process engineer is not stored. The suggestion called this a promotion. The catalog ranks the engineer higher. It is not a promotion.',
  },
  {
    fromId: BIOGAS,
    toId: ADVICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into energy advice. The stored advisor works with households. A company or municipal energy advisor is not stored. Gebäudeenergieberater*in is already the later post. The catalog ranks the advisor higher. It is not a promotion.',
  },
  {
    fromId: BIOGAS,
    toId: OFFICER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into environmental compliance. Immissionsschutzbeauftragte*r is not stored. Umweltmanager*in is already the later post. The catalog ranks the officer higher. It is not a promotion.',
  },
  {
    fromId: BIOGAS,
    toId: FARM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into growing the substrate on a farm. Betriebsleiter*in Landwirtschaft is already the later post. The catalog ranks Landwirt*in as an apprenticeship. It is not a promotion.',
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
  ];
}

const biogasTechnicianRoleLinks = memoize(function biogasTechnicianRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    earlierRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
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
      throw new Error(`Biogas technician link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate biogas technician link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedBiogasTechnicianRoleFilter() {
  return {
    $or: biogasTechnicianRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  biogasTechnicianRoleLinks,
  generatedBiogasTechnicianRoleFilter,
};
