/**
 * Reviewed links for technology leadership and specialist IT.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Chief Technology Officer and Chief Digital Officer sit on Chief Information Officer.
 * Chief Analytics Officer and Chief Executives sit on Chief Data Officer.
 * CISO sits on the IT-security lead, which already advances to the cybersecurity risk manager.
 * The change manager and the resilience manager share one sideways link.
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

const CDO = 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205';
const CIO = 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f';
const SECURITY = 'http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7';
const CYBER = 'http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const LECTURER = 'http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923';
const QA = 'http://data.europa.eu/esco/occupation/33e4f026-a823-4ffc-99e4-60d3fe597a1e';
const TESTER = 'http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b';
const DESIGNER = 'de-cleanup2026-digital-games-designer';
const GAMES_DEV = 'http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81';
const HELPDESK = 'http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9';
const COMMUNITY = 'http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0';
const ANALYST = 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed';
const UX_ANALYST = 'http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c';
const ASSISTIVE = 'http://data.europa.eu/esco/occupation/4e82464b-e9d7-4d51-9116-294ab40c5169';
const INCLUSION = 'de-cleanup2026-inklusionsberater';
const EQUALITY = 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53';
const UX = 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c';
const WRITER = 'http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c';
const THERAPIST = 'http://data.europa.eu/esco/occupation/f9395e4d-d66f-49ce-a8f5-721991139e79';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const SPECIAL = 'http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310';
const PEDAGOGUE = 'http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400';
const INNOVATION = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';
const BUSINESS_DEV = 'http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521';
const IT_PRODUCT = 'http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a';
const STRATEGY = 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba';
const PROGRAMME = 'http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5';
const SCRUM = 'de-cleanup2026-scrum-master';
const VENTURE = 'http://data.europa.eu/esco/occupation/659b0ffd-337c-4a1f-82e3-2730812279de';
const DEVELOPER = 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1';
const CHANGE = 'http://data.europa.eu/esco/occupation/3b1ea27c-781c-41eb-821f-214285260dd2';
const RESILIENCE = 'http://data.europa.eu/esco/occupation/a99b38bc-6e71-4bef-b127-0f2b5e357815';
const OPERATIONS = 'http://data.europa.eu/esco/occupation/f0ca39a8-1e30-487c-95f9-ef2d5e734adc';
const DEVOPS = 'http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b';
const PROJECT = 'http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525';
const AUDITOR = 'http://data.europa.eu/esco/occupation/cdd3d773-75a4-4f35-bd1d-1ac720afcf9d';
const QUALITY = 'de-cleanup2026-qualitaetsmanager';
const OP_RISK = 'http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0';
const CLOUD = 'http://data.europa.eu/esco/occupation/2fb96c6c-8d0b-4ef0-b1ee-3e493305e4eb';
const EMERGENCY = 'http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58';

const LINKS = [
  {
    fromId: CDO,
    toId: CIO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Information strategy and technology strategy are neighboring executive work. Chief Technology Officer and Chief Digital Officer are alternate titles of Chief Information Officer. Chief Analytics Officer is an alternate title of Chief Data Officer, so it is not a second target. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: CDO,
    toId: SECURITY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Security leadership is neighboring executive work. CISO is an alternate title of Leiter*in IT-Sicherheit. Cybersecurity-Risikomanager*in is already the later post of this lead and is not a second target. The catalog ranks the security lead lower. Neither is a promotion.',
  },
  {
    fromId: QA,
    toId: TESTER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Testing other software is neighboring quality work. ICT Testmanager*in sits on IT Qualitätsmanager*in, which is already the later post of this tester, so the test lead is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: QA,
    toId: DESIGNER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Play and feedback are a bridge into design. Videospiel-Designer*in is a noisy alternate on the tester. Game Designer*in is an alternate title of Digital Games Designer*in. Digital Games Entwickler*in is already sideways with the designer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: QA,
    toId: HELPDESK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Fault analysis and customer communication are neighboring support. A games-support role is not stored. The catalog ranks the helpdesk lower. Neither is a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: INCLUSION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Inclusion advice is neighboring work with the same people. Berater*in für Barrierefreiheit und Inklusion is an alternate title. The suggestion called this a promotion. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: UX,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Designing accessible interfaces is neighboring work. Barrierefreies Design*in is an alternate title. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: WRITER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Clear instructions are neighboring work. Technische*r Redakteur*in is not stored separately. Technische*r Autor*in is an alternate title of Technische*r Kommunikator*in. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: CIO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Technology leadership is neighboring executive work. A chief innovation officer is not stored. Chief Technology Officer and Chief Digital Officer are alternate titles of Chief Information Officer. The suggestion called this a promotion. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: BUSINESS_DEV,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Opening new markets is neighboring commercial work. The catalog ranks the innovation manager higher. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: IT_PRODUCT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Taking a new product to market is neighboring work. The general Produktmanager*in is a broader title and is not a second target. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: STRATEGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Strategy work is neighboring analysis. Strategieberater*in is an alternate title. Business Consultant is already sideways with this manager and is not a second target. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: PROGRAMME,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running innovation programmes is neighboring delivery work. IT-Projektleiter*in is the project role and is not a second target. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: SCRUM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Passing methods to teams is neighboring facilitation. Agile Coach is an alternate title. A design-thinking coach is not stored. The catalog ranks the scrum master lower. Neither is a promotion.',
  },
  {
    fromId: CHANGE,
    toId: OPERATIONS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running IT operations is neighboring IT management. The suggestion called this a promotion. Chief Information Officer is already the later post of this operations lead. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CHANGE,
    toId: RESILIENCE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Controlled change and staying able to recover are neighboring stability work. Both suggestions were sideways. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CHANGE,
    toId: DEVOPS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Automated deployment is neighboring configuration work. Cloud-Architekt*in is already sideways with this engineer. The catalog ranks the engineer lower. Neither is a promotion.',
  },
  {
    fromId: CHANGE,
    toId: PROJECT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Process knowledge in project steering is neighboring work. IT-Projektleiter*in is an alternate title. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CHANGE,
    toId: AUDITOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Checking that processes can be demonstrated is neighboring control. Compliance Manager*in is already the later post of this auditor. The catalog ranks the auditor lower. Neither is a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: CYBER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Information-security management is neighboring resilience work. IT-Sicherheitsmanager*in is an alternate title. CISO sits on Leiter*in IT-Sicherheit, which already advances here, so that lead is not a second target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: OP_RISK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Operational risk uses neighboring methods outside IT. operational Risikomanager*in is an alternate title. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: AUDITOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Showing that controls meet rules is neighboring assurance. Compliance Manager*in is already the later post of this auditor. The catalog ranks the auditor lower. Neither is a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: CLOUD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Designing systems that keep running is neighboring architecture. Cloud-DevOps-Engineer*in is already sideways with this architect. The catalog ranks the architect lower. Neither is a promotion.',
  },
  {
    fromId: CDO,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on data and strategy. A data-strategy consultant is not stored. This is the general business consultant. The catalog ranks the consultant lower. It is not a promotion.',
  },
  {
    fromId: CDO,
    toId: LECTURER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into university teaching. A data-science professor is not stored. Professor*in is an alternate title of Universitätsdozent*in. The lecturer already advances to Universitätsdekan*in. The catalog ranks the data officer higher. It is not a promotion.',
  },
  {
    fromId: QA,
    toId: COMMUNITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into looking after a player community. A games community manager is not stored. This is the online community role. The suggestion called this sideways. The catalog ranks the community manager higher. It is not a promotion.',
  },
  {
    fromId: QA,
    toId: GAMES_DEV,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from testing games into building them. Softwareentwickler*in is the general developer and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: QA,
    toId: ANALYST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into structuring requirements and defects. The catalog ranks the analyst higher. It is not a promotion.',
  },
  {
    fromId: QA,
    toId: UX_ANALYST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into studying how people use a product. A user researcher is not stored separately. User Experience Analyst*in is the closest title. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: EQUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into heading equality and inclusion. An accessibility lead is not stored. The suggestion called this a promotion. The catalog ranks the equality lead higher. It is not a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: THERAPIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into occupational therapy. That step needs its own qualification. The suggestion called this sideways. The catalog ranks the therapist lower. It is not a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into managing the products themselves. An assistive-product manager is not stored. Chief Product Officer is already the later post of product management and is not a second target. The catalog ranks the product manager higher. It is not a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: SPECIAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching learners with disabilities. The catalog ranks the special-needs teacher higher. It is not a promotion.',
  },
  {
    fromId: ASSISTIVE,
    toId: PEDAGOGUE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into broader support for people with disabilities. No general Sozialarbeiter*in is active. Sozialpädagog*in covers that title. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: VENTURE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into funding new ventures. A corporate venture builder is not stored. The suggestion called this sideways. Private equity is already sideways with this investor. The catalog ranks the investor lower. It is not a promotion.',
  },
  {
    fromId: INNOVATION,
    toId: DEVELOPER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into building the technology. A research scientist is not stored. Entwicklungsingenieur*in is manufacturing development and is not a second target. The catalog ranks the developer lower. It is not a promotion.',
  },
  {
    fromId: CHANGE,
    toId: QUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into quality standards beyond IT. IT Qualitätsmanager*in leads IT testing and is not this target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CHANGE,
    toId: ANALYST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into analysing requirements and processes. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: STRATEGY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into continuity beyond IT. A business-continuity lead is not stored separately. Direktor*in für Planung der Geschäftskontinuität is an alternate title of Strategiemanager*in. The suggestion called this a promotion. The catalog ranks the strategy manager higher. It is not a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on risk and resilience. A resilience consultant is not stored. This is the general business consultant. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: RESILIENCE,
    toId: EMERGENCY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into public emergency planning. Both are catalog level 4. It is not a promotion.',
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
  ];
}

const technologyLeadershipRoleLinks = memoize(function technologyLeadershipRoleLinks() {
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
      throw new Error(`Technology leadership link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate technology leadership link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedTechnologyLeadershipRoleFilter() {
  return {
    $or: technologyLeadershipRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  technologyLeadershipRoleLinks,
  generatedTechnologyLeadershipRoleFilter,
};
