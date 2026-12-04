/**
 * Reviewed links for active roles that still had no link.
 * Weiterentwicklung is a directed advancement.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');
const { managementRoleLinks } = require('./managementRoleLinks');
const { unlinkedRoleLinks } = require('./unlinkedRoleLinks');
const { threeKindRoleLinks } = require('./threeKindRoleLinks');

const LINKS = [
  {
    "fromId": "de-cleanup2026-avionikingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Avionics and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-drohneningenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Drone engineering and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flight test and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugbauingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft design and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugwartungsingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft maintenance engineering and aerospace engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Space engineering and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-raumfahrtsystemingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Space systems and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/24161923-e3e6-4096-b377-f1ee8a7ea31b",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Satellite engineering and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-triebwerksingenieur",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aerospace propulsion and aerospace engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-satellitentechniker",
    "toId": "http://data.europa.eu/esco/occupation/24161923-e3e6-4096-b377-f1ee8a7ea31b",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Satellite engineering usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Aerospace engineering usually needs a degree. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrartechnologieberater",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural technology consulting and precision farming are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-agrarrobotik-spezialist",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Agricultural robotics and precision farming are neighboring technology titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-pflanzenschutzberater",
    "toId": "de-cleanup2026-agrartechnologieberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Crop protection and agricultural technology consulting are neighboring advisory titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from agricultural science into agricultural policy. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02bd7cac-8263-4425-b03d-19001ffe8787",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aquaculture biology and biology are neighboring science titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-tierschutzbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal welfare officer and animal welfare inspector are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-tierheimleiter",
    "toId": "http://data.europa.eu/esco/occupation/93dfef83-579c-4bef-b0ba-d41ee9cbda85",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Shelter management and animal-facility management are neighboring leadership titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/557f9ccc-4e46-4bb2-8d20-272cd978b152",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Veterinary science and biology are neighboring science titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450",
    "toId": "http://data.europa.eu/esco/occupation/557f9ccc-4e46-4bb2-8d20-272cd978b152",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal nutrition and veterinary science are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-tierzuchttechniker",
    "toId": "de-ausbildung-tierpfleger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Animal breeding and animal care are neighboring work. The catalog ranks the keeper as an apprenticeship. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-denkmalpfleger",
    "toId": "http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Heritage conservation and architecture are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-fassadenplaner",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Facade planning and civil engineering are neighboring building titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-lichtplaner",
    "toId": "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Lighting design and interior architecture are neighboring building-design titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ki-berater",
    "toId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "AI consulting and AI engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ki-sicherheitsspezialist",
    "toId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "AI security and AI engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ki-forschungswissenschaftler",
    "toId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "AI research and AI engineering are neighboring titles in the same field. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive quality engineering and quality engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ladeinfrastruktur-techniker",
    "toId": "de-cleanup2026-elektromobilitaetsingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from charging infrastructure into electromobility engineering. That usually needs further qualification."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "toId": "de-cleanup2026-elektromobilitaetsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Autonomous driving and electromobility engineering are neighboring vehicle-technology titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5a067f-6278-4e35-990f-c9b7205a9ff4",
    "toId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Vehicle homologation and automotive quality engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-produktionsmechaniker-automobil",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive production mechanics and industrial mechanics are neighboring trades. The catalog ranks the industrial mechanic as an apprenticeship. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automotive design and industrial design are neighboring design titles. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-berufskraftfahrer",
    "toId": "de-cleanup2026-fuhrpark-flottenmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Fleet management is a usual later post from professional driving. It is not the only path."
  },
  {
    "fromId": "de-cleanup2026-wellness-therapeut",
    "toId": "http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Spa management is a usual later post from wellness therapy. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a",
    "toId": "http://data.europa.eu/esco/occupation/49713da4-4e97-4f82-bd1c-16ce7f9179b7",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Personal styling and makeup are neighboring appearance work. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cosmetic chemistry and chemistry are neighboring laboratory titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Toxicology and chemistry are neighboring laboratory sciences. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cb932c74-c13b-47e9-9a85-318bd8eb2f96",
    "toId": "de-cleanup2026-industriereiniger",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Transport cleaning and industrial cleaning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Civil engineering usually needs a degree. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-bauwerkspruefer",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Structural inspection and building inspection are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-bauphysiker",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Building physics and civil engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c302791c-6864-4ec5-9a6c-2fca38764f0e",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Fire-protection engineering usually needs further qualification. It is a change of direction from inspection, not a promotion."
  },
  {
    "fromId": "de-ausbildung-baugeraetefuehrer",
    "toId": "http://data.europa.eu/esco/occupation/b0480558-269d-4903-9bc7-f390cd6a6964",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The construction-equipment technician qualification is a usual later step in this trade. It is not an engineering degree."
  },
  {
    "fromId": "de-cleanup2026-fachkraft-wdvs",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "External insulation and painting are neighboring surface trades. The catalog ranks the painter as an apprenticeship. Neither is a Meister exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0cca32c2-9308-4927-adb2-14771ab787f0",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quantity surveying and site management are neighboring construction titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Construction sustainability and general sustainability management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Painting and sculpture are neighboring visual arts. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Painting and printmaking are neighboring visual arts. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "toId": "de-ausbildung-keramiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Painting and ceramics are neighboring visual arts. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "toId": "http://data.europa.eu/esco/occupation/06ac0f53-431e-4bc6-acb8-2f5da041b5d3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Music répétiteur and dance répétiteur are neighboring rehearsal titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Choir direction and music teaching are neighboring music roles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Cultural management is a usual later post from cultural affairs. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "toId": "http://data.europa.eu/esco/occupation/6066ed14-ace3-4352-b656-2b621fd7bc88",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Directing a cultural centre is a usual later post from cultural management. It is not automatic."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1de91afd-9da2-47ab-a7e7-19bf931709a4",
    "toId": "http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Special forces is a specialization of the officer career. The catalog ranks the specialist lower. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c94dc5b2-6b23-4915-8de5-a4e6ae86d802",
    "toId": "http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Military and civil pilot qualifications are neighboring. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d",
    "toId": "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Security leadership is a usual later post from security consulting. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1dd7c3cb-2d58-4dad-ae15-c9081174ab7e",
    "toId": "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Online sales channels and e-commerce management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sales account management and key account management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "toId": "de-cleanup2026-geologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental geology and geology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82e37849-30ec-4461-a40e-263d4c984f88",
    "toId": "de-cleanup2026-geologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Palaeontology and geology are neighboring earth sciences. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "toId": "de-cleanup2026-geologe",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Geology as a science usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Business intelligence and data analysis are neighboring analytical titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-change-manager",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Change management and process management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Bid management and purchasing are neighboring commercial titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/aeb7c6bd-22c9-43c2-8551-a1cc2560584f",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Demand planning and logistics analysis are neighboring planning titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0561328b-875b-4ae2-9ba1-9af9049aef01",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Category management is a usual later post from category specialization. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/9f12704c-5e6c-47b0-a866-3b92663e6a4b",
    "toId": "de-cleanup2026-ressourcenmanager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The economy and sustainability resource-manager titles are neighboring. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a9c30651-ccbc-4a80-900c-7880615cdf6e",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Learning and development management is a usual later post from instructional design. The second instructional-design title is the same occupation and is not a second step."
  },
  {
    "fromId": "de-cleanup2026-fahrschullehrer",
    "toId": "http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Driving-school teaching and professional-driver instruction are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-automatisierungstechnik",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Automation and embedded-systems electrical engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-elektroingenieur-automatisierungstechnik",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Electrical automation and manufacturing automation are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Power electronics and electrical energy engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-solarenergieingenieur",
    "toId": "de-cleanup2026-windenergieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Solar and wind engineering are neighboring renewable-energy titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "toId": "de-cleanup2026-solarenergieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geothermal and solar engineering are neighboring renewable-energy titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-windenergieingenieur",
    "toId": "de-cleanup2026-projektentwickler-windenergie",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Wind project development is a usual later post from wind engineering. The catalog ranks both at the same level. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13",
    "toId": "de-cleanup2026-ingenieur-energienetze",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Power generation and energy networks are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f1b89616-5dfe-40d4-8b02-58a6982b1a01",
    "toId": "de-cleanup2026-ingenieur-energienetze",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Substation engineering and energy networks are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "toId": "de-cleanup2026-ingenieur-energienetze",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy infrastructure and energy networks are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ingenieur-energiespeicher",
    "toId": "de-cleanup2026-batterieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy storage and battery engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-batterieingenieur",
    "toId": "http://data.europa.eu/esco/occupation/7648d5d9-cfab-4981-ba82-b66a9a41d37e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Battery engineering and battery simulation are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/06bd6285-13ed-4ea7-90cc-e9638a0600a9",
    "toId": "de-cleanup2026-batterieingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Battery engineering usually needs further qualification. It is a change of direction from production, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-energieinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy informatics and data analysis are neighboring analytical titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "toId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Energy trading and commodity trading are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "toId": "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Water and air quality analysis are neighboring environmental-data titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-hydrologe",
    "toId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Hydrology and water-quality analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Remote sensing and geographic information systems are neighboring spatial-data titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/773cf1de-50a4-42e7-bab1-e68dcbae3f54",
    "toId": "de-cleanup2026-oekologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Conservation science and ecology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "toId": "http://data.europa.eu/esco/occupation/57e87533-e523-4ee5-bf21-94a39fcc279b",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Health, safety, and environment management is a usual later post from safety engineering. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/74d47633-8e9e-4e08-9cba-d2292c211218",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Dangerous-goods advice and safety engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a092cb70-f3e3-4224-98a3-b97c0114de77",
    "toId": "http://data.europa.eu/esco/occupation/43d49e27-302b-439d-bce6-86555527edb5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental health inspection and healthcare inspection are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20",
    "toId": "http://data.europa.eu/esco/occupation/196a4c75-9591-436f-9677-67252df34c22",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "3D pattern development and digital prototyping are neighboring fashion-design titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-financial-data-analyst",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial data analysis and data analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-quantitative-analyst",
    "toId": "de-cleanup2026-financial-data-analyst",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Quantitative analysis and financial data analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Financial risk management and corporate risk management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/659b0ffd-337c-4a1f-82e3-2730812279de",
    "toId": "de-cleanup2026-private-equity-manager",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Venture capital and private equity are neighboring investment titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-geldwaesche-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/a04eedcf-8424-475a-8dc5-f30a9da4b151",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Anti-money-laundering and financial fraud investigation are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea",
    "toId": "http://data.europa.eu/esco/occupation/a04eedcf-8424-475a-8dc5-f30a9da4b151",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Insurance fraud investigation and financial fraud investigation are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1fce1be0-bf52-449b-9a2b-3f2cc710290a",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "People management is a usual later post from compensation analysis. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7bcafcd7-3f35-4a72-849c-c92b334927fd",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Corporate risk management is a usual later post from risk engineering. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    "toId": "de-cleanup2026-lebensmittelchemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food analysis and food chemistry are neighboring laboratory titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelmikrobiologe",
    "toId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food microbiology and microbiology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelwissenschaftler",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food science and food technology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-food-tech-entwickler",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food-technology development and food technology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8606c0fd-c7cb-404d-887f-3a30ef7a81b4",
    "toId": "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sensory science and food analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food packaging and food technology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-ausbildung-winzer",
    "toId": "http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Oenology usually needs further qualification. It is a change of direction from winegrowing, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Food sustainability and general sustainability management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e139b0a3-3bc5-4c33-bfbf-51ac20ac12fa",
    "toId": "de-cleanup2026-medizinischer-technologe-radiologie",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Radiation therapy and radiography are neighboring clinical-technology titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-medizintechniker",
    "toId": "de-cleanup2026-clinical-application-specialist",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Clinical application work is a usual later post from medical-equipment technology. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463",
    "toId": "de-cleanup2026-medizintechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Device reprocessing and medical-equipment technology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    "toId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Art therapy and music therapy are neighboring therapeutic titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "toId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Music therapy and dance therapy are neighboring therapeutic titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/49e4e358-8ba3-4a05-8ef9-abb73156f5f7",
    "toId": "http://data.europa.eu/esco/occupation/a7198837-139d-49c7-8fd0-eb8d8c1ee844",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Chiropractic and osteopathy are neighboring manual-therapy titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2dcb5dad-1902-4051-9023-d725485479a7",
    "toId": "http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Acupuncture and complementary therapy are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976c7f50-7f9e-4347-bbb9-f0dc842046a3",
    "toId": "http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Health psychology and clinical psychology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Sport therapy needs further training. It is a change of direction from fitness coaching, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "toId": "http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from biology into epidemiology. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2b31f745-f04f-4d2c-9692-4715e1448f80",
    "toId": "http://data.europa.eu/esco/occupation/43d49e27-302b-439d-bce6-86555527edb5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Occupational health-and-safety inspection and healthcare inspection are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59",
    "toId": "http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Patent law is a separate qualification. It is a change of direction from intellectual-property consulting, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "toId": "de-cleanup2026-it-sicherheitsberater",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from data protection into IT security consulting. The catalog ranks the consultant lower. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/836f0a96-7546-4003-9fc8-714fc79199d4",
    "toId": "http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Contract engineering and contract management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "toId": "de-cleanup2026-validierungsingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Test engineering and validation engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Calculation and design engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Commissioning and design engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "toId": "de-cleanup2026-industrial-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Process engineering and industrial engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Lean management and process engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-sustainable-manufacturing-engineer",
    "toId": "de-cleanup2026-industrial-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainable manufacturing and industrial engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-industrie-40-spezialist",
    "toId": "de-cleanup2026-industrial-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industry 4.0 and industrial engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-industrial-iot-engineer",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Industrial IoT and IoT development are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-digital-twin-ingenieur",
    "toId": "de-cleanup2026-industrial-data-scientist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Digital-twin engineering and industrial data science are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Surface engineering and materials engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-predictive-maintenance-spezialist",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Maintenance leadership is a usual later post from predictive maintenance. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Quality engineering usually needs further qualification. It is a change of direction from calibration, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b31e404e-9af6-457d-a58a-208f612eeba3",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Mechanical engineering usually needs a degree. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Design engineering usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-techniker-produktionstechnik-datenmanagement",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Process engineering usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3a3fac9d-323e-4ba6-989b-0e1d44e113cc",
    "toId": "http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The ship engineer officer qualification is separate from the mechanic trade. It is a change of direction, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88589d68-b870-440e-8444-32e9935cbbbc",
    "toId": "http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "The ship engineer officer qualification is separate from the marine mechanic trade. It is a change of direction, not a promotion. The two mechanic titles are not linked to each other."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Data analysis is a usual later post from statistical assistance. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ebe936e2-64e7-4777-94d6-42caa5a12409",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Script writing and writing are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Lyric writing and writing are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ce7d3362-5383-47d1-b66f-57b021c3d862",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Audio production and music production are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe",
    "toId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Presenting and news anchoring are neighboring on-air titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/72add02e-ae39-4dfb-8047-ced4c1a347f5",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Picture editing and editorial work are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Fact-checking and editorial work are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3",
    "toId": "http://data.europa.eu/esco/occupation/4d4b243f-6c3b-48c3-a564-2e7f2d592a3c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Costume design and production design are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-motion-designer",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Motion design and illustration are neighboring visual titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-motion-designer",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Creative direction is a usual later post from motion design. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442",
    "toId": "http://data.europa.eu/esco/occupation/19db5ad1-ffbf-41a0-8746-d3878f0d5dbd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Communication studies and media studies are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from technical communication into editorial work. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b322bb4c-bbef-45c2-bd7e-00a97c3ab268",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rust protection and painting are neighboring surface trades. The catalog ranks the painter as an apprenticeship. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cb3432f8-bad7-4703-ba66-dc980a4ce4f7",
    "toId": "http://data.europa.eu/esco/occupation/139fba7b-6c1f-40ee-8acf-78f97e57c905",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Metal recycling and waste management are neighboring titles. The catalog ranks the waste-management role as an apprenticeship. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-mobilitaetsberater",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Mobility management is a usual later post from mobility consulting. It is not the only path."
  },
  {
    "fromId": "de-cleanup2026-bahnverkehrsplaner",
    "toId": "de-cleanup2026-oepnv-planer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rail planning and public-transport planning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-radverkehrsplaner",
    "toId": "de-cleanup2026-oepnv-planer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Cycling planning and public-transport planning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "toId": "de-cleanup2026-bahnverkehrsplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rail systems engineering and rail planning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "toId": "de-cleanup2026-bahnverkehrsplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Rail operations and rail planning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e53e1bd8-7316-4fab-9338-c6a66f50e5b7",
    "toId": "http://data.europa.eu/esco/occupation/6e785f05-969e-4940-aedb-d0f896bb0230",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Flight operations and aircraft dispatch are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-flugzeugabfertiger",
    "toId": "http://data.europa.eu/esco/occupation/3d974e0c-8ed9-47a7-aec2-ebdb34391c87",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Aircraft ground handling and baggage handling are neighboring ramp titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/27a88c48-1d09-4a8c-a82a-a61ea16476d9",
    "toId": "de-cleanup2026-drohneningenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Drone engineering usually needs further qualification. It is a change of direction from drone piloting, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bc1c82a5-0fc3-453f-8537-9d1a6e9e85aa",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Airport planning and civil engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-logistik-automatisierungstechniker",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Automation engineering usually needs further qualification. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-robotik-automatisierungstechniker-logistik",
    "toId": "de-cleanup2026-robotikingenieur",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Robotics engineering usually needs further qualification. It is a change of direction from the logistics technician role, not a promotion."
  },
  {
    "fromId": "de-cleanup2026-polymerchemiker",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Polymer chemistry and chemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-umweltchemiker",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Environmental chemistry and chemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-geochemiker",
    "toId": "de-cleanup2026-chemiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Geochemistry and chemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "toId": "http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biochemical engineering and biochemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Microbiology and biology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-molekularbiologe",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Molecular biology and biology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "toId": "de-cleanup2026-molekularbiologe",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Genetics and molecular biology are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-materialphysiker",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Materials physics and materials engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-photonikingenieur",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Photonics and optical engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ingenieur-fuer-physik",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Applied physics engineering and physics are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-praeparationstechnischer-assistent",
    "toId": "http://data.europa.eu/esco/occupation/a78d8e2b-fe31-447f-8694-38ed7198d143",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Scientific preparation and specimen preparation are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-ngo-programmmanager",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "NGO programme management and grant programme management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "toId": "http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biopharmaceutical science and biochemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085",
    "toId": "de-cleanup2026-chemieingenieur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Pharmaceutical engineering and chemical engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    "toId": "de-cleanup2026-bauphysiker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Acoustical engineering and building physics are neighboring applied-physics titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1738173e-ef9c-4222-88c8-b6aa9bad3cf7",
    "toId": "http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Biophysics and biochemistry are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01205776-db8d-4588-a6a6-56d0b9c660a9",
    "toId": "http://data.europa.eu/esco/occupation/5cff1eee-9027-4064-8a26-35b1877e4eb3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Public-housing management is a usual later post from housing policy work. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "toId": "http://data.europa.eu/esco/occupation/070e94a8-a933-4557-9b95-fefe7f4f1763",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leading a public employment service is a usual later post from labour-market policy. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Policy management and public affairs are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-egovernment-spezialist",
    "toId": "http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from e-government into digital transformation. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "toId": "de-cleanup2026-stadtplaner",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Land planning and urban planning are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9f67d41-5e35-49c1-82a4-05ed94fbc3ab",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Weights-and-measures inspection and calibration are neighboring metrology titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e16c2422-1323-4d8a-bd0f-c7584de70be1",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Category management is a usual later post from pricing. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "IoT development and software development are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Application engineering and software development are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/07e60525-1aad-4099-aaf3-2c7014c92212",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Integration engineering and software development are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/04ba4d6c-957d-417f-bf63-5b9e015a9f86",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Software analysis and software development are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "toId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Computer hardware and chip design are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "toId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sensor engineering and computer hardware are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0c448a27-10ec-43ba-b880-d9938bade424",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Digital forensics and cybersecurity engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-it-sicherheitsberater",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "IT security consulting and cybersecurity engineering are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/cdd3d773-75a4-4f35-bd1d-1ac720afcf9d",
    "toId": "de-cleanup2026-compliance-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Compliance management is a usual later post from IT audit. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1562c7a3-c7d9-419d-b9b6-db26610bcf84",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Data-warehouse design and data analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/24135b84-cbdd-4d42-9ed2-02fd982d15b2",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from blockchain architecture into general software development. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sports administration and sports-facility management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-immobilien",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Real-estate sustainability and general sustainability management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Tourism sustainability and general sustainability management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Sustainability policy and sustainability management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "A change of direction from environmental education into cultural education. It is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Smart-city consulting and e-government are neighboring digital-public titles. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0f898624-9b89-41ba-adcf-9360ade85a62",
    "toId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Water conservation and water-quality analysis are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-telekommunikationstechniker",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Telecommunications engineering usually needs a degree. It is a change of direction from the technician role, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8cc90646-fc23-445f-a95f-e28e6b5d5a05",
    "toId": "de-cleanup2026-guest-relations-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Guest relations is a usual later post from guest activities. It is not the only path."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6aef7360-8c4a-4e1a-a402-b1e207101dc8",
    "toId": "http://data.europa.eu/esco/occupation/53cdd34e-22f2-41bd-b3c7-de22bf9bbcae",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Campsite management and accommodation management are neighboring titles. Neither is a promotion."
  },
  {
    "fromId": "de-cleanup2026-tourismusentwickler",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Tourism management is a usual later post from tourism development. It is not the only path."
  },
  {
    "fromId": "de-cleanup2026-holzbauingenieur",
    "toId": "http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Timber construction and wood technology are neighboring engineering titles. Neither is a promotion. The carpentry trade stays on its technician and Meister path."
  },
  {
    "fromId": "de-cleanup2026-holzwerkstofftechniker",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "relationType": "adjacent",
    "directed": true,
    "strength": 2,
    "reason": "Materials engineering usually needs further qualification. It is a change of direction from wood-based materials, not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/96186698-f79d-423a-9652-a2a58085d5f1",
    "toId": "de-ausbildung-maler-und-lackierer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Wood painting and painting are neighboring surface trades. The catalog ranks the painter as an apprenticeship. Neither is a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ad7bbc92-d5cb-4b64-a1a3-efc593afd437",
    "toId": "de-cleanup2026-holzwerkstofftechniker",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "Lumber grading and wood-based materials are neighboring titles. Neither is a promotion."
  }
];

const remainingUnlinkedRoleLinks = memoize(function remainingUnlinkedRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    [
      ...roleRoleLinks(),
      ...neighboringSpecializationLinks(),
      ...managementRoleLinks(),
      ...unlinkedRoleLinks(),
      ...threeKindRoleLinks(),
    ].map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Remaining unlinked role link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate remaining unlinked role link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedRemainingUnlinkedRoleFilter() {
  return {
    $or: remainingUnlinkedRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  remainingUnlinkedRoleLinks,
  generatedRemainingUnlinkedRoleFilter,
};
