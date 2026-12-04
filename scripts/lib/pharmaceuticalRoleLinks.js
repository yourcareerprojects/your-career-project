/**
 * Reviewed links for the licensed pharmacist and the pharmacy technician.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The licensed pharmacist is Apotheker.
 * The ESCO record titled Pharmazeut is a pharmacy technician, the same occupation as PTA.
 * Fachapotheker, Krankenhausapotheker, and Klinische Pharmazeut are alternate titles of Apotheker.
 * Industrieapotheker is already the later industry post.
 * A pharmacy degree and the license are a change of occupation.
 * Clinical Research Manager and Clinical Trial Manager are later posts of the CRA.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-apotheker',
    toId: 'de-cleanup2026-formulierungsentwickler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Developing a medicine is neighboring pharmaceutical science. Wissenschaftler*in für Arzneimittelentwicklung is an alternate title. Industrieapotheker*in is already the later industry post and is not this scientist. Pharmakolog*in studies drug action and is not a second target. The catalog ranks the developer higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-apotheker',
    toId: 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into drug approval. The suggestion called this sideways. The catalog ranks Regulatory-Affairs-Spezialist higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-apotheker',
    toId: 'de-cleanup2026-clinical-research-associate',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into monitoring clinical studies. Clinical Research Manager*in and Clinical Trial Manager*in are already later posts of this associate. A study physician is not stored. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-apotheker',
    toId: 'de-cleanup2026-pharmakovigilanz-spezialist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into drug safety. A pharmacovigilance manager is not stored. Arzneimittelsicherheitsspezialist*in is an alternate title. The catalog ranks the specialist higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-apotheker',
    toId: 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. The pharmacy lecturer is excluded. Professor*in is an alternate title of this lecturer. It already advances to a later university post. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-cleanup2026-apotheker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into licensed pharmacy. The suggestion called this a later step. It needs the pharmacy degree and the license. The catalog ranks the pharmacist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-pharmazeutisch-kaufmaennischer-angestellter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Commercial work in the same pharmacy is neighboring. Apothekenkaufmann/frau and PKA are alternate titles. The catalog ranks the PTA higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-pharmakant',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial medicine production is neighboring practical work. Verfahrenstechniker*in Pharma is already the later post of this production apprenticeship. The catalog ranks the PTA higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-chemielaborant',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Chemical laboratory work is neighboring analysis. Chemisch-technische*r Assistent*in is not stored. This is the recognized chemical-laboratory apprenticeship. The catalog ranks the PTA higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-biologielaborant',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a biology laboratory. Biologisch-technische*r Assistent*in is not stored. This is the recognized biology-laboratory apprenticeship. The catalog ranks the PTA higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-cleanup2026-clinical-research-associate',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into monitoring clinical studies. Study Nurse is not stored. Klinische Studienassistent*in already advances to this associate and is the study-site title. Clinical Research Manager*in is already the later post. The catalog ranks the associate higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-medizinischer-fachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a medical practice. Arzthelfer*in is an alternate title. Practice management is already the later post. The catalog ranks the PTA higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c1a86d6d-7785-43e1-994b-958eba58fff7',
    toId: 'de-ausbildung-drogist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into drugstore advice. Kosmetiker*in gives beauty treatments and is not this retail role. Drogeriemarktleiter*in is already the later post. The catalog ranks the PTA higher. This is a change of occupation.',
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
  ];
}

const pharmaceuticalRoleLinks = memoize(function pharmaceuticalRoleLinks() {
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
      throw new Error(`Pharmaceutical link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate pharmaceutical link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedPharmaceuticalRoleFilter() {
  return {
    $or: pharmaceuticalRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  pharmaceuticalRoleLinks,
  generatedPharmaceuticalRoleFilter,
};
