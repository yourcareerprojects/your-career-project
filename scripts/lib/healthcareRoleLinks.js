/**
 * Reviewed links for allied and clinical health roles.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The healthcare copy of Medizinphysiker is the same occupation as the natural-sciences role.
 * A medical degree is a change of occupation, not a promotion.
 * Notfallsanitäter is already the later post of Rettungssanitäter and is not a second target.
 * Dozent für Gesundheitsfachkräfte is excluded and is not used.
 * Diätologe and public-health nutritionist are alternate titles of Ernährungstherapeut.
 * Kardiotechniker, HNO-Arzt, Augenarzt, Gynäkologe, Arbeitsmediziner, and the health lecturer are not stored.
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

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'de-ausbildung-hoerakustiker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Hearing-aid fitting is the craft route in the same field. Hörgeräteakustiker is an alternate title of Hörakustiker. The catalog ranks that role as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'http://data.europa.eu/esco/occupation/8021f3a2-e3de-43c0-b366-075da74dc5b7',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Audiology and speech therapy are neighboring work on hearing and communication. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'de-cleanup2026-medizinphysiker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Audiology and medical physics are neighboring physical diagnostics. The healthcare copy of Medizinphysiker is the same occupation and is not linked separately. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'de-cleanup2026-foerderschullehrer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching pupils with hearing loss. A hearing-only special educator is not stored. Förderschullehrer is the special-education teacher. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'http://data.europa.eu/esco/occupation/9a2147aa-a72f-4f83-8653-c3f50d4e1e73',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from hearing care into interpreting for deaf people. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'de-cleanup2026-clinical-application-specialist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising clinics on hearing devices. Medizinproduktberater is not stored. Clinical Application Specialist is the product specialist. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from medical hearing tests into acoustics outside medicine. A separate noise-control engineer is not stored. Akustikingenieur is that engineer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3',
    toId: 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Running a practice is a usual later post from audiology. The institution manager is a wider post and is not this step. The catalog ranks the practice manager higher. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving into nursing needs its own qualification. The suggestion called this a promotion. Pflegefachkraft is the nursing professional. It is a change of occupation. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'http://data.europa.eu/esco/occupation/738257d3-7e56-4745-9b2e-014e60d41d48',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Community health work and social work with patients are neighboring client work. Sozialarbeiter im Gesundheitswesen is that health-service role. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from individual support into health programmes and policy. A public-health practitioner is not stored separately. Gesundheitspolitik-Expert plans health services. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Community health work and family-planning counselling are neighboring low-threshold advice. The catalog ranks the counsellor higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'de-cleanup2026-streetworker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Both roles reach people outside a clinic. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'http://data.europa.eu/esco/occupation/976c7f50-7f9e-4347-bbb9-f0dc842046a3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into psychosocial care. A community psychologist is not stored. Gesundheitspsychologe is the closest title. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c7ad889f-10fc-4346-b740-bd479ad82b47',
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from local support into programme work. Development-cooperation projects are an alternate title of NGO-Programmmanager. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Workplace prevention is neighboring work. Fachkraft für Arbeitssicherheit is not stored. Sicherheitsingenieur is the closest title. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Ergonomics and physiotherapy both concern how the body works. One prevents strain, the other treats it. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/57e87533-e523-4ee5-bf21-94a39fcc279b',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for workplace health across a site is a usual later post from ergonomics. Betrieblicher Gesundheitsmanager is not stored. Manager für Gesundheit, Sicherheit und Umwelt is that lead. The catalog ranks that role higher. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from studying human fit into designing products. Produktdesigner is an alternate title of Industriedesigner. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from human factors into digital product design. UX-Designer is stored as UI/UX Designer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5',
    toId: 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning workplaces and rooms. An office-planning adviser is not stored. Raumplaner is an alternate title of Innenarchitekt. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f',
    toId: 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from nutrition therapy into psychotherapy, including eating disorders. That step needs its own qualification. The catalog ranks the psychotherapist lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f',
    toId: 'de-cleanup2026-lebensmitteltechnologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from counselling patients into developing food products. The catalog ranks the technologist lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f',
    toId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from individual therapy onto population health. Public-health nutritionist is an alternate title of the dietitian, not a second role. Gesundheitspolitik-Expert plans health services. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f',
    toId: 'http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from nutrition therapy into running a kitchen. Küchenleiter is an alternate title of Küchenchef. The suggestion called this sideways. The catalog ranks the chef lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b560456a-bc4d-41a9-94c8-bf8636147246',
    toId: 'de-cleanup2026-rettungssanitaeter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Teaching first aid and responding on scene are neighboring emergency work. The suggestion called the responder a promotion. Notfallsanitäter already follows Rettungssanitäter and is not a second target. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b560456a-bc4d-41a9-94c8-bf8636147246',
    toId: 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving into nursing needs a nursing qualification. The suggestion called this a promotion. Pflegefachkraft is the nursing professional. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b560456a-bc4d-41a9-94c8-bf8636147246',
    toId: 'http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Teaching first aid and taking emergency calls share the same emergency knowledge. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b560456a-bc4d-41a9-94c8-bf8636147246',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'First-aid instruction and adult education are neighboring teaching. A separate continuing-education lecturer is not stored. The excluded healthcare lecturer is not used. The catalog ranks the adult educator higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/b560456a-bc4d-41a9-94c8-bf8636147246',
    toId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from teaching first aid into planning emergencies. A civil-protection title is not stored. Notfallkoordinator is the emergency-planning role. The suggestion called this a promotion. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    toId: 'http://data.europa.eu/esco/occupation/738257d3-7e56-4745-9b2e-014e60d41d48',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Family-planning counselling and health-service social work share advisory methods. The catalog ranks the social worker lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    toId: 'http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from counselling into clinical care around birth. The catalog ranks the midwife lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    toId: 'http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The suggestion called couple and family therapy a promotion. Ehe- und Familientherapeut is an alternate title of Eheberater. The catalog ranks that role lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    toId: 'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into clinical psychology. A general psychologist title is not stored separately. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146',
    toId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from counselling into health policy. The catalog ranks the policy officer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2',
    toId: 'de-cleanup2026-patholog',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Forensic medicine and pathology are neighboring medical work. The coroner record lists Pathologe among its alternate titles, but the catalog stores a separate pathologist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2',
    toId: 'http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Forensic medicine and toxicology share laboratory work on causes of harm. A toxicology-only forensic physician is not stored. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2',
    toId: 'http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from forensic case work into pharmacology research. The catalog ranks the pharmacologist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    toId: 'de-cleanup2026-oekonom',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Health policy and economics are neighboring analysis. Gesundheitsökonom is not stored. Ökonom is the closest title. The catalog ranks the economist lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    toId: 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from health policy into running an institution. The suggestion called this a promotion. Krankenhausmanager is not stored separately. Leitung einer Gesundheitseinrichtung covers hospital operations. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    toId: 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Lobbyist and a ministerial adviser are alternate titles of Politische Referent. Interest representation and ministry work are this one role. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    toId: 'de-cleanup2026-ngo-programmmanager',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from national policy into international programmes. The suggestion called this a promotion. A WHO title is not stored. NGO-Programmmanager includes humanitarian programmes. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434',
    toId: 'http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from policy into the population data that informs it. The catalog ranks the epidemiologist lower. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving into radiology needs a medical degree. The suggestion called this a promotion. Radiolog is the physician title. The imaging technologist is MTR and is not this target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Medical physics and biomedical engineering are neighboring technical work. Medizintechniker services the equipment and is not this peer. Clinical Engineer is the hospital engineer and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/e139b0a3-3bc5-4c33-bfbf-51ac20ac12fa',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from medical physics into delivering radiation treatment. The suggestion called this a promotion. The catalog ranks the therapist lower. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from clinical physics into physics research. A separate research physicist is not stored. Physiker is that role. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-medizinphysiker',
    toId: 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called device approval sideways. Zulassung is regulatory affairs, not the general quality manager. The catalog ranks Regulatory-Affairs-Spezialist higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10',
    toId: 'de-cleanup2026-rettungssanitaeter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Taking emergency calls and responding on scene are neighboring emergency work. Notfallsanitäter already follows Rettungssanitäter and is not a second target. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10',
    toId: 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from taking calls into planning disasters. A dispatch supervisor is not stored. Notfallkoordinator is the emergency-planning role. The suggestion called this a promotion. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10',
    toId: 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from the control room into clinical nursing. The catalog ranks the nurse higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'de-ausbildung-augenoptiker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Orthoptics and dispensing optics share eye care. The craft is the Optiker apprenticeship, which already advances to Optometrist. The catalog ranks the apprenticeship lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Orthoptics and optometry are neighboring clinical vision work. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'http://data.europa.eu/esco/occupation/8021f3a2-e3de-43c0-b366-075da74dc5b7',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Orthoptics and speech therapy are neighboring treatment for children. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'de-cleanup2026-foerderschullehrer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into supporting children with developmental needs. Heilpädagoge is not stored. Förderschullehrer is the special-education teacher. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'de-cleanup2026-clinical-application-specialist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising clinics on eye-care devices. An ophthalmology product adviser is not stored. Clinical Application Specialist is the product specialist. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/771244bf-b204-4e7f-8b25-ee523ae7b791',
    toId: 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Running a practice is a usual later post from orthoptics. The catalog ranks the practice manager higher. It is not the only path.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'http://data.europa.eu/esco/occupation/16e65196-3449-4c88-b379-0aa98f43db2b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Perfusion and anaesthesia assistance share the operating theatre. An anaesthesia nurse is not stored. Anästhesietechnische Assistentin is the anaesthesia role in that team. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Perfusion and nursing share intensive-care technology. Intensivpflegekraft is an alternate title of Pflegefachkraft. The catalog ranks the nurse higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'de-cleanup2026-medizintechniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Perfusion and medical-equipment work share the same devices. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'de-cleanup2026-operationstechnischer-assistent',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Perfusion and operating-theatre assistance are neighboring roles in the same team. The catalog ranks the assistant lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'de-cleanup2026-clinical-application-specialist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising hospitals on heart-lung equipment. A cardiotechnology product adviser is not stored. Clinical Application Specialist is the product specialist. The catalog ranks that role higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from operating heart-lung machines into developing medical devices. The catalog ranks the biomedical engineer higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/57a73b7c-cf10-4852-b067-c25833fa149e',
    toId: 'de-cleanup2026-anaesthesist',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Moving into anaesthesiology needs a medical degree. The suggestion called this a promotion. It is a change of occupation. The catalog ranks the physician higher. It is not a promotion.',
  },
];

const healthcareRoleLinks = memoize(function healthcareRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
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
    ].map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Healthcare link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate healthcare link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedHealthcareRoleFilter() {
  return {
    $or: healthcareRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  healthcareRoleLinks,
  generatedHealthcareRoleFilter,
};
