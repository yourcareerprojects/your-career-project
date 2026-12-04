/**
 * Reviewed links for the building sealer, the vessel builder, the precast
 * concrete worker, the floor layer, the bow maker, the boat builder,
 * and the cooper.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Rohrleitungsbauer sits on the plant mechanic. The civil sewer builder is separate.
 * The mechanical technician already changes into the mechanical engineer.
 * The civil-engineering technician already changes into the civil engineer.
 * The wood mechanic already advances to the wood technician.
 * Schweißfachmann maps to the welding coordinator.
 * Yachtkonstrukteur maps to the naval architect. Bootsdesigner sits there.
 * The instrument seller is the music merchant.
 * Bootsbauer is also an alternate title of the active ship builder.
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
const { guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks } = require('./guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks');
const { asphaltProcessingVendingBakerTesterDrafterRoleLinks } = require('./asphaltProcessingVendingBakerTesterDrafterRoleLinks');

const LINKS = [
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-ausbildung-dachdecker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Roof sealing is neighboring work on the building envelope. Dachabdichter*in sits on this roofer. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This roofer already advances to Dachdeckermeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-ausbildung-isolierfacharbeiter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Insulation is neighboring work with the same materials. Both are catalog level 0. Neither is a promotion. This insulator already advances to Wärme-, Kälte- und Schallschutzisolierer*in, so that specialist is not a second target.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-ausbildung-maurer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into shell construction. The suggestion called this sideways. The occupation record is excluded. Both are catalog level 0. It is not a promotion. This mason already advances to Maurermeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-ausbildung-stuckateur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Facade plaster and external insulation are neighboring envelope work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This plasterer already advances to Stuckateurmeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-ausbildung-kanalbauer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into civil pipe repair. The suggestion called this sideways. Rohrleitungsbauer*in (Abwasser) sits on this pipe builder. Both are catalog level 0. It is not a promotion. Tiefbaufacharbeiter*in already advances to this pipe builder.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A technician qualification is a change of occupation into planning and site management. The suggestion called this a promotion. Bautechniker*in is not stored separately. The catalog ranks this technician at 2. It is not a promotion. This technician already changes into Bauingenieur*in, so that engineer is not a second target.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'de-cleanup2026-gebaeudeenergieberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into building-energy advice. The suggestion called this a promotion. The catalog ranks this adviser at 3. It is not a promotion. Energieberater*in für Wohngebäude already advances to this adviser.',
  },
  {
    fromId: 'de-ausbildung-bauwerksabdichter',
    toId: 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into responsibility for the whole project. The suggestion called this a promotion. Maurermeister*in already advances to this site manager. The catalog ranks the site manager at 4. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-konstruktionsmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Structural metalwork is the nearest neighboring trade. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-industriemechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial metalwork and assembly are neighboring work. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-anlagenmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Plant and pipe work is neighboring fabrication. Rohrleitungsbauer*in sits on this mechanic, so that pipe builder is not a second target. The civil sewer builder is a different record. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-metallbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Architectural metalwork is neighboring fabrication with another product. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into supervising and inspecting welds. The suggestion called this a promotion. Schweißfachmann/-frau is not stored separately. The welder record is the hands-on trade, not this supervisory post. The catalog ranks the coordinator at 4. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A mechanical-engineering technician qualification is a change of occupation into design and production planning. The suggestion called this a promotion. The catalog ranks this technician at 2. It is not a promotion. This technician already changes into Maschinenbauingenieur*in, so that engineer is not a second target.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-werkstoffpruefer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into non-destructive testing. The occupation record is excluded. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-behaelter-apparatebauer',
    toId: 'de-ausbildung-technischer-produktdesigner',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into drawing and design at the computer. Both are catalog level 0. It is not a promotion. This designer already sits sideways with Produktdesigner*in, so that designer is not a second target.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-beton-stahlbetonbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Site concrete work uses the same material. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. Hochbaufacharbeiter*in already advances to this site concrete worker.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-verfahrensmechaniker-steine-erdenindustrie',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial processing of stone and earth is neighboring plant work. Both are catalog level 0. Neither is a promotion. Betonfertigteilhersteller*in also sits on Werksteinhersteller*in. That cast-stone maker is not a second target.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-maurer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Masonry is neighboring solid construction. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This mason already advances to Maurermeister*in.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-baugeraetefuehrer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Crane and machine operation is neighboring plant work. Both are catalog level 0. Neither is a promotion. This operator already advances to Techniker*in für Baumaschinen, so that technician is not a second target.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-baustoffpruefer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into testing concrete. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A technician qualification is a change of occupation into planning. The suggestion called this a promotion. Bautechniker*in is not stored separately. The catalog ranks this technician at 2. It is not a promotion. This technician already changes into Bauingenieur*in, so that engineer is not a second target.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from the plant to the site. The suggestion called this a promotion. The catalog ranks the site manager at 4. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-betonfertigteilbauer',
    toId: 'de-ausbildung-vermessungstechniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into measuring instead of building. The occupation record is excluded. This apprenticeship is the active surveyor. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-parkettleger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wood flooring is the neighboring specialization. Bodenleger*in (Holz) sits on this parquet layer. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-fliesen-platten-mosaikleger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Tiling uses the same substrate and laying knowledge. Fliesenleger*in sits on this tiler. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. Ausbaufacharbeiter*in already advances to this tiler.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-estrichleger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Screed is the neighboring trade laid before the floor. Estrichleger*in (verwandt) is also an alternate title of the floor layer. Both records stay. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-raumausstatter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Interior soft furnishings are neighboring finishing work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-trockenbaumonteur',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Drywall is neighboring interior finishing. Both are catalog level 0. Neither is a promotion. Ausbaufacharbeiter*in already advances to this fitter.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'de-ausbildung-maler-und-lackierer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Painting is neighboring work on the same finishing site. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bodenleger',
    toId: 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into interior design. The catalog ranks the interior architect at 3. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-geigenbauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Violin making is the nearest neighboring bowed-instrument craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-zupfinstrumentenmacher',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Plucked instruments are neighboring fine woodwork. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-holzblasinstrumentenmacher',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Woodwind making is neighboring instrument work with another technique. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-klavier-cembalobauer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Keyboard instruments are neighboring acoustic and wood work. Klavierbauer*in sits on this maker. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-tischler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General cabinetry is the broader neighboring wood craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This joiner already advances to Tischlermeister*in and Möbelrestaurator*in.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-drechsler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wood turning is neighboring fine shaping. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bogenmacher',
    toId: 'de-ausbildung-musikfachhaendler',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into selling instruments. Instrumentenverkäufer*in sits on this merchant. Fachverkäufer*in für Musikinstrumente is not stored separately. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-ausbildung-tischler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wood fit-out is neighboring yacht work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-ausbildung-segelfertiger',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Sailmaking is neighboring work in the same industry. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-ausbildung-kunststoff-kautschuktechnologe',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Fiber-composite processing is neighboring boat-building work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-ausbildung-konstruktionsmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Metal construction is neighboring shipyard work. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-ausbildung-mechatroniker',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into drives and onboard systems. The suggestion called this sideways. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from building into boat design. The suggestion called this a promotion. Yachtkonstrukteur*in is not stored. Bootsdesigner*in sits on this naval architect. The catalog ranks the architect at 3. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-bootsbauer',
    toId: 'de-cleanup2026-schiffbauingenieur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A naval-architecture degree is a change of occupation into the whole vessel. The suggestion called this a promotion. The catalog ranks the engineer at 3. It is not a promotion. Maschinenbauingenieur*in already sits sideways with this engineer.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-tischler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General cabinetry is the broader neighboring wood craft. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-zimmerer',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Timber construction is neighboring woodwork at a larger scale. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This carpenter already advances to Holzbau-Meister*in, so that master is not a second target.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-holzmechaniker',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Industrial wood processing is neighboring production work. Holztechniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Holztechniker*in, so that technician is not a second target.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-drechsler',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Wood turning is neighboring shaping work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-cleanup2026-holzbauingenieur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A timber-engineering degree is a change of occupation into design and planning. The suggestion called this a promotion. The catalog ranks the engineer at 3. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-brauer-maelzer',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into brewing, where wooden barrels are used. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-weintechnologe',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into cellar work and barrel aging. Both are catalog level 0. It is not a promotion.',
  },
  {
    fromId: 'de-ausbildung-boettcher',
    toId: 'de-ausbildung-destillateur',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into distilling and barrel storage. Destillateur*in also sits on Brenner*in, which is not a second target. Both are catalog level 0. It is not a promotion.',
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
    ...guardianPublisherAdministrationElectionWebanalyticsZoologyRoleLinks(),
    ...asphaltProcessingVendingBakerTesterDrafterRoleLinks(),
  ];
}


const sealerVesselPrecastFloorBowBoatCooperRoleLinks = memoize(
  function sealerVesselPrecastFloorBowBoatCooperRoleLinks() {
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
        throw new Error(`Sealer vessel precast floor bow boat cooper link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate sealer vessel precast floor bow boat cooper link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedSealerVesselPrecastFloorBowBoatCooperRoleFilter() {
  return {
    $or: sealerVesselPrecastFloorBowBoatCooperRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  sealerVesselPrecastFloorBowBoatCooperRoleLinks,
  generatedSealerVesselPrecastFloorBowBoatCooperRoleFilter,
};
