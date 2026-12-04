/**
 * Reviewed links for the stage machinist, the chocolatier, the data engineer,
 * the database administrator, the digital artist, the railway maintenance
 * technician, the receptionist, and the demolition and materials-recovery specialist.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Bühnen- und Lichttechniker*in sits on Bühnenmechaniker*in.
 * Art Director and creative director sit on Kreativdirektor*in.
 * Veranstaltungstechniker*in sits on Fachkraft für Veranstaltungstechnik.
 * Leitende*r Empfangsmitarbeiter*in sits on Empfangsmitarbeiter*in.
 * Data Engineer*in and Datenbankadministrator*in are one sideways pair.
 * Bauleiter*in on the demolition master covers the demolition-lead suggestion.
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
const { wineFireJewelryStonePluckedCycleRoleLinks: earlierWineRoleLinks } = require('./wineFireJewelryStonePluckedCycleRoleLinks');
const { modelerAsphaltLeasingBarberDrillRoleLinks: earlierModelerRoleLinks } = require('./modelerAsphaltLeasingBarberDrillRoleLinks');


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Stage leadership is a change from machinery work. Bühnenleiter*in and Produktionsleiter*in für Theater sit on this producer. A technical stage lead is not stored. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Event technology is neighboring stage work. Veranstaltungstechniker*in and Bühnentechniker*in sit on this apprenticeship. This apprenticeship is hired into stage machinery. The catalog ranks it lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Live sound is neighboring stage technology. Toningenieur*in and Live-Sound-Techniker*in sit on this recording technician. A Tonmeister is not stored. The catalog ranks the technician higher. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Props are neighboring stage craft. Bühnenmaler*in and Requisitenbauer*in sit on this maker. A separate props master is not stored. Both are catalog level 2. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Metal construction is a change from stage machinery. Both trades use fitting and steelwork. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechanics is a change from stage machinery. Betriebsmechaniker*in sits on this mechanic. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Developing food products is a change of occupation. Rezepturentwickler*in Lebensmittel sits here. Konditor*in already changes into this developer. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food-process work is a change from chocolate making. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is not a second target. This is the stored food technologist. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-ausbildung-konditor",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Confectionery is neighboring chocolate work. This apprenticeship is hired into chocolate making. Süßwarenbäcker*in sits here. The catalog ranks the confectioner lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-ausbildung-suesswarentechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial confectionery is neighboring chocolate production. Fachkraft für Süßwarentechnik sits on this technologist. The catalog ranks the technologist lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-ausbildung-baecker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Bread baking is a change from chocolate work. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-ausbildung-koch",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Kitchen work is a change from chocolate making. Küchenchef*in is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-cleanup2026-kaffeeroester",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Coffee roasting is a change from chocolate making. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35f62568-eb4e-4a09-9d83-ecc73116f94c",
    "toId": "de-cleanup2026-lebensmittelsensoriker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sensory testing is a change from making chocolate. Schokoladenwissenschaftler*in sits on Sensorwissenschaftler*in, which is a different record. This specialist already advances to the food quality manager. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Machine-learning work is a change from building data pipelines. Machine Learning Engineer sits on this engineer. KI-Ingenieur*in is a different record. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Database administration is neighboring data-platform work. Datenbankentwickler*in sits on this administrator. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "de-cleanup2026-backend-entwickler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Application backends are a change from data pipelines. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Platform operations are a change from data pipelines. DevOps-Engineer*in sits on this cloud engineer. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Modeling and analysis are a change from building pipelines. Industrial Data Scientist is a different record. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Reporting is a change from building pipelines. Business data analyst sits on this analyst. Domain analysts are different records. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2079755f-d809-49e6-8037-4de6180e54c0",
    "toId": "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A data-only product manager is not stored. This is the IT product manager. The general product manager is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "http://data.europa.eu/esco/occupation/f0ca39a8-1e30-487c-95f9-ef2d5e734adc",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running IT operations is a change from database administration. Leitung IT-Betrieb and Leitung ICT-Betrieb sit here. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Platform operations are a change from database administration. DevOps-Engineer*in sits on this cloud engineer. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Information security is a change from database administration. IT-Sicherheitsingenieur*in sits on this engineer. IT-Sicherheitsberater*in is a different record. The suggestion called this sideways. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Modeling data is a change from administering databases. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT consulting is a change from database administration. The assistive-technology consultant is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8c57af09-719c-42b3-be40-6ed4946236cc",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Application development is a change from database administration. Softwareentwickler*in also sits on this administrator as an ESCO label. This is the stored developer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Creative leadership is a change from making digital art. Art Directors and creative director sit on this director. Motion design already advances here. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "3D modeling is neighboring digital production. 3D-Künstler*in sits on this modeler. Digital Games Artist*in sits on this artist. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Illustration is neighboring image making. Storyboard-Künstler*in sits on this illustrator. The catalog ranks the illustrator higher. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "de-cleanup2026-motion-designer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Motion graphics are neighboring digital image work. Motion-Graphics-Artist*in sits on this designer. This designer already advances to Kreativdirektor*in. The catalog ranks the designer higher. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Graphic design is a change from digital artwork. Mediengestalter*in Digital und Print is a different record. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interface design is a change from digital artwork. UI-Designer*in sits on this designer. UX-Designer*in also sits on Web-Designer*in, which is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5c4ab26-c293-4f4d-ad89-fe776f49a67f",
    "toId": "de-cleanup2026-social-media-content-creator",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Publishing content is a change from digital artwork. Digital Content Creator sits on this creator. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A rail-vehicle technician is not stored separately. Techniker*in für Fahrzeugtechnik sits on this rail electrician. The motor-vehicle technician is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Railway engineering is a change of occupation. Projektingenieur*in im Eisenbahnwesen sits on this engineer. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-ausbildung-gleisbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Track building is neighboring railway work. Gleisreparateur*in and Gleisinspektor*in sit on this maintenance technician as ESCO labels. This apprenticeship is hired into railway maintenance. The catalog ranks the track builder lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechanics is a change from rail maintenance. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant electrics are a change from rail maintenance. Industrieelektriker*in Betriebstechnik sits on this electrician. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Driving trains is a change from maintaining them. Triebfahrzeugführer*in sits on Lokführer*in. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-cleanup2026-nutzfahrzeugtechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Commercial-vehicle mechatronics is a change from rail maintenance. Nutzfahrzeugmechatroniker*in sits on this technician. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "toId": "de-ausbildung-anlagenmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant mechanics is a change from rail maintenance. Rohrleitungsbauer*in sits on this mechanic. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running the office is a change from the front desk. Office Manager sits on Büroleiter*in. Leitende*r Empfangsmitarbeiter*in sits on this receptionist. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "de-ausbildung-hotelfachmann-frau",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hotel service is a change from office reception. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Office administration is neighboring clerical work. Bürokaufmann/frau sits on this clerk. This apprenticeship is hired into reception. The catalog ranks the clerk lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Executive assistance is neighboring office work. Assistent*in der Geschäftsleitung is not stored separately. Exekutivsekretär*in sits on this assistant. Both are catalog level 2. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer service is a change from reception. The same title also sits on Servicefachkraft Dialogmarketing, which is a different record. The suggestion called this sideways. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "de-ausbildung-kaufmann-frau-tourismus-freizeit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism sales is a change from reception. Reisekaufmann/frau sits on this clerk. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "de-ausbildung-veranstaltungskaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Event business is a change from reception. Veranstaltungsmanager*in sits on this clerk. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7b04542-d8c7-42db-8475-e63b507cce82",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public administration is a change from private reception. Behördenangestellte*r sits on this clerk. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a demolition crew is a change from materials recovery. Polier*in is not stored. Abbruchvorarbeiter*in and Bauleiter*in sit on this master. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction technology is a change from demolition recovery. Techniker*in für Bau sits on this civil-engineering technician. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "de-ausbildung-bauwerksmechaniker-abbruch-betontrenntechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Demolition mechanics are neighboring dismantling work. Abbruchtechniker*in sits on this mechanic. This apprenticeship is hired into materials recovery. The catalog ranks the mechanic lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "de-ausbildung-baugeraetefuehrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Operating construction equipment is a change from planning demolition. Baumaschinenführer*in sits on this operator. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Recycling and waste work are neighboring materials recovery. Fachkraft für Kreislauf- und Abfallwirtschaft is the former name of this technologist. The ESCO recycling coordinator is a different record. The catalog ranks this technologist lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "de-ausbildung-tiefbaufacharbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Civil construction is a change from demolition recovery. Erdbautechniker*in sits on this worker. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a change from demolition recovery. Techniker*in für Schadstoffkontrolle sits here. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-rueckbau-baustoffrecycling",
    "toId": "de-ausbildung-geruestbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Scaffolding is a change from demolition recovery. Gerüstmonteur*in sits on this scaffolder. Gerüstbaumeister*in is a different record. Catalog level 0 is not a promotion."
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
    ...earlierWineRoleLinks(),
    ...earlierModelerRoleLinks(),
  ];
}


const stageChocolateDataArtistRailReceptionDemolitionRoleLinks = memoize(
  function stageChocolateDataArtistRailReceptionDemolitionRoleLinks() {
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
        throw new Error(`Stage chocolate data artist rail reception demolition link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate stage chocolate data artist rail reception demolition link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedStageChocolateDataArtistRailReceptionDemolitionRoleFilter() {
  return {
    $or: stageChocolateDataArtistRailReceptionDemolitionRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  stageChocolateDataArtistRailReceptionDemolitionRoleLinks,
  generatedStageChocolateDataArtistRailReceptionDemolitionRoleFilter,
};
