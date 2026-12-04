/**
 * Reviewed links for transport and supply chain.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Flughafenbetriebsmitarbeiter*in is already the duty manager.
 * Airport Operations Manager repeats that leadership.
 * Supply Chain Manager advances to Logistikmanager.
 * The freight dispatcher is not tow, taxi, or air-cargo dispatch.
 * A degree is a change of occupation.
 * Fleet manager, warehouse manager, chief operating officer, and program manager
 * are later posts of roles that are already linked.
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

const LINKS = [
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "de-ausbildung-berufskraftfahrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Professional driving is the neighboring licence and goods-transport trade. This apprenticeship already advances to Fuhrparkleiter*in, so that fleet post is not linked as well. The catalog ranks the tow driver higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bus driving is neighboring passenger transport. Fachkraft im Fahrbetrieb already advances to this driver. Both are catalog level 2. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "de-ausbildung-fachkraft-kurier-express-post",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Courier and express work is neighboring driving with more customer contact. Zustellfachkraft is an alternate title. The catalog ranks the tow driver higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forklift work is neighboring equipment handling with more regular hours. Both are catalog level 2. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "de-ausbildung-kraftfahrzeugmechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into vehicle technology. This apprenticeship already advances to Kfz-Sachverständige*r and Hochvolt-Techniker*in. The catalog ranks the tow driver higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "de-cleanup2026-fahrschullehrer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into teaching driving. Fahrlehrer*in für Berufskraftfahrer*innen is already the later post of the professional-driver apprenticeship and is sideways from this instructor. Both are catalog level 2. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/5d4e374f-adfa-48bc-ba34-e51915484251",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into warehouse logistics without road traffic. This apprenticeship already advances to Warehouse Manager*in. The catalog ranks the tow driver higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Train dispatch is neighboring operational control. Fahrdienstleiter*in is an alternate title of the apprenticeship that already advances here. Eisenbahndisponent*in is an alternate title of this dispatcher. The catalog ranks the station manager higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Airport operations leadership is the neighboring terminal post in another mode. Duty Manager Flughafen is an alternate title of that record. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Building operations are neighboring work: premises, safety, and contractors. The catalog ranks the station manager higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "de-cleanup2026-bahnverkehrsplaner",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from running a station into rail planning. Eisenbahnverkehrsplaner*in is an alternate title. A planning degree is its own profession. The catalog ranks the station manager higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "de-cleanup2026-eventmanager",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into organising crowds and events. The catalog ranks the station manager higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/b39a74a2-37fe-4fdc-ba8e-5bbbbdce2d89",
    toId: "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into security leadership. Sicherheitsmanager*in is an alternate title, and the separate security-manager record is already the later post. The catalog ranks the station manager higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Forklift work is neighboring materials handling. Hafenkranführer*in is an alternate title of this crane operator. Both are catalog level 2. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-baugeraetefuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Construction-plant operation is neighboring machine work. This apprenticeship already advances to Techniker*in für Baumaschinen. Mobilkranführer*in is excluded. The catalog ranks the crane operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-fachkraft-hafenlogistik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Port logistics is the broader neighboring occupation around cargo handling. The catalog ranks the crane operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Warehouse logistics is neighboring cargo handling. Lagerlogistiker*in is an alternate title of the forklift operator, so this apprenticeship is the stored warehouse trade. It already advances to Warehouse Manager*in. The catalog ranks the crane operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into maintaining the machinery. This apprenticeship already advances to Industriemeister*in. The catalog ranks the crane operator higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-mechatroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into electrical and mechanical plant work. This apprenticeship already advances to Industriemeister*in. The catalog ranks the crane operator higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/dc90cee4-bf4a-4d62-b729-faf49e62643e",
    toId: "de-ausbildung-binnenschiffer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction onto inland vessels in the same port world. This apprenticeship already advances to Binnenschifffahrtskapitän*in. The catalog ranks the crane operator higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "The suggestion treated a railway engineering degree as a later step. A degree is its own profession. Projektingenieur*in für Eisenbahnen is an alternate title. Both are catalog level 3. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-ausbildung-elektroniker-betriebstechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Plant electronics is the neighboring electrical trade in industry. This apprenticeship already advances to Industriemeister*in. The catalog ranks the rail technician higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-ausbildung-elektroniker-automatisierungstechnik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Automation electronics is neighboring control work. The catalog ranks the rail technician higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-cleanup2026-leit-und-sicherungstechniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Signalling technology keeps the railway and moves from the vehicle to the infrastructure. The catalog ranks the vehicle technician higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-ausbildung-mechatroniker",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Mechatronics is the broader neighboring trade. This apprenticeship already advances to Industriemeister*in. The catalog ranks the rail technician higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from maintaining trains to driving them. The catalog ranks the technician higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/0f2c04f1-9001-4a77-884f-1ea16949f6f6",
    toId: "de-ausbildung-fluggeraetelektroniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into aircraft electronics. Avioniker*in is an alternate title. Avionikingenieur*in is a separate engineering record. The catalog ranks the rail technician higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7720f392-6ea0-4455-a805-7b7eef38a709",
    toId: "de-ausbildung-fachkraft-schutz-sicherheit",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Security work is neighboring control in other settings. This apprenticeship already advances to Sicherheitsleiter*in. The catalog ranks the ticket inspector higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7720f392-6ea0-4455-a805-7b7eef38a709",
    toId: "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bus driving is neighboring work on the same network. A tram driver is not stored. Both are catalog level 2. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7720f392-6ea0-4455-a805-7b7eef38a709",
    toId: "de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from checking tickets to driving the train. The catalog ranks the inspector higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7720f392-6ea0-4455-a805-7b7eef38a709",
    toId: "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from passenger contact into train control. Both are catalog level 2. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/7720f392-6ea0-4455-a805-7b7eef38a709",
    toId: "http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into service and safety aboard an aircraft. This attendant already advances to Kabinenchef*in. Both are catalog level 2. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "http://data.europa.eu/esco/occupation/933d02c0-3dfa-418f-9c2d-470b525cc42c",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Airport security screening is neighboring work on the same site. The catalog ranks airport operations higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "de-cleanup2026-flugzeugabfertiger",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Aircraft handling is neighboring ground work. The catalog ranks airport operations higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Baggage handling is neighboring airport logistics. Leitung Gepäckprogramm is an alternate title of airport operations, which is the leadership of that work. The catalog ranks operations higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Firefighting is the neighboring emergency service. No airport fire service is stored separately. This firefighter already advances to Feuerwehrausbilder*in. The catalog ranks airport operations higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "de-cleanup2026-fluglotse",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into air traffic control. Luftverkehrsleiter*in is excluded. The catalog ranks airport operations higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "de-ausbildung-fluggeraetmechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from airport operations into aircraft maintenance. The catalog ranks operations higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/9967986b-570d-4db1-a179-aad7d1623ea8",
    toId: "http://data.europa.eu/esco/occupation/f3eb330a-03b5-4537-ac0e-bcee5c67bcff",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into air-cargo coordination. The catalog ranks airport operations higher. This is a change of occupation.",
  },
  {
    fromId: "de-cleanup2026-fluglotse",
    toId: "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Airline flight dispatch is neighboring flight planning. Disponent*in für Fluggesellschaften is an alternate title. Flugoperationsbeauftragte*r is already a sideways link of this dispatcher. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-fluglotse",
    toId: "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Train dispatch is traffic control on the railway. The catalog ranks the air traffic controller higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-fluglotse",
    toId: "http://data.europa.eu/esco/occupation/68450507-b4a0-40e0-895b-385fe705be10",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Emergency dispatch is neighboring high-pressure control work. The catalog ranks the air traffic controller higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-fluglotse",
    toId: "http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction onto the flight deck. Flugzeugkapitän*in and Kapitän*in einer Fluggesellschaft are alternate titles. This pilot already advances to Fluglehrer*in. The catalog ranks the controller higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    toId: "de-ausbildung-fachkraft-lagerlogistik",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Warehouse logistics is the recognized neighboring training. The suggestion called it a later step. Lagerlogistiker*in is an alternate title of this forklift operator. The apprenticeship already advances to Warehouse Manager*in. The catalog ranks the operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    toId: "de-ausbildung-baugeraetefuehrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Construction-plant operation is neighboring machine work. This apprenticeship already advances to Techniker*in für Baumaschinen. The catalog ranks the forklift operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    toId: "de-ausbildung-berufskraftfahrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Truck driving is neighboring transport. Long-distance driving is this same apprenticeship. It already advances to Fuhrparkleiter*in. The catalog ranks the forklift operator higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/eeac6251-1974-42f5-91ed-513c6c883755",
    toId: "de-ausbildung-industriemechaniker",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into industrial maintenance. This apprenticeship already advances to Industriemeister*in. The catalog ranks the forklift operator higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Ship engineering is neighboring technical work aboard, rather than inspection. The catalog ranks the engineer higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Quality engineering is neighboring inspection in another industry. The manufacturing Qualitätsmanager*in is already the later post of this engineer. Both are catalog level 3. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Customs control is neighboring inspection of goods in port. The catalog ranks the ship inspector higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "de-cleanup2026-kfz-sachverstaendiger",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into technical inspection of road vehicles. Kraftfahrzeugmechatroniker*in already advances to this expert. Both are catalog level 3. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into occupational safety. Fachkraft für Arbeitssicherheit is not stored. This engineer already advances to Manager*in für Gesundheit, Sicherheit und Umwelt. Both are catalog level 3. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    toId: "http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from inspecting ships to building them. A separate shipbuilding engineer is not stored. Both are catalog level 3. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    toId: "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Ship inspection is neighboring technical work ashore. The catalog ranks the inspector higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    toId: "http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Deck-officer work is neighboring navigation on another ship. The catalog ranks the deck officer higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    toId: "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Ship brokerage is the neighboring commercial side of shipping. The catalog ranks the broker higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "de-cleanup2026-logistikmanager",
    relationType: "advancement",
    directed: true,
    strength: 2,
    reason: "The later post carries operational responsibility for logistics as a whole. Logistikleiter*in is an alternate title. Logistikplaner*in, Logistikanalyst*in, and Speditionsleiter*in already advance here. Both are catalog level 5.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Procurement is the neighboring buying side of the chain. Einkaufsleiter*in is an alternate title. This buyer already advances to Kategoriemanager*in. The catalog ranks supply chain higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "de-cleanup2026-produktionsleiter",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Production leadership is neighboring planning closer to the factory. Betriebsleiter*in is already the later post. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "http://data.europa.eu/esco/occupation/aeb7c6bd-22c9-43c2-8551-a1cc2560584f",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Demand planning is neighboring forecasting. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "de-cleanup2026-operations-manager",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Operations management is neighboring responsibility beyond the chain. Stellvertretende*r Geschäftsführer*in is the chief operating officer and is already the later post of this operations role. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into advising firms. Berater*in für Geschäftsprozesse is an alternate title. The catalog ranks supply chain higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    toId: "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into supply-chain sustainability and regulation. The catalog ranks supply chain higher. This is a change of occupation.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Operational supply-chain leadership is neighboring work. The English record name of that manager says assistant. Both are catalog level 5. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "IT project management is neighboring delivery work. This project manager already advances to Programmmanager*in. The catalog ranks digital supply chain higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Business analysis is neighboring process work. The catalog ranks digital supply chain higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "IT consulting is the neighboring systems role. No separate ERP or SAP consultant is stored. The catalog ranks digital supply chain higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "de-cleanup2026-product-owner",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Product ownership is neighboring digital-product work. This role already advances to Produktmanager*in. The catalog ranks digital supply chain higher. Neither is a promotion.",
  },
  {
    fromId: "de-cleanup2026-supply-chain-digitalisierungsmanager",
    toId: "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into data analysis. Data Scientist is a separate research role. The catalog ranks digital supply chain higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    toId: "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Bus driving is neighboring passenger transport on fixed routes. Both are catalog level 2. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    toId: "de-ausbildung-fachkraft-kurier-express-post",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Courier work is neighboring driving with goods instead of passengers. The catalog ranks the taxi driver higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    toId: "de-ausbildung-berufskraftfahrer",
    relationType: "lateral",
    directed: false,
    strength: 2,
    reason: "Professional goods driving is neighboring work in larger vehicles. This apprenticeship already advances to Fuhrparkleiter*in. The catalog ranks the taxi driver higher. Neither is a promotion.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    toId: "de-ausbildung-eisenbahner-betriebsdienst-lokfuehrer-transport",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction from road driving to train driving. The catalog ranks the taxi driver higher. This is a change of occupation.",
  },
  {
    fromId: "http://data.europa.eu/esco/occupation/6f7c1e84-8162-4c20-a575-b57ff624eef5",
    toId: "de-cleanup2026-fahrschullehrer",
    relationType: "adjacent",
    directed: true,
    strength: 2,
    reason: "A change of direction into teaching driving. Both are catalog level 2. This is a change of occupation.",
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
  ];
}

const transportRoleLinks = memoize(function transportRoleLinks() {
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
      throw new Error(`Transport link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate transport link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedTransportRoleFilter() {
  return {
    $or: transportRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  transportRoleLinks,
  generatedTransportRoleFilter,
};
