/**
 * Reviewed links for games support, the restaurateur, the party secretary-general,
 * the health economist, the wholesale merchant, and the gynecologist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The case manager already changes into the health economist.
 * The member of parliament already advances to the minister.
 * Supply Chain Manager already advances to the logistics manager.
 * E-Commerce-Manager sits on the online shop manager.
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

const SUPPORT = 'de-cleanup2026-games-support';
const CARE_LEAD = 'de-cleanup2026-kundenbetreuungsleitung';
const COMMUNITY = 'http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0';
const QA = 'http://data.europa.eu/esco/occupation/33e4f026-a823-4ffc-99e4-60d3fe597a1e';
const DESIGNER = 'de-cleanup2026-digital-games-designer';
const SOCIAL = 'de-cleanup2026-social-media-manager';
const SUCCESS = 'de-cleanup2026-customer-success-manager';
const HELPDESK = 'http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9';
const IT_APPRENTICE = 'de-ausbildung-fachinformatiker';
const HOST = 'de-cleanup2026-gastronom';
const RESTAURANT = 'http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6';
const CHEF = 'http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0';
const HOTEL = 'de-cleanup2026-hotelbetriebsleiter';
const CATERING = 'de-cleanup2026-cateringmanager';
const FRANCHISE = 'de-cleanup2026-franchisenehmer';
const PARTY = 'de-cleanup2026-generalsekretaer-partei';
const MEMBER = 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da';
const CAMPAIGN = 'http://data.europa.eu/esco/occupation/82fe0140-7069-47f9-a7d4-d63a611cb5bd';
const ADVISER = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const COMMS = 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b';
const AFFAIRS = 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960';
const ECONOMIST = 'de-cleanup2026-gesundheitsoekonom';
const INSTITUTION = 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa';
const POLICY = 'http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434';
const SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const WHOLESALE = 'de-cleanup2026-grosshaendler';
const TRADE = 'http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4';
const BUYER = 'http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1';
const SALES = 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c';
const CLERK = 'de-ausbildung-kaufmann-frau-gross-aussenhandel';
const OWNER = 'http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33';
const LOGISTICS = 'de-cleanup2026-logistikmanager';
const SHOP = 'de-cleanup2026-online-shop-manager';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const GYNECOLOGY = 'de-cleanup2026-gynaekologe';
const GP = 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6';

const LINKS = [
  {
    fromId: SUPPORT,
    toId: CARE_LEAD,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading a support team is a usual later post. This record leads customer care. A games-only team lead is not stored. The catalog ranks it higher. It is not the only path.',
  },
  {
    fromId: SUPPORT,
    toId: COMMUNITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into looking after the player community. A games community manager is not stored. The games tester already makes this change. The suggestion called this a promotion. The catalog ranks the community manager higher. It is not a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: QA,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Finding faults is neighboring games work. The tester already sits sideways with the helpdesk, because this support role was not stored then. The catalog ranks the tester higher. Neither is a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: DESIGNER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Player experience is a bridge into design. Game Designer and Computerspiele-Designer sit on this record. The games developer already sits sideways with the designer. The catalog ranks the designer higher. Neither is a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: SOCIAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Speaking with players on platforms is neighboring communication. The title also appears on the community manager. This record runs a brand\'s channels. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: SUCCESS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Looking after customers in other industries is neighboring support. This record works with longer customer contracts, often in software. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: HELPDESK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Technical support outside games is neighboring support. IT-Support-Techniker sits on this helpdesk. The games tester already sits sideways with it. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: SUPPORT,
    toId: IT_APPRENTICE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A technical qualification is a change of occupation into broader IT work. This is the IT apprenticeship. The catalog ranks it lower. It is not a promotion.',
  },
  {
    fromId: HOST,
    toId: RESTAURANT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Employed restaurant leadership is neighboring work. Restaurantleiter and F&B-Manager sit on this record. The food-and-beverage manager leads hotel food service and is not a second target. The catalog ranks the restaurant manager higher. Neither is a promotion.',
  },
  {
    fromId: HOST,
    toId: CHEF,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The kitchen is neighboring work in the same house. The catalog ranks the chef lower. Neither is a promotion.',
  },
  {
    fromId: HOST,
    toId: HOTEL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Hotel leadership is neighboring hospitality. Hoteldirektor and Hotelmanager sit on this record. The food-and-beverage manager already advances here. The catalog ranks the hotel lead higher. Neither is a promotion.',
  },
  {
    fromId: HOST,
    toId: CATERING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Catering without a fixed restaurant is neighboring hospitality. The proprietor description already includes a catering service. This record runs catering operations. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: HOST,
    toId: FRANCHISE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a site under an established brand is neighboring hospitality. The catalog ranks the franchisee lower. Neither is a promotion.',
  },
  {
    fromId: PARTY,
    toId: MEMBER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into an elected mandate. The suggestion called this a promotion. The member already advances to the minister, so that government post is not a second target. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: PARTY,
    toId: CAMPAIGN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a candidate\'s campaign is neighboring party work. Kampagnenleiter sits on this election officer. The same title also appears on the political adviser. The catalog ranks the officer lower. Neither is a promotion.',
  },
  {
    fromId: PARTY,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice for other people. Politikberater and Lobbyist sit on this adviser. The catalog ranks the adviser lower. It is not a promotion.',
  },
  {
    fromId: PARTY,
    toId: COMMS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Communication for a party or an association is neighboring work. Pressesprecher and Manager für Öffentlichkeitsarbeit sit on this record. The public-relations manager is excluded. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: PARTY,
    toId: AFFAIRS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into representing an organisation\'s interests. Lobbyist sits on the political adviser and is not this target. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: ECONOMIST,
    toId: INSTITUTION,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from analysis into running an institution. Krankenhausmanager is not stored separately. This record covers hospital operations. The suggestion called this a promotion. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: ECONOMIST,
    toId: POLICY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Health policy is neighboring analysis. This officer already sits sideways with Ökonom, because the health economist was not stored then. The suggestion called this a promotion. The catalog ranks the officer higher. Neither is a promotion.',
  },
  {
    fromId: ECONOMIST,
    toId: SCIENTIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into analysis outside the health system. Datenanalyst is the warehousing analyst and is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: TRADE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'International trade is a usual later post in the same wholesale work. The wholesale and foreign-trade clerk already advances to this manager. The catalog ranks the manager higher. It is not the only path.',
  },
  {
    fromId: WHOLESALE,
    toId: BUYER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Buying for the business is neighboring commercial work. Einkaufsleiter sits on Einkäufer. Kategoriemanager is already the later post of this buyer. The catalog ranks the buyer higher. Neither is a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: SALES,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Leading sales is neighboring commercial work. Vertriebsleiter sits on this sales manager. The catalog ranks the sales manager higher. Neither is a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: CLERK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same wholesale work as an employee. A building-materials merchant already sits sideways with this clerk. The catalog ranks the clerk lower. Neither is a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: OWNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling to end customers. This entrepreneur is already used in the retail links. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: LOGISTICS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Warehousing and delivery are neighboring commercial work. Logistikleiter sits on this manager. Supply Chain Manager already advances here and is not a second target. The catalog ranks the logistics manager higher. Neither is a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: SHOP,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling through a digital shop. E-Commerce-Manager sits on this record. The separate e-commerce manager stays the later post of the e-commerce apprenticeship. The catalog ranks the shop manager higher. It is not a promotion.',
  },
  {
    fromId: WHOLESALE,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on trade. This is the general business consultant. The catalog ranks the consultant higher. It is not a promotion.',
  },
  {
    fromId: GYNECOLOGY,
    toId: GP,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General practice is neighboring medical work. Allgemeinmediziner is this record. Both are catalog level 3. Neither is a promotion.',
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
  ];
}

const gamesHospitalityPartyHealthWholesaleRoleLinks = memoize(function gamesHospitalityPartyHealthWholesaleRoleLinks() {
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
      throw new Error(`Games hospitality party health wholesale link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate games hospitality party health wholesale link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedGamesHospitalityPartyHealthWholesaleRoleFilter() {
  return {
    $or: gamesHospitalityPartyHealthWholesaleRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  gamesHospitalityPartyHealthWholesaleRoleLinks,
  generatedGamesHospitalityPartyHealthWholesaleRoleFilter,
};
