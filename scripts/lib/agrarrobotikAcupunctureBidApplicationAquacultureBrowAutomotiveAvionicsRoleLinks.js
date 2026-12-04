/**
 * Reviewed links for agricultural robotics, acupuncture, bid management,
 * application engineering, aquaculture, brow styling, automotive design,
 * and avionics.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Salon leadership is the later post of brow styling.
 * The acupuncture to psychotherapy step was removed on review.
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

const LINKS = [
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "de-ausbildung-land-und-baumaschinenmechatroniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural machinery mechatronics is neighboring agricultural robotics. Landtechnikmechatroniker*in is this apprenticeship. The construction-machinery mechatronician also carries the title and is not a second target. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural engineering is neighboring agricultural robotics. Agrartechnik-Ingenieur*in is this agricultural engineer. The crop-production engineer carries a plant-production title and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General robotics engineering is neighboring agricultural robotics. Agrarrobotik-Ingenieur*in sits on this specialist. The stored robotics engineer is in manufacturing. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "de-cleanup2026-robotiktechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Robotics service is neighboring agricultural robotics. Servicetechniker*in für Robotik sits here. The automotive and logistics robotics technicians are different records. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a change from building agricultural robots. Produktmanager*in Agrartechnik is not stored. This is the economy product manager. IT, insurance, travel, and AI product managers are different records. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental engineering is a change from agricultural robotics. This is the environmental engineer. Mining, airport, and policy records that carry the title are excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "de-cleanup2026-agrardatenanalyst",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Farm data analysis is a change from building agricultural robots. Datenanalyst*in im Agrarsektor sits here. The general data analyst is already sideways from this agricultural analyst. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2dcb5dad-1902-4051-9023-d725485479a7",
    "toId": "http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Osteopathy is neighboring acupuncture. This is the osteopath. Osteopath*in also sits on the physiotherapist, which is the other sideways link. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2dcb5dad-1902-4051-9023-d725485479a7",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Physiotherapy is neighboring acupuncture. The advanced physiotherapist is excluded. Osteopath*in and Ergotherapeut*in also sit here and are not second targets. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Key-account work is neighboring bid management. The suggestion called this a promotion. Key Account Manager*in also sits on the sales account manager, already sideways from this key-account manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sales leadership is neighboring bid management. Vertriebsleiter*in sits here. The suggestion called this a promotion. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Inside sales is neighboring bid work. Vertriebsinnendienstmitarbeiter*in sits here. Inside sales manager sits on the sales manager, which is the sales-leadership link. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Contract management is neighboring bid work. The tourism contract negotiator is excluded. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Financial control is a change from bid management. The accounting manager also carries Finanzcontroller*in and is not a second target. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Business analysis is a change from bid management. The business-economics researcher also carries business analyst and is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "toId": "de-cleanup2026-product-owner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product ownership is a change from application engineering. The suggestion called this a promotion. Product Owner für KI-Anwendungen sits on the AI product manager and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT project leadership is a change from application engineering. IT-Projektleiter*in sits here. The software developer, already sideways, advances to this project manager. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Technical writing is a change from application engineering. Technische*r Redakteur*in sits here. The writer also carries technical writer and is not a second target. The suggestion placed this in media. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "IT consulting is a change from application engineering. IT-Trainer*in is excluded. The software architect already changes occupation into this consultant. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food quality management is a change from aquaculture biology. The suggestion called this a promotion. Aufsicht* für Aquakulturqualität sits on this biologist and is not this food role. The general quality manager is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787",
    "toId": "de-cleanup2026-umweltberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Environmental advice is a change from aquaculture biology. Umweltberater*in also sits on the environmental engineer and the environmental geologist, which are not second targets. Berater*in für Aquakulturbiologie sits on this biologist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food technology is a change from aquaculture biology. Lebensmitteltechnologe*in also sits on the packaging technologist, which is not a second target. The food scientist is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a beauty salon is a usual later step from salon treatments. A studio owner is not stored separately. The hair stylist, the barber, and the podiatrist already advance here. It is one of several."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "de-cleanup2026-wimpernstylist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Lash styling is neighboring brow work. The cosmetician already moves sideways to both. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "de-cleanup2026-permanent-make-up-artist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Permanent makeup is neighboring brow work. The cosmetician already moves sideways to both. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Makeup is neighboring brow work. Visagist*in also sits on the makeup apprenticeship, which is the media link. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "http://data.europa.eu/esco/occupation/bced9b86-d4e7-42f8-bb47-acb2001b9bd0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Nail design is neighboring brow work. The cosmetician already moves sideways to both. Both are catalog level 2."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "de-ausbildung-friseur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hairdressing is neighboring salon work. The ESCO hairdresser is excluded. The hair stylist also carries Friseur*in and is not a second target. This apprenticeship already advances to the hair stylist. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "de-ausbildung-maskenbildner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Film and stage makeup is a change from brow styling. The ESCO mask maker is excluded. Visagist*in sits on this apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-augenbrauenstylist",
    "toId": "de-cleanup2026-social-media-content-creator",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social content is a change from brow styling. A beauty content creator is not stored. The influencer marketing manager is a different record. The suggestion placed this in media. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a change from automotive design. Design director sits here. The artistic director is excluded. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "de-cleanup2026-produktdesigner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product design is neighboring automotive design. Fachkraft für Produktdesign sits on the industrial designer, already sideways. The furniture product designer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "http://data.europa.eu/esco/occupation/bab5fa79-7f96-4e21-87b6-1eba560b8d9a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "3D modelling is neighboring automotive design. A 3D visualizer is not stored separately. 3D-Automobildesigner*in sits on this designer. The architectural visualizer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "de-ausbildung-technischer-modellbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Technical model making is neighboring automotive design. Automotive model maker sits on this designer. The architectural model maker is a different record. The general model maker is excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interface design is a change from automotive design. The product designer is already sideways from this interface designer. The web designer also carries UX designer and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "de-cleanup2026-digital-games-designer",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Game design is a change from automotive design. Game Designer*in sits here. The games developer also carries Digital Games Designer*in and is not a second target. The suggestion placed this in media. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Interior architecture is a change from automotive design. The product designer already changes occupation into this interior architect. The furniture designer carries an interior-designer label and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Electrical engineering is neighboring avionics. The power, automation, telecommunications, microelectronics, and embedded electrical engineers are different records. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Embedded software is neighboring avionics. Embedded-Softwareentwickler*in sits here. The embedded electrical engineer is a different record. The suggestion placed this in software. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flight testing is neighboring avionics. A verification engineer is not stored separately. The manufacturing test engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "de-cleanup2026-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Space engineering is neighboring avionics. The aerospace engineer is already sideways. The space systems engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Driver assistance is a change from avionics. An automotive electronics engineer is not stored. Ingenieur*in für ADAS-Tests und -Validierung sits here. The automotive electrician is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering is a change from avionics. The agricultural robotics specialist is a different record and is sideways from this robotics engineer. Both are catalog level 3."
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
  ];
}


const agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks = memoize(
  function agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks() {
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
        throw new Error(`agrarrobotik acupuncture bid application aquaculture brow automotive avionics link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate agrarrobotik acupuncture bid application aquaculture brow automotive avionics link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAgrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinksFilter() {
  return {
    $or: agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  agrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinks,
  generatedAgrarrobotikAcupunctureBidApplicationAquacultureBrowAutomotiveAvionicsRoleLinksFilter,
};
