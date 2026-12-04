/**
 * Reviewed links for aircraft design, aircraft maintenance, food technology,
 * forestry, genetics, geothermal engineering, weights and measures, gynecology,
 * and otolaryngology.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * One later post is research-group leadership.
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


const { ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks: earlierNdtRoleLinks } = require('./ndtRestorationRentalWindowFinanceFisheryVegetableFacadeRoleLinks');
const { housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks: earlierHousekeepingRoleLinks } = require('./housekeepingImkerElectricalCoderTelecomGridPlannerRoleLinks');
const { recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks: earlierRecyclingRoleLinks } = require('./recyclingLifeguardCattleShepherdSwimSprinklerClothingPartsRoleLinks');
const { insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks: earlierInsuranceRoleLinks } = require('./insurancePointsBrickBioinformaticsBiomedicalSurgeonRoleLinks');
const { dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks: earlierDermatologyRoleLinks } = require('./dermatologyGeophysicsMedicineArtOceanPhilosophyRoleLinks');
const { veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks: earlierVeterinaryRoleLinks } = require('./veterinaryEconomistDentistAnimationFilmBrandBrokerProcurementRoleLinks');
const { employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks: earlierEmployerBrandingRoleLinks } = require('./employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks');
const { fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks: earlierFundraisingRoleLinks } = require('./fundraisingTeacherHealthItConciergeMortgageInfluencerInvestmentAiProductRoleLinks');
const { climateTrialProofreaderCostCultureFoodRoleLinks: earlierClimateRoleLinks } = require('./climateTrialProofreaderCostCultureFoodRoleLinks');

const { maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks: earlierMaRoleLinks } = require('./maMassageMediaMobilityNightAuditPatientHorseCareRoleLinks');

const { maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks: earlierMaintenanceRoleLinks } = require('./maintenancePricingProducerExaminerTeacherRecyclingEditorialLabourRoleLinks');

const { travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks: earlierTravelRoleLinks } = require('./travelRiskSdrWeldingPhotovoltaicContentSocialDanceRoleLinks');
const { aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks: earlierAftersalesRoleLinks } = require('./aftersalesFiberTourismUnderwriterCompensationPricingVfxWellnessRoleLinks');
const { copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks: earlierCopywriterRoleLinks } = require('./copywriterCentralBankAnimationAviationBuilderClothingWaterFarmRoleLinks');
const { bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks: earlierBimRoleLinks } = require('./bimChoreographerClinicalCommercialRooferDestinationDrugstoreRoleLinks');
const { enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks: earlierEnterpriseRoleLinks } = require('./enterpriseEnergyVehicleFashionFireFisherAirportFlightRoleLinks');
const { fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks: earlierFleetRoleLinks } = require('./fleetScaffoldGlazierGreenkeeperHousekeepingTimberRealEstateRoleLinks');
const { itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks: earlierItQualityRoleLinks } = require('./itQualityCabinFoodAftersalesProcurementLegalTourismFuneralRoleLinks');
const { prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks: earlierPrisonRoleLinks } = require('./prisonClinicalInformaticsCultureLabHousingEmploymentEquinePostRoleLinks');
const { plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks: earlierPlumbingRoleLinks } = require('./plumbingDemolitionCommunityFurnitureMobilityMuseumNetworkPoliceRoleLinks');
const { mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks: earlierMediaRoleLinks } = require('./mediaMiningWindSolarAuditRetailTravelRevenueRoleLinks');
const { shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks: earlierShipRoleLinks } = require('./shipChimneyArchitectPlasterTalentEquipmentDirectorTextileRoleLinks');
const { joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks: earlierJoineryRoleLinks } = require('./joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks');
const { agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks: earlierAgrarRoleLinks } = require('./agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks');
const { treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks: earlierTreasuryRoleLinks } = require('./treasuryBatteryQuantitySurveyorInspectionPatternCalculationSculptorPictureRoleLinks');
const { biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks: earlierBiochemRoleLinks } = require('./biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks');

const { choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks: earlierChoirRoleLinks } = require('./choirClinicalDataQualityWarehouseHeritagePrototyperTwinPrintmakerRoleLinks');

const { railEnergyYouthReprocessingEticsFacilityRoleLinks: earlierRailRoleLinks } = require('./railEnergyYouthReprocessingEticsFacilityRoleLinks');

const { factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks: earlierFactRoleLinks } = require('./factCheckerFashionFacadeRemoteSensingLandAirportFlightRoleLinks');

const LINKS = [
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flight testing is neighboring aircraft design. The aerospace engineer is already sideways. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "de-cleanup2026-avionikingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Avionics is neighboring aircraft design. Avioniksystemingenieur*in sits on this avionics engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "de-cleanup2026-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Spacecraft engineering is neighboring aircraft design. Ingenieur*in für Raumfahrtsysteme sits on this space engineer. The aerospace engineer is already sideways from both. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "de-cleanup2026-fahrzeugentwickler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Vehicle development is a change from aircraft design. Lightweight structures carry over. A vehicle-development engineer is this developer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "de-cleanup2026-schiffbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Shipbuilding engineering is a change from aircraft design. The naval architect and the shipbuilder are different records. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-ausbildung-fluggeraetmechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hands-on aircraft maintenance is neighboring maintenance engineering. This is the aircraft-mechanic apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-ausbildung-fluggeraetelektroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft electronics is neighboring maintenance engineering. Avioniker*in sits on this apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality systems are neighboring aircraft maintenance. An aviation quality manager is not stored. This is the general quality manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-cleanup2026-flugzeugbauingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft design is neighboring maintenance engineering. Both already sit sideways from the aerospace engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial maintenance leadership is a change from aircraft maintenance. An aviation maintenance manager is not stored. Leiter*in Instandhaltung sits on this manager. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "http://data.europa.eu/esco/occupation/219e7fdd-5889-4517-9e86-620a12d535aa",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Rail maintenance is a change from aircraft maintenance. A rail maintenance engineer is not stored. This is the rail maintenance technician. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a change from food-technology development. A food product manager is not stored. This is the general product manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-lebensmittelchemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food chemistry is neighboring food-technology development. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food quality management is neighboring food-technology development. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial process engineering is neighboring food-technology development. Lebensmittelverfahrenstechnolog*in sits on the food technologist, already sideways. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Clinical nutrition is a change from food-technology development. A consumer nutrition adviser is not stored. The weight-loss consultant that carries Ernährungsberater*in is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Biotechnology is a change from food-technology development. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-startup-gruender",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Founding a company is a change from food-technology development. A food-startup founder is not stored. This is the general startup founder. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-foerster",
    "toId": "de-ausbildung-forstwirt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Practical forest work is neighboring forest management. The English title of this apprenticeship is also Forester. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-foerster",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental education is a change from forest management. Umweltpädagoge*in sits on this officer. A forest educator is not stored separately. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-foerster",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Timber trading is a change from forest management. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-foerster",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental assessment is a change from forest management. Umweltgutachter*in sits on this consultant. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a later post of genetics research. A genetics professor is not stored. Subject lecturers that carry professor titles are excluded."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "toId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bioinformatics is neighboring genetics. The biotechnologist is already sideways from this bioinformatician. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Applied biotechnology is neighboring genetics. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "toId": "http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Patent work is a change from genetics. A biotechnology patent examiner is not stored. This is the patent attorney. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "de-cleanup2026-geologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geology is neighboring geothermal engineering. The environmental geologist is a different record. The geophysicist already changes into this engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Power-plant engineering is neighboring geothermal engineering. Ingenieur*in für Kraftwerke sits on this generation engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Building-energy advice is a change from geothermal engineering. Energieberater*in für Gebäude sits on this consultant. The adviser for companies and municipalities is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental assessment is a change from geothermal engineering. Umweltgutachter*in sits on this consultant. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Water-resources planning is a change from geothermal engineering. The water-resources engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food inspection is neighboring weights-and-measures inspection. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Customs control is neighboring weights-and-measures inspection. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial quality engineering is a change from statutory inspection. A general industrial inspector is not stored. This is the quality engineer. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing against quality standards is a change from statutory inspection. A standards auditor is not stored separately. This is the general quality manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Consumer advice is a change from statutory inspection. The consumer-protection officer is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-gynaekologe",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-health policy is a change from gynecology. A public-health specialist is this policy officer. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hno-arzt",
    "toId": "http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General practice is neighboring otolaryngology. The gynecologist is already sideways from this general practitioner. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-hno-arzt",
    "toId": "http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Oral and maxillofacial work is neighboring otolaryngology. A maxillofacial surgeon is not stored. Oral and maxillofacial specialist sits on this dentist. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-hno-arzt",
    "toId": "http://data.europa.eu/esco/occupation/c4d6d07a-ae90-40ce-bc5a-c952805a9bf3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hearing assessment is neighboring otolaryngology. Paediatric audiologist sits on this audiologist. A phoniatrician is not stored. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-hno-arzt",
    "toId": "de-cleanup2026-medizinproduktberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Advising on medical devices is a change from otolaryngology. Medical Device Adviser is this adviser. Both are catalog level 3."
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
    ...earlierNdtRoleLinks(),
    ...earlierHousekeepingRoleLinks(),
    ...earlierRecyclingRoleLinks(),
    ...earlierInsuranceRoleLinks(),
    ...earlierDermatologyRoleLinks(),
    ...earlierVeterinaryRoleLinks(),
    ...earlierEmployerBrandingRoleLinks(),
    ...earlierFundraisingRoleLinks(),
    ...earlierClimateRoleLinks(),
    ...earlierMaRoleLinks(),
    ...earlierMaintenanceRoleLinks(),
    ...earlierTravelRoleLinks(),
    ...earlierAftersalesRoleLinks(),
    ...earlierCopywriterRoleLinks(),
    ...earlierBimRoleLinks(),
    ...earlierEnterpriseRoleLinks(),
    ...earlierFleetRoleLinks(),
    ...earlierItQualityRoleLinks(),
    ...earlierPrisonRoleLinks(),
    ...earlierPlumbingRoleLinks(),
    ...earlierMediaRoleLinks(),
    ...earlierShipRoleLinks(),
    ...earlierJoineryRoleLinks(),
    ...earlierAgrarRoleLinks(),
    ...earlierTreasuryRoleLinks(),
    ...earlierBiochemRoleLinks(),
    ...earlierChoirRoleLinks(),
    ...earlierRailRoleLinks(),
    ...earlierFactRoleLinks(),
  ];
}

const aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks = memoize(
  function aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks() {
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
        throw new Error(`Aircraft maintenance food forest genetics geothermal metrology physician link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate aircraft maintenance food forest genetics geothermal metrology physician link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinksFilter() {
  return {
    $or: aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks,
  generatedAircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinksFilter,
};
