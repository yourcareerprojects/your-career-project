/**
 * Reviewed links for agile coaching, occupational medicine, ophthalmology,
 * the energy battery technician, and civil site leadership.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Agile Coach and Scrum Master are neighbors. Agile Coach is also an alternate title of Scrum Master.
 * The energy battery technician is the record under review.
 * Mechatroniker, Batterieingenieur, Hochvolt-Techniker, Qualitätsingenieur, and Photovoltaik-Techniker are already stored on that record.
 * Device electronics uses the apprenticeship. The occupation record is excluded.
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

const AGILE = 'de-cleanup2026-agile-coach';
const SCRUM = 'de-cleanup2026-scrum-master';
const CHANGE = 'de-cleanup2026-change-manager';
const PROGRAMME = 'http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5';
const PRODUCT = 'de-cleanup2026-product-owner';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const LEARNING = 'de-cleanup2026-learning-development-manager';
const EDUCATOR = 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a';
const OCCUPATIONAL = 'de-cleanup2026-arbeitsmediziner';
const GP = 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6';
const HEALTH_MANAGER = 'de-cleanup2026-betrieblicher-gesundheitsmanager';
const SAFETY = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const EYE = 'de-cleanup2026-augenarzt';
const ENT = 'de-cleanup2026-hno-arzt';
const NEURO = 'de-cleanup2026-neurolog';
const BATTERY = 'de-cleanup2026-batterietechniker';
const BATTERY_LEAD = 'de-cleanup2026-leiter-batteriefertigung';
const DEVICES = 'de-ausbildung-elektroniker-geraete-systeme';
const SALES = 'de-cleanup2026-technischer-vertriebsmitarbeiter';
const ENERGY_ADVICE = 'de-cleanup2026-gebaeudeenergieberater';
const CIVIL = 'de-cleanup2026-bauleiter-tiefbau';
const SITE = 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f';

const LINKS = [
  {
    fromId: AGILE,
    toId: CHANGE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Company-wide change is a usual later post from team facilitation. Agile Transformation Manager, Organisationsentwickler, and Business Transformation Manager sit on Change Manager. The sideways suggestion named this same role. The catalog ranks it higher. It is not the only path.',
  },
  {
    fromId: AGILE,
    toId: PROGRAMME,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running several projects. A portfolio manager is not stored. Projektmanager titles sit on Programmmanager, and IT Projektmanager already advances to it, so that suggestion is not a second target. The suggestion called this a promotion. The catalog ranks the programme manager higher. It is not a promotion.',
  },
  {
    fromId: AGILE,
    toId: SCRUM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Team-level Scrum is neighboring facilitation. Agile Coach is also listed as an alternate title of Scrum Master. Both records are linked as neighbors. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: AGILE,
    toId: PRODUCT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Content ownership is neighboring product work. Scrum Master already sits sideways with Product Owner. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: AGILE,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising client organisations. Unternehmensberater is not stored separately. This is the general business consultant. The suggestion called this sideways. The catalog ranks the consultant higher. It is not a promotion.',
  },
  {
    fromId: AGILE,
    toId: LEARNING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into people development. Personalentwickler sits on Learning & Development Manager. Erwachsenenbildner already advances to this manager; this link is the HR role, not a second step through teaching. The catalog ranks it higher. It is not a promotion.',
  },
  {
    fromId: AGILE,
    toId: EDUCATOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching adults. Trainer*in in der Erwachsenenbildung is this record. Both are catalog level 3. This is a change of occupation.',
  },
  {
    fromId: OCCUPATIONAL,
    toId: GP,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General practice is neighboring medical work. Allgemeinmediziner is this record. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: OCCUPATIONAL,
    toId: HEALTH_MANAGER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into workplace prevention without medical practice. The catalog ranks health management higher. It is not a promotion.',
  },
  {
    fromId: OCCUPATIONAL,
    toId: SAFETY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into statutory workplace safety. The safety officer is not a physician. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: EYE,
    toId: ENT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Ear, nose, and throat medicine is a neighboring specialty of the head and senses. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: EYE,
    toId: NEURO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Neurology meets ophthalmology on the visual pathway. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: BATTERY,
    toId: BATTERY_LEAD,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post carries responsibility for battery cell and pack production. The general Produktionsleiter is a broader plant role and is not this target. The catalog ranks the battery lead higher. It is not the only path.',
  },
  {
    fromId: BATTERY,
    toId: DEVICES,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Device electronics is neighboring work on modules and systems. The occupation record is excluded. This is the apprenticeship. Plant electronics is already the other electrical link. The catalog ranks the apprenticeship lower. Neither is a promotion.',
  },
  {
    fromId: BATTERY,
    toId: SALES,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into technical sales. Vertriebsingenieur sits on this sales role. The catalog ranks it lower. It is not a promotion.',
  },
  {
    fromId: BATTERY,
    toId: ENERGY_ADVICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advice on buildings, storage, and energy use. The household energy assessor already advances to this consultant, so that assessor is not a second target. Both are catalog level 3. This is a change of occupation.',
  },
  {
    fromId: CIVIL,
    toId: SITE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Site leadership outside civil works is neighboring work. Bauleiter Hochbau is not stored. This is the general site lead. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CIVIL,
    toId: SAFETY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into workplace safety. SiGeKo is not stored. Fachkraft für Arbeitssicherheit is the safety officer. The catalog ranks that role lower. It is not a promotion.',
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
  ];
}

const agileMedicalBatteryConstructionRoleLinks = memoize(function agileMedicalBatteryConstructionRoleLinks() {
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
      throw new Error(`Agile medical battery construction link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate agile medical battery construction link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedAgileMedicalBatteryConstructionRoleFilter() {
  return {
    $or: agileMedicalBatteryConstructionRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  agileMedicalBatteryConstructionRoleLinks,
  generatedAgileMedicalBatteryConstructionRoleFilter,
};
