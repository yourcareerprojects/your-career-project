/**
 * Reviewed links for eleven public-sector roles.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Labour relations stays separate from Personalreferent.
 * The cemetery attendant stays separate from the cemetery gardener and the funeral apprenticeship.
 * The public administration manager stays the leadership role.
 * Generalsekretär heads an international organization.
 * Regierungsminister is the one government target. Staatssekretär is not a second target.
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

const LINKS = [
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Heading the administration is a usual later post. Amtsleiter*in is not stored separately. The administration-manager suggestion called the return sideways. The catalog ranks the manager higher. It is not the only path.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'de-cleanup2026-stadtplaner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Planning procedures are neighboring work. Stadtentwickler*in is an alternate title. Flächenplaner*in is already sideways from this planner. The catalog ranks the participation manager higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Building dialogue with groups is neighboring. This is the stored community role. It already advances toward digital marketing. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Balancing interests is neighboring conflict work. Schlichter*in is an alternate title. Moderator*in is a presenter. The catalog ranks the participation manager higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Speaking with the public is neighboring. Pressesprecher*in sits on the excluded public-relations manager. This role already advances toward heading marketing. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction toward political decisions. Lobbyist*in is an alternate title. Parlamentarische*r Assistent*in already advances here. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/98358049-fbcd-479e-a644-e92bde5af2e0',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into mobilization outside the administration. Kampagnenleiter*in is an alternate title. Wahlbeauftragte*r runs an election campaign and is not this target. The catalog ranks the participation manager higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching participation and democracy. A political-education officer is not stored. This is the stored adult educator. The catalog ranks the participation manager higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-buergerbeteiligungsmanager',
    toId: 'de-cleanup2026-change-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into guiding change in organizations. Organisationsentwickler*in is an alternate title. A management consultant is not stored. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
    toId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Local and parliamentary office are neighboring elected mandates. The mayor suggestion called this a promotion. The parliament suggestion called the return sideways. An undirected link reads both ways. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
    toId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'A ministry is a usual later political post. Staatssekretär*in shares these titles and is not a second target. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running the municipal administration is neighboring work. Oberbürgermeister*in stays on the mayor. A Landrat is not stored. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Lobbyist*in is an alternate title. The catalog ranks the mayor higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General personnel leadership is neighboring. Personalreferent*in is an alternate title. The suggestion called this a promotion. The personnel apprenticeship already advances here. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into employment law. A law degree is a change of occupation. Rechtsanwalt*in für Arbeitsrecht is an alternate title. Unternehmensjurist*in is already the later post. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into dispute resolution. Schlichter*in is an alternate title. The catalog ranks the labour-relations officer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into occupational safety. Fachkraft für Schutz und Sicherheit is the security apprenticeship. This engineer already advances to the health, safety, and environment manager. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'de-cleanup2026-change-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into shaping how an organization works. Organisationsentwickler*in is an alternate title. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'de-ausbildung-sozialversicherungsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into social-insurance administration. The catalog ranks the labour-relations officer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/20b9f370-6b56-4679-8c06-c23b866a5bd0',
    toId: 'de-ausbildung-fachkraft-arbeitsmarktdienstleistungen',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into employment-agency casework. Arbeitsvermittler*in and Jobcenter-Fachkraft are alternate titles. The catalog ranks the labour-relations officer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Consular and diplomatic work is neighboring. Attaché*e is an alternate title. The suggestion called this a promotion. Botschafter*in is already the later post. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Development programmes are neighboring international work. Projektmanager*in Entwicklungszusammenarbeit is an alternate title. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Human rights are a neighboring field of international work. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political analysis. Politische*r Analyst*in is an alternate title. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into reporting. Politikjournalist*in is an alternate title of this journalist. A separate political-journalist record is excluded. The catalog ranks the specialist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    toId: 'http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into international trade. The wholesale apprenticeship already advances to this manager. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-cleanup2026-friedhofsgaertner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cemetery planting is neighboring work. Gärtner*in für Friedhofspflege is an alternate title. This gardener stays its own occupation. The catalog ranks the gardener higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-ausbildung-bestattungsfachkraft',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Funeral work is the neighboring occupation. Bestatter*in is an alternate title. Bestattungshelfer*in is already an alternate title of the cemetery attendant. This apprenticeship already advances to the funeral-home director. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-ausbildung-steinmetz-und-steinbildhauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Memorial stonework is neighboring. The excluded stone engraver is unused. The catalog ranks the attendant higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-ausbildung-gaertner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into landscape gardening outside the cemetery. A municipal green-space manager is not stored. Greenkeeper*in is sports turf. The catalog ranks the attendant higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into building maintenance. Facility Manager*in is already the later post of this caretaker. The catalog ranks the attendant higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-ausbildung-verwaltungsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into municipal administration. The catalog ranks the attendant higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'http://data.europa.eu/esco/occupation/f7f8c077-26ec-455f-8311-aeafbc24d9a5',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into support for bereaved people. A funeral speaker is not stored. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/aac0c510-f238-4dbe-beeb-1d7b73f4552c',
    toId: 'de-ausbildung-florist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into funeral flowers. The catalog ranks the attendant higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into national government. This secretary general heads an international organization. A party secretary general is not stored. Staatssekretär*in shares the minister titles and is not a second target. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a national mandate. The suggestion called this sideways. This secretary general heads an international organization. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Executive leadership of public institutions is neighboring. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into international-relations work. Konsul*in is sideways from this specialist, and Attaché*e is an alternate title of the consul. The consul already advances to Botschafter*in. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Lobbyist*in is an alternate title. The catalog ranks the secretary general higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    toId: 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running an election campaign. Kampagnenleiter*in is an alternate title. The same title also appears on Aktivismusbeauftragte*r. This record manages a candidate\'s campaign. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Human rights are neighboring work. The catalog ranks the equality lead higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Broader administrative leadership is neighboring. The suggestion called this a promotion. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into personnel work. Personalreferent*in is an alternate title. The catalog ranks the equality lead higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into equality policy. Lobbyist*in is an alternate title. The catalog ranks the equality lead higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching. A diversity trainer is not stored. The corporate trainer is excluded. The catalog ranks the equality lead higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    toId: 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into direct social work. A degree is a change of occupation. The catalog ranks the equality lead higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    toId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a government ministry. The suggestion called this a promotion. Staatssekretär*in shares the minister titles and is not a second target. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    toId: 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into budget control. A public-sector controller is not stored. The suggestion called this sideways. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    toId: 'de-cleanup2026-egovernment-spezialist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into digital administration. Smart City Berater*in is already sideways from this specialist. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'NGO programmes are neighboring civil-society work. Humanitarian programmes are an alternate title. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    toId: 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into corporate due diligence. Compliance Manager*in is the compliance officer and is not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    toId: 'http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political analysis. Politische*r Analyst*in is an alternate title. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    toId: 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. A human-rights lecturer is not stored. Professor*in is an alternate title of this lecturer. It already advances to a later university post. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    toId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'A ministry is a usual later political post. Staatssekretär*in shares these titles and is not a second target. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Lobbyist*in is an alternate title. The catalog ranks the member higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction back into legal practice. A return to an unnamed earlier occupation is not stored. The catalog ranks the member higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    toId: 'http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Operational rescue work is neighboring. A rescue-service director is not stored. The rescue centre manager is excluded. Rettungssanitäter*in already advances to this paramedic. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    toId: 'http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Operational firefighting is neighboring. This firefighter already advances to Feuerwehrausbilder*in. The catalog ranks the coordinator higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into prevention. This engineer already advances to the health, safety, and environment manager. The catalog ranks the coordinator higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    toId: 'http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into policing. This officer already advances to Kriminalpolizist*in. The catalog ranks the coordinator higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    toId: 'http://data.europa.eu/esco/occupation/bd5a2f44-fc06-45fd-909b-3a4001c8b8a3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the armed forces. A civil-military staff post is not stored. This is the stored soldier role. The catalog ranks the coordinator higher. It is not a promotion.',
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
  ];
}

const publicSectorRoleLinks = memoize(function publicSectorRoleLinks() {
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
      throw new Error(`Public-sector link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate public-sector link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedPublicSectorRoleFilter() {
  return {
    $or: publicSectorRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  publicSectorRoleLinks,
  generatedPublicSectorRoleFilter,
};
