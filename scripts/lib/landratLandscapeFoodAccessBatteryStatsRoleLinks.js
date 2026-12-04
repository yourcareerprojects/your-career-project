/**
 * Reviewed links for the district administrator, the landscape planner,
 * the food sensory analyst, the accessibility lead, the battery
 * manufacturing lead, and the population-statistics lead.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Oberbürgermeister sits on the mayor. That mayor, the member of parliament,
 * and the state secretary already advance to the minister.
 * The food quality lead sits on the food quality manager.
 * Diversity management sits on the equality lead.
 * Produktionsleiter already advances to the plant lead, and that plant lead
 * already advances to the company chief.
 * GIS-Spezialist sits on the geoinformatician.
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

const LANDRAT = 'de-cleanup2026-landrat';
const MAYOR = 'http://data.europa.eu/esco/occupation/6cee3765-2b3b-48b0-af2b-1eb512d071fd';
const PARLIAMENT = 'http://data.europa.eu/esco/occupation/5bca96fd-4203-400b-be58-9e9b50bc98da';
const SECRETARY = 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9';
const AFFAIRS = 'http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960';
const ADVISER = 'http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a';
const LANDSCAPE = 'de-cleanup2026-landschaftsplaner';
const ARCHITECT = 'de-cleanup2026-landschaftsarchitekt';
const URBAN = 'de-cleanup2026-stadtplaner';
const GEO = 'de-cleanup2026-geoinformatiker';
const SITE = 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f';
const SENSORY = 'de-cleanup2026-lebensmittelsensoriker';
const FOOD_QM = 'de-cleanup2026-qualitaetsmanager-lebensmittel';
const DEVELOPER = 'de-cleanup2026-produktentwickler-lebensmittel';
const FOOD_TECH = 'de-cleanup2026-lebensmitteltechnologe';
const CHEMIST = 'de-cleanup2026-lebensmittelchemiker';
const SOMMELIER = 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc';
const MARKET = 'http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1';
const ACCESS = 'de-cleanup2026-accessibility-lead';
const EQUALITY = 'http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53';
const INCLUSION = 'de-cleanup2026-inklusionsberater';
const UX = 'http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c';
const COMPLIANCE = 'de-cleanup2026-compliance-manager';
const SOCIAL = 'de-cleanup2026-kommunaler-sozialplaner';
const BATTERY = 'de-cleanup2026-leiter-batteriefertigung';
const PLANT = 'http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268';
const PLANT_QM = 'http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3';
const PROCESS = 'de-cleanup2026-verfahrensingenieur';
const STORAGE = 'de-cleanup2026-ingenieur-energiespeicher';
const CIRCULAR = 'de-cleanup2026-kreislaufwirtschaftsmanager';
const POPULATION = 'de-cleanup2026-leiter-bevoelkerungsstatistik';
const DEMOGRAPHER = 'http://data.europa.eu/esco/occupation/ff656b3a-65a8-4b4f-b04e-9db12936519b';
const ANALYST = 'http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2';
const SCIENTIST = 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30';
const EPIDEMIOLOGIST = 'http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9';
const ACTUARY = 'de-cleanup2026-versicherungsmathematiker';

const LINKS = [
  {
    fromId: LANDRAT,
    toId: MAYOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'A city executive is the same kind of elected office at another territorial level. Oberbürgermeister*in sits on this mayor. The sideways suggestion is this same record. The mayor already advances to Regierungsminister*in. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: LANDRAT,
    toId: PARLIAMENT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'A state mandate is neighboring political work. Landtagsabgeordnete*r is not stored separately. This member already advances to Regierungsminister*in, and the mayor is already sideways. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: LANDRAT,
    toId: SECRETARY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Leading a ministry\'s administration is neighboring public authority. This secretary already advances to Regierungsminister*in. The records list each other\'s titles. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: LANDRAT,
    toId: AFFAIRS,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into representing an organisation\'s interests. The suggestion listed this with political advice. Politikberater*in sits on Politische Referent*in and is a separate link. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: LANDRAT,
    toId: ADVISER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into preparing political decisions. Politikberater*in and Lobbyist*in sit on this adviser. The catalog ranks the adviser lower. It is not a promotion.',
  },
  {
    fromId: LANDSCAPE,
    toId: ARCHITECT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Open-space design is neighboring planning. Freiraumplaner*in sits on this architect. The move from planning into site work is the separate change of occupation. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: LANDSCAPE,
    toId: URBAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Urban planning is neighboring spatial planning. Stadtentwicklungsplaner*in sits on this planner. Raumplaner*in is not stored separately. Flächenplaner*in already sits sideways and lists Stadtplaner*in. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: LANDSCAPE,
    toId: GEO,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Spatial data is neighboring planning work. GIS-Spezialist*in sits on this record. Spezialist*in für Geoinformationssysteme is the mapping technician and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: LANDSCAPE,
    toId: SITE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from planning into running a site. A garden-and-landscape site lead is not stored. This is the general site lead. The gardening apprenticeship is the trade and is not this target. The catalog ranks the site lead higher. It is not a promotion.',
  },
  {
    fromId: SENSORY,
    toId: FOOD_QM,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading the food quality system is a later post in this work. Leiter*in Qualitätsmanagement Lebensmittel sits on this manager, so the sideways suggestion is the same record. The catalog ranks the manager higher. It is not the only path.',
  },
  {
    fromId: SENSORY,
    toId: DEVELOPER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Developing recipes is neighboring food work. A head of food product development is not stored. Rezepturentwickler*in Lebensmittel sits on this developer. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SENSORY,
    toId: FOOD_TECH,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Food process technology is neighboring work. Lebensmittelprozesstechnolog*in sits on this technologist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: SENSORY,
    toId: CHEMIST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Chemical food analysis is neighboring laboratory work. The catalog ranks the chemist lower. Neither is a promotion.',
  },
  {
    fromId: SENSORY,
    toId: SOMMELIER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into advising on wine in hospitality. Bier-Sommelier*in is excluded. The catalog ranks the sommelier lower. It is not a promotion.',
  },
  {
    fromId: SENSORY,
    toId: MARKET,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into consumer research for companies. Marktforscher*in sits on this analyst. The market-research apprenticeship is not a second target. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ACCESS,
    toId: EQUALITY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into organisational equality. Chief Diversity Officer is not stored. Leiter*in für Chancengleichheit und Vielfalt sits on this lead, so the diversity-manager suggestion is the same record. The catalog ranks this lead higher. It is not a promotion.',
  },
  {
    fromId: ACCESS,
    toId: INCLUSION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advice on participation is neighboring inclusion work. Berater*in für Barrierefreiheit und Inklusion sits on this adviser. The catalog ranks the adviser lower. Neither is a promotion.',
  },
  {
    fromId: ACCESS,
    toId: UX,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into designing interfaces. Barrierefreies Design*in sits on this designer. Usability-Analyst*in sits on User Experience Analyst*in, which is already sideways with this designer. The catalog ranks the designer lower. It is not a promotion.',
  },
  {
    fromId: ACCESS,
    toId: COMPLIANCE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into a company\'s rule-keeping office. Leiter*in Compliance sits on this manager. Meeting accessibility duties is not that office. Both are catalog level 4. It is not a promotion.',
  },
  {
    fromId: ACCESS,
    toId: SOCIAL,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning local social services. A head of social planning is not stored. This planner is that occupation. The catalog ranks the planner lower. It is not a promotion.',
  },
  {
    fromId: BATTERY,
    toId: PLANT,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Running the whole plant is the later post in this work. Werksleiter*in is not stored. Betriebsdirektor*in sits on this plant lead. Produktionsleiter*in already advances here. The chief operating officer is already the later post of Operations Manager*in, and Geschäftsführer*in is already the later post of this plant lead. Both are catalog level 5. It is not the only path.',
  },
  {
    fromId: BATTERY,
    toId: PLANT_QM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Quality leadership in the plant is neighboring work. This is the manufacturing record. The economy Qualitätsmanager*in is a separate record. Qualitätsingenieur*in already advances here. The catalog ranks the battery lead higher. Neither is a promotion.',
  },
  {
    fromId: BATTERY,
    toId: PROCESS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Process development is neighboring manufacturing work. Ingenieur*in für Prozessentwicklung sits on this engineer. Wirtschaftsingenieur*in is the business-engineering degree and is not this target. The catalog ranks the engineer lower. Neither is a promotion.',
  },
  {
    fromId: BATTERY,
    toId: STORAGE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from running production into developing storage systems. A head of that development is not stored. Entwicklungsingenieur*in Energiespeicher sits on this engineer. Batterieingenieur*in is already sideways with this engineer. The catalog ranks the engineer lower. It is not a promotion.',
  },
  {
    fromId: BATTERY,
    toId: CIRCULAR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into circular production. A head of recycling is not stored. This manager leads that work. Recyclingingenieur*in is the engineering title and is not a second target. The catalog ranks the manager lower. It is not a promotion.',
  },
  {
    fromId: POPULATION,
    toId: DEMOGRAPHER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Population research is neighboring work with official population figures. An earlier review left this lead out because it was not stored yet. The catalog ranks the demographer lower. Neither is a promotion.',
  },
  {
    fromId: POPULATION,
    toId: ANALYST,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Working with data sets is neighboring analytical work. A head of data analysis is not stored. This analyst is already the later post of Statistiker*in, so that statistician is not a second target. The catalog ranks the analyst lower. Neither is a promotion.',
  },
  {
    fromId: POPULATION,
    toId: URBAN,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into planning cities from population figures. A head of urban research is not stored. Stadtentwicklungsplaner*in sits on this planner. The demographer already changes into this planner. The catalog ranks the planner lower. It is not a promotion.',
  },
  {
    fromId: POPULATION,
    toId: MARKET,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into commercial audience research. A head of market research is not stored. Demografische*r Marketer*in sits on this analyst. The demographer already changes into this analyst. The catalog ranks the analyst lower. It is not a promotion.',
  },
  {
    fromId: POPULATION,
    toId: SCIENTIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into data science for business and technology. Industrial Data Scientist is the production specialty and is not a second target. The demographer already changes into this scientist. The catalog ranks the scientist lower. It is not a promotion.',
  },
  {
    fromId: POPULATION,
    toId: EPIDEMIOLOGIST,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into population health. The demographer already sits sideways with this epidemiologist, because both do population research. From this statistical office the move is into another occupation. The catalog ranks the epidemiologist lower. It is not a promotion.',
  },
  {
    fromId: POPULATION,
    toId: ACTUARY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into insurance mathematics. Aktuar*in sits on this actuary. The separate Aktuar record is the same occupation and is not a second target. The demographer already changes into this actuary. The catalog ranks the actuary lower. It is not a promotion.',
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
  ];
}

const landratLandscapeFoodAccessBatteryStatsRoleLinks = memoize(
  function landratLandscapeFoodAccessBatteryStatsRoleLinks() {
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
        throw new Error(`District landscape food access battery stats link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate district landscape food access battery stats link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedLandratLandscapeFoodAccessBatteryStatsRoleFilter() {
  return {
    $or: landratLandscapeFoodAccessBatteryStatsRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  landratLandscapeFoodAccessBatteryStatsRoleLinks,
  generatedLandratLandscapeFoodAccessBatteryStatsRoleFilter,
};
