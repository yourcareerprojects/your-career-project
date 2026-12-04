/**
 * Reviewed links for the saddler, the pest controller, the shipping clerk,
 * the sign and light-advertising maker, the sailmaker, the rope maker,
 * the dialog-marketing service specialist, and the service driver.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Feintäschnerei is a Fachrichtung of the saddler.
 * Messebauer*in is not a recognized apprenticeship.
 * The dialog-marketing service specialist advances to the three-year dialog-marketing clerk.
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


const LINKS = [
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-ausbildung-raumausstatter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Interior decoration is neighboring upholstery and customer work. Innenausstatter*in sits on this decorator. Polsterer*in is already sideways from this saddler. Raumausstatter-Näher*in sits on Polster- und Dekorationsnäher*in, who is also already sideways. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-ausbildung-segelfertiger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sailmaking is neighboring sewing of heavy material. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-ausbildung-massschuhmacher",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Craft shoemaking is neighboring leather repair. Schuhmacher*in (Maßarbeit) sits on this maker. Schuhfertiger*in is the industrial finisher and already advances to this maker, so that finisher is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Restaurator*in im Handwerk is not stored. Historical furniture is this restorer. Fahrzeugrestaurierungstechniker*in covers carriages and is a different record, so it is not a second target. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A leather-accessories designer is not stored. This is the general product designer. Modedesigner*in is fashion design and is a different record. The suggestion called this a promotion. Catalog level 3 is not a promotion. Design is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-ausbildung-orthopaedieschuhmacher",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Orthopaedic footwear is leather and bespoke work in healthcare. Orthopädieschuhtechniker*in sits on this maker. The same words also sit, as a related title, on Maßschuhmacher*in, which is the sideways shoemaking link. Both records stay. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-sattler",
    "toId": "de-ausbildung-pferdewirt",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Equestrian work is a change of occupation. The shared point is riding-sport knowledge, not leather craft. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Desinfektor*in and Gesundheitsaufseherin are not stored. Gesundheitsinspektor*in sits on this environmental-health inspector. Public hygiene inspection is a change of occupation. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public food control is a change of occupation. Lebensmittelinspektor*in sits on this controller. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hazardous substances and prevention are a change of occupation. Sifa sits on this specialist. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Biocides and ecology are a change of occupation. Techniker*in für Umweltschutz sits on this technician. This technician already advances to Umweltbeauftragte*r. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-ausbildung-gebaeudereiniger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building cleaning shares customers and is a different occupation. The suggestion called this sideways. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-ausbildung-umwelttechnologe-kreislauf-abfallwirtschaft",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Hazardous-material disposal is a different occupation from pest control. Fachkraft für Kreislauf- und Abfallwirtschaft is the former name. Entsorgungsfachkraft sits on this technologist. The ESCO record with the old name is a different record and is not a second target. The suggestion called this sideways. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant-protection advice is a change of occupation. Gärtner*in has no Fachrichtung Pflanzenschutz. Landschaftsgärtner*in sits on Garten- und Landschaftsbauer*in, which is a different apprenticeship. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-ausbildung-biologielaborant",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Laboratory biology is a change of occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-schaedlingsbekaempfer",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Animal care protects animals. Pest control removes them. Zoo-Tierpfleger*in sits on this keeper. Both are catalog level 0. This keeper already advances to Tierheimleiter*in."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Freight forwarding is the closest neighboring commercial apprenticeship. Speditionskaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-ausbildung-fachkraft-hafenlogistik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Port logistics handles the same goods flows in operations. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wholesale and foreign trade share import, export, and trade documents. Außenhandelskaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-ausbildung-luftverkehrskaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Air-traffic commerce is the same kind of work on another carrier. Luftverkehrskaufmann/frau also sits on Servicekaufmann/frau im Luftverkehr. Both records stay. This link is the commercial apprenticeship. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Chartering and ship brokerage are negotiation. Chartering Managerin is not stored. Versandmakler*in sits on this broker. This apprenticeship already leads into ship brokerage as a hiring path. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A shipping-line dispatcher is not stored. Disponent*in für Schifffahrt sits on the excluded Schiffsleitungsdisponent*in. This is the freight dispatcher. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Responsibility for the whole chain is a change of occupation. Supply Chain Manager*in is a different record and is not a second target. Logistikplaner*in already advances to this manager. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Buying and negotiation are a change of occupation. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schifffahrtskaufmann",
    "toId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Transport and hull insurance are a change into insurance. Versicherungskaufmann/frau sits on this clerk. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Digital and print design is neighboring advertising work. Grafikdesigner*in (Ausbildung) sits on this designer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-medientechnologe-druck",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Print and foil printing are neighboring production. Drucker*in sits on this technologist. Medientechnolog*in Siebdruck is already sideways from this sign maker. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-gestalter-visuelles-marketing",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Visual marketing is neighboring advertising in a space. Schauwerbegestalter*in sits on this designer. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal frames and constructions are neighboring making. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surfaces and lettering are neighboring finishing. Fahrzeuglackierer*in is a different record. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Light, setup, and trade-fair work are a change of occupation. Veranstaltungstechniker*in sits on this specialist. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Illuminated signs and LED work are a change of occupation. There is no separate level-0 record for this electrician. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction and CAD are a change from making signs. Konstrukteur*in (CAD) sits on this designer. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-schilder-und-lichtreklamehersteller",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Graphic design is a change from fabrication. Grafikdesigner*in (Ausbildung) sits on Mediengestalter*in Digital und Print, which is the sideways link. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-seiler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Ropework and rigging share the same sailing environment. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-raumausstatter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sewing, covers, and upholstery are neighboring textile work. Innenausstatter*in sits on this decorator. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-massschneider",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bespoke tailoring is neighboring textile work. Both are catalog level 0. Neither is a promotion. Änderungsschneider*in already advances to this tailor."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial textile production is neighboring making of cloth. Textilmaschinenführer*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Awnings and canvas are neighboring coverings. Sonnenschutztechniker*in sits on this mechanic. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-produktgestalter-textil",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A developer of technical textiles is not stored. Textildesigner*in sits on this designer and on Modedesigner*in. Technischer Produktdesigner*in is general CAD and is not this designer. The suggestion called this a promotion. Both are catalog level 0. Design is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Working on a ship is a change of occupation. The level-2 Schiffsmechaniker*in is a seaman: Matrose*in sits there, so that record is not this mechanic. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-segelfertiger",
    "toId": "de-ausbildung-sportfachmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A watersport salesperson is not stored. This sports specialist is the stored customer-advice occupation. Both are catalog level 0. Selling is a change of occupation."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-produktionsmechaniker-textil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial textile production is neighboring work with yarn and fiber. Textilmaschinenführer*in sits on this mechanic. Textilmechaniker*in is not stored. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-kunststoff-kautschuktechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Plastic fibers and ropes are neighboring material work. Verfahrensmechaniker*in für Kunststoff- und Kautschuktechnik is the former name of this technologist. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-bootsbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rope work in boat building is neighboring. Both are catalog level 0. Neither is a promotion. This boat builder is already sideways from Segelmacher*in."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-fachkraft-veranstaltungstechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Rigging and rope safety are a change of occupation. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Slinging and load securing are a change of occupation. This specialist already advances to Warehouse Manager*in. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Testing ropes and textiles is a change of occupation. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-seiler",
    "toId": "de-ausbildung-technischer-produktdesigner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Design of technical rope systems is a change of occupation. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-ausbildung-kaufmann-frau-dialogmarketing",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The three-year commercial apprenticeship is the longer form of the same dialog-marketing work. A two-year graduate can be credited toward it. Fachlagerist*in advances to Fachkraft für Lagerlogistik in the same way. Both records are catalog level 0. It is a usual step, not the only path."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-ausbildung-kaufmann-frau-marketingkommunikation",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Broader marketing is a different commercial apprenticeship. The suggestion called this a promotion. Both are catalog level 0. It is not a promotion. Kaufmann/frau für Dialogmarketing is already sideways from this marketing clerk."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-cleanup2026-customer-success-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer success is care without a phone queue. Kundenservice-Mitarbeiter*in sits on this apprenticeship. The general Kundenservicemitarbeiter*in is a different record and is not a second target. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Inside sales uses the same conversation and aims at a close. The suggestion called this sideways. Catalog level 3 is not a promotion. The three-year dialog-marketing clerk already changes into this inside-sales role."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Office communication is neighboring commercial work. Bürokaufmann/frau sits on this clerk. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Online customer dialogue is a change of occupation. Social-Media-Manager*in sits on this community manager. Social Media Manager*in is also a separate German record and is not a second target. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefachkraft-dialogmarketing",
    "toId": "de-ausbildung-personaldienstleistungskaufmann",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Candidate outreach uses the same conversation skill in staffing. Personalvermittler*in sits on this clerk. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-ausbildung-berufskraftfahrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Driving is the shared core. Both are catalog level 0. Neither is a promotion. This professional driver already advances to Fuhrpark-/Flottenmanager*in and to Fahrlehrer*in für Berufskraftfahrer*innen."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-ausbildung-fachkraft-kurier-express-post",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Delivery is neighboring. Kaufmann/frau für Kurier-, Express- und Postdienstleistungen is the commercial apprenticeship and is not a second target. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Goods and the warehouse are neighboring. Both are catalog level 0. Neither is a promotion. This specialist already advances to Warehouse Manager*in. Fachlagerist*in already advances to this specialist."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-ausbildung-fachlagerist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The two-year warehouse apprenticeship is the shorter neighbor. It already advances to Fachkraft für Lagerlogistik, which is the other warehouse link. Both are catalog level 0. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Planning routes is a change from driving. Tourenplaner*in is not stored. Disponent*in sits on this freight dispatcher. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fleet responsibility is a change of occupation. Berufskraftfahrer*in already advances to this manager. The suggestion called this a promotion. Catalog level 5 is not a promotion of this service driver."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-cleanup2026-aussendienstmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Customer contact on site is a change of occupation. The suggestion called this a promotion. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle technology is a change of occupation. Kfz-Mechatroniker*in sits on this mechanic. Both are catalog level 0."
  },
  {
    "fromId": "de-ausbildung-servicefahrer",
    "toId": "de-cleanup2026-fahrschullehrer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Teaching driving is a change of occupation. Fahrlehrer*in sits on this instructor. Berufskraftfahrer*in already advances to Fahrlehrer*in für Berufskraftfahrer*innen, which is a different record. Catalog level 2 is not a promotion."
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
  ];
}


const saddleryPestShippingSignSailRopeDialogDriverRoleLinks = memoize(
  function saddleryPestShippingSignSailRopeDialogDriverRoleLinks() {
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
        throw new Error(`Saddlery pest shipping sign sail rope dialog driver link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate saddlery pest shipping sign sail rope dialog driver link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedSaddleryPestShippingSignSailRopeDialogDriverRoleFilter() {
  return {
    $or: saddleryPestShippingSignSailRopeDialogDriverRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  saddleryPestShippingSignSailRopeDialogDriverRoleLinks,
  generatedSaddleryPestShippingSignSailRopeDialogDriverRoleFilter,
};
