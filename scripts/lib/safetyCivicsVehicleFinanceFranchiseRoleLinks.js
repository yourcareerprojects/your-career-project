/**
 * Reviewed links for the safety specialist, civics educator, vehicle developer,
 * vehicle inspector, collections manager, research-group lead, and franchisee.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The general software developer is not a neighbor of the vehicle developer.
 * Workplace health is already sideways with the safety specialist.
 * Leiter Forderungsmanagement sits on the collections manager.
 * Leiter der Rechtsabteilung is already the later post of the in-house lawyer.
 * Regionalmanager Handel is already the later post of the branch manager.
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

const SAFETY = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const HSE = 'http://data.europa.eu/esco/occupation/57e87533-e523-4ee5-bf21-94a39fcc279b';
const SAFETY_ENGINEER = 'http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab';
const INSPECTOR = 'http://data.europa.eu/esco/occupation/2b31f745-f04f-4d2c-9692-4715e1448f80';
const FIRE = 'http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e';
const ENVIRONMENT = 'de-cleanup2026-umweltmanager';
const QUALITY = 'de-cleanup2026-qualitaetsmanager';
const CIVICS = 'de-cleanup2026-fachkraft-politische-bildung';
const ADULT = 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a';
const COMMS = 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b';
const JOURNALIST = 'http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234';
const DEVELOPER = 'de-cleanup2026-fahrzeugentwickler';
const TEST = 'http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e';
const EMBEDDED = 'de-cleanup2026-elektroingenieur-embedded-systems';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const EXPERT = 'de-cleanup2026-kfz-sachverstaendiger';
const INSPECT = 'de-cleanup2026-fahrzeugpruefer';
const OFFICIAL = 'de-cleanup2026-pruefingenieur';
const TECHNICIAN = 'http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce';
const DANGEROUS = 'http://data.europa.eu/esco/occupation/74d47633-8e9e-4e08-9cba-d2292c211218';
const INSURANCE = 'de-cleanup2026-versicherungssachverstaendiger';
const DRIVING = 'de-cleanup2026-fahrschullehrer';
const COLLECTIONS = 'de-cleanup2026-forderungsmanager';
const CREDIT = 'http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae';
const BOOKKEEPER = 'http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42';
const INKASSO = 'http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3';
const RISK = 'http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0';
const CONTROLLER = 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f';
const LAWYER = 'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e';
const RESEARCH = 'de-cleanup2026-forschungsgruppenleitung';
const FOUNDER = 'de-cleanup2026-startup-gruender';
const FRANCHISE = 'de-cleanup2026-franchisenehmer';
const BRANCH = 'http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const FIELD = 'de-cleanup2026-aussendienstmitarbeiter';
const SHOP = 'http://data.europa.eu/esco/occupation/bf89925d-00a1-4f94-ab3b-2148c887af33';

const LINKS = [
  {
    fromId: SAFETY,
    toId: HSE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for workplace safety, health, and the environment is a usual later post. HSE-Manager and Chief HSE Officer sit on this record. The catalog ranks it higher. It is not the only path.',
  },
  {
    fromId: SAFETY,
    toId: SAFETY_ENGINEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into safety engineering. That step usually needs a degree. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: SAFETY,
    toId: INSPECTOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the inspection side of workplace safety. An accident-insurance inspector is not stored separately. This inspector checks workplaces against safety rules. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: SAFETY,
    toId: FIRE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Fire prevention is neighboring safety work. Brandschutzingenieur*in is the engineering record and is not this officer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SAFETY,
    toId: ENVIRONMENT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Environmental management follows the same management logic with another focus. The catalog ranks the environmental manager higher. Neither is a promotion.',
  },
  {
    fromId: SAFETY,
    toId: QUALITY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Quality systems are neighboring standards work. This is the general quality manager. The catalog ranks it higher. Neither is a promotion.',
  },
  {
    fromId: CIVICS,
    toId: ADULT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Adult education is the broader neighboring field. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: CIVICS,
    toId: COMMS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Explaining topics to the public is neighboring communication. A public-relations officer is not stored separately. Manager*in für Öffentlichkeitsarbeit sits on Kommunikationsmanager. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: CIVICS,
    toId: JOURNALIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into reporting on politics. Politikjournalist*in sits on Journalist. The separate political-journalist record is excluded. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: TEST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Testing is neighboring development work. An automotive-only test engineer is not stored. This test engineer checks systems during design. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: EMBEDDED,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Vehicle electronics is neighboring development. An automotive electronics developer is not stored. This engineer develops control hardware and firmware. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into connecting the product with the market. A technical product manager is not stored separately. This is the general product manager. The catalog ranks it higher. It is not a promotion.',
  },
  {
    fromId: DEVELOPER,
    toId: EXPERT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from developing vehicles into assessing them. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECT,
    toId: OFFICIAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the officially recognised inspection role. That step is a further qualification. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECT,
    toId: EXPERT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from statutory inspection into opinions on damage and value. The suggestion called this a promotion. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: INSPECT,
    toId: TECHNICIAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Workshop repair is neighboring vehicle work. Kfz-Mechatroniker*in sits on Fahrzeugtechniker. The motor-vehicle mechatronics apprenticeship is that technician\'s training route and is not a second target. The catalog ranks the technician lower. Neither is a promotion.',
  },
  {
    fromId: INSPECT,
    toId: DANGEROUS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Dangerous-goods advice is neighboring inspection with a vehicle connection. The catalog ranks the adviser lower. Neither is a promotion.',
  },
  {
    fromId: INSPECT,
    toId: INSURANCE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into assessing insured damage. Versicherungsgutachter*in sits on this assessor. The catalog ranks it lower. It is not a promotion.',
  },
  {
    fromId: INSPECT,
    toId: DRIVING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching people to drive. Fahrlehrer*in sits on Fahrschullehrer. The professional-driver instructor is a different occupation. The catalog ranks the driving teacher lower. It is not a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: CREDIT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Bank credit leadership is neighboring work with receivables. The suggestion called this a promotion. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: BOOKKEEPER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The receivables ledger is neighboring accounting. Debitorenbuchhalter*in is not stored. This is the general bookkeeper. The catalog ranks it lower. Neither is a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: INKASSO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Operational debt collection is neighboring receivables work. The catalog ranks the collections clerk lower. Neither is a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: RISK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Enterprise risk is the broader neighboring field. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: CONTROLLER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from collections into financial control. A general controller is not stored. Finanzcontroller*in is the closest title. The catalog ranks it higher. It is not a promotion.',
  },
  {
    fromId: COLLECTIONS,
    toId: LAWYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction onto the legal side of enforcing claims. Leiter*in der Rechtsabteilung is already the later post of this lawyer. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: RESEARCH,
    toId: FOUNDER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into building a company from research. A spin-off founder is not stored separately. Start-up-Gründer*in builds a new company. The catalog ranks that role lower. It is not a promotion.',
  },
  {
    fromId: FRANCHISE,
    toId: FOUNDER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'An independent business without a franchise system is neighboring work. A general founder is not stored. Start-up-Gründer*in builds a new company. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: FRANCHISE,
    toId: BRANCH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Employed store leadership is neighboring shop work. This record runs a branch. Regionalmanager*in Handel is already its later post, so that area lead is not a second target. The catalog ranks the branch manager higher. Neither is a promotion.',
  },
  {
    fromId: FRANCHISE,
    toId: CONSULTANT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on how a business is run. The catalog ranks the consultant higher. It is not a promotion.',
  },
  {
    fromId: FRANCHISE,
    toId: FIELD,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling on one\'s own account without running a site. Handelsvertreter*in sits on this field-sales role. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: FRANCHISE,
    toId: SHOP,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into an independent shop. This entrepreneur is already used in the retail links. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const safetyCivicsVehicleFinanceFranchiseRoleLinks = memoize(function safetyCivicsVehicleFinanceFranchiseRoleLinks() {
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
      throw new Error(`Safety civics vehicle finance franchise link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate safety civics vehicle finance franchise link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedSafetyCivicsVehicleFinanceFranchiseRoleFilter() {
  return {
    $or: safetyCivicsVehicleFinanceFranchiseRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  safetyCivicsVehicleFinanceFranchiseRoleLinks,
  generatedSafetyCivicsVehicleFinanceFranchiseRoleFilter,
};
