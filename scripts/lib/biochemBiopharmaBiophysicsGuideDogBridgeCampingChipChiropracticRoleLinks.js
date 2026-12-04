/**
 * Reviewed links for biochemical engineering, biopharmaceutical science,
 * biophysics, guide-dog instruction, bridge inspection, campsite management,
 * chip design, and chiropractic.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * No new later post. The suggested promotions sit on a role, are already stored, or are a different occupation.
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

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biotechnology is neighboring biochemical engineering. Bioprozessentwickler*in sits here. A bioprocess-development lead is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering is neighboring biochemical engineering. Prozessingenieur*in sits here. The manufacturing process engineer is a different record. A bioprocess technician is not stored. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biopharmaceutical science is neighboring biochemical engineering. The suggestion placed this in pharmaceuticals. The same pair was also suggested from the biopharmaceutical scientist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs is a change from biochemical engineering. Regulatory-Affairs-Manager*in is this specialist. The suggestion placed this in pharmaceuticals. The stored role is in healthcare. The compliance manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Food technology is a change from biochemical engineering. The food scientist and the packaging technologist are different records. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "toId": "http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pharmacology is neighboring biopharmaceutical science. Pharmakologe*in also sits on the analytical chemist, which is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "toId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Toxicology is neighboring biopharmaceutical science. Toxikologe*in also sits on the analytical chemist, which is not a second target. The stored role is in chemicals. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "toId": "de-cleanup2026-clinical-research-associate",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Clinical monitoring is neighboring biopharmaceutical science. Klinische*r Studienmonitor*in sits here. This associate already advances to the clinical research manager and the clinical trial manager. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Regulatory affairs is a change from biopharmaceutical science. Regulatory-Affairs-Manager*in is this specialist. The stored role is in healthcare. The biochemical engineer in this review also changes into this specialist. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Leading a research group is a change from biophysics research. The suggestion called this a promotion. The bioinformatician already changes into this research group leader. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "General physics is neighboring biophysics. Biophysiker*in and Medizinphysiker*in also sit on this physicist. The medical-physicist records are different. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/047108c3-f987-40a4-bef0-f2b3407ec16a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Medical physics is neighboring biophysics. This is the healthcare medical physics expert. The natural-sciences medical physicist is a different record and already changes into the general physicist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biomedical engineering is neighboring biophysics. Biomedizinische*r Ingenieur*in sits here. The clinical engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bioinformatics is neighboring biophysics. Datenwissenschaftler*in sits here and is not the software data scientist. The biotechnologist is already sideways from this bioinformatician. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "de-cleanup2026-biotechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biotechnology is neighboring biophysics. The suggestion placed this in natural sciences. Biophysik-Biotechnologe*in sits on this biophysicist. The biochemical engineer in this review is also sideways from this biotechnologist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Data science is a change from biophysics. This is the software data scientist. The bioinformatician is already sideways from this data scientist. The industrial data scientist is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da",
    "toId": "http://data.europa.eu/esco/occupation/7daa8fed-9a78-4fe2-afc2-153fc423040b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal behaviour work is neighboring guide-dog instruction. A behaviour therapist is not stored separately. This is the animal behaviourist. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal care is neighboring guide-dog instruction. This is the animal-care apprenticeship. The zookeeper and the other animal-care records are excluded. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da",
    "toId": "de-cleanup2026-heilpaedagoge",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Curative education is a change from guide-dog instruction. The social pedagogue is already sideways from this curative pedagogue. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/65a9366c-d4d3-484d-a577-c63d335987da",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Social pedagogy is a change from guide-dog instruction. The school social worker also carries a school-social-pedagogue title and is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Structural inspection is neighboring bridge inspection. Brückenprüfer*in sits on this structural inspector. Bauwerksinspektor*in sits on this bridge inspector. The building inspector is already sideways from both. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Civil engineering is neighboring bridge inspection. The suggestion placed this in construction. The structural inspector is already sideways from this civil engineer. Bauingenieur*in also sits on the calculation engineer and is not a second target. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction supervision is neighboring bridge inspection. A construction supervisor is not stored separately. Construction supervisor sits on this site manager. The bridge-construction supervisor is excluded. The structural inspector already changes occupation into this site manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "de-ausbildung-vermessungstechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surveying is neighboring bridge inspection. This is the surveying apprenticeship. The land surveyor is excluded. The structural inspector is already sideways from this apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Occupational safety is a change from bridge inspection. The structural inspector already changes into this safety specialist. The safety engineer is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Facilities management is a change from bridge inspection. This is the real-estate facility manager. The cleaning-domain facilities manager is the same occupation and is not a second target. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6aef7360-8c4a-4e1a-a402-b1e207101dc8",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Event management is neighboring campsite management. The ESCO event manager is a different record. The tourism manager already changes occupation from this event manager. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6aef7360-8c4a-4e1a-a402-b1e207101dc8",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tourism management is neighboring campsite management. A tourism director is not stored. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6aef7360-8c4a-4e1a-a402-b1e207101dc8",
    "toId": "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Restaurant management is a change from campsite management. Restaurantleiter*in für Speisen und Getränke and Leitung Gastronomie sit here. The suggestion placed this in gastronomy. The stored role is in hospitality. The restaurant host is excluded. Both are catalog level 5."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Embedded software is neighboring chip design. Entwickler*in für eingebettete Software sits here. The embedded electrical engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Microelectronics is neighboring chip design. Chipentwicklungsingenieur*in and Halbleiterentwicklungsingenieur*in sit here. The general electrical engineer is a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a change from chip design. A semiconductor product manager is not stored separately. This is the product manager. The IT product manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Physiotherapy is neighboring chiropractic. Osteopath*in sits on this physiotherapist and is already sideways from this chiropractor. Sportphysiotherapeut*in sits here and is not a second target. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7",
    "toId": "http://data.europa.eu/esco/occupation/2dcb5dad-1902-4051-9023-d725485479a7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Acupuncture is neighboring chiropractic. The physiotherapist is already sideways from this acupuncturist. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Ergonomics is a change from chiropractic. An ergonomics consultant is not stored separately. This is the ergonomist. The physiotherapist is already sideways from this ergonomist. Both are catalog level 3."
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
  ];
}

const biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks = memoize(
  function biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks() {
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
        throw new Error(`biochem biopharma biophysics guide dog bridge camping chip chiropractic link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate biochem biopharma biophysics guide dog bridge camping chip chiropractic link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedBiochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinksFilter() {
  return {
    $or: biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  biochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinks,
  generatedBiochemBiopharmaBiophysicsGuideDogBridgeCampingChipChiropracticRoleLinksFilter,
};
