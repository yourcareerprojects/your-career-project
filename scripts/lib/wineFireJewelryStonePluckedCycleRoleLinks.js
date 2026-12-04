/**
 * Reviewed links for the wine technologist, the plant firefighter, the jewelry and watch
 * helper, the cast-stone maker, the plucked-instrument maker, and the two-wheeler mechanic.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Werkgehilf*in Schmuckwarenindustrie, Taschen- und Armbanduhren remains a separate 36-month occupation.
 * Gold- und Silberschmied*in is the 42-month occupation under the ordinance of 20 March 2025.
 * Werkfeuerwehrmann/frau is the 36-month apprenticeship under the ordinance of 22 May 2015.
 * Werkfeuerwehrmann/frau no longer leads into Industriemechaniker*in.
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
const { thermometerVetLivestockWatchEnvironmentPipeRoleLinks } = require('./thermometerVetLivestockWatchEnvironmentPipeRoleLinks');
const { coatingOpticsGlassStoneMetalMillSurveyRoleLinks } = require('./coatingOpticsGlassStoneMetalMillSurveyRoleLinks');

const LINKS = [
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "de-ausbildung-winzer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vineyard work is neighboring wine production. Weinbauer*in sits on this winegrower. The winegrower ordinance is 3 February 1997. This cellar occupation dates from 15 May 2013. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "de-ausbildung-brauer-maelzer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Brewing is neighboring fermentation and beverage production. Bierbrauer*in sits on this brewer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food plant and hygiene are neighboring production. Lebensmitteltechniker*in sits on this specialist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a vineyard and cellar is a change of occupation. Kellermeister*in (technisch) sits on this wine technologist. Weinkellermeister*in sits on Önologe*in. Aufsichtsperson einer Weinkellerei sits on this lead. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The oenology degree is a change of occupation. Weinmacher*in sits on this oenologist. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advice and service are a change of occupation. Wein-Sommelier*in sits on this sommelier. Bier-Sommelier*in is excluded. This sommelier already advances to Food-&-Beverage-Manager*in. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-weintechnologe",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A wine wholesale clerk is not stored separately. Großhandelskaufmann/frau sits on this clerk. Both are catalog level 0. Trading is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Public firefighting is the same duty. Berufsfeuerwehr is this firefighter. leitende*r Feuerwehrmann*frau sits on this firefighter. The plant-fire apprenticeship of 22 May 2015 already leads to this firefighter. This role link stays separate. Catalog level 2 is a broader post."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Paramedic work is a different occupation. Rettungssanitäter*in already advances to this paramedic. The record for medical-device reprocessing carries a misleading alternate and is unused. The suggestion called this sideways. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Works security is a different occupation from plant firefighting. Servicekraft für Schutz und Sicherheit already advances to this specialist. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Preventive fire protection is a change of occupation. Werkbrandschutzkraft sits on this plant firefighter. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Occupational safety is a change of occupation. Sifa sits on this specialist. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/74d47633-8e9e-4e08-9cba-d2292c211218",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Gefahrgutbeauftragte*r is not stored under that title. This is the dangerous-goods safety adviser. The excluded dangerous-goods driver is unused. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning for emergencies is a change of occupation. A disaster manager is not stored separately. This is the emergency coordinator. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkfeuerwehrmann",
    "toId": "de-cleanup2026-rettungssanitaeter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Rescue assistance is a different occupation. This rescue assistant already advances to Notfallsanitäter*in. The suggestion called this sideways. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-gold-silberschmied",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The goldsmith apprenticeship is a different occupation. Goldschmied*in and Silberschmied*in are Fachrichtungen under the ordinance of 20 March 2025. This helper remains a separate 36-month occupation. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-uhrmacher",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Watchmaking is a different occupation. Zeitmesstechniker*in sits on this watchmaker. The excluded watchmaker record is unused. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Precision manufacture is a different occupation. Feinmechaniker*in sits on this mechanic. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-fachkraft-metalltechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Factory metalwork is neighboring production. This specialist is a 24-month occupation. Konstruktionstechnik, Montagetechnik, and Zerspanungstechnik are Fachrichtungen. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-graveur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Engraving finishes jewelry and watch cases. Metallgraveur*in sits on this engraver. The excluded engraving-machine operator is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plating and surface work are neighboring production. Galvaniseur*in sits on Oberflächenbeschichter*in, who is already sideways with this coating process mechanic. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running production plant is neighboring operation. Anlagenführer*in sits on this operator. This operator already advances to Industriemechaniker*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-fachlagerist",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Warehousing and dispatch are a change of occupation. This warehouse clerk already advances to Fachkraft für Lagerlogistik. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A jewelry and watch salesperson is not stored separately. This is the retail apprenticeship. Einzelhandelskaufmann/frau sits on this clerk. Verkäufer*in already advances to this clerk. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-werkgehilfe-schmuck-taschen-armbanduhren",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Produktionshelfer*in Schmuck/Uhren sits on this helper. General warehousing is this specialist. Fachlagerist*in already advances here and is the other logistics link. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-steinmetz-und-steinbildhauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Natural-stone craft is neighboring stone work. Steinbildhauer*in sits on this mason. Naturwerksteinmechaniker*in is already sideways. Steinmetz*in (industriell) sits on that mechanic. The excluded stonemason record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-betonfertigteilbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Prefabricated concrete is neighboring cast stone. Betonfertigteilhersteller*in sits on this cast-stone maker and is not that builder. Both ordinances are dated 13 July 2015. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Site concrete work is neighboring concrete construction. Betonbauer*in sits on this builder. Hochbaufacharbeiter*in already advances to this builder. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial mineral processing is neighboring production. Baustoffe, Asphalttechnik, and prefabricated concrete are Fachrichtungen of this process mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-baustoffpruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Testing building materials is neighboring work. Werkstoffprüfer*in Baustoffe sits on this tester. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Laying tiles and slabs is neighboring finishing. Fliesenleger*in sits on this tiler. The excluded tiler record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-stuckateur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plaster is neighboring mineral craft. Verputzer*in sits on this plasterer. This plasterer already advances to Stuckateurmeister*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A stone restorer in the crafts is not stored. Kunstrestaurator*in and Restaurator*innen sit on this art educator. Möbelrestaurator*in is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-werksteinhersteller",
    "toId": "de-ausbildung-maurer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Masonry is site construction, a change from making cast stone. This mason already advances to Maurermeister*in. The excluded mason record is unused. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-ausbildung-orgelbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Organ building is neighboring instrument making. Harmoniumbauer*in is not stored separately. Orgelbau and Pfeifenbau are Fachrichtungen of this organ builder. Gitarrenbau and Harfenbau are Fachrichtungen of this plucked-instrument maker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-ausbildung-tischler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Joinery is woodworking without instrument making. Schreiner*in sits on this joiner. The excluded joiner record is unused. This trade already advances to Tischlermeister*in and Möbelrestaurator*in. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-ausbildung-holzmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial wood processing is a different occupation from instrument making. Holztechniker*in sits on this mechanic. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-cleanup2026-instrumentenbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Restaurator*in im Handwerk is not stored. Musikinstrumentenrestaurator*in sits on this instrument maker. The excluded instrument technician is unused. The suggestion called this a promotion. Catalog level 2 is a broader role, not a later post of this apprenticeship."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pickups, amplifiers, and electric guitars are a change of occupation. Geräteelektroniker*in sits on this electrician. The excluded electronics record is unused. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zupfinstrumentenmacher",
    "toId": "de-ausbildung-musikfachhaendler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Selling instruments is a change of occupation. Instrumentenverkäufer*in sits on this dealer. A separate instrument salesperson is not stored. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Motor-vehicle mechatronics is neighboring workshop work. Kfz-Mechatroniker*in sits on this mechanic. Fahrradtechnik and Motorradtechnik are Fachrichtungen of this two-wheeler mechanic. Fahrradmonteur*in is already sideways. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural and construction machines are neighboring vehicle work. Landmaschinenmechaniker*in sits on this mechanic. The level-3 construction-machine mechatronic is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "General mechatronics is a different occupation. Automatisierungstechniker*in sits on this mechanic. This mechanic already advances to Industriemeister*in. The excluded mechatronics record is unused. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction metalwork is a different occupation from a vehicle workshop. Stahlbauer*in sits on this metalworker. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "E-bike electronics is a change of occupation. Geräteelektroniker*in sits on this electrician. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A state-certified motor-vehicle technician is not stored separately. This is the vehicle technician. Kfz-Techniker*in sits on this technician. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle assessment is a change of occupation. Kfz-Gutachter*in sits on this assessor. Schadenregulierer*in is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-zweiradmechatroniker",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A bicycle and motorcycle salesperson is not stored separately. This is the retail apprenticeship. Verkäufer*in already advances to this clerk. Both are catalog level 0."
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
    ...thermometerVetLivestockWatchEnvironmentPipeRoleLinks(),
    ...coatingOpticsGlassStoneMetalMillSurveyRoleLinks(),
  ];
}

const wineFireJewelryStonePluckedCycleRoleLinks = memoize(
  function wineFireJewelryStonePluckedCycleRoleLinks() {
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
        throw new Error(`Wine fire jewelry stone plucked cycle link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate wine fire jewelry stone plucked cycle link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedWineFireJewelryStonePluckedCycleRoleFilter() {
  return {
    $or: wineFireJewelryStonePluckedCycleRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  wineFireJewelryStonePluckedCycleRoleLinks,
  generatedWineFireJewelryStonePluckedCycleRoleFilter,
};
