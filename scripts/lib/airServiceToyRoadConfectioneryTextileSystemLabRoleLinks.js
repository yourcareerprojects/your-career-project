/**
 * Reviewed links for the airport service clerk, the toy maker, the road maintainer,
 * the confectionery technologist, the technical textile maker, the technical system planner,
 * the craft textile designer, and the textile laboratory worker.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Both air-transport commercial apprenticeships last three years.
 * Spielzeughersteller*in and Holzspielzeugmacher*in are separate recognized occupations.
 * Textilmechaniker*in is not a current occupation. Produktionsmechaniker*in-Textil is the stored trade.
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

const LINKS = [
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-luftverkehrskaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Both apprenticeships last three years under regulations of 29 March 2017. Luftverkehrskaufmann/frau is the broader commercial occupation, including freight. The same words sit on this service clerk. Both records stay. The suggestion called this a promotion. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Shift leadership at the airport is a change of occupation. A duty manager is not stored separately. Leitung Flughafenoperationen sits on this airport-operations role. Flugoperationsbeauftragte*r is flight operations and is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cabin service is neighboring passenger service. Steward*in sits on this attendant. The catalog ranks the attendant at 2. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-kaufmann-frau-tourismus-freizeit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Travel service is neighboring passenger and booking work. Reisekaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Air freight is neighboring commercial work. Speditionskaufmann/frau sits on this clerk. Speditionsleiter*in is a different record. This clerk is already sideways from Schifffahrtskaufmann/frau. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-schifffahrtskaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Another carrier is neighboring commercial work. This shipping clerk is already sideways from Luftverkehrskaufmann/frau. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Airport security is neighboring work. Servicekraft für Schutz und Sicherheit already advances to this specialist, so that shorter apprenticeship is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Guest care is a change of occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-servicekaufmann-luftverkehr",
    "toId": "de-cleanup2026-fluglotse",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Air traffic control is a different occupation in the same airport. Fluglots*in is the stored controller. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-holzspielzeugmacher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Holzspielzeugmacher*in is the recognized craft. Spielzeughersteller*in is the recognized industry apprenticeship. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-technischer-modellbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Prototypes and fine making are neighboring production. Prototypenbauer*in sits on this maker. Architekturmodellbauer*in is a different record. Holzspielzeugmacher*in already changes into this maker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-holzmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wood processing is neighboring making. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plastic toys are neighboring process work. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the former name of this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plush and fabric toys are neighboring textile production. Textilmaschinenführer*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Mould making is a change of occupation. Formenbau is not stored. Werkzeugbauer*in sits on this toolmaker. Kunststoff- und Kautschuktechnologe*in is already sideways with this toolmaker. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A toy designer is not stored. Studium Produktdesign sits on this designer. Holzspielzeugmacher*in already changes into this designer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Design and drawing are a change of occupation from making toys. Konstrukteur*in (CAD) sits on this designer. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A toy-safety specialist is not stored. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-spielzeughersteller",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A toy-shop clerk is not stored. Einzelhandelskaufmann/frau sits on this apprenticeship. Verkäufer*in already advances to this clerk, and this clerk already advances to Filialleiter*in. Holzspielzeugmacher*in already changes into this clerk. Both are catalog level 0. Selling is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-strassenbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building roads is neighboring infrastructure work. Asphaltbauer*in sits on this builder and is already sideways from this maintainer. Straßenbauer*in (technisch) sits on Fachkraft für Straßen- und Verkehrstechnik, who is already sideways. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Utility and pipeline work is neighboring civil construction. Erdbautechniker*in sits on this worker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-gaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Roadside planting is neighboring outdoor maintenance. Landschaftsgärtner*in sits on this gardener. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Municipal waste work is a different occupation. Entsorgungsfachkraft sits on this technologist. Fachkraft für Kreislauf- und Abfallwirtschaft is a separate record. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning and site management are a change of occupation. A deep-construction technician is not stored separately. This civil-engineering technician is the stored qualification. Bauleiter*in Tiefbau is site leadership and is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Traffic planning is a change of occupation. Verkehrstechniker*in sits on Fachkraft für Straßen- und Verkehrstechnik, who is already sideways from this maintainer. Verkehrsplanungsingenieur*in sits on this planner. Transportingenieur*in also carries Verkehrsplaner*in and is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Permits and the road authority are a change of occupation. A clerk of the road-traffic authority is not stored. This is the public-administration apprenticeship. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction-machine technology is a change of occupation. Baumaschinenmechatroniker*in sits on this mechanic. The level-3 record is a different occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-strassenwaerter",
    "toId": "de-ausbildung-berufskraftfahrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Driving vehicles is a change of occupation. This driver already advances to Fuhrpark-/Flottenmanager*in and to Fahrlehrer*in für Berufskraftfahrer*innen. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-ausbildung-milchtechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dairy processing is neighboring industrial food production. Molkereifachkraft sits on this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same plants and hygiene are neighboring food production. Lebensmitteltechniker*in sits on this apprenticeship, so that title is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running a food plant is neighboring operation work. A food-plant operator is not stored separately. This operator already advances to Industriemechaniker*in, so that mechanic is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Development and process work are a change of occupation. This is the stored food technologist. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is the sideways link. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "New recipes are a change of occupation. Rezepturentwickler*in Lebensmittel sits here. Konditor*in already changes into this developer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food safety and certification are a change of occupation. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-suesswarentechnologe",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Buying ingredients is a change of occupation. A food-only buyer is not stored. This is the general buyer. Fashion Buyer is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial textile making is neighboring production. Textilmechaniker*in is not stored. Textilmaschinenführer*in and Webereimechaniker*in sit on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-ausbildung-massschneider",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sewing and cutting are neighboring textile work. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A pattern maker for technical textiles is not stored. Musterer*in für Bekleidungsartikel sits on this clothing technician. Garment pattern work is a different occupation. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-ausbildung-segelfertiger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Technical textiles are neighboring making. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-ausbildung-textillaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Material and quality testing are neighboring textile work. Textilprüfer*in (Labor) sits on this laboratory worker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-cleanup2026-textiltechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical leadership of textile production is a further qualification. A clothing-only production technician is not stored. Techniker*in für Textiltechnik sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile quality management is a change of occupation. Textilqualitätsmanager*in sits on this inspector. The manufacturing quality manager is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-cleanup2026-fashion-product-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product responsibility is a change of occupation. A textile-only product manager is not stored. This is the fashion product manager. Fashion Merchandiser*in is assortment planning and is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-konfektionaer",
    "toId": "de-cleanup2026-fashion-buyer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Buying textile materials is a change of occupation. Modeeinkäufer*in sits on this buyer. The general buyer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction drawing is the same work in another discipline. Both apprenticeships come from the ordinance of 21 June 2011. Konstrukteur*in (CAD) sits on this designer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-ausbildung-vermessungstechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Surveying is a different occupation. Geomatiker*in (technisch) sits on this surveyor. Geomatiker*in is a separate apprenticeship. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-ausbildung-anlagenmechaniker-shk",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing building services is a change of occupation from drawing them. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing the electrical plan is a change of occupation. There is no separate level-0 record for this electrician. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A building technician is not stored separately. This civil-engineering technician is the stored qualification. This technician already changes into Bauingenieur*in, so that engineer is not a second target. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-cleanup2026-fachplaner-tga",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Independent building-services design is a change of occupation. Fachplaner*in für Energie- und Gebäudetechnik is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-cleanup2026-bim-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Coordinating digital models is a change of occupation. BIM-Koordinator*in sits on this manager. The BIM adviser already advances to this manager, so that adviser is not a second target. Bautechnische*r Konstrukteur*in already changes into this manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Development in mechanical engineering is a change of occupation. Konstrukteur*in (CAD) sits on Technische*r Produktdesigner*in, which is the sideways link. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-technischer-systemplaner",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Turning drawings into the site is a change of occupation. Bautechnische*r Konstrukteur*in already changes into this site manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-massschneider",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile craft, design, and making are neighboring work. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial weaving is neighboring textile work. Textilmechaniker*in is not stored. Webereimechaniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-raumausstatter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fabric in a room is neighboring textile craft. Innenausstatter*in sits on this decorator. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-medientechnologe-siebdruck",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile printing is neighboring making. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Display and decoration are neighboring design work. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Design at a higher level is a change of occupation. Textildesigner*in sits on this designer and on Produktgestalter*in-Textil. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Costume design is a change of occupation. Kostümmacher*in is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A textile restorer is not stored. Restaurator*in sits on this art educator. Möbelrestaurator*in is furniture and is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textilgestalter-handwerk",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling clothes is a change of occupation. A textile-shop clerk is not stored. This is the retail apprenticeship. Verkäufer*in already advances to this clerk. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laboratory method is neighboring testing. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laboratory operations are neighboring testing. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Materials testing is neighboring laboratory work. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Textile material and production are neighboring work. Textilmechaniker*in is not stored. Textilmaschinenführer*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-cleanup2026-textiltechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The textile technician is a further qualification. Techniker*in für Textiltechnik sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Textile quality responsibility is a change of occupation. Textilqualitätsmanager*in sits on this inspector. The manufacturing quality manager is a different record. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-produktgestalter-textil",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A textile product developer is not stored. Textildesigner*in sits on this designer and on Modedesigner*in. New materials are a change of occupation. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Research and development are a degree. Textilingenieur*in sits on this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-textillaborant",
    "toId": "de-ausbildung-pharmakant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Laboratory skill in another industry is a change of occupation. Both are catalog level 0."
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
  ];
}


const airServiceToyRoadConfectioneryTextileSystemLabRoleLinks = memoize(
  function airServiceToyRoadConfectioneryTextileSystemLabRoleLinks() {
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
        throw new Error(`Air service toy road confectionery textile system lab link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate air service toy road confectionery textile system lab link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAirServiceToyRoadConfectioneryTextileSystemLabRoleFilter() {
  return {
    $or: airServiceToyRoadConfectioneryTextileSystemLabRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  airServiceToyRoadConfectioneryTextileSystemLabRoleLinks,
  generatedAirServiceToyRoadConfectioneryTextileSystemLabRoleFilter,
};
