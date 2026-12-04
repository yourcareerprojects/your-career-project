/**
 * Reviewed links for the procedural guardian, the publishing director,
 * the public-administration officer, the election officer, the web analyst,
 * and the zoologist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The court officer already changes into the public-administration officer.
 * The SEO specialist already advances to the performance-marketing manager.
 * The journalist already advances to the editor-in-chief.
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
const { guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks } = require('./guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks');
const { medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks } = require('./medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks');
const { patentPharmacistProductInspectionCourtRoasteryRoleLinks } = require('./patentPharmacistProductInspectionCourtRoasteryRoleLinks');
const { shipPlayerSportPsychologyFounderFoundationTramRoleLinks } = require('./shipPlayerSportPsychologyFounderFoundationTramRoleLinks');
const { studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks } = require('./studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks');

const GUARDIAN = 'de-cleanup2026-verfahrensbeistand';
const CHILD = 'http://data.europa.eu/esco/occupation/0d423a2e-6fb7-4704-8544-bd6c522b3c62';
const WARD = 'http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860';
const LAWYER = 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53';
const MEDIATOR = 'http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689';
const PUBLISHER = 'de-cleanup2026-verlagsleiter';
const EDITOR = 'http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26';
const LICENCE = 'http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8';
const CHIEF = 'http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5';
const MARKETING = 'http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321';
const CULTURE = 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c';
const ADMIN = 'de-cleanup2026-verwaltungswirt';
const CONTROLLER = 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f';
const HR = 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb';
const ELECTION = 'de-cleanup2026-wahlleiter';
const REGISTRAR = 'http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37';
const POLICY = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const WEB = 'de-cleanup2026-webanalyst';
const SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const ANALYST = 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2';
const INTELLIGENCE = 'http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f';
const SEO = 'http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef';
const RESEARCHER = 'de-cleanup2026-user-researcher';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const PRIVACY = 'http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73';
const ZOOLOGY = 'de-cleanup2026-zoologe';
const BIOLOGY = 'http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217';
const BEHAVIOR = 'http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b';
const ECOLOGY = 'de-cleanup2026-oekologe';
const CONSERVATION = 'http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54';
const ADVISER = 'de-cleanup2026-umweltberater';

const LINKS = [
  {
    fromId: GUARDIAN,
    toId: WARD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Guardianship is neighboring court work for children and protected adults. Berufsbetreuer*in is not stored separately. Gerichtlich bestellter Betreuer*in and Vormund*in sit on this guardian. The catalog ranks the guardian lower. Neither is a promotion.',
  },
  {
    fromId: GUARDIAN,
    toId: CHILD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Child protection is neighboring work for a child in family proceedings. The catalog ranks the specialist higher. Neither is a promotion. Sozialpädagog*in already advances to this specialist, so that social worker is not a second target.',
  },
  {
    fromId: GUARDIAN,
    toId: LAWYER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'Admission to the bar is a change of occupation. A family-law-only practice is not stored separately. This lawyer already advances to Unternehmensjurist*in, so that counsel is not a second target. The suggestion called this sideways. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: GUARDIAN,
    toId: MEDIATOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into mediating a dispute. Familienmediator*in sits on this mediator. The catalog ranks the mediator lower. It is not a promotion.',
  },
  {
    fromId: PUBLISHER,
    toId: EDITOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Editing a list is neighboring publishing work. Senior Lektor*in sits on this editor. A head of the editorial programme is not stored. The catalog ranks the editor lower. Neither is a promotion.',
  },
  {
    fromId: PUBLISHER,
    toId: LICENCE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Rights and licences are neighboring publishing work. A publishing-only rights lead is not stored. The catalog ranks the licence manager lower. Neither is a promotion.',
  },
  {
    fromId: PUBLISHER,
    toId: CHIEF,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a newsroom is neighboring publishing leadership. Both are catalog level 5. Neither is a promotion. Journalist*in already advances to this editor.',
  },
  {
    fromId: PUBLISHER,
    toId: MARKETING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Marketing leadership is neighboring publishing work. A publishing-only marketing lead is not stored. Direktor*in Marketing sits on this lead. Kommunikationsmanager*in already advances to this lead, so that communications manager is not a second target. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: PUBLISHER,
    toId: CULTURE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running a cultural organisation. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: ADMIN,
    toId: CONTROLLER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into financial control. A public-sector controller is not stored. The catalog ranks the controller higher. It is not a promotion.',
  },
  {
    fromId: ADMIN,
    toId: HR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into private-sector personnel work. Personalreferent*in sits on this manager. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: ELECTION,
    toId: ADMIN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General municipal administration is neighboring election work. Diplom-Verwaltungswirt*in sits on this officer. Rechtspfleger*in already changes into this officer. The catalog ranks the officer lower. Neither is a promotion.',
  },
  {
    fromId: ELECTION,
    toId: REGISTRAR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Civil registration is neighboring municipal office work. Standesbeamt*in sits on this registrar. The catalog ranks the registrar lower. Neither is a promotion.',
  },
  {
    fromId: ELECTION,
    toId: POLICY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into political advice. Politikberater*in sits on this adviser. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: WEB,
    toId: SCIENTIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Data science is neighboring analytical work. The suggestion called this a promotion. The catalog ranks the data scientist lower. Neither is a promotion.',
  },
  {
    fromId: WEB,
    toId: ANALYST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General data analysis is neighboring web analysis. Statistiker*in already advances to this analyst. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: WEB,
    toId: INTELLIGENCE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Business intelligence is neighboring analytical work. Business Intelligence Analyst*in sits on this manager. This manager already sits sideways with Datenanalyst*in. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: WEB,
    toId: SEO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Search optimisation is neighboring web analysis. SEO-Spezialist*in sits on this specialist. This specialist already advances to Performance Marketing Manager*in, so that manager is not a second target. The catalog ranks the specialist lower. Neither is a promotion.',
  },
  {
    fromId: WEB,
    toId: RESEARCHER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'User research is neighboring analysis of how people use a site. The catalog ranks the researcher lower. Neither is a promotion.',
  },
  {
    fromId: WEB,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning the product. User Researcher*in already changes into this manager. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: WEB,
    toId: PRIVACY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data protection. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: ZOOLOGY,
    toId: BIOLOGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Biology is neighboring life-science work. Meeresbiologe*in sits on this biologist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ZOOLOGY,
    toId: BEHAVIOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Animal behaviour is neighboring zoological research. Both are catalog level 3. Neither is a promotion. This researcher already sits sideways with Biolog*in.',
  },
  {
    fromId: ZOOLOGY,
    toId: ECOLOGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Ecology is neighboring field science. The catalog ranks the ecologist lower. Neither is a promotion. This ecologist already sits sideways with Naturschutzwissenschaftler*in.',
  },
  {
    fromId: ZOOLOGY,
    toId: CONSERVATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Conservation science is neighboring work with animal populations. Mitarbeiter*in für Naturschutz sits on this scientist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ZOOLOGY,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into environmental assessment. Umweltgutachter*in sits on this adviser. Both are catalog level 3. It is not a promotion.',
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
    ...guardianshipFacilityPreventionCareQualityKnowledgeRoleLinks(),
    ...medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks(),
    ...patentPharmacistProductInspectionCourtRoasteryRoleLinks(),
    ...shipPlayerSportPsychologyFounderFoundationTramRoleLinks(),
    ...studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks(),
  ];
}

const guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks = memoize(
  function guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks() {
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
        throw new Error(`Guardian publisher administration election webanalytics zoology link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate guardian publisher administration election webanalytics zoology link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedGuardianPublisherAdministrationElectionWebanalyticsZoologyRoleFilter() {
  return {
    $or: guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks,
  generatedGuardianPublisherAdministrationElectionWebanalyticsZoologyRoleFilter,
};
