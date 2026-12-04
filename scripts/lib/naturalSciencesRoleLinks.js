/**
 * Reviewed links for gemology and medical physics.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Gemolog stays its own role. The DGemG certificate is further training.
 * Goldschmied and Silberschmied are alternate titles of one apprenticeship.
 * Edelsteinbewerter and Edelsteinkäufer are alternate titles of the gemologist.
 * Mineralogist is not stored. The mineralogy master exits to Geolog.
 * The healthcare copy of Medizinphysiker is the same occupation.
 * Biomedizintechniker, Regulatory Affairs, Radiolog, and Physiker are already stored.
 * Medizintechniker already advances to Clinical Application Specialist.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'de-ausbildung-gold-silberschmied',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Jewellery making is the neighboring craft. Goldschmied*in and Silberschmied*in are alternate titles of this one apprenticeship. The catalog ranks the gemologist higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Jewellery retail is the neighboring customer role. The suggestion paired it with the goldsmith. Mounter titles on this record repeat the setter and are not a second craft. The catalog ranks the jeweller higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'de-ausbildung-edelsteinschleifer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cutting and polishing stones is neighboring bench work. The excluded precious-stone cutter is not used. The catalog ranks the gemologist higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'de-ausbildung-edelsteinfasser',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Setting stones is neighboring bench work. The suggestion paired it with the cutter. These are two apprenticeships. The catalog ranks the gemologist higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'de-cleanup2026-geologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into earth science. Mineralog*in is not stored. The mineralogy master already exits to this geologist. The suggestion called mineralogy a later step. A degree is a change of occupation. The catalog ranks the geologist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e',
    toId: 'de-ausbildung-werkstoffpruefer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into materials testing. Spectroscopy and microscopy are the transferable part. Werkstoffingenieur*in is materials design and is already sideways from Materialphysiker*in. The excluded construction tester is not used. The catalog ranks the gemologist higher. This is a change of occupation.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'de-cleanup2026-clinical-application-specialist',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advising clinics on devices is neighboring industry work. Applikationsspezialist*in für Medizintechnik and Produktspezialist*in für klinische Anwendungen are alternate titles. Medizintechniker*in already advances here and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'de-cleanup2026-qualitaetsmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into quality management. A medical-device quality manager is not stored. This is the general quality manager. Regulatory affairs is already stored and is not this target. The manufacturing quality manager is the later post of Qualitätsingenieur*in. The catalog ranks this role higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data science. A healthcare-only data scientist is not stored. Image processing and KI development sit in this role. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'de-cleanup2026-nuklearmediziner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into nuclear medicine. That step needs a medical degree. Radiolog*in is already stored and is not repeated. The imaging technologist is MTR. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const naturalSciencesRoleLinks = memoize(function naturalSciencesRoleLinks() {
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
      throw new Error(`Natural sciences link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate natural sciences link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedNaturalSciencesRoleFilter() {
  return {
    $or: naturalSciencesRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  naturalSciencesRoleLinks,
  generatedNaturalSciencesRoleFilter,
};
