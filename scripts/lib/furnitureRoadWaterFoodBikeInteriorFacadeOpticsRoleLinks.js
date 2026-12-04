/**
 * Reviewed links for the furniture and moving specialist, the road and
 * traffic specialist, the water-management specialist, the food-craft
 * salesperson, the bicycle mechanic, the vehicle-interior mechanic, the
 * facade installer, and the precision-optics technician.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Fachkraft für Wasserversorgungstechnik is the drinking-water apprenticeship.
 * The tannery and leather records are unchanged. Optikingenieur*in sits on
 * Photonikingenieur*in. Augenoptiker*in sits on the optometrist.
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
const { sealerVesselPrecastFloorBowBoatCooperRoleLinks } = require('./sealerVesselPrecastFloorBowBoatCooperRoleLinks');
const { burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks } = require('./burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks');
const { electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks } = require('./electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks');

const LINKS = [
  {
    fromId: "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    toId: "de-ausbildung-tischler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Furniture making is neighboring woodwork. Möbeltischler*in sits on this apprenticeship. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Tischlermeister*in and Möbelrestaurator*in.",
  },
  {
    fromId: "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Warehouse handling is neighboring goods movement. Both are catalog level 0. Neither is a promotion. Fachlagerist*in already advances to this specialist. This specialist already advances to Warehouse Manager*in, so that manager is not stored again.",
  },
  {
    fromId: "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    toId: "de-ausbildung-berufskraftfahrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Driving and securing a load are neighboring transport work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interior fitting is neighboring assembly work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-moebel-kuechen-umzugsservice",
    toId: "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Organizing freight is a change of occupation out of delivering and assembling furniture. Speditionskaufmann/frau sits on this clerk. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "de-ausbildung-strassenwaerter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Road maintenance and traffic safety are neighboring work. Both are catalog level 0. Neither is a promotion. Asphaltbauer*in is already sideways with this maintenance trade, so that asphalt trade is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "de-ausbildung-strassenbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building roads is neighboring infrastructure work. Straßenbauer*in (technisch) sits on the road-and-traffic apprenticeship. The records stay separate. Both are catalog level 0. Neither is a promotion. Asphaltbauer*in sits on this builder and is already sideways with it.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "de-ausbildung-vermessungstechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Surveying is a change of occupation into measuring and mapping. The suggestion called this sideways. Both are catalog level 0. Asphaltbauer*in is already linked to this surveyor as a change of occupation.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "de-ausbildung-elektroniker-betriebstechnik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Industrial electrical work is a change of occupation. The suggestion called this sideways. Traffic-signal electronics is not stored separately. This apprenticeship maintains electrical systems in industrial plants. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technician training in planning and site leadership is a change of occupation. Bautechniker*in is not stored separately. Bauleiter*in Straßenbau and Techniker*in für Bau sit on this technician. The catalog ranks it at 2. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "de-cleanup2026-verkehrsplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Traffic planning is a change of occupation reached through study. The catalog ranks this planner at 3. The suggestion called this a promotion. Verkehrsplaner*in also sits on Transportingenieur*in, which stays separate because the road-construction engineer sits there.",
  },
  {
    fromId: "de-ausbildung-fachkraft-strassen-verkehrstechnik",
    toId: "http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Road and transport engineering is a change of occupation. Verkehrs- und Straßenbauingenieur*in sits on this engineer. The catalog ranks it at 3. The suggestion called this a promotion. The general Bauingenieur*in builds buildings and is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Wastewater treatment is the neighboring side of water management. Fachkraft für Abwassertechnik sits on this technologist. Both are catalog level 0. Neither is a promotion. This technologist already advances to Betriebsleiter*in in der Abwasserbehandlung.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-ausbildung-umwelttechnologe-wasserversorgung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Drinking-water treatment is the neighboring side of water management. Fachkraft für Wasserversorgungstechnik is this apprenticeship. The same suggestion was made under both titles and is stored once. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-ausbildung-kanalbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Sewer and pipe construction is neighboring water infrastructure. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-ausbildung-chemielaborant",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Laboratory analysis is a change of occupation out of operating water systems. The suggestion called this sideways. Both are catalog level 0.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Techniker*in für Wasserwirtschaft sits on this hydraulic engineer. The work is planning dikes, dams, and channels. The catalog ranks it at 5. The suggestion called this a promotion. Wasserwirtschaftler*in lists the apprenticeship title and is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental engineering is a change of occupation reached through study. The catalog ranks it at 4. The suggestion called this a promotion. The description covers water, wastewater, and resources. Vermessungstechniker*in also sits on this record and is not a separate target.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-cleanup2026-hydrologe",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Hydrology is a change of occupation into water science. The catalog ranks it at 2. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-fachkraft-wasserwirtschaft",
    toId: "de-cleanup2026-umweltberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Environmental advice is a change of occupation out of operating water systems. The catalog ranks this adviser at 3.",
  },
  {
    fromId: "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    toId: "de-ausbildung-konditor",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Pastry production is a change of occupation out of counter sales. The suggestion called this sideways. Both are catalog level 0. Bäcker*in is already stored with this seller as a change of occupation.",
  },
  {
    fromId: "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    toId: "de-ausbildung-fleischer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Butchery is a change of occupation out of counter sales. The suggestion called this sideways. Both are catalog level 0. The excluded butcher occupation is unused.",
  },
  {
    fromId: "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    toId: "de-ausbildung-kaufmann-frau-einzelhandel",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "General retail is a change of occupation out of the food-craft counter. The suggestion called this sideways. Verkäufer*in already advances to this clerk. This clerk already advances to Filialleiter*in, so that manager is not a second target.",
  },
  {
    fromId: "de-ausbildung-fachverkaeufer-lebensmittelhandwerk",
    toId: "de-ausbildung-fachkraft-gastronomie",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Guest service is a change of occupation out of the food-craft counter. The suggestion called this sideways. Both are catalog level 0. Restaurant and system catering are different apprenticeships.",
  },
  {
    fromId: "de-ausbildung-fahrradmonteur",
    toId: "de-ausbildung-zweiradmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Motorcycle work broadens the same workshop trade. Fahrradmechaniker*in sits on both records. The records stay separate: one maintains bicycles and e-bikes, the other also maintains motorcycles. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrradmonteur",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Motor-vehicle mechatronics is neighboring workshop work on a different vehicle. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrradmonteur",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Industrial machine maintenance is neighboring mechanical work. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in, so that master is not a second target.",
  },
  {
    fromId: "de-ausbildung-fahrradmonteur",
    toId: "de-cleanup2026-mobilitaetsberater",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Mobility advice is a change of occupation out of bicycle repair. The catalog ranks this adviser at 3.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-sattler",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Leather and upholstery are neighboring craft work. Both are catalog level 0. Neither is a promotion. Lederwarenmacher*in sits on this saddler and on the leather processor, which stays a separate target.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-raumausstatter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building upholstery and textiles are neighboring fitting work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "General vehicle mechatronics is neighboring workshop work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-fahrzeuglackierer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Vehicle painting is neighboring body and surface work. Karosserie-Lackierer*in sits on this painter. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Body construction is neighboring vehicle work. The occupation record of the body builder is excluded. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-ausbildung-fachkraft-lederverarbeitung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Working leather is neighboring material craft. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Leading a vehicle service station is a change of occupation. The catalog ranks this lead at 4. The suggestion called this a promotion. It supervises vehicle maintenance.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Vehicle design is a change of occupation out of fitting interiors. Interieurdesignerin is not stored separately. The catalog ranks this designer at 3. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-fahrzeuginterieur-mechaniker",
    toId: "de-cleanup2026-kfz-sachverstaendiger",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Damage assessment is a change of occupation. Kfz-Gutachter*in and Fahrzeugsachverständige*r sit on this examiner. The catalog ranks it at 3.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-metallbauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Metal construction is neighboring facade work. The description includes frames, gates, and facades. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-stuckateur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plaster facades are neighboring envelope work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Stuckateurmeister*in.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-dachdecker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Roofing is neighboring envelope work. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Dachdeckermeister*in.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-zimmerer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Timber facades and timber frames are neighboring wood construction. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This trade already advances to Holzbau-Meister*in and Holzbautechniker*in.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-trockenbaumonteur",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Interior fitting uses neighboring assembly work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-glaser",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Glass facades are neighboring envelope work. Both are catalog level 0. Neither is a promotion. This trade already advances to Glasermeister*in.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-ausbildung-bauwerksabdichter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Keeping the envelope tight is neighboring protection work. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Technician training in planning and site leadership is a change of occupation. Bautechniker*in is not stored separately. Techniker*in für Bau sits on this technician. The catalog ranks it at 2. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-fassadenmonteur",
    toId: "de-cleanup2026-fassadenplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Facade planning is a change of occupation out of installation. The catalog ranks this planner at 3. The suggestion called this a promotion.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Fitting glasses and examining eyes is a change of occupation out of making optical parts. Augenoptiker*in sits on this optometrist. The catalog ranks it at 3. The suggestion called this sideways. The excluded optical-lab technician is unused.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-ausbildung-feinwerkmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision mechanics is neighboring manufacturing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-ausbildung-mikrotechnologe",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Microsystems are neighboring precision manufacturing. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-ausbildung-glasapparatebauer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Scientific glasswork is neighboring precision glass. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-ausbildung-zerspanungsmechaniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Precision machining is neighboring manufacturing. The occupation record is excluded. Both are catalog level 0. Neither is a promotion. This mechanic already advances to Industriemeister*in.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-ausbildung-elektroniker-geraete-systeme",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Device electronics is neighboring work on optical and electronic equipment. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-cleanup2026-photonikingenieur",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Optical engineering is a change of occupation reached through study. Optikingenieur*in sits on this engineer. The catalog ranks it at 3. The suggestion called this a promotion. Physikingenieur*in is general applied physics and is not a second target.",
  },
  {
    fromId: "de-ausbildung-feinoptiker",
    toId: "de-cleanup2026-medizintechniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Servicing clinical devices is a change of occupation. The catalog ranks this technician at 2. Medizinprodukte-Techniker*in sits on this record. It already advances to Clinical Application Specialist.",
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
    ...sealerVesselPrecastFloorBowBoatCooperRoleLinks(),
    ...burnerBookbinderBooksellerBrushSurgicalDistillerTurnerRoleLinks(),
    ...electricianPoolJuiceWoodProtectionTanneryLeatherMarketRoleLinks(),
  ];
}

const furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks = memoize(
  function furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks() {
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
        throw new Error(`Furniture road water food bike interior facade optics link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate furniture road water food bike interior facade optics link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedFurnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleFilter() {
  return {
    $or: furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks,
  generatedFurnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleFilter,
};
