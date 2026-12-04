/**
 * Reviewed links for employer branding, executive support, security hardware,
 * housing, market analysis, financial planning, flight safety, and grants.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * The market analyst advances to the fund manager. Portfoliomanager*in sits there.
 * Eight later posts were already stored and are not repeated.
 * Fachkraft für Wohnungswesen is the housing-policy role.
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


const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Human-resources management is a change from employer branding. HR-Direktor*in and Personalreferent*in sit here. A Personalleiter*in is not stored separately. Both are catalog level 4. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Product and company branding is neighboring employer branding, aimed outward. Senior Brandmanager*in sits here. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Content and channels are neighboring employer branding. A content-marketing manager is not stored separately. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Social channels are neighboring employer branding. Kommunikationsmanager*in also carries this title and is the communications link. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/a6e8a6bf-9209-4d19-a131-a8b6431e0f75",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "In-house recruiting is neighboring employer branding. Talent Acquisition Recruiter*in sits here. Recruitingberater*in is the consulting link. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Corporate communications is neighboring employer branding. Manager*in für Unternehmenskommunikation and Manager*in für Öffentlichkeitsarbeit sit here. This employer-branding role also carries the corporate-communications title. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Candidate search as a consultancy is a change from employer branding. Headhunter*in sits here. A Personalberater*in is not stored separately. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Career guidance for another audience is a change from employer branding. Karrierecoach*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "de-cleanup2026-change-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Culture and organisational change are a change from employer branding. Organisationsentwickler*in sits here. Business Analyst*in also carries that title and is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Owning delivery is a change from supporting an executive. Projektmanager*in and Projektkoordinator*in sit here. IT Projektmanager*in is a different record. The office-manager advancement is already stored. The suggestion called this a promotion. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "de-cleanup2026-eventmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Event planning and logistics are neighboring office organisation. Veranstaltungsmanager*in is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sales support is neighboring office work. The sales-operations assistant sits here. Innendienstmitarbeiter*in Vertrieb is a different record. Catalog level 1 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Process analysis is a change from executive support. Managementberater*in and Organisationsentwickler*in sit here. Change Manager*in is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "de-ausbildung-verwaltungsfachangestellter",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Public-administration office work is a change from executive support. This is the administrative apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The fire-safety appointment is a change from installing locks and access systems. Brandschutzingenieur*in is the engineering record. Both are catalog level 3. The suggestion called this a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building-systems electronics is neighboring installation work. Elektroniker*in für Energie- und Gebäudetechnik also carries this title and is a different record. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-ausbildung-metallbauer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal construction is neighboring craft work. Schlosser*in is excluded. Metallbauer*in für Ziermetall is excluded. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Occupational safety is neighboring safety work in another setting. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Personnel security is neighboring technical security. Servicekraft für Schutz und Sicherheit is a different record. This is the apprenticeship. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running a building is a change from installing security hardware. Technische*r Gebäudemanager*in sits here. The facility manager in cleaning and facility services is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Information-systems electronics is a change from lock and access hardware. The former title Elektroniker*in für Informations- und Telekommunikationstechnik is this apprenticeship. Telekommunikationstechniker*in and IT-System-Elektroniker*in are different records. Catalog level 0 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Commercial portfolio management is a change from public housing policy. A Hausverwaltungsleiter*in and a Bestandsmanager*in for property are not stored. Immobilienverwalter*in is the private-administration link. Both are catalog level 4. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "de-cleanup2026-immobilienentwickler",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Property development is a change from public housing policy. Projektentwickler*in Immobilien sits here. Projektmanager*in Immobilien also carries that title and is a different record. Catalog level 3 is not a promotion. The suggestion called this a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "de-cleanup2026-immobilienverwalter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Private property administration is neighboring public housing work. Hausverwalter*in sits here. Immobilienmanager*in also carries this title and is the portfolio link. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Brokering property is a change from housing policy. Catalog level 2 is not a promotion. The suggestion called this sideways."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Property valuation is neighboring housing knowledge. Immobiliengutachter*in sits here. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "de-cleanup2026-facility-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Technical building operation is neighboring housing work. Technische*r Gebäudemanager*in sits here. The facility manager in cleaning and facility services is a different record. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Community development is the social side of urban development. A Quartiersmanager*in is not stored. Both are catalog level 4."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Urban planning looks beyond the individual property and beyond housing policy. Stadtplaner*in also sits on Flächenplaner*in, which is a different record. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "de-cleanup2026-fondsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a fund puts market analysis in charge of investment decisions. Portfoliomanager*in sits here. Investment Analyst*in also carries Portfoliomanager*in and is a different record."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Credit analysis is neighboring market analysis. Kreditanalyst*in also sits on Finanzanalyst*in, and that advancement is already stored. Kreditsachbearbeiter*in is excluded. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Enterprise risk is neighboring market-risk work. Operational risk sits here. Finanzrisikomanager*in is the banking record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "de-cleanup2026-oekonom",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Macroeconomics is neighboring market analysis. Volkswirt*in sits here. Wirtschaftswissenschaftler*in also carries Ökonom*in and is a different record. Both are catalog level 3."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Using quantitative work in other industries is a change from financial markets. Data Scientist is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Strategy advice is a change from market analysis. Strategieberater*in sits here. Unternehmensberater*in sits on Unternehmensjurist*in, which is a different record. Catalog level 5 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "http://data.europa.eu/esco/occupation/38d9c76b-1a7b-4d65-879b-733ae7e9364e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Securities advice is neighboring financial planning. Anlageberater*in sits here. Finanzberater*in also sits on this planner and on Vermögensverwalter*in. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "de-cleanup2026-versicherungsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insurance advice is neighboring financial planning. Versicherungsmakler*in also carries Versicherungsberater*in and is a different record. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "de-cleanup2026-immobilienfinanzierungsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction finance is neighboring financial planning. Baufinanzierungsberater*in and Hypothekenberater*in sit here. Kreditberater*in is excluded. Finanzierungsberater*in is corporate finance and a different record. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Tax advice is a change from financial planning. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "de-cleanup2026-schuldnerberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Debt advice is a change into social counselling. Both are catalog level 3."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Property brokerage is a change from financial planning. Catalog level 2 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quality systems are neighboring safety standards and audits. An aviation quality manager is not stored. The industrial quality manager is a different record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Enterprise risk steering is neighboring operational safety. Operational risk sits here. Finanzrisikomanager*in is the banking record. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Regulatory compliance is neighboring aviation safety rules. Manager*in für regulatorische Anforderungen sits here. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Occupational safety law is neighboring safety work in another industry. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "de-cleanup2026-fluglotse",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Controlling airspace is a change from the safety-officer post. Luftverkehrsleiter*in is excluded. Catalog level 3 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "http://data.europa.eu/esco/occupation/72913ee1-1696-4d74-b26f-681d17887c58",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Emergency and disaster preparedness is a change from aviation safety. Leitung Notfallmanagement and Katastrophenkoordinator*in sit here. A crisis manager is not stored separately. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "http://data.europa.eu/esco/occupation/74d47633-8e9e-4e08-9cba-d2292c211218",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Dangerous-goods rules are a change into transport safety. Fachkraft für Gefahrguttransport sits here. Both are catalog level 2."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Running programmes is a change from administering grants. Projektmanager*in Entwicklungszusammenarbeit sits here. The software programme manager is a different record. The funding-programme lead is already the advancement. The suggestion called this a promotion. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "toId": "http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Raising donations is neighboring grant work. Fundraiser*in sits here. Leitung Fundraising sits on Förderprogrammmanager*in, and that advancement is already stored. Catalog level 4 is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Corporate sustainability is a change from grant administration. The corporate-social-responsibility manager is excluded. Catalog level 4 is not a promotion."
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
  ];
}


const employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks = memoize(
  function employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks() {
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
        throw new Error(`Employer branding executive security housing finance flight grants link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate employer branding executive security housing finance flight grants link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedEmployerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinksFilter() {
  return {
    $or: employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  employerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinks,
  generatedEmployerBrandingExecutiveSecurityHousingFinanceFlightGrantsRoleLinksFilter,
};
