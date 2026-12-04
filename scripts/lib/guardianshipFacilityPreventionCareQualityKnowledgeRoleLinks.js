/**
 * Reviewed links for the guardianship-association lead, the facility-management
 * lead, the crime-prevention lead, the customer-care lead, the social-services
 * quality lead, and the knowledge-management lead.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Technische and infrastrukturelle Gebäudemanager sit on the facility manager,
 * and that manager is the earlier post of the facility-management lead.
 * Immobilienverwalter already advances to Immobilienmanager.
 * The criminological expert already sits sideways with the prevention lead.
 * Games support already advances to the customer-care lead.
 * Informationsmanager already advances to the chief data officer.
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
const { gamesHospitalityPartyHealthWholesaleRoleLinks } = require('./gamesHospitalityPartyHealthWholesaleRoleLinks');
const { curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks } = require('./curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks');
const { justiceSocialPoliticsCrimeArtistRoleLinks } = require('./justiceSocialPoliticsCrimeArtistRoleLinks');
const { landratLandscapeFoodAccessBatteryStatsRoleLinks } = require('./landratLandscapeFoodAccessBatteryStatsRoleLinks');

const ASSOCIATION = 'de-cleanup2026-leiter-betreuungsverein';
const SOCIAL_SERVICES = 'http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd';
const GUARDIAN = 'http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860';
const VOLUNTEER = 'http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2';
const PLANNER = 'de-cleanup2026-kommunaler-sozialplaner';
const FUNDRAISING = 'http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82';
const FM_LEAD = 'de-cleanup2026-leiter-facility-management';
const FACILITY = 'de-cleanup2026-facility-manager';
const PROPERTY = 'de-cleanup2026-immobilienverwalter';
const ENERGY = 'de-cleanup2026-energieeffizienzmanager';
const SAFETY = 'de-cleanup2026-fachkraft-arbeitssicherheit';
const PROJECT = 'de-cleanup2026-projektmanager-immobilien';
const BUILDING_ESG = 'de-cleanup2026-nachhaltigkeitsmanager-immobilien';
const LOGISTICS = 'de-cleanup2026-logistikmanager';
const PREVENTION = 'de-cleanup2026-praeventionsleitung';
const VICTIM = 'http://data.europa.eu/esco/occupation/90569478-805c-4d14-a1ba-e9c9c4ac2818';
const SECURITY = 'http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9';
const YOUTH = 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a';
const COMPLIANCE = 'de-cleanup2026-compliance-manager';
const CARE = 'de-cleanup2026-kundenbetreuungsleitung';
const EXPERIENCE = 'de-cleanup2026-customer-experience-manager';
const SALES = 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c';
const ACCOUNT = 'de-cleanup2026-key-account-manager';
const SUCCESS = 'de-cleanup2026-customer-success-manager';
const CRM = 'http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const SOCIAL_QM = 'de-cleanup2026-qualitaetsleitung-sozialwesen';
const QM = 'de-cleanup2026-qualitaetsmanager';
const CARE_HOME = 'http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb';
const EVALUATION = 'de-cleanup2026-monitoring-evaluationsmanager';
const KNOWLEDGE = 'de-cleanup2026-leiter-wissensmanagement';
const LEARNING = 'de-cleanup2026-learning-development-manager';
const CHANGE = 'de-cleanup2026-change-manager';
const CIO = 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f';
const ARCHIVIST = 'http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234';
const INNOVATION = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';
const PROCESS = 'http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614';
const CDO = 'http://data.europa.eu/esco/occupation/e297ec12-4712-40a4-ad98-ba004cacb205';
const COMMS = 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b';

const LINKS = [
  {
    fromId: ASSOCIATION,
    toId: SOCIAL_SERVICES,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading wider social services is a later post in this kind of work. Leitung Altenheime and Leitung Sozialpflege sit on this record. A head of a welfare association is not stored. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: ASSOCIATION,
    toId: GUARDIAN,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into holding the court appointment. Berufsbetreuer*in is not stored separately. Gerichtlich bestellter Betreuer*in and Wohlfahrtsbetreuer*in sit on this guardian. The catalog ranks the guardian lower. It is not a promotion.',
  },
  {
    fromId: ASSOCIATION,
    toId: VOLUNTEER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into coordinating volunteers as the occupation. Ehrenamtskoordinator*in is not stored. Koordinator*in für Freiwilligenengagement sits on this manager. The catalog ranks the manager lower. It is not a promotion.',
  },
  {
    fromId: ASSOCIATION,
    toId: PLANNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning local social services. Sozialplaner*in sits on this planner. The catalog ranks the planner lower. It is not a promotion.',
  },
  {
    fromId: ASSOCIATION,
    toId: FUNDRAISING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into raising funds for a nonprofit. The fundraising assistant is not a second target. Leitung Fundraising sits on Förderprogrammmanager*in and is a different post. The catalog ranks the manager lower. It is not a promotion.',
  },
  {
    fromId: FACILITY,
    toId: FM_LEAD,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'This lead is the later post of facility management. Technische*r Gebäudemanager*in and Infrastrukturelle*r Gebäudemanager*in sit on the facility manager, so the technical lead and the infrastructure lead are this earlier record. The suggestion called the technical post sideways. The catalog ranks the lead higher. It is not the only path.',
  },
  {
    fromId: FM_LEAD,
    toId: PROPERTY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Property administration is neighboring building work. An asset manager is not stored. Hausverwalter*in sits on this administrator. This administrator already advances to Immobilienmanager*in, so that manager is not a second target. The facility manager already sits sideways. The catalog ranks the administrator lower. Neither is a promotion.',
  },
  {
    fromId: FM_LEAD,
    toId: ENERGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Energy performance of buildings is neighboring facility work. Energiemanagementbeauftragte*r sits on this manager. A separate head of energy management is not stored. The catalog ranks the manager lower. Neither is a promotion.',
  },
  {
    fromId: FM_LEAD,
    toId: SAFETY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the statutory safety-officer profession. A head of workplace safety is not stored. The suggestion called this sideways. The catalog ranks the officer lower. It is not a promotion.',
  },
  {
    fromId: FM_LEAD,
    toId: PROJECT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Delivering a building project is neighboring real-estate work. Bauherrenvertreter*in is not stored. Projektleiter*in Bau und Immobilien sits on this manager. Bauleiter*in runs the site and is not a second target. The catalog ranks the manager lower. Neither is a promotion.',
  },
  {
    fromId: FM_LEAD,
    toId: BUILDING_ESG,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the sustainability of buildings. Nachhaltigkeitsmanager*in Gebäudemanagement sits on this manager. The general sustainability manager is a different record. The catalog ranks this manager lower. It is not a promotion.',
  },
  {
    fromId: FM_LEAD,
    toId: LOGISTICS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into moving goods. Leiter*in Logistik sits on this manager. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: PREVENTION,
    toId: VICTIM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Support for victims is neighboring prevention work. Leitung der Opferhilfe and Sozialarbeiter*in im Opferschutz sit on this counsellor. The catalog ranks the counsellor lower. Neither is a promotion.',
  },
  {
    fromId: PREVENTION,
    toId: SECURITY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Protecting an organisation is neighboring prevention work. Corporate-Security-Manager*in and Leitung Unternehmenssicherheit sit on this manager. The catalog ranks the manager higher. Neither is a promotion.',
  },
  {
    fromId: PREVENTION,
    toId: YOUTH,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading youth work. A head of youth welfare is not stored separately. The catalog ranks this lead higher. It is not a promotion.',
  },
  {
    fromId: PREVENTION,
    toId: COMPLIANCE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a company\'s rule-keeping office. A fraud manager is not stored. Finanzbetrugsermittler*in investigates fraud and is not this manager. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CARE,
    toId: EXPERIENCE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Responsibility for the whole customer journey is a later post from leading the care team. Kundenerlebnismanager*in sits on this manager. Customer Success Manager*in is already sideways with this manager and is a separate link. Both are catalog level 4. It is not the only path.',
  },
  {
    fromId: CARE,
    toId: SALES,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Leading sales is neighboring commercial work. Vertriebsleiter*in and Inside Sales Manager*in sit on this manager. The suggestion called the sales lead a promotion. The catalog ranks the sales manager higher. Neither is a promotion.',
  },
  {
    fromId: CARE,
    toId: ACCOUNT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Care of large accounts is neighboring customer work. A head of key accounts is not stored. Schlüsselkundenmanager*in sits on this manager. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CARE,
    toId: SUCCESS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Keeping customers over a contract is neighboring care. Kundenerfolgsmanager*in sits on this manager. This manager is already sideways with the customer-experience manager. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: CARE,
    toId: CRM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running the customer-relationship system. CRM-Manager*in sits on this manager. Marketingmanager*in is a separate occupation and is not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: CARE,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning a product. IT-Produktmanager*in is a separate record and is not a second target. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: SOCIAL_QM,
    toId: QM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General quality management is neighboring work in another setting. Qualitätsmanagementbeauftragte*r and Leiter*in Qualitätsmanagement sit on this manager. The food and manufacturing quality managers are separate records. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: SOCIAL_QM,
    toId: CARE_HOME,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a care home is neighboring social-care leadership. A general head of a social institution is not stored. Leiter*in eines Pflegeheims sits on this director. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: SOCIAL_QM,
    toId: EVALUATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Evaluating programmes is neighboring quality work. Evaluationsmanager*in sits on this manager. The monitoring specialist is not a second target. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: LEARNING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Corporate learning is neighboring knowledge work. Leiter*in betriebliche Weiterbildung and Corporate Learning Manager sit on this manager. A chief learning officer is not stored separately. The catalog ranks this manager lower. Neither is a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: CHANGE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into changing how an organisation works. Organisationsentwickler*in sits on this manager. The suggestion called this a promotion. The catalog ranks the manager lower. It is not a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: CIO,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading information technology. Chief Technology Officer sits on this officer. The suggestion called this a promotion. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: ARCHIVIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Keeping records is neighboring knowledge work. Archivleiter*in and Archivar*in sit on this archivist. A head of document management is excluded. Dokumentar*in already sits sideways and is not a second target. The catalog ranks the archivist lower. Neither is a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: INNOVATION,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into bringing new products and processes in. The suggestion called this sideways. Prozessmanager*in für Innovation sits on this manager and is not the process-management link. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: PROCESS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'How work flows is neighboring organisational work. A head of process management is not stored. This manager already sits sideways with the change manager. The catalog ranks the manager lower. Neither is a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: CDO,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into responsibility for data. A data-governance manager is not stored. Informationsmanager*in already advances to this officer. Chief Analytics Officer sits here. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: KNOWLEDGE,
    toId: COMMS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into communication inside the organisation. Manager*in für interne Kommunikation sits on this manager. Both are catalog level 5. It is not a promotion.',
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
    ...gamesHospitalityPartyHealthWholesaleRoleLinks(),
    ...curativeEntImmissionPropertyImpactHydrogenLearningRoleLinks(),
    ...justiceSocialPoliticsCrimeArtistRoleLinks(),
    ...landratLandscapeFoodAccessBatteryStatsRoleLinks(),
  ];
}

const guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks = memoize(
  function guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks() {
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
        throw new Error(`Guardianship facility prevention care quality knowledge link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate guardianship facility prevention care quality knowledge link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedGuardianshipFacilityPreventionCareQualityKnowledgeRoleFilter() {
  return {
    $or: guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks,
  generatedGuardianshipFacilityPreventionCareQualityKnowledgeRoleFilter,
};
