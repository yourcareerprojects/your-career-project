/**
 * Reviewed links for dramaturgy, prop making, and sound art.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The kept dramaturg is de-cleanup2026-dramaturg.
 * The deprecated ESCO copy is the same occupation and is not linked separately.
 * Story Editor is an alternate title of the kept dramaturg.
 * Sound designer is an alternate title of the sound artist.
 * Live-sound technician is an alternate title of the recording technician.
 * Regisseur, Lektor, Theaterpädagoge, and Drehbuchautor are already stored on the kept dramaturg.
 * Set designer, composer, critic, entertainment journalist, workshop lead,
 * physical mask maker, and performance artist are excluded.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Writing one\'s own texts is neighboring literary work. Schriftsteller*in is covered here: Romanautor*in, creative writer, and poet are alternate titles. Drehbuchautor*in is already stored from dramaturgy and is already a sideways link of Autor*in. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-dramaturg',
    toId: 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running cultural programmes and organisations. Kulturprogrammmanager*in, Kulturveranstaltungsmanager*in, and Kulturreferent*in already advance to this role. Leitung Kulturzentrum is its later post. The catalog ranks the culture manager higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Costume design is neighboring workshop work with a different focus. Kostüm- und Requisitenmacher*in is an alternate title of the costume designer. Produktionsdesigner*in is already a sideways link of this costume designer. The catalog ranks the costume designer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'de-ausbildung-buehnenmaler-plastiker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Scenic painting is a neighboring workshop trade. Kascheur*in is absent. Bühnenmaler*in und Requisitenbauer*in is a combined title of this prop maker. This apprenticeship is the scenic-painting trade. The catalog ranks the prop maker higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'de-ausbildung-technischer-modellbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Model making uses neighboring making skills in another field. This is the technical model-maker apprenticeship. The ESCO model maker is excluded. Architekturmodellbauer*in builds architectural models. The catalog ranks the prop maker higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'de-ausbildung-tischler',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the carpentry trade that prop work draws on. Schreiner*in is an alternate title. Tischlermeister*in and Möbelrestaurator*in are already later posts of this apprenticeship. The catalog ranks the prop maker higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'http://data.europa.eu/esco/occupation/4d4b243f-6c3b-48c3-a564-2e7f2d592a3c',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post carries the visual design of a film. Szenenbildner*in is absent as its own title. Filmproduktionsdesigner*in and Fernsehproduktionsdesigner*in are alternate titles. The catalog ranks the production designer higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c',
    toId: 'de-ausbildung-maskenbildner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Make-up and special effects are neighboring craft on a set or stage. This is the active apprenticeship. The ESCO mask maker builds physical masks and is excluded. The catalog ranks the prop maker higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188',
    toId: 'http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Recording and mixing are the technical neighbors of sound art. Toningenieur*in and Studio-Toningenieur*in are alternate titles. Live-Sound-Techniker*in is on this same record. Mediengestalter*in Bild und Ton already advances here. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188',
    toId: 'http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Music production is neighboring sound work, with responsibility for the recording as a whole. Komponist*in is excluded. Audio-Produzent*in is already a sideways link of the music producer. The catalog ranks the producer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188',
    toId: 'http://data.europa.eu/esco/occupation/ce7d3362-5383-47d1-b66f-57b021c3d862',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Audio production is neighboring work. Hörspielregisseur*in is absent. This record produces radio and other audio programmes. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188',
    toId: 'de-cleanup2026-digital-games-designer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into games, where game audio would sit. Game Designer*in and Computerspiele-Designer*in are alternate titles. Digital Games Entwickler*in is already a sideways link and lists game designer among its titles. Both are catalog level 3. This is a change of occupation.',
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
  ];
}

const stageAndSoundRoleLinks = memoize(function stageAndSoundRoleLinks() {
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
      throw new Error(`Stage and sound link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate stage and sound link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedStageAndSoundRoleFilter() {
  return {
    $or: stageAndSoundRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  stageAndSoundRoleLinks,
  generatedStageAndSoundRoleFilter,
};
