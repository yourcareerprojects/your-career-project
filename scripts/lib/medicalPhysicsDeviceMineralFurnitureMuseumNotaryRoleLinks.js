/**
 * Reviewed links for the medical physicist, the medical-device adviser,
 * the mineralogist, the furniture designer, the museum educator,
 * and the notarial assessor.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * The healthcare copy of Medizinphysiker is the same occupation.
 * Research physics, regulatory affairs, and data science are already stored
 * from the medical physicist.
 * Field sales already advances to the key-account manager.
 * The service technician already advances to the clinical application specialist.
 * The exhibition curator already advances to the collection manager,
 * who advances to the museum director.
 * The lawyer already advances to the company lawyer.
 * The notary already sits sideways with the lawyer, the judge, and the prosecutor.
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

const PHYSICIST = 'de-cleanup2026-medizinphysiker';
const TECHNICIAN = 'de-cleanup2026-medizintechniker';
const ADVISER = 'de-cleanup2026-medizinproduktberater';
const SALES = 'http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c';
const PRODUCT = 'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063';
const FIELD = 'de-cleanup2026-aussendienstmitarbeiter';
const APPLICATION = 'de-cleanup2026-clinical-application-specialist';
const REGULATORY = 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f';
const PROCUREMENT = 'http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25';
const MINERAL = 'de-cleanup2026-mineraloge';
const GEOLOGY = 'de-cleanup2026-geologe';
const GEOCHEM = 'de-cleanup2026-geochemiker';
const MATERIALS = 'de-cleanup2026-materialphysiker';
const GEM = 'http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e';
const ENVIRONMENT = 'de-cleanup2026-umweltberater';
const FURNITURE = 'de-cleanup2026-moebeldesigner';
const CREATIVE = 'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb';
const DESIGNER = 'de-cleanup2026-produktdesigner';
const DECORATOR = 'de-ausbildung-raumausstatter';
const EDUCATOR = 'de-cleanup2026-museumspaedagoge';
const CURATOR = 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7';
const CULTURAL = 'de-cleanup2026-kulturpaedagoge';
const ADULT = 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a';
const CULTURE = 'http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c';
const EDITOR = 'http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e';
const ASSESSOR = 'de-cleanup2026-notarassessor';
const NOTARY = 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548';
const LAWYER = 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53';
const JUDGE = 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be';
const PROSECUTOR = 'http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4';
const TAX = 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723';
const OFFICER = 'http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c';
const CLERK = 'de-ausbildung-rechtsanwalts-und-notarfachangestellter';

const LINKS = [
  {
    fromId: PHYSICIST,
    toId: TECHNICIAN,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Servicing the treatment equipment is neighboring technical work. Medizintechnische*r Servicetechniker*in sits on this technician. The clinical engineer is the hospital engineer and is already covered by the biomedical-engineer link. The catalog ranks the technician lower. Neither is a promotion.',
  },
  {
    fromId: ADVISER,
    toId: SALES,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading the sales organisation is a later post of advising clinics on devices. A medical-device sales lead is not stored. Vertriebsleiter*in sits on this manager. The catalog ranks the manager higher. It is not the only path.',
  },
  {
    fromId: ADVISER,
    toId: PRODUCT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into owning the product. A medical-device product manager is not stored. The suggestion called this a promotion. The catalog ranks the product manager higher. It is not a promotion.',
  },
  {
    fromId: ADVISER,
    toId: FIELD,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Field sales in another industry is neighboring commercial work. A pharmaceutical representative is not stored. Vertriebsaußendienstmitarbeiter*in sits on this employee. This employee already advances to Key Account Manager*in, so that manager is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ADVISER,
    toId: APPLICATION,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Showing clinicians how to use a device is neighboring advisory work. Applikationsspezialist*in für Medizintechnik sits on this specialist. Medizintechniker*in already advances here and is not a second target. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: ADVISER,
    toId: REGULATORY,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into device approval. Regulatory-Affairs-Manager*in and Leiter*in für regulatorische Angelegenheiten sit on this specialist. The catalog ranks the specialist higher. It is not a promotion.',
  },
  {
    fromId: ADVISER,
    toId: PROCUREMENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into buying for a public provider. A hospital-only buyer is not stored. This officer buys for the public sector. The catalog ranks the officer higher. It is not a promotion.',
  },
  {
    fromId: MINERAL,
    toId: GEOLOGY,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Earth science in the field is neighboring mineral work. Explorationsgeolog*in and Geowissenschaftler*in sit on this geologist, so the resource geologist is this record. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: MINERAL,
    toId: GEOCHEM,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The chemistry of rocks is neighboring mineral work. Umweltgeochemiker*in sits on this chemist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: MINERAL,
    toId: MATERIALS,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The physics of materials is neighboring mineral work. A materials scientist is not stored. Physiker*in für Materialwissenschaften sits on this physicist. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: MINERAL,
    toId: GEM,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into identifying gemstones. This gemologist already changes into the geologist, which is a separate link. The catalog ranks the gemologist lower. It is not a promotion.',
  },
  {
    fromId: MINERAL,
    toId: ENVIRONMENT,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into environmental assessment. Umweltgutachter*in sits on this adviser. A soil-contamination specialist is not stored. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: FURNITURE,
    toId: CREATIVE,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Leading a design team is a later post of designing furniture. A design lead is not stored separately. The artistic director is excluded and is a different post. The catalog ranks this director higher. It is not the only path.',
  },
  {
    fromId: FURNITURE,
    toId: DESIGNER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'General product design is neighboring design work. Produktdesigner*in Möbel sits on the furniture designer, so this record is the general designer. Industriedesigner*in is already sideways. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: FURNITURE,
    toId: DECORATOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Furnishing rooms is neighboring applied design. Innenausstatter*in sits on this craft. The catalog ranks the craft as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: EDUCATOR,
    toId: CURATOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Caring for and presenting a collection is neighboring museum work. Ausstellungsmanager*in and Museums-Kurator*in sit on this curator. The suggestion called the curator a promotion. This curator already advances to the collection manager, who advances to the museum director. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: EDUCATOR,
    toId: CULTURAL,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Cultural education outside one museum is neighboring teaching. Kunstpädagog*in and Fachkraft für kulturelle Bildung sit on this educator. Kunstvermittler*in handles objects and is a different record. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: EDUCATOR,
    toId: ADULT,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Teaching adults outside school is neighboring education. A general out-of-school educator is not stored. Lehrer*in für Erwachsenenbildung sits on this educator. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: EDUCATOR,
    toId: CULTURE,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into running cultural organisations. A bare Kurator*in label also sits here, while the exhibition curator is a separate link. The catalog ranks this manager higher. It is not a promotion.',
  },
  {
    fromId: EDUCATOR,
    toId: EDITOR,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into editing. An education-media editor is not stored. This is the general editor. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: NOTARY,
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'Holding the notarial office is the later post of the assessor. Notarvertreter*in and Notarverwalter*in are not stored. The catalog ranks the notary higher. It is not the only path.',
  },
  {
    fromId: ASSESSOR,
    toId: LAWYER,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification in a law office. The notary already sits sideways with this lawyer. Unternehmensjurist*in is already the later post of this lawyer and is not a second target. The catalog ranks the lawyer higher. Neither is a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: JUDGE,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification on the bench. The notary already sits sideways with this judge. The catalog ranks the judge higher. Neither is a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: PROSECUTOR,
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'The same legal qualification in prosecution. The notary already sits sideways with this prosecutor. The catalog ranks the prosecutor higher. Neither is a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: TAX,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The tax-advisor exam is its own professional qualification. The notary already changes into this adviser. The catalog ranks the adviser higher. It is not a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: OFFICER,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into legal work for an association or a ministry. Referent*in für Rechtsangelegenheiten sits on this officer. The catalog ranks the officer higher. It is not a promotion.',
  },
  {
    fromId: ASSESSOR,
    toId: CLERK,
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into the clerical work of a law and notary office. ReNo-Fachangestellte*r sits on this assistant. Notarfachangestellte*r is the notary-only clerk and is not a second target. The catalog ranks the assistant as an apprenticeship. It is not a promotion.',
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
  ];
}

const medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks = memoize(
  function medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks() {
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
        throw new Error(`Medical physics device mineral furniture museum notary link overlaps a stored role link: ${pairKey}`);
      }
      const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
      if (seen.has(key)) throw new Error(`Duplicate medical physics device mineral furniture museum notary link: ${key}`);
      seen.add(key);
      return storedLink;
    });
  },
);

function generatedMedicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleFilter() {
  return {
    $or: medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  medicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleLinks,
  generatedMedicalPhysicsDeviceMineralFurnitureMuseumNotaryRoleFilter,
};
