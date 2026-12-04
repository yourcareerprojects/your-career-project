/**
 * Reviewed links for automotive production, cycling planning,
 * space systems, répétiteur work, resource management,
 * commodity trading, and corrosion protection.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Later posts are industrial mastery, mobility management, conducting,
 * circular-economy leadership, and portfolio management.
 * Ressourcenmanager*in no longer leads into Nachhaltigkeitsmanager*in.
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

const { aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks: earlierAircraftRoleLinks } = require('./aircraftMaintenanceFoodForestGeneticsGeothermalMetrologyPhysicianRoleLinks');

const { timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks: earlierTimberRoleLinks } = require('./timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks');

const { industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks: earlierIndustrialRoleLinks } = require('./industrialDataIotIndustryPowerPhysicsSubstationIntegrationForensicsRoleLinks');

const { aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks: earlierAiRoleLinks } = require('./aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks');

const { foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks: earlierFoodRoleLinks } = require('./foodMicroScienceAnimalLightingLogisticsChannelMediaRecyclingRoleLinks');

const { migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks: earlierMigrationRoleLinks } = require('./migrationCrisisSustainabilityPolicyNewsSurfaceRoleLinks');
const { officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks: earlierOfficerRoleLinks } = require('./officerSpecialForcesOpticsOsteopathPaleontologyPalliativeMakeupTrainerRoleLinks');
const { plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks: earlierPlantRoleLinks } = require('./plantPharmaPhotonicsPiercerPilatesPilotPolymerPreparationRoleLinks');


const LINKS = [
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "An industrial master is a later post in vehicle production. A vehicle-construction master is not stored. Industriemeister*in Metall and Fertigungsmeister*in sit on this supervisor. A shift leader is not stored."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle mechatronics is neighboring automotive production. Kfz-Mechatroniker*in sits on this technician and on the motor-vehicle mechatronics apprenticeship, a different record. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Running production machinery is neighboring automotive production. Anlagenführer*in sits on this operator. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive quality work is neighboring vehicle production. A quality inspector is not stored. Qualitätsingenieur*in Fahrzeugbau sits on this engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-cleanup2026-produktionsplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Production planning is neighboring automotive production. Fertigungsplaner*in and Arbeitsplaner*in sit on this planner. A work-preparation clerk is not stored. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Warehouse logistics is a change from automotive production. Logistikfachkraft Lager and Lagerfachkraft sit on this specialist. Lagerlogistiker*in also sits on the forklift operator, a different record. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Charging infrastructure is a change from automotive production. An e-mobility mechatronics technician is not stored. The electromobility engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a change from automotive production. Vertriebsingenieur*in sits on this representative. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "http://data.europa.eu/esco/occupation/98e58946-3227-4f6c-a5d1-5892fe76883d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "After-sales service is a change from automotive production. Instandhaltungstechniker*in Fahrzeugproduktion sits on this production mechanic. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Mobility management is a later post of cycling and transport planning. Nachhaltigkeitsmanager*in Mobilität sits on this manager. A head of transport planning is not stored."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-verkehrsplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Transport planning is neighboring cycling planning. Verkehrsplaner*in also sits on the transport engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Urban planning is neighboring cycling planning. The land planner is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Mobility advice is neighboring cycling planning. Verkehrsberater*in sits on this consultant. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-landschaftsarchitekt",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Landscape architecture is neighboring cycling planning. Landschaftsarchitekt*in also sits on the architect, a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from cycling planning. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Municipal climate management is a change from cycling planning. Klimaschutzmanager*in also sits on the climate protection officer, a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Highway engineering is a change from cycling planning. Traffic and highway engineer sits on this transport engineer. The civil engineer is excluded. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Smart-city advice is a change from cycling planning. Smart City Planer*in sits on the land planner, a different record. The geoinformatics specialist is a separate link in this review. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-geoinformatiker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geoinformatics is a change from cycling planning. The geographic-information specialist is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "de-cleanup2026-satellitentechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Satellite integration is neighboring space-systems engineering. A payload engineer is not stored. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "http://data.europa.eu/esco/occupation/24161923-e3e6-4096-b377-f1ee8a7ea31b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Satellite engineering is neighboring space-systems engineering. Satellitensystemingenieur*in sits on this engineer and on the space engineer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "de-cleanup2026-photonikingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Photonics is neighboring space-systems engineering. Optikingenieur*in also sits on this photonics engineer. The optics engineer is a separate link in this review. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Optical engineering is neighboring space-systems engineering. The photonics engineer is already sideways with this optics engineer. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering is a change from space-systems engineering. The robotics technician is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Software architecture is a change from space-systems engineering. ICT-Systemarchitekt*in sits on the chief ICT security officer, a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Earth observation is a change from space-systems engineering. Experte*in für Erdbeobachtung sits on this specialist. The environmental data analyst and the data scientist are different records. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Conducting is a later post of répétiteur work. Dirigent*in and Chefdirigent*in sit on this choir director. An opera Kapellmeister is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Piano performance is neighboring répétiteur work. Pianist sits on this musician. Piano accompanist sits on this répétiteur. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Singing and music teaching are neighboring répétiteur work. Gesangslehrer*in and Musiklehrer*in an der Sekundarschule sit on this instructor. A vocal coach is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "de-cleanup2026-dramaturg",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dramaturgy is a change from répétiteur work. Theaterdramaturg*in and Filmdramaturg*in sit on this dramaturg. A music director is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural management is a change from répétiteur work. The cultural-events manager is a separate link in this review. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Cultural events are a change from répétiteur work. The hospitality event manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9f12704c-5e6c-47b0-a866-3b92663e6a4b",
    "toId": "http://data.europa.eu/esco/occupation/5ccb2c34-e860-43a5-9869-342487518115",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A project office is a change from resource management. A portfolio-office lead is not stored. Portfoliomanager*in sits on the fund manager and the investment analyst, different records. Beauftragte*r für Projektmanagement sits on this office. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9f12704c-5e6c-47b0-a866-3b92663e6a4b",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial control is neighboring resource management. Unternehmenscontroller*in sits on the accounting manager, a different record. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9f12704c-5e6c-47b0-a866-3b92663e6a4b",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Human resources is a change from resource management. An HR business partner is not stored. Leitung Personalwesen sits on this resource manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading the circular economy is a later post in sustainability resource work. A recycling manager is not stored. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction sustainability is neighboring sustainability resource management. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tourism sustainability is neighboring sustainability resource management. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food sustainability is neighboring sustainability resource management. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-umweltmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental management is neighboring sustainability resource management. Leiter*in Umweltmanagement sits on this manager. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy management is neighboring sustainability resource management. Energiemanager*in also sits on the domestic energy assessor, a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sustainability policy is a change from resource management. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Purchasing is a change from resource management. A sustainable-procurement specialist is not stored. The supply-chain manager is a separate link in this review. Both are catalog level 4."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain management is a change from sustainability resource management. A sustainable-procurement specialist is not stored. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a change from resource management. Umweltgutachter*in sits on this consultant. The environmental engineer and the environmental geologist are different records. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-ressourcenmanager",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Climate management is a change from resource management. Klimaschutzmanager*in also sits on the climate protection officer, a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "de-cleanup2026-fondsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Portfolio management is a later post of commodity trading. Portfoliomanager*in sits on this fund manager. The investment analyst is a different record that also carries the title. A head of commodity trading is not stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial risk is neighboring commodity trading. Leitung Risikomanagement Finanzen sits on this manager. The corporate risk manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial analysis is neighboring commodity trading. A commodity analyst is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Purchasing is neighboring commodity trading. A commodity buyer is not stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Supply-chain management is a change from commodity trading. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Personal wealth advice is a change from commodity trading. Vermögensberater*in sits on this planner. The asset manager is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Auditing is a change from commodity trading. The compliance manager is a separate link in this review. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Compliance is a change from commodity trading. Leiter*in Compliance sits on this manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A metal industrial master is a later post of corrosion protection. A surface-technology master is not stored. Industriemeister*in Metall sits on this supervisor."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-ausbildung-oberflaechenbeschichter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surface coating is neighboring corrosion protection. Galvaniseur*in and Beschichtungstechniker*in sit on this coater. The electroplating operator is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal construction is neighboring corrosion protection. The ornamental metal worker is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Welding is neighboring corrosion protection. Luft- und Raumfahrtschweißer*in sits on this welder. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial mechanics is neighboring corrosion protection. This mechanic is already sideways with automotive production. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Surface engineering is a change from corrosion protection and needs further training. Korrosionsingenieur*in and Techniker*in für Oberflächentechnik sit on this engineer. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-ausbildung-anlagenmechaniker",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Plant mechanics is a change from corrosion protection. A maintenance technician is not stored. The boilermaker is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-cleanup2026-industriereiniger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Industrial cleaning is a change from corrosion protection. The facade cleaner is a separate link in this review. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-cleanup2026-glas-und-fassadenreiniger",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Facade cleaning is a change from corrosion protection. The building-exterior cleaner is excluded. Catalog level 1 is not a promotion."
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
    ...earlierAircraftRoleLinks(),
    ...earlierTimberRoleLinks(),
    ...earlierIndustrialRoleLinks(),
    ...earlierAiRoleLinks(),
    ...earlierFoodRoleLinks(),
    ...earlierMigrationRoleLinks(),
    ...earlierOfficerRoleLinks(),
    ...earlierPlantRoleLinks(),
  ];
}

const automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks = memoize(
  function automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks() {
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
        throw new Error(`Automotive production cycling space repetiteur resource commodity rust link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate automotive production cycling space repetiteur resource commodity rust link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAutomotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinksFilter() {
  return {
    $or: automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  automotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinks,
  generatedAutomotiveProductionCyclingSpaceRepetiteurResourceCommodityRustRoleLinksFilter,
};
