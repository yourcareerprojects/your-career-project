/**
 * Reviewed links for the audiovisual-media clerk, the dialog-marketing clerk,
 * the digitization-management clerk, the courier clerk, the marketing-communication clerk,
 * and the healthcare clerk.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Every source is catalog level 0. A later post of another occupation is a change, not a promotion.
 * Fachinformatiker*in is one apprenticeship.
 * Online-Marketing-Manager*in sits on Performance Marketing Manager*in.
 * Eventmanager*in and Veranstaltungsmanager*in are the same occupation.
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

const LINKS = [
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Produktionsleiter*in für Film sits on this media production manager. The manufacturing production manager is a different record. Catalog level 5 is production leadership, not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Film and television producing sits on Produzent*in. Musikproduzent*in and the excluded podcast producer are different records. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A media-rights role is not stored separately. Lizenzmanager*in handles licensing. The public licensing officer is excluded. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "de-ausbildung-veranstaltungskaufmann",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Event commerce is neighboring organization and calculation. Both are catalog level 0. This clerk already advances to Veranstaltungsmanager*in, so Eventmanager*in is not a second target.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "http://data.europa.eu/esco/occupation/f5332f2d-3119-4194-8b5c-d0a5d97f55ef",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Selling media services is neighboring commercial work. Medienberater*in and Anzeigenverkauf are not stored separately. Medienverkäufer*in sits here. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Steering content is a different occupation from production commerce. The suggestion called this sideways. This manager already advances to Digital Marketing Manager*in. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Marketing communication is the neighboring commercial apprenticeship, with the focus on campaigns. The suggestion called this a change of occupation. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-audiovisuelle-medien",
    toId: "de-ausbildung-mediengestalter-bild-und-ton",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Image and sound design is the technical-creative side. Both are catalog level 0. This designer already advances to Aufnahme-Techniker*in. Making picture and sound is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "CRM-Manager*in and Leitung Kundenservice sit here. Callcenter-Leitung is excluded, so it is not a second target. Kundenservicemitarbeiter*in already advances here. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "de-cleanup2026-customer-success-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Long-term customer success is a different occupation, often in software services. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Marketingmanager*in is the general marketing lead. Marketingassistent*in already advances here, and this manager advances to Leiter*in Marketing. Digital Marketing Manager*in is a different record. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "de-cleanup2026-performance-marketing-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Online-Marketing-Manager*in sits here. The excluded online marketer is unused. Digital Marketing Manager*in is a different record. The suggestion called this sideways. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Inside sales uses the same conversation skill and aims at a close. The suggestion called this sideways. Catalog level 3 is not a promotion. Closing sales is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Marketing communication is the neighboring commercial apprenticeship in the same sector. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A marketing-only analyst is not stored. Datenanalyst*in is the general analyst. The call-center analyst is excluded. Catalog level 4 is not a promotion. Data work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-dialogmarketing",
    toId: "de-cleanup2026-key-account-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Personal B2B account care is a change from campaign dialogue. Sales Account Manager*in lists the same words and is a different record. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "IT project leadership continues the project work in another occupation. Scrum Master*in is an alternate title here, and the dedicated Scrum Master is a separate link. Softwareentwickler*in already advances here. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "de-cleanup2026-product-owner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Owning a product backlog is a change into an agile product role. Catalog level 3 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Business analysis is the stored bridge between operations and IT. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "IT-Prozessmanager*in is only an alternate title of this apprenticeship. Prozessmanager*in is the stored process role. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "de-cleanup2026-change-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Guiding the introduction of new systems is a change into change management. Catalog level 4 is not a promotion of this apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Advising customers is a change from internal commercial digitization. The suggestion called this sideways. Kaufmann/frau für IT-System-Management already advances here. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "de-cleanup2026-scrum-master",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Facilitating an agile team is a change of occupation. The suggestion called this sideways. Scrum Master*in is also an alternate of IT Projektmanager*in, and this dedicated record is the one used. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "de-ausbildung-fachinformatiker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Systemintegration and Anwendungsentwicklung are not stored separately. This is the one IT apprenticeship. It already advances to Softwareentwickler*in and IT-Netzwerktechniker*in. Both are catalog level 0. The technical side is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-digitalisierungsmanagement",
    toId: "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running online trade is digitization in one business model. Kaufmann/frau im E-Commerce already advances here, so that clerk is not a second target. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-kurier-express-post",
    toId: "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Disponent*in for freight sits on this dispatcher. Aircraft and train dispatchers are different records. Catalog level 3 is not a promotion. Scheduling transport is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-kurier-express-post",
    toId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The whole chain is a different occupation from the last mile. This manager already advances to Logistikmanager*in, so Logistikleiter*in is not a second target. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-kurier-express-post",
    toId: "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forwarding is the neighboring commercial apprenticeship, with the focus on transport chains. Both are catalog level 0. This clerk already advances to Speditionsleiter*in.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-kurier-express-post",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Warehouse work is the operative side of goods handling. The suggestion called this sideways. Both are catalog level 0. This specialist already advances to Warehouse Manager*in. Warehouse work is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-kurier-express-post",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Buying transport services is not stored separately. Einkäufer*in is the buyer and is already sideways with Supply Chain Manager*in. Catalog level 4 is not a promotion. Procurement is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Overall responsibility for measures and budget sits on Marketingmanager*in. Marketingassistent*in already advances here, and Leiter*in Marketing follows. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Brand leadership is a specialist occupation. It advances to Leiter*in Marketing, as Marketingmanager*in does, so that head of marketing is not a second target. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Positioning one product is a change from campaign communication. This is the general product manager. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Internal and external communication sit here. Pressevertreter*in sits here too, so a press officer is not a second target. The public-relations lead is excluded. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Content Marketing Manager*in is not stored separately. Content-Manager*in plans and steers content and already advances to Digital Marketing Manager*in. The suggestion called this sideways. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "de-cleanup2026-social-media-manager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Channel management is a different occupation. The suggestion called this sideways. The same words also sit on Kommunikationsmanager*in, and this dedicated record is the one used. Social Media Content Creator already advances here. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Agency client care is a change from making campaigns. Advertising Account Executive sits here. A separate agency account role is not stored. Key Account Manager*in is a different record. Catalog level 5 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "de-cleanup2026-eventmanager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Live events are a change into project organization. Veranstaltungsmanager*in is the same occupation. Veranstaltungskaufmann/frau already advances to that record, so the apprenticeship is not a second target. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-marketingkommunikation",
    toId: "de-ausbildung-mediengestalter-digital-und-print",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Screen and print design is the creative execution. Both are catalog level 0. This designer already advances to Grafikdesigner*in. Designing is a change of occupation.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Running a practice is a different occupation. Medizinische*r Fachangestellte*r and Zahnmedizinische*r Fachangestellte*r already advance here. Catalog level 4 is not a promotion of this commercial apprenticeship.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "de-ausbildung-sozialversicherungsfachangestellter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Work at a health insurer is neighboring commercial administration. Both are catalog level 0. Neither is a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "http://data.europa.eu/esco/occupation/6219f0ef-6414-4d01-9221-41ac25dcb409",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Coding diagnoses and services is neighboring administrative work on billing. Medizinische Kodierfachkraft sits here. Catalog level 3 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Buying medical devices is not stored separately. Einkäufer*in is the buyer. Medizinproduktberater*in advises and sells and is a different record. The suggestion called this sideways. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "de-cleanup2026-case-manager-gesundheitswesen",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Coordinating a patient's care path is a change from commercial administration. The suggestion called this sideways. Catalog level 4 is not a promotion.",
  },
  {
    fromId: "de-ausbildung-kaufmann-frau-gesundheitswesen",
    toId: "http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "Digital Health and Health IT sit on this clinical informatics manager, including Leitung Gesundheitsinformatik. Catalog level 4 is not a promotion of this apprenticeship.",
  },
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
  ];
}

const audiovisualDialogDigitizationCourierMarketingHealthRoleLinks = memoize(
  function audiovisualDialogDigitizationCourierMarketingHealthRoleLinks() {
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
        throw new Error(`Audiovisual dialog digitization courier marketing health link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate audiovisual dialog digitization courier marketing health link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedAudiovisualDialogDigitizationCourierMarketingHealthRoleFilter() {
  return {
    $or: audiovisualDialogDigitizationCourierMarketingHealthRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  audiovisualDialogDigitizationCourierMarketingHealthRoleLinks,
  generatedAudiovisualDialogDigitizationCourierMarketingHealthRoleFilter,
};
