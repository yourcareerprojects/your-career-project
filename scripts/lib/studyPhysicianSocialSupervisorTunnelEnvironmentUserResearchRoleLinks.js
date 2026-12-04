/**
 * Reviewed links for the study physician, the social-work supervisor,
 * the tunnel builder, the environmental data analyst, and the user researcher.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Prüfarzt and Prüfärztin sit on the study physician.
 * The monitor already advances to the clinical research manager and the trial manager.
 * The civil-engineering apprenticeship already advances to specialist foundation work and well building.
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

const STUDY = 'de-cleanup2026-studienarzt';
const CRA = 'de-cleanup2026-clinical-research-associate';
const SAFETY = 'de-cleanup2026-pharmakovigilanz-spezialist';
const REGULATORY = 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f';
const SUPERVISOR = 'de-cleanup2026-supervisor-soziale-arbeit';
const TEAM = 'http://data.europa.eu/esco/occupation/b73f4ce5-13fa-43a0-bbf6-01d7315849b8';
const COACH = 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392';
const CHANGE = 'de-cleanup2026-change-manager';
const LEARNING = 'de-cleanup2026-learning-development-manager';
const TUNNEL = 'de-cleanup2026-tunnelbauer';
const SITE = 'de-cleanup2026-bauleiter-tiefbau';
const CIVIL = 'de-ausbildung-tiefbaufacharbeiter';
const TRACK = 'de-ausbildung-gleisbauer';
const MACHINE = 'de-ausbildung-baugeraetefuehrer';
const BLAST = 'http://data.europa.eu/esco/occupation/2aae7736-f58b-4027-8de4-6884281c3b0b';
const ENVIRONMENT = 'de-cleanup2026-umweltdatenanalyst';
const SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const GIS = 'de-cleanup2026-geoinformatiker';
const ADVISER = 'de-cleanup2026-umweltberater';
const ANALYST = 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2';
const SUSTAINABILITY = 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce';
const ENERGY = 'de-cleanup2026-gebaeudeenergieberater';
const RESEARCHER = 'de-cleanup2026-user-researcher';
const PRODUCT_MANAGER = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const INTERFACE = 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c';
const MARKET = 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1';
const BUSINESS = 'http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed';
const SOCIOLOGY = 'http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59';
const DESIGNER = 'de-cleanup2026-produktdesigner';

const LINKS = [
  {
    fromId: STUDY,
    toId: CRA,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Monitoring a trial is neighboring work with the study physician. Monitor*in für klinische Studien sits on this associate. This associate already advances to Clinical Research Manager*in and Clinical Trial Manager*in, so those leads are not proposed again. The catalog ranks the monitor lower. Neither is a promotion.',
  },
  {
    fromId: STUDY,
    toId: SAFETY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Drug-safety review is neighboring clinical-trial work. Arzneimittelsicherheitsspezialist*in sits on this specialist. A physician limited to drug safety is not stored. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: STUDY,
    toId: REGULATORY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into regulatory affairs. Regulatorische*r Manager*in and Leiter*in für regulatorische Angelegenheiten sit on this specialist. The catalog ranks the specialist higher. It is not a promotion.',
  },
  {
    fromId: SUPERVISOR,
    toId: TEAM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Leading a social-work team is neighboring supervision of practice. Teamleitung Sozialarbeit, Senior-Sozialarbeiter*in, and Teammanager*in für soziale Dienste sit on this supervisor. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: SUPERVISOR,
    toId: COACH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Coaching a team is neighboring reflective practice. Coach für berufliche Entwicklung sits on this coach. This coach already sits sideways with the learning-and-development manager. A social-work team coach is not stored. The catalog ranks the coach lower. Neither is a promotion.',
  },
  {
    fromId: SUPERVISOR,
    toId: CHANGE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advising an organisation is neighboring development of practice. Organisationsentwickler*in sits on this manager. Organisationsentwickler*in also sits on Business Analyst*in, which is a different occupation. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: SUPERVISOR,
    toId: LEARNING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing staff. Personalentwickler*in sits on this manager. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: TUNNEL,
    toId: SITE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading the civil-engineering site is a later post of tunnel construction. A tunnel-only site lead is not stored. Bauleiter*in already sits sideways with this site lead. The catalog ranks the site lead higher. It is not the only path.',
  },
  {
    fromId: TUNNEL,
    toId: CIVIL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Civil-engineering craft work is neighboring tunnel construction. This apprenticeship already advances to Spezialtiefbauer*in and Brunnenbauer*in, so those trades are not proposed again. The catalog ranks this craft worker as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: TUNNEL,
    toId: TRACK,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Track construction is neighboring civil-engineering work. Bahngleisbauer*in sits on this apprenticeship. The catalog ranks this craft worker as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: TUNNEL,
    toId: MACHINE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into operating construction machines. Baumaschinenführer*in sits on this apprenticeship. The same title also sits on the excluded bulldozer driver. The catalog ranks this operator as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: TUNNEL,
    toId: BLAST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The blasting licence is a change of occupation. Spezialtiefbauer*in already sits sideways with this blaster, and that apprenticeship is already a later post of the civil-engineering craft worker. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: SCIENTIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General data science is neighboring environmental data analysis. A climate-only data scientist is not stored. The suggestion called this a promotion. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: GIS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Spatial data work is neighboring environmental analysis. GIS-Spezialist*in and Geodatenanalyst*in sit on this specialist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: ADVISER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Environmental assessment is neighboring data work. Umweltgutachter*in sits on this adviser. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: ANALYST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General data analysis is neighboring environmental analysis. Statistiker*in already advances to this analyst. Domain analysts in agriculture, logistics, and finance already sit sideways with this analyst and are not second targets. The catalog ranks the analyst higher. Neither is a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: SUSTAINABILITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into sustainability reporting. A reporting-only manager is not stored. Chief Sustainability Officer sits on this manager. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: ENVIRONMENT,
    toId: ENERGY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on building energy. Energieberater*in für Gebäude sits on this adviser. The adviser for companies and municipalities, and the household energy adviser, are separate records and are not second targets. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: PRODUCT_MANAGER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning the product. The suggestion called this a promotion. Produktdesigner*in already changes into this manager. The catalog ranks the product manager higher. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: INTERFACE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Interface design is neighboring user research. UX-Designer*in also sits on Web-Designer*in. This record is the interface designer. Produktdesigner*in already sits sideways with this designer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: MARKET,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Market research is neighboring user research. Marktforscher*in sits on this analyst. Leitung Marktforschung sits on this analyst and is the marketing research lead. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: ANALYST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General data analysis is neighboring user research. The catalog ranks the analyst higher. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: BUSINESS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Business analysis is neighboring user research. The catalog ranks the analyst higher. Neither is a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: SOCIOLOGY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into social-science research. Sozialwissenschaftler*in also sits on Sozialarbeitsforscher*in, which is social-work research and is a different occupation. The sociology lecturer is excluded. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: RESEARCHER,
    toId: DESIGNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into designing the product. This designer already changes into Produktmanager*in and already sits sideways with UI/UX Designer*in. Both are catalog level 3. It is not a promotion.',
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
  ];
}

const studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks = memoize(
  function studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks() {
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
        throw new Error(`Study physician social supervisor tunnel environment user research link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate study physician social supervisor tunnel environment user research link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedStudyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleFilter() {
  return {
    $or: studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  studyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleLinks,
  generatedStudyPhysicianSocialSupervisorTunnelEnvironmentUserResearchRoleFilter,
};
