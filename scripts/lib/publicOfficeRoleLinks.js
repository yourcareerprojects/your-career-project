/**
 * Reviewed links for ten public offices.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Ombudsperson stays an office. Stadtrat stays an honorary mandate.
 * Wahlleiter is not stored, so Wahlbeauftragte stays its own role.
 * Ministerpräsident is an alternate title of Regierungsminister.
 * Staatssekretär advances to Regierungsminister. The records list each other.
 * The election-officer link to Erwachsenenbildner*in was removed on review.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into judging. A law qualification is a change of occupation. The suggestion called this a promotion. Friedensrichter*in is excluded. The catalog ranks the ombuds higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Protecting individual rights is neighboring work. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Independent complaints work is neighboring. The catalog ranks the equality lead higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into legal representation. A law qualification is a change of occupation. The catalog ranks the ombuds higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'de-cleanup2026-compliance-manager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a company reporting office. A whistleblowing officer is not stored separately. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/666846b2-01ce-43f6-8cb7-f3be09fac4a2',
    toId: 'http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising people in difficulty. The catalog ranks the ombuds higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'de-ausbildung-verwaltungsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into general municipal administration. Verwaltungswirt*in is not stored. The suggestion called this a promotion. The catalog ranks the enforcement officer higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into policing. Police training is a change of occupation. The suggestion called this sideways. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'de-ausbildung-fachkraft-schutz-sicherheit',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Private security is neighboring enforcement work. Sicherheitsleiter*in is already the later post. The catalog ranks the municipal officer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Control and enforcement are neighboring. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into custody work. This officer already advances to the prison director. The catalog ranks the prison officer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into firefighting. This firefighter already advances to Feuerwehrausbilder*in. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into emergency care. Rettungssanitäter*in already advances to this paramedic. The catalog ranks the paramedic higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b8b98b65-7db2-43f8-8ac4-2f1903984e7b',
    toId: 'de-cleanup2026-streetworker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into support in public space. Aufsuchende*r Sozialarbeiter*in is an alternate title. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'de-cleanup2026-stadtplaner',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Spatial planning is neighboring work. Stadt- und Regionalplaner*in also appears on this regional officer. Flächenplaner*in is already sideways from the planner. The catalog ranks the officer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Regional and economic policy analysis are neighboring. The catalog ranks the regional officer higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'de-cleanup2026-buergerbeteiligungsmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Involving residents is neighboring regional work. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into grant advice. The EU funds manager is excluded. Förderprogrammmanager*in is already the later post. The catalog ranks the regional officer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into tourism. Destination Manager*in is already the later post. The catalog ranks the tourism manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    toId: 'de-cleanup2026-klimaschutzmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into municipal climate work. Klimaschutzbeauftragte*r already advances to this manager. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    toId: 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into heading a diplomatic mission. Konsul*in already advances to this ambassador. The suggestion called this sideways. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Lobbyist*in is an alternate title. The catalog ranks the minister higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    toId: 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. An author and a speaker are not stored. Professor*in is an alternate title of this lecturer. It already advances to a later university post. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/404a50e9-61ce-448d-a695-bbfc697a0727',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Political responsibility for the ministry is a usual later post. Each record lists the other\'s title. This post runs the ministry, and the minister leads it politically. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into heading a diplomatic mission. Konsul*in already advances to this ambassador. The suggestion called this sideways. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Administrative leadership is neighboring. The administration manager already changes direction into the minister, not into this post. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/5c5b153e-4bf8-4f3d-973d-12fabf306d12',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Executive leadership is neighboring. This secretary general heads an international organization. A party secretary general is not stored. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a parliamentary mandate. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Lobbyist*in is an alternate title. The catalog ranks the state secretary higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    toId: 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into public-affairs advice. Policy-Manager*in is already sideways from this manager. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'A mayoral office is a usual later municipal post. Oberbürgermeister*in stays on the mayor. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'A parliamentary mandate is neighboring political work. The suggestion called this a promotion. The mayor is already sideways from this member. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'de-cleanup2026-buergerbeteiligungsmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Dialogue with residents is neighboring. The catalog ranks the council member higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Regional development inside the administration is neighboring. The catalog ranks the council member higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Administrative leadership of the municipality is neighboring. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into supporting a parliamentary group. Politische Referent*in is already the later post. The catalog ranks the council member higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7226c10f-701b-4711-8843-140aace12c6f',
    toId: 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into public-affairs advice. Policy-Manager*in is already sideways from this manager. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37',
    toId: 'de-ausbildung-verwaltungsfachangestellter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General municipal administration is neighboring. The catalog ranks the registrar higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37',
    toId: 'de-ausbildung-notarfachangestellter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Recording formal documents is neighboring. Notariatsfachangestellte*r is an alternate title. The catalog ranks the registrar higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37',
    toId: 'de-ausbildung-rechtsanwaltsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into law-office administration. ReFa is an alternate title. The catalog ranks the registrar higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37',
    toId: 'de-ausbildung-sozialversicherungsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into social-insurance administration. The catalog ranks the registrar higher. This is a change of occupation.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37',
    toId: 'http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning a wedding without the legal act. A wedding speaker is not stored. This planner already advances to the event manager. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political leadership of a ministry. A finance-only state secretary is not stored. The suggestion called this a promotion. The catalog ranks the state secretary higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Tax policy and broader economic policy are neighboring analysis. Referent*in für Finanzpolitik is an alternate title of the economic-policy analyst. The catalog ranks the tax analyst higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Client tax practice is neighboring subject matter. The tax-clerk apprenticeship already advances to this advisor. The catalog ranks the analyst higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'de-cleanup2026-oekonom',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Economic research is neighboring analysis. Volkswirt*in is an alternate title. Geldpolitik-Ökonom*in is already the later post. The catalog ranks the tax analyst higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into audit. A new professional qualification is a change of occupation. The catalog ranks the analyst higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data analysis outside tax policy. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7',
    toId: 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into business interest representation. Lobbyist*in is an alternate title of Politische Referent*in and is not a second target. The catalog ranks the public-affairs manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd',
    toId: 'http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into general administrative leadership. The suggestion called this sideways. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd',
    toId: 'de-cleanup2026-buergerbeteiligungsmanager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Democratic participation is neighboring work. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd',
    toId: 'http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into protecting personal data. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    toId: 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political leadership of a ministry. An economy-only state secretary is not stored. The suggestion called this a promotion. The catalog ranks the state secretary higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    toId: 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into interest representation. The association-policy suggestion called this sideways. Lobbyist*in sits on Politische Referent*in and is not a second target. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    toId: 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into strategy advice. A management consultant is not stored. Strategieberater*in is an alternate title. The catalog ranks the strategy manager higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    toId: 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into market research. Marktforscher*in is an alternate title. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09',
    toId: 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data analysis outside economic policy. The catalog ranks the data analyst higher. It is not a promotion.',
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
  ];
}

const publicOfficeRoleLinks = memoize(function publicOfficeRoleLinks() {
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
      throw new Error(`Public-office link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate public-office link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedPublicOfficeRoleFilter() {
  return {
    $or: publicOfficeRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  publicOfficeRoleLinks,
  generatedPublicOfficeRoleFilter,
};
