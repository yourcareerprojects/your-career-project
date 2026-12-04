/**
 * Reviewed links for the shipbuilding engineer, the player agent,
 * the sport psychologist, the startup founder, the foundation board,
 * and the tram driver.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Representing players is not a step into legal practice.
 * The wind engineer already advances to the wind project developer.
 * The product owner already advances to the product manager.
 * The train-control apprenticeship already advances to the train dispatcher.
 * Stiftungsvorstand*in no longer leads into Nachhaltigkeitsmanager*in.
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

const SHIP = 'de-cleanup2026-schiffbauingenieur';
const MARINE = 'http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c';
const MECHANICAL = 'de-cleanup2026-maschinenbauingenieur';
const WIND = 'de-cleanup2026-windenergieingenieur';
const AEROSPACE = 'de-cleanup2026-luft-und-raumfahrtingenieur';
const AGENT = 'de-cleanup2026-spielerberater';
const CLUB = 'http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea';
const CAREER = 'http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e';
const SPORT_PSYCH = 'de-cleanup2026-sportpsychologe';
const CLINICAL = 'http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd';
const COACH = 'http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392';
const THERAPIST = 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d';
const LEARNING = 'de-cleanup2026-learning-development-manager';
const HEALTH = 'de-cleanup2026-betrieblicher-gesundheitsmanager';
const FOUNDER = 'de-cleanup2026-startup-gruender';
const INVESTOR = 'http://data.europa.eu/esco/occupation/659b0ffd-337c-4a1f-82e3-2730812279de';
const OWNER = 'de-cleanup2026-product-owner';
const CONSULTANT = 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97';
const INNOVATION = 'http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b';
const GRANTS = 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16';
const CHANGE = 'de-cleanup2026-change-manager';
const STRATEGY = 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba';
const FOUNDATION = 'de-cleanup2026-stiftungsvorstand';
const FUNDRAISING = 'http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82';
const PROGRAMME = 'http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6';
const WEALTH = 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8';
const POLICY = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const TRAM = 'de-cleanup2026-strassenbahnfahrer';
const PROFESSIONAL = 'http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56';
const CONTROL = 'de-ausbildung-eisenbahner-zugverkehrssteuerung';
const BUS = 'http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58';
const TRAIN = 'de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport';
const DRIVING = 'de-cleanup2026-fahrschullehrer';

const LINKS = [
  {
    fromId: SHIP,
    toId: MARINE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Ship engineering is neighboring work on the machinery of a vessel. Schiffstechnik*in sits on this engineer. Schiffmaschinenbauer*in sits on Schiffsmechaniker*in and is not a second target. The catalog ranks this engineer higher. Neither is a promotion.',
  },
  {
    fromId: SHIP,
    toId: MECHANICAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Mechanical design is neighboring construction work. Konstruktionsingenieur*in Maschinenbau sits on this engineer. Konstrukteur*in (CAD) is the technical-product-designer apprenticeship and is not this engineer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SHIP,
    toId: WIND,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into wind-energy engineering. The offshore renewable-energy engineer is excluded. This engineer already advances to wind project development, so that developer is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: SHIP,
    toId: AEROSPACE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into aircraft and spacecraft engineering. Flugzeugkonstrukteur*in sits on this engineer. Raumfahrtingenieur*in already sits sideways with this engineer. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: AGENT,
    toId: CLUB,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running a club office. Administrator*in eines Sportvereins sits on this administrator. A club chief executive is not stored. The catalog ranks the administrator higher. It is not a promotion.',
  },
  {
    fromId: AGENT,
    toId: CAREER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into career counselling. Karrierecoach*in sits on this adviser. A dual-career adviser for athletes is not stored. The catalog ranks the adviser lower. It is not a promotion.',
  },
  {
    fromId: SPORT_PSYCH,
    toId: CLINICAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Clinical psychology is neighboring psychological work. Schulpsychologe*in also sits on this psychologist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SPORT_PSYCH,
    toId: COACH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Coaching for work and careers is neighboring applied psychology. Coach für berufliche Entwicklung sits on this coach. This coach already sits sideways with the learning-and-development manager. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SPORT_PSYCH,
    toId: THERAPIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The therapy licence is a change of occupation. The catalog ranks the therapist lower. It is not a promotion.',
  },
  {
    fromId: SPORT_PSYCH,
    toId: LEARNING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into developing staff. Personalentwickler*in sits on this manager. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: SPORT_PSYCH,
    toId: HEALTH,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into workplace health management. Leiter*in betriebliches Gesundheitsmanagement sits on this manager. The catalog ranks the manager higher. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: INVESTOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into funding other companies. Business Angel sits on this investor. The suggestion called the venture partner a promotion. The catalog ranks the investor lower. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: OWNER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning one product inside a company. This owner already advances to Produktmanager*in, so a head of product is not a second target. The suggestion called this sideways. The catalog ranks the owner lower. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: CONSULTANT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advising on how a business is run is neighboring work. Unternehmensberater*in is not stored as its own title. Berater*in für Geschäftsprozesse sits on this consultant. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: INNOVATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Innovation work is neighboring the building of a new company. The catalog ranks the manager higher. Neither is a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: GRANTS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on public grants. A member of an economic-development agency is not stored. Berater*in für Zuschüsse sits on this adviser. The catalog ranks the adviser lower. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: CHANGE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading a transformation. Transformationsmanager*in sits on this manager. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: FOUNDER,
    toId: STRATEGY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into leading strategy. The suggestion named this with the transformation lead. The catalog ranks the strategy manager higher. It is not a promotion.',
  },
  {
    fromId: FOUNDATION,
    toId: FUNDRAISING,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Raising money for a foundation is neighboring work. The catalog ranks the fundraiser lower. Neither is a promotion.',
  },
  {
    fromId: FOUNDATION,
    toId: PROGRAMME,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Running a funding programme is neighboring foundation work. Leitung Programmförderung sits on this manager. Leitung Fundraising also sits here, and the fundraiser is a separate sideways link. The catalog ranks the manager lower. Neither is a promotion.',
  },
  {
    fromId: FOUNDATION,
    toId: WEALTH,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into managing private wealth. A family-office manager is not stored. The catalog ranks the manager lower. It is not a promotion.',
  },
  {
    fromId: FOUNDATION,
    toId: POLICY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on policy. Politikberater*in sits on this officer. The catalog ranks the officer lower. It is not a promotion.',
  },
  {
    fromId: TRAM,
    toId: PROFESSIONAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching professional drivers. Busfahrlehrer*in sits on this instructor. An in-house tram instructor is not stored. The suggestion called this a promotion. Both are catalog level 2. It is not a promotion.',
  },
  {
    fromId: TRAM,
    toId: CONTROL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from driving into controlling train movements. Fahrdienstleiter*in sits on this apprenticeship. It already advances to Zugdisponent*in, so that dispatcher is not a second target. The suggestion called this a promotion. The catalog ranks this apprenticeship lower. It is not a promotion.',
  },
  {
    fromId: TRAM,
    toId: BUS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Bus driving is neighboring public-transport work. ÖPNV-Busfahrer*in sits on this driver. Both are catalog level 2. Neither is a promotion.',
  },
  {
    fromId: TRAM,
    toId: TRAIN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Railway driving is neighboring rail work. Triebfahrzeugführer*in and Lokführer*in sit on this apprenticeship. A freight-only driver is not stored. The catalog ranks this driver as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: TRAM,
    toId: DRIVING,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into teaching car drivers. Fahrlehrer*in sits on this teacher. Lkw instruction sits on the professional-driver instructor, which is a separate link. Both are catalog level 2. It is not a promotion.',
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
  ];
}

const shipPlayerSportPsychologyFounderFoundationTramRoleLinks = memoize(
  function shipPlayerSportPsychologyFounderFoundationTramRoleLinks() {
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
        throw new Error(`Ship player sport psychology founder foundation tram link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate ship player sport psychology founder foundation tram link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedShipPlayerSportPsychologyFounderFoundationTramRoleFilter() {
  return {
    $or: shipPlayerSportPsychologyFounderFoundationTramRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  shipPlayerSportPsychologyFounderFoundationTramRoleLinks,
  generatedShipPlayerSportPsychologyFounderFoundationTramRoleFilter,
};
