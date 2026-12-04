/**
 * Reviewed links for non-destructive testing, vehicle restoration, vehicle rental,
 * window making, financial-market operations, fishery technology, vegetable growing,
 * and facade cleaning.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Techniker*in für zerstörungsfreie Prüfung sits on the testing specialist.
 * Operationsleiter*in sits on the market-operations specialist.
 * Leitung der Fahrzeugvermietung sits on the rental agent.
 * Gemüsegärtner*in sits on the vegetable grower.
 * Höhenreiniger*in sits on the facade cleaner.
 * Fischereitechniker*in maintains machinery on fishing vessels.
 * Autoleasingberater*in is already sideways with the rental agent.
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
const { stageChocolateDataArtistRailReceptionDemolitionRoleLinks: earlierStageRoleLinks } = require('./stageChocolateDataArtistRailReceptionDemolitionRoleLinks');


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality engineering is a change from non-destructive testing. The automotive quality engineer is a different record. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "toId": "de-ausbildung-werkstoffpruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Materials testing is neighboring non-destructive testing. This apprenticeship is hired into this specialist. The construction materials tester is a different record. The catalog ranks the tester lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial mechanics is a change from non-destructive testing. Betriebsmechaniker*in sits on this mechanic. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82d75f3b-644a-4582-ad6b-a2a1833e44cb",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Aircraft maintenance is a change from non-destructive testing. An aircraft inspector is not stored. Luftfahrzeugmechaniker*in sits on this mechanic. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle assessment is a change from restoration. Kfz-Gutachter*in sits on this expert. The suggestion called this a promotion. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-ausbildung-karosserie-fahrzeugbaumechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bodywork is neighboring vehicle restoration. Karosseriebauer*in sits on this mechanic. This apprenticeship is hired into restoration. The excluded body builder is unused. The catalog ranks the mechanic lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-ausbildung-fahrzeuglackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle painting is neighboring restoration work. Autolackierer*in sits on this painter. The transport painter is excluded. The catalog ranks the painter lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle mechatronics is neighboring workshop work. Kfz-Mechatroniker*in sits on this apprenticeship. The same title also sits on Fahrzeugtechniker*in, which is a different record. The catalog ranks the mechatronic lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Metal construction is a change from vehicle restoration. Stahlbauer*in sits on this metalworker. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/158965f1-bd83-441c-bca8-1975b74dedc5",
    "toId": "de-ausbildung-technischer-modellbauer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical model making is a change from vehicle restoration. Modellbauer*in (technisch) sits on this apprenticeship. The model-maker record is excluded. Architekturmodellbauer*in is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a fleet is a change from the rental counter. Flottenmanager*in and Fuhrparkleiter*in sit here. Leasing advice already changes into this manager. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "toId": "de-ausbildung-automobilkaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle sales administration is neighboring rental work. Automobilverkäufer*in is not stored. Kfz-Kaufmann/frau sits on this clerk. This apprenticeship is hired into vehicle rental. Leasing advice is already sideways with this clerk. The catalog ranks the clerk lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "toId": "de-ausbildung-kaufmann-frau-tourismus-freizeit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tourism sales is a change from vehicle rental. Reisekaufmann/frau sits on this clerk. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "toId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Office administration is a change from the rental counter. Bürokaufmann/frau sits on this clerk. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3cc87d40-f402-4f57-9353-4b36a031cfc5",
    "toId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Freight forwarding is a change from vehicle rental. Speditionskaufmann/frau sits on this clerk. Speditionsleiter*in is a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-cleanup2026-holztechniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Wood technology is a change from installing windows. Techniker*in für Holztechnik sits on this technician. Holztechniker*in also sits on Holzmechaniker*in, which is the change-of-occupation link. The wood engineer is a different record. The suggestion called this a promotion. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-tischler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Joinery is neighboring window work. Schreiner*in sits on this joiner. This apprenticeship is hired into window making. The occupation record is excluded. The catalog ranks the joiner lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-glaser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Glazing is neighboring window work. Fenstermonteur*in (Glas) sits on this glazier. The glass-installer record is excluded. Glasermeister*in is a different record. The catalog ranks the glazier lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-rollladen-und-sonnenschutzmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shutters and sun shading are neighboring opening trades. Rollladenbauer*in sits on this mechatronic. The catalog ranks the mechatronic lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-trockenbaumonteur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drywall is a change from window installation. Trockenbauer*in sits on this fitter. Innenausbauer*in is a different record. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-holzmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial wood processing is a change from installing windows. Holztechniker*in also sits on this mechanic as a label. The wood technician is the separate link. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-ausbildung-bauzeichner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Construction drawing is a change from installing windows. Bauzeichner*in sits on this drafter. Technische*r Zeichner*in Bau sits here. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/353a22a7-1c55-410c-a7a7-c531692b5e50",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Energy advice for buildings is a change from installing windows. Energieberater*in für Gebäude sits on this consultant. The residential sales consultant is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a change from market operations. Compliance-Beauftragte*r sits on this manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A financial-services process manager is not stored. This is the general process manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "de-ausbildung-bankkaufmann",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bank operations are neighboring financial work. The occupation record is excluded. This is the apprenticeship. The catalog ranks the clerk lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "de-ausbildung-investmentfondskaufmann-frau",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fund administration is neighboring market operations. Fondsassistent*in sits on the excluded investment clerk. This apprenticeship is hired into market operations. It already advances to Fondsmanager*in. The catalog ranks the clerk lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial control is a change from market operations. A general controller is not stored separately. This is the finance controller. The suggestion called this sideways. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Business analysis is a change from market operations. The suggestion called this sideways. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "http://data.europa.eu/esco/occupation/38d9c76b-1a7b-4d65-879b-733ae7e9364e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Client advice is a change from market operations. Finanzberater*in also sits on Finanzplaner*in, which is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data analysis is a change from market operations. Business data analyst sits on this analyst. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35fbb8cd-c044-49a1-850c-010481c99b4a",
    "toId": "de-ausbildung-steuerfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tax assistance is a change from market operations. The occupation record is excluded. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "toId": "de-ausbildung-fischwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fish farming is neighboring fishery work. This apprenticeship is hired into this technician. The stored role maintains fishing-vessel machinery. The catalog ranks the fish farmer lower. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "toId": "de-ausbildung-landwirt",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Arable farming is a change from fishery technology. This apprenticeship is hired into vegetable growing, so that grower is a different link. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "toId": "de-ausbildung-binnenschiffer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Inland navigation is a change from maintaining fishing vessels. Matrose*in sits on Schiffsmechaniker*in, which is a different record. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "toId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental technology is a change from fishery technology. A freshwater ecologist is not stored. Techniker*in für Schadstoffkontrolle sits on this technician. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/340b04fd-6312-47e5-80ff-28222a343864",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food-process work is a change from fishery technology. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is not a second target. This is the stored food technologist. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-gemuesebauer",
    "toId": "de-ausbildung-landwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Arable farming is neighboring food growing. This apprenticeship is hired into vegetable growing. Bauernhofleiter*in sits on this farmer. The catalog ranks the farmer lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-gemuesebauer",
    "toId": "de-cleanup2026-obstbaugaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fruit growing is neighboring horticulture. Obstbauer*in sits on this gardener. Both are catalog level 3. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-gemuesebauer",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Ornamental growing is neighboring horticulture. Gärtner*in im Zierpflanzenbau sits on this gardener. The catalog ranks this gardener higher. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-gemuesebauer",
    "toId": "de-ausbildung-gaertner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Landscape construction is a change from vegetable growing. Landschaftsgärtner*in sits on this gardener. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-gemuesebauer",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food-process work is a change from growing vegetables. Lebensmitteltechniker*in sits on Fachkraft für Lebensmitteltechnik, which is not a second target. This is the stored food technologist. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-cleanup2026-objektleiter-gebaeudereinigung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a cleaning site is a later post from facade cleaning. Bereichsleiter*in Gebäudereinigung sits here. Building cleaning already advances here. Catalog level 4 carries the site."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Facility management is a change from facade cleaning. The cleaning-domain facility manager is a different record. Caretaking already advances to this manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-ausbildung-gebaeudereiniger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building cleaning is neighboring facade cleaning. This apprenticeship is hired into facade cleaning. The cleaning occupation record is excluded. The catalog ranks the cleaner lower. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-ausbildung-glaser",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing glass is a change from cleaning facades. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "http://data.europa.eu/esco/occupation/1822bfc2-e735-449f-ba00-ca71eb5c062b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building caretaking is a change from facade cleaning. Gebäudetechniker*in sits on this caretaker. This caretaker is already sideways with building cleaning. The suggestion called this sideways."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-ausbildung-fassadenmonteur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Installing facades is a change from cleaning them. Fassadenbauer*in sits on this fitter. The suggestion called this sideways. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Painting and coating are a change from facade cleaning. Anstreicher*in sits on this painter. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-glas-und-fassadenreiniger",
    "toId": "de-ausbildung-schaedlingsbekaempfer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Pest control is a change from facade cleaning. The occupation record is excluded. This is the apprenticeship. Catalog level 0 is not a promotion."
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
    ...earlierStageRoleLinks(),
  ];
}



const ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks = memoize(
  function ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks() {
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
        throw new Error(`Ndt restoration rental window finance fishery vegetable facade link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate ndt restoration rental window finance fishery vegetable facade link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedNdtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleFilter() {
  return {
    $or: ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks,
  generatedNdtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleFilter,
};
