/**
 * Reviewed links for the coating process mechanic, the spectacle-optics process mechanic,
 * the glass process mechanic, the stone-and-earth process mechanic, the metal process
 * technologist, the mill and grain technologist, and the surveyor.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Vermessungstechniker*in and Geomatiker*in are both recognized under the ordinance of 30 May 2010.
 * Geomatiker*in did not replace the surveyor. The pair is already sideways.
 * Agrarlager is a Fachrichtung of the mill technologist, not a separate occupation.
 * Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the former name of
 * Kunststoff- und Kautschuktechnologe*in.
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

const LINKS = [
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-verfahrenstechnologe-metall",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal processing is the same occupational family. Hüttentechniker*in sits on this metal technologist. Eisen- und Stahlmetallurgie, Nichteisenmetallurgie, and the forming routes are Fachrichtungen of that occupation. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process work with another material is neighboring production. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the former name of this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant operation and maintenance are neighboring mechanical work. Betriebsmechaniker*in sits on this mechanic. This mechanic already advances to Industriemeister*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running coating plant is neighboring operation work. This operator already advances to Industriemechaniker*in, who is also sideways from this coater. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-fahrzeuglackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle painting is neighboring surface coating. Autolackierer*in sits on this painter. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Craft surface work is neighboring coating. Beschichter*in sits on this painter. Oberflächenbeschichter*in is already sideways from this process mechanic. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Coating inspection is a change of occupation. Materialprüfer*in sits on this tester. The excluded materials-tester record is unused. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-beschichtungstechnik",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant automation is a change of occupation. Automatisierungstechniker*in sits on this mechanic. This mechanic already advances to Industriemeister*in. The excluded mechatronics record is unused. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-augenoptiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fitting and advising customers is a change from making lenses. Augenoptiker*in is this optician. Brillenoptiker*in sits on this optician. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-feinoptiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Optical manufacture outside spectacles is neighboring precision work. Glasoptiker*in sits on this fine optician. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Glass as a material is neighboring optical manufacture. Glashersteller*in sits on this glass process mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-feinwerkmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Precision manufacture is neighboring fine work. Feinmechaniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plastic lenses and frames are neighboring process work. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the former name of this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-hoerakustiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fitting a hearing aid is a different occupation from making lenses. Hörgeräteakustiker*in sits on this acoustician. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The optometry degree is a different occupation. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "An optics-only quality specialist is not stored. This is the manufacturing quality manager. The general quality manager is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Design and drawing are a change from making lenses. Konstrukteur*in (CAD) sits on this designer. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-brillenoptik",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "An optics salesperson is not stored. This is the retail apprenticeship. Verkäufer*in already advances to this clerk. Both are catalog level 0. Selling is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasblaeser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shaping glass is neighboring work. Glasmacher*in (Blastechnik) sits on this blower. Glasapparatebauer*in is already sideways with this blower and with this glass process mechanic. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glaser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flat glass in building work is neighboring glass work. Verglasungstechniker*in sits on this glazier. Glasermeister*in is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-glasveredler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Decorating and finishing glass is neighboring work. Glasoberflächenveredler*in sits on this finisher. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same process industry with another raw material. Baustoffe, Asphalttechnik, Transportbeton, and prefabricated concrete are Fachrichtungen of this stone-and-earth mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A glass and ceramics degree is not stored separately. This is the materials engineer. Fachkraft für Werkstofftechnik sits on this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-glastechnik",
    "toId": "de-ausbildung-chemikant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Chemical plant operation is a change of occupation in the process industries. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-baustoffpruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Testing building materials is neighboring work in the same plants. Werkstoffprüfer*in Baustoffe sits on this tester. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-steinmetz-und-steinbildhauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Natural-stone craft is neighboring stone work. Steinbildhauer*in sits on this mason. Naturwerksteinmechaniker*in is industrial stone machining and is a different record. The excluded stonemason record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-bergbautechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Extracting raw material is neighboring work ahead of processing. This technologist already advances to Bergbauleiter*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running treatment plant is neighboring operation work. Aufbereitungsmechaniker*in is already sideways from this process mechanic. This operator already advances to Industriemechaniker*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A building-materials quality manager is not stored. Bauqualitätsprüfer*in is excluded. This is the manufacturing quality manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrensmechaniker-steine-erdenindustrie",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Recycling building materials is a change of occupation. Entsorgungsfachkraft sits on this technologist. The ESCO record with the former name is a different record. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Machining metal is neighboring metalwork. CNC-Fachkraft sits on this mechanic. The excluded machining record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Moulds and tools are neighboring metalwork. Werkzeugbauer*in sits on this toolmaker. The excluded toolmaker record is unused. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plant maintenance is neighboring mechanical work. Betriebsmechaniker*in sits on this mechanic. This mechanic already advances to Industriemeister*in. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Testing and analysis are neighboring materials work. Materialprüfer*in sits on this tester. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A joining-technology specialist is a change of occupation. Schweißfachmann/frau is not stored. Schweißtechniker*in sits on this coordinator. Schweißer*in is a different record. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A metallurgy degree is not stored separately. This is the materials engineer. The excluded chemical metallurgist is unused. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-metall",
    "toId": "de-ausbildung-mechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant automation is a change of occupation. Automatisierungstechniker*in sits on this mechanic. This mechanic already advances to Industriemeister*in. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-konditor",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flour products are neighboring food craft. Süßwarenbäcker*in sits on this pastry cook. Bäcker*in is already sideways with this pastry cook and with this miller. Both records stay. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-brauer-maelzer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Grain processing for brewing and malting is neighboring food production. Bierbrauer*in sits on this brewer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-fachkraft-lebensmitteltechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food plant and hygiene are neighboring production. Lebensmitteltechniker*in sits on this apprenticeship, so that title is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-suesswarentechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial food production is neighboring process work. Süßwarenhersteller*in sits on this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Grain storage is the Agrarlager Fachrichtung of this mill technologist. General warehousing is a different occupation. Lagerfachkraft sits on this warehouse specialist. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Development and process work are a change of occupation. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is the sideways link. The packaging technologist is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food safety is a change of occupation. Bäcker*in already changes into this manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-landwirt",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Growing grain is the occupation ahead of milling. Landwirtschaftliche Fachkraft sits on this farmer. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-verfahrenstechnologe-muehlen-getreidewirtschaft",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Grain trading is a change of occupation. Großhandelskaufmann/frau sits on this clerk. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "de-ausbildung-bauzeichner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction drawing uses the same planning base. Bauzeichner*in is this drafter. Technische*r Zeichner*in Bau sits on this drafter. Vermessung and Bergvermessung are Fachrichtungen of this surveyor. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "de-ausbildung-strassenbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building the road is a change from measuring it. Asphaltbauer*in sits on this builder and already changes into this surveyor. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A building technician is not stored separately. This civil-engineering technician is the stored qualification. Bauleiter*in Straßenbau sits on this technician. The general site manager is a different record. This technician already changes into Bauingenieur*in. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "de-cleanup2026-geoinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Office work with geodata is a change of occupation. GIS-Analyst*in is not stored separately. Geodatenanalyst*in sits on this specialist. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supervising the site is a change of occupation. Bauingenieur*in already advances to this site manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-vermessungstechniker",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A cadastral clerk is not stored separately. This is the public-administration apprenticeship. Katastervermessungstechniker*in sits on Katastertechniker*in, which is a different record. Both are catalog level 0."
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
  ];
}

const coatingOpticsGlassStoneMetalMillSurveyRoleLinks = memoize(
  function coatingOpticsGlassStoneMetalMillSurveyRoleLinks() {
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
        throw new Error(`Coating optics glass stone metal mill survey link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate coating optics glass stone metal mill survey link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedCoatingOpticsGlassStoneMetalMillSurveyRoleFilter() {
  return {
    $or: coatingOpticsGlassStoneMetalMillSurveyRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  coatingOpticsGlassStoneMetalMillSurveyRoleLinks,
  generatedCoatingOpticsGlassStoneMetalMillSurveyRoleFilter,
};
