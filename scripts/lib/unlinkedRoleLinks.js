/**
 * Reviewed links for active roles that had no link.
 * Advancement rows are the usual next post and are directed.
 * Lateral rows are neighboring specializations and are undirected.
 * Strength 2 is a usual step or a sideways move, not the only path.
 * Undirected endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');
const { managementRoleLinks } = require('./managementRoleLinks');

const LINKS = [
  {
    "fromId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "toId": "http://data.europa.eu/esco/occupation/91f93dc4-1b71-4053-b6fb-c579ec19303a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    "toId": "http://data.europa.eu/esco/occupation/cd4f41a5-87a6-4b3c-8ee3-14e6f457c365",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Audit management is a usual later post. The catalog ranks both at the same level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8a3498c7-470a-4067-b48e-f330d9b702e8",
    "toId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in investment banking. It is not the only move."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "toId": "http://data.europa.eu/esco/occupation/244a79eb-122b-4bee-8065-b4c39efce4ff",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Mergers and acquisitions analysis is a usual route into the banker role. The catalog ranks both at the same level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ecedad1-1144-45ff-83db-a3c4db393036",
    "toId": "de-cleanup2026-fondsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in investment work. The catalog ranks both at the same level."
  },
  {
    "fromId": "de-cleanup2026-clinical-research-associate",
    "toId": "de-cleanup2026-clinical-trial-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Trial management is a usual later post in clinical research. The step to clinical research manager is already stored."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "toId": "http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in the university. It is not the only academic path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779",
    "toId": "http://data.europa.eu/esco/occupation/01649ae9-22ee-4dba-83a8-3a2c51fbbe95",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Heading the institution is a usual later post from the dean. It is not automatic."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Collection management is a usual later post from curating exhibitions."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "toId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Directing the museum is a usual later post. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-kulturveranstaltungsmanager",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Events work is a usual route into heading culture. It is one of several."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "toId": "http://data.europa.eu/esco/occupation/03632d98-0ae3-4dd2-941c-3b48de9a0219",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this production occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "toId": "http://data.europa.eu/esco/occupation/30b25ee4-da97-4167-8592-460217f6bdcc",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-vfx-artist",
    "toId": "http://data.europa.eu/esco/occupation/00030d09-2b3a-4efd-87cc-c4ea39d27c34",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in visual effects. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Editing is a usual next post after proofreading."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1ae8d28e-407c-48ab-88ff-4cb25bfcdea6",
    "toId": "de-cleanup2026-guest-relations-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Guest relations is a usual next post from the concierge desk."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6e6e44ba-d9f0-403b-93d4-a8d4bd67787a",
    "toId": "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Revenue management is a usual later post from night audit."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "toId": "de-cleanup2026-food-beverage-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Food and beverage management is a usual later post from the sommelier role."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6662e56e-bc3d-4d9b-bed2-79d510d7c4ff",
    "toId": "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Event management is a usual later post from wedding planning."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0",
    "toId": "de-cleanup2026-cateringmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Catering management is a usual later post from the kitchen. Food and beverage management is already the other route."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Hotel operations is a usual later post from running the rooms division."
  },
  {
    "fromId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The expert qualification is a usual later post in this trade. It is not an engineering degree."
  },
  {
    "fromId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "toId": "de-cleanup2026-hochvolt-techniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "High-voltage work is a usual further qualification in this trade. It is not the only path."
  },
  {
    "fromId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/5c9dea76-c7da-4e58-857c-fc3cbe7b960a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of the workshop. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/98e58946-3227-4f6c-a5d1-5892fe76883d",
    "toId": "http://data.europa.eu/esco/occupation/1663e9d9-857b-4efa-9ab6-886c7fc763f6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b00e9e89-fd8d-4655-b6a2-f58b17629473",
    "toId": "de-cleanup2026-aviation-safety-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/107d21c6-973b-411c-89fd-69da48d29ada",
    "toId": "http://data.europa.eu/esco/occupation/df66a6e6-2130-4932-8aaf-263dafa569fa",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Production leadership is a usual later post from shift leadership. The catalog ranks both at lead level."
  },
  {
    "fromId": "de-cleanup2026-versicherungspricing-analyst",
    "toId": "http://data.europa.eu/esco/occupation/73856e9e-eca2-44c2-bb3c-aaedf4b25979",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a usual later post from pricing analysis."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4975c4cc-a89f-4ea8-82aa-501258dfb2f9",
    "toId": "http://data.europa.eu/esco/occupation/73856e9e-eca2-44c2-bb3c-aaedf4b25979",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Product management is a usual later post from underwriting. It is one of several."
  },
  {
    "fromId": "de-cleanup2026-versicherungssachverstaendiger",
    "toId": "http://data.europa.eu/esco/occupation/01a83071-6533-4675-b2da-f0c6d02669f5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Claims leadership is a usual later post from claims assessment."
  },
  {
    "fromId": "de-ausbildung-immobilienkaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Valuation is a usual later post after the real-estate apprenticeship."
  },
  {
    "fromId": "de-ausbildung-immobilienkaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/b915ab4a-f7b1-44bc-a5a4-585e91d31dfd",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Acquisitions is a usual later post after the real-estate apprenticeship. It is one of several."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Category management is a usual later post from buying."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-tourismusmarketingmanager",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A specialist route into heading tourism. It is one of several."
  },
  {
    "fromId": "de-cleanup2026-reiseproduktmanager",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Product work is a usual route into heading tourism. It is one of several."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "toId": "http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Destination leadership is a usual later post. The catalog ranks both at lead level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "toId": "http://data.europa.eu/esco/occupation/9b35eab1-2adc-4057-a620-181862656a19",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ed9ce62-75d4-4b05-80d4-e86528fecdcd",
    "toId": "http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The skilled post of this occupation. It is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in energy-conservation work."
  },
  {
    "fromId": "de-cleanup2026-solartechniker",
    "toId": "http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running the plant is a usual later post. The service-technician route is already stored."
  },
  {
    "fromId": "de-ausbildung-produktpruefer-textil",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Quality inspection is a usual later post in this occupation."
  },
  {
    "fromId": "de-cleanup2026-fashion-buyer",
    "toId": "de-cleanup2026-fashion-product-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in fashion buying."
  },
  {
    "fromId": "de-ausbildung-tischler",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Restoration is a usual later post in this trade. The Meister exam is already stored."
  },
  {
    "fromId": "de-ausbildung-zimmerer",
    "toId": "de-cleanup2026-holzbautechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The technician qualification is a usual further step in this trade. It is not an engineering degree, and the Meister route is already stored."
  },
  {
    "fromId": "de-cleanup2026-sicherheitstechniker",
    "toId": "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-schliess-sicherheitstechnik",
    "toId": "de-cleanup2026-sicherheitstechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in security-systems work."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/31808988-fc0a-4bc3-9e47-27216d6759f5",
    "toId": "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Close protection is a usual route into security leadership. It is one of several."
  },
  {
    "fromId": "de-cleanup2026-industriereiniger",
    "toId": "de-cleanup2026-objektleiter-gebaeudereinigung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Building cleaning already has the other route."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "toId": "de-cleanup2026-lebensmittelsicherheitsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b4306d87-7992-47fc-914a-4485a4e7003c",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Food quality management is a usual later post from grading."
  },
  {
    "fromId": "de-ausbildung-maler-und-lackierer",
    "toId": "http://data.europa.eu/esco/occupation/f0691bb2-c717-4215-a814-88a15b10ee4d",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Marine painting is a usual specialization of this trade. It is not a Meister exam."
  },
  {
    "fromId": "de-cleanup2026-umweltbeauftragter",
    "toId": "de-cleanup2026-umweltmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-techniker-gebaeudesystemtechnik",
    "toId": "de-cleanup2026-fachplaner-energie-gebaeudetechnik",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Design of building services is a usual later post from the technician role. It is not an engineering degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/09e070ce-0afe-40bb-be90-530e5d42cdbd",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in building-energy advice. The catalog uses two titles for this work."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/32ac76f6-20a0-469e-8cac-e68634087dd3",
    "toId": "http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "toId": "http://data.europa.eu/esco/occupation/f4de7e28-ca67-46cd-b760-30e02b3aa83b",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of the medical laboratory. It does not continue into a physician specialty."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd",
    "toId": "http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The therapy license is a usual further qualification. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Application architecture is a usual later step. Enterprise architecture is already stored as the other route."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Programme leadership is a usual later post from IT project management."
  },
  {
    "fromId": "de-cleanup2026-product-owner",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "General product management is a usual later post. It is not the only path."
  },
  {
    "fromId": "de-cleanup2026-ki-produktmanager",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual move into general product management. The catalog ranks both at the same level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    "toId": "http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of product management. The generalist product manager already has this step."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in digital marketing. It is one of several specialist routes."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/137b1d11-c4bc-4016-89ba-45345d4c71f0",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in digital marketing. It is one of several specialist routes."
  },
  {
    "fromId": "de-cleanup2026-influencer-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual later post in digital marketing. It is one of several specialist routes."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Heading marketing is a usual later post from digital marketing. It does not continue to Geschäftsführer."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4795d4e3-c623-47ff-abab-7de97fcb764e",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Media buying is a usual route into heading advertising."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Communications is a usual route into heading marketing. It is one of several, and it does not continue to Geschäftsführer."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/133ab775-f08d-4bc7-8629-89d286180f4e",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Employer branding is a usual route into heading marketing. It is one of several."
  },
  {
    "fromId": "de-cleanup2026-breitband-glasfasernetztechniker",
    "toId": "de-cleanup2026-telekommunikationstechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Fiber and broadband work is a usual step into telecommunications technician work."
  },
  {
    "fromId": "de-ausbildung-gaertner",
    "toId": "de-cleanup2026-greenkeeper",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Groundskeeping is a usual specialization of this trade."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Community development is a usual later post in this occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of youth work. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Ambassador is a usual later post in the foreign service. It is not automatic."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/89330b57-6a30-40e1-b623-50f47a4b0c34",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Programme leadership is a usual later post from grants management."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "toId": "de-cleanup2026-customer-success-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Customer success is a usual later post from customer service."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "toId": "de-cleanup2026-statiker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Structural engineering is a usual specialization. It is not a step up from a trade."
  },
  {
    "fromId": "de-cleanup2026-scrum-master",
    "toId": "de-cleanup2026-product-owner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two agile roles in the same delivery work. Neither one is a promotion."
  },
  {
    "fromId": "de-cleanup2026-clinical-research-associate",
    "toId": "de-cleanup2026-clinical-data-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move inside clinical research. Data management is not a promotion from monitoring."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "toId": "de-cleanup2026-medizinischer-technologe-radiologie",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "toId": "de-cleanup2026-medizinischer-technologe-funktionsdiagnostik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4a5b3686-eea4-4ba0-b446-33f7b6a95aed",
    "toId": "de-cleanup2026-medizinischer-technologe-veterinaermedizin",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-medizinischer-technologe-radiologie",
    "toId": "de-cleanup2026-medizinischer-technologe-funktionsdiagnostik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-medizinischer-technologe-radiologie",
    "toId": "de-cleanup2026-medizinischer-technologe-veterinaermedizin",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-medizinischer-technologe-funktionsdiagnostik",
    "toId": "de-cleanup2026-medizinischer-technologe-veterinaermedizin",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between medical-technologist specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-operationstechnischer-assistent",
    "toId": "http://data.europa.eu/esco/occupation/16e65196-3449-4c88-b379-0aa98f43db2b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Theatre assistance and anaesthesia assistance are neighboring qualifications. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/349ee6f6-c295-4c38-9b98-48765b55280e",
    "toId": "http://data.europa.eu/esco/occupation/2fb96c6c-8d0b-4ef0-b1ee-3e493305e4eb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cloud specializations. The same training covers more than one of these roles."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/349ee6f6-c295-4c38-9b98-48765b55280e",
    "toId": "http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cloud specializations. The same training covers more than one of these roles."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2fb96c6c-8d0b-4ef0-b1ee-3e493305e4eb",
    "toId": "http://data.europa.eu/esco/occupation/cc867bee-ab5c-427f-9244-f7a204d9574b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cloud specializations. The same training covers more than one of these roles."
  },
  {
    "fromId": "de-cleanup2026-machine-learning-ingenieur",
    "toId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between AI-engineering specializations. Changing stack is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-machine-learning-ingenieur",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between AI-engineering specializations. Changing stack is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between AI-engineering specializations. Changing stack is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general AI-engineering title and a stack specialization are the same occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "toId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general AI-engineering title and a stack specialization are the same occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general AI-engineering title and a stack specialization are the same occupation."
  },
  {
    "fromId": "de-cleanup2026-digital-games-designer",
    "toId": "http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Design and development are neighboring games roles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76ef0a87-6afe-4560-b5d0-9a086abe45c5",
    "toId": "http://data.europa.eu/esco/occupation/0ce5a9f4-e00a-4bbe-b255-3c63407167a4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cybersecurity specializations. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76ef0a87-6afe-4560-b5d0-9a086abe45c5",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cybersecurity specializations. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0ce5a9f4-e00a-4bbe-b255-3c63407167a4",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between cybersecurity specializations. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "toId": "http://data.europa.eu/esco/occupation/7086d0ca-1e77-4690-89c9-7ed1a0478fa3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Analysis and data quality are neighboring data roles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-datenanalyst",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two analyst titles in transport data. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two titles for fitness coaching. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "toId": "http://data.europa.eu/esco/occupation/3e6488b6-3ca5-46b9-b380-5cd251d24824",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pilates is a neighboring fitness qualification. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two guide titles. This is not a promotion. Mountain guiding is a separate qualification and is not included."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Interpreting and translation are neighboring language professions. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "toId": "http://data.europa.eu/esco/occupation/9a2147aa-a72f-4f83-8653-c3f50d4e1e73",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sign-language interpreting is a neighboring specialization. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-customer-success-manager",
    "toId": "de-cleanup2026-customer-experience-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two customer-leadership titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-obstbaugaertner",
    "toId": "de-cleanup2026-friedhofsgaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-obstbaugaertner",
    "toId": "de-cleanup2026-baumschulgaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-obstbaugaertner",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-friedhofsgaertner",
    "toId": "de-cleanup2026-baumschulgaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-friedhofsgaertner",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-baumschulgaertner",
    "toId": "de-cleanup2026-zierpflanzengaertner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gardener specializations are chosen in training. Changing Fachrichtung is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "toId": "http://data.europa.eu/esco/occupation/6293a718-3fcd-433f-a010-0899821a51b7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building inspection and bridge inspection are neighboring public-works roles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-elektroniker-energie-gebaeudetechnik",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Neighboring Elektroniker specializations. Changing specialization is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "toId": "de-cleanup2026-palliativpflegefachkraft",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Palliative care is a specialization of nursing. It is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-fashion-buyer",
    "toId": "de-cleanup2026-fashion-merchandiser",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Buying and merchandising are neighboring fashion roles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-taetowierer",
    "toId": "de-cleanup2026-piercer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tattooing and piercing are neighboring crafts. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-kosmetiker",
    "toId": "http://data.europa.eu/esco/occupation/bced9b86-d4e7-42f8-bb47-acb2001b9bd0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move from cosmetics into a treatment specialization. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-kosmetiker",
    "toId": "de-cleanup2026-wimpernstylist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move from cosmetics into a treatment specialization. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-kosmetiker",
    "toId": "de-cleanup2026-augenbrauenstylist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move from cosmetics into a treatment specialization. It is not a promotion."
  },
  {
    "fromId": "de-ausbildung-kosmetiker",
    "toId": "de-cleanup2026-permanent-make-up-artist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move from cosmetics into a treatment specialization. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3e1a2f3c-20d6-4d33-aa6f-63cd2a32698d",
    "toId": "de-cleanup2026-treasury-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Two titles for treasury leadership. This is not a promotion."
  },
  {
    "fromId": "de-ausbildung-zerspanungsmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/02d4f153-8e43-444d-8bd4-8171d49eab12",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Gear machining is a specialization of machining. It is not a promotion."
  }
];

const unlinkedRoleLinks = memoize(function unlinkedRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [...roleRoleLinks(), ...neighboringSpecializationLinks(), ...managementRoleLinks()]
      .map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
    if (link.relationType !== 'advancement' && link.relationType !== 'lateral') {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement or lateral`);
    }
    if (link.relationType === 'advancement' && link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: an advancement link is directed`);
    }
    if (link.relationType === 'lateral' && link.directed !== false) {
      throw new Error(`${link.fromId}|${link.toId}: a neighboring specialization link is undirected`);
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
      throw new Error(`Unlinked-role link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate unlinked-role link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedUnlinkedRoleFilter() {
  return {
    $or: unlinkedRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  unlinkedRoleLinks,
  generatedUnlinkedRoleFilter,
};
