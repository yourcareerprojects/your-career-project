/**
 * Reviewed links for the thermometer maker, the veterinary assistant, the livestock farmer,
 * the watchmaker, the circular-economy technologist, and the pipe-network technologist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Fachkraft für Kreislauf- und Abfallwirtschaft is the former name of the circular-economy technologist.
 * Hundetrainer*in is not a recognized apprenticeship. The title sits on Tiertrainer*in.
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
const { furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks } = require('./furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks');
const { polisherCeramicFigureFlatGlassWickerButcherRoleLinks } = require('./polisherCeramicFigureFlatGlassWickerButcherRoleLinks');
const { violinGeomaticsVisualMarketingFoundryGlassRoleLinks } = require('./violinGeomaticsVisualMarketingFoundryGlassRoleLinks');
const { engraverHarborAccordionWoodSculptorWoodwindRoleLinks } = require('./engraverHarborAccordionWoodSculptorWoodwindRoleLinks');
const { toyImmersiveInsulationClerkCeramicsItRoleLinks } = require('./toyImmersiveInsulationClerkCeramicsItRoleLinks');
const { audiovisualDialogDigitizationCourierMarketingHealthRoleLinks } = require('./audiovisualDialogDigitizationCourierMarketingHealthRoleLinks');
const { candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks: earlierCandleRoleLinks } = require('./candlePianoPastryPlasticsPaintMachineryPorcelainRoleLinks');
const { mathSoftwareTireRefrigerationMediaPrintRoleLinks: earlierMathRoleLinks } = require('./mathSoftwareTireRefrigerationMediaPrintRoleLinks');
const { bellBrassMicroDairyMillinerMusicShopRoleLinks: earlierBellRoleLinks } = require('./bellBrassMicroDairyMillinerMusicShopRoleLinks');
const { stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks: earlierStoneRoleLinks } = require('./stoneCoatingStoveOrganOrthopaedicPackagingRoleLinks');
const { paperParquetPatentPlantPhysicsUpholsteryRoleLinks: earlierPaperRoleLinks } = require('./paperParquetPatentPlantPhysicsUpholsteryRoleLinks');
const { precisionToolTextileCeramicHuntingShutterRoleLinks: earlierPrecisionRoleLinks } = require('./precisionToolTextileCeramicHuntingShutterRoleLinks');
const { saddleryPestShippingSignSailRopeDialogDriverRoleLinks } = require('./saddleryPestShippingSignSailRopeDialogDriverRoleLinks');
const { airServiceToyRoadConfectioneryTextileSystemLabRoleLinks } = require('./airServiceToyRoadConfectioneryTextileSystemLabRoleLinks');

const LINKS = [
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-glasapparatebauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laboratory glass and glass instruments are the closest neighboring craft. Laborglasbläser*in sits on this apparatus maker. Thermometerblasen and Thermometerjustieren are Fachrichtungen of this thermometer maker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-glasblaeser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Glass blowing is the same core technique. Glasmacher*in (Blastechnik) sits on this blower. Glasapparatebauer*in is already sideways with this blower. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Precision manufacture of measuring instruments is neighboring work. Feinmechaniker*in sits on this mechanic. Feinwerkmechaniker*in (Werkzeugtechnik) sits on Werkzeugmechaniker*in and is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-uhrmacher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fine mechanics and small parts are neighboring instrument work. Uhrenmechaniker*in sits on this watchmaker. The excluded watchmaker record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-mikrotechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Semiconductor and microsystem work is a different occupation from glass instruments. Halbleitertechniker*in sits on this technologist. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sensors and device electronics are a different occupation from glass thermometers. Geräteelektroniker*in sits on this electrician. Mikrotechnolog*in is already sideways with this electrician. The excluded cleanup record is unused. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-cleanup2026-techniker-energie-messtechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Measurement and control is a further qualification. A general measurement-and-control technician is not stored. Mess- und Regelmechaniker*in was repealed. Mess- und Regeltechniker*in Energieanlagen sits on this energy measurement technician. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Testing and calibration are a change of occupation. Materialprüfer*in sits on this tester. The excluded materials-tester record is unused. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-thermometermacher",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The laboratory is where the glass instruments are used. Glasapparatebauer*in already changes into this laboratory worker. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Organisation and billing are a change into practice leadership. A veterinary-practice manager is not stored. Medizinische*r Fachangestellte*r and Zahnmedizinische*r Fachangestellte*r already advance to this lead. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The veterinary degree is a different occupation. Veterinär*in sits on this veterinarian. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Animal care outside the veterinary practice is a different occupation. Zoo-Tierpfleger*in sits on this keeper. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "de-ausbildung-medizinischer-fachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Human practice work is the same clinical assistance for another patient. Arzthelfer*in sits on this assistant. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dental practice assistance, hygiene, and chairside help are neighboring clinical work. Zahnarzthelfer*in sits on this assistant. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Laboratory work is a change of occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-tiermedizinische-fachangestellte",
    "toId": "http://data.europa.eu/esco/occupation/2662ed6c-a705-4895-8e9d-0a85c08ad908",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hundetrainer*in is not a recognized apprenticeship. Commercial dog training needs a permit under section 11 of the Animal Welfare Act. Hundetrainer*in and Hundeverhaltenstrainer*in sit on this trainer. The guide-dog instructor is already sideways with this trainer. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Farming is the broader neighboring occupation. Landwirtschaftliche Fachkraft sits on this farmer. Rinderhaltung, Schäferei, Schweinehaltung, Geflügelhaltung, and Imkerei are Fachrichtungen of this livestock farmer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-pferdewirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Horse keeping is neighboring livestock work. Pferdepfleger*in sits on this specialist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-fischwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fish farming is neighboring livestock work. Aquakulturfachkraft sits on this specialist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal care is neighboring work beside livestock keeping. Zoo-Tierpfleger*in sits on this keeper. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-fachkraft-agrarservice",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural machinery and contract work are neighboring farm services. Landmaschinenfachkraft sits on this specialist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Farm management is a further qualification. Staatlich geprüfte*r Agrarbetriebswirt*in is not stored. This agricultural technician is the stored qualification. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The agricultural degree is a different occupation. Agraringenieur*in is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-tierwirt",
    "toId": "de-ausbildung-tiermedizinische-fachangestellte",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Veterinary practice work is a change from keeping livestock. Tierarzthelfer*in sits on this assistant. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-gold-silberschmied",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fine metalwork for jewellery and watches is neighboring craft. Goldschmied*in and Silberschmied*in sit on this smith. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Precision mechanics is neighboring fine work. Feinmechaniker*in sits on this mechanic. Mikrotechnolog*in is already sideways with this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-feinoptiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Precision optics is neighboring fine manufacture. Glasoptiker*in sits on this optician. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Electronic watches are a different occupation from mechanical watchmaking. Geräteelektroniker*in sits on this electrician. Mikrotechnolog*in is already sideways with this electrician. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-mikrotechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Miniaturised semiconductors are a different occupation from watchmaking. Halbleitertechniker*in sits on this technologist. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A restorer of historical timepieces is not stored. Restaurator*in sits on this art educator. Musikinstrumentenrestaurator*in sits on Instrumentenbauer*in and is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A precision-mechanics product developer is not stored. This is the general product designer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-uhrmacher",
    "toId": "de-ausbildung-augenoptiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer advice and fine work on eyewear are a change of occupation. Augenoptiker*in is this optician. Brillenoptiker*in sits on this optician. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pipe networks and industrial plants are the same occupational family. Both apprenticeships come from the ordinance of 20 December 2023. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wastewater is neighboring environmental technology. Fachkraft für Abwassertechnik is the former name of this technologist, renamed on 1 August 2024. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-ausbildung-umwelttechnologe-wasserversorgung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Drinking-water supply is neighboring environmental technology. Fachkraft für Wasserversorgungstechnik is the former name of this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running sorting and treatment plant is neighboring operation work. This operator already advances to Industriemechaniker*in, so that mechanic is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a further qualification. Techniker*in für Umweltschutz sits on this technician. This technician already advances to Umweltbeauftragte*r, so that officer is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The environmental-engineering degree is a different occupation. Umwelttechniker*in is the technician link and is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Workplace safety and hazardous substances are a change of occupation. Sifa sits on this specialist. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "toId": "de-ausbildung-chemikant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Chemical plant operation and materials knowledge are a change of occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building pipework is neighboring pipe technology. SHK-Anlagenmechaniker*in sits on this fitter. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant maintenance is neighboring mechanical work. Betriebsmechaniker*in sits on this mechanic. Industriemechaniker*in Anlagenbau sits on Anlagenmechaniker*in and is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building and laying pipes is neighboring construction. Rohrleitungsbauer*in is this infrastructure builder. Tiefbaufacharbeiter*in already advances to this builder. Rohrleitungsbauer*in (Abwasser) sits on Kanalbauer*in and is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laying pipes in the ground is neighboring civil construction. Rohrleitungsbauarbeiten are a Schwerpunkt of this two-year training. This worker already advances to Leitungsbauer*in für Infrastrukturtechnik. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sewers and networks are neighboring environmental technology. Fachkraft für Abwassertechnik is the former name of this wastewater technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning and technical leadership are a change of occupation. Fachplaner*in Versorgungstechnik sits on this planner. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Site leadership is a change of occupation. A deep-construction technician is not stored separately. This civil-engineering technician is the stored qualification. Bauleiter*in Tiefbau is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-rohrleitungsnetze-industrieanlagen",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant automation is a change of occupation. Betriebselektroniker*in sits on this electrician. Both are catalog level 0."
  }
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
    ...furnitureRoadWaterFoodBikeInteriorFacadeOpticsRoleLinks(),
    ...polisherCeramicFigureFlatGlassWickerButcherRoleLinks(),
    ...violinGeomaticsVisualMarketingFoundryGlassRoleLinks(),
    ...engraverHarborAccordionWoodSculptorWoodwindRoleLinks(),
    ...toyImmersiveInsulationClerkCeramicsItRoleLinks(),
    ...audiovisualDialogDigitizationCourierMarketingHealthRoleLinks(),
    ...earlierCandleRoleLinks(),
    ...earlierMathRoleLinks(),
    ...earlierBellRoleLinks(),
    ...earlierStoneRoleLinks(),
    ...earlierPaperRoleLinks(),
    ...earlierPrecisionRoleLinks(),
    ...saddleryPestShippingSignSailRopeDialogDriverRoleLinks(),
    ...airServiceToyRoadConfectioneryTextileSystemLabRoleLinks(),
  ];
}


const thermometerVetLivestockWatchEnvironmentPipeRoleLinks = memoize(
  function thermometerVetLivestockWatchEnvironmentPipeRoleLinks() {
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
        throw new Error(`Thermometer vet livestock watch environment pipe link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate thermometer vet livestock watch environment pipe link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedThermometerVetLivestockWatchEnvironmentPipeRoleFilter() {
  return {
    $or: thermometerVetLivestockWatchEnvironmentPipeRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  thermometerVetLivestockWatchEnvironmentPipeRoleLinks,
  generatedThermometerVetLivestockWatchEnvironmentPipeRoleFilter,
};
