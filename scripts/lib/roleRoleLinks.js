/**
 * Reviewed links from a role to a role.
 * Both ends are active roles: simulationExcluded is not true.
 * Strength 3 is the recognized next step, including a Meister and a staged apprenticeship.
 * Strength 2 is a usual step that is not the only path.
 * The lateral link is undirected. Endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');

const LINKS = [
  {
    "fromId": "de-ausbildung-dachdecker",
    "toId": "http://data.europa.eu/esco/occupation/66dc9349-6ca3-4ce4-9865-40686234d752",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-geruestbauer",
    "toId": "http://data.europa.eu/esco/occupation/2ea3070e-3d0b-4de6-b5bd-fe4a04649b04",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-glaser",
    "toId": "http://data.europa.eu/esco/occupation/ceb9910a-1174-4926-82c9-5afee2bd3702",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-maurer",
    "toId": "http://data.europa.eu/esco/occupation/046574a1-9bb3-4a80-8a7b-83dc7db1dae2",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-stuckateur",
    "toId": "http://data.europa.eu/esco/occupation/aecb033a-2be8-459c-bbdc-87bbae922894",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "toId": "http://data.europa.eu/esco/occupation/0181835d-dd00-49e2-9fc4-e1382a65957f",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-schornsteinfeger",
    "toId": "http://data.europa.eu/esco/occupation/4305327d-3537-4dfb-a913-bce6614362f1",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-tischler",
    "toId": "http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-zimmerer",
    "toId": "de-cleanup2026-holzbau-meister",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Holzbau-Meister is the master qualification of the carpentry trade."
  },
  {
    "fromId": "de-ausbildung-bauwerksmechaniker-abbruch-betontrenntechnik",
    "toId": "http://data.europa.eu/esco/occupation/9defc0f8-3eed-4a56-80e1-d534983aff4f",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-textilreiniger",
    "toId": "de-cleanup2026-textilreinigungsmeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Meister qualification is the recognized step up from this trade."
  },
  {
    "fromId": "de-ausbildung-anlagenmechaniker-shk",
    "toId": "de-cleanup2026-installateur-heizungsbauermeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The Installateur- und Heizungsbauermeister is the master qualification of sanitary, heating, and air-conditioning mechanics."
  },
  {
    "fromId": "de-ausbildung-klempner",
    "toId": "de-cleanup2026-installateur-heizungsbauermeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A related plumbing trade. The catalog master is the sanitary and heating master, not a separate Klempner master."
  },
  {
    "fromId": "de-ausbildung-industriemechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-mechatroniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-werkzeugmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-konstruktionsmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-fertigungsmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-anlagenmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-produktionstechnologe",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-zerspanungsmechaniker",
    "toId": "de-cleanup2026-industriemeister",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The Industriemeister is the usual master qualification after this industrial trade. No intermediate role sits between them in the catalog."
  },
  {
    "fromId": "de-ausbildung-hochbaufacharbeiter",
    "toId": "de-ausbildung-maurer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Hochbau training. Hochbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-hochbaufacharbeiter",
    "toId": "de-ausbildung-beton-stahlbetonbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Hochbau training. Hochbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-hochbaufacharbeiter",
    "toId": "de-ausbildung-feuerungs-schornsteinbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Hochbau training. Hochbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-ausbaufacharbeiter",
    "toId": "de-ausbildung-fliesen-platten-mosaikleger",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Ausbau training. Ausbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-ausbaufacharbeiter",
    "toId": "de-ausbildung-estrichleger",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Ausbau training. Ausbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-ausbaufacharbeiter",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Ausbau training. Ausbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-ausbaufacharbeiter",
    "toId": "de-ausbildung-stuckateur",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Ausbau training. Ausbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-ausbaufacharbeiter",
    "toId": "de-ausbildung-trockenbaumonteur",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Ausbau training. Ausbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-tiefbaufacharbeiter",
    "toId": "de-ausbildung-strassenbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Tiefbau training. Tiefbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-tiefbaufacharbeiter",
    "toId": "de-ausbildung-kanalbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Tiefbau training. Tiefbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-tiefbaufacharbeiter",
    "toId": "de-ausbildung-rohrleitungsbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Tiefbau training. Tiefbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-tiefbaufacharbeiter",
    "toId": "de-ausbildung-spezialtiefbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Tiefbau training. Tiefbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-tiefbaufacharbeiter",
    "toId": "de-ausbildung-brunnenbauer",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The third year of the Tiefbau training. Tiefbaufacharbeiter is the two-year stage of this trade."
  },
  {
    "fromId": "de-ausbildung-isolierfacharbeiter",
    "toId": "de-ausbildung-waerme-kaelte-schallschutzisolierer",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The older two-year insulation stage continues into the insulation trade. Ausbaufacharbeiter is the current staged entry."
  },
  {
    "fromId": "de-ausbildung-industrieelektriker",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The two-year industrial electrician continues into industrial electrical work."
  },
  {
    "fromId": "de-ausbildung-industrieelektriker",
    "toId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The two-year industrial electrician can also continue into automation. The link uses the apprenticeship entry of that occupation."
  },
  {
    "fromId": "de-ausbildung-fachlagerist",
    "toId": "de-ausbildung-fachkraft-lagerlogistik",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The two-year training is credited toward this longer occupation."
  },
  {
    "fromId": "de-ausbildung-verkaeufer",
    "toId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The two-year training is credited toward this longer occupation."
  },
  {
    "fromId": "de-ausbildung-servicekraft-schutz-sicherheit",
    "toId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The two-year training is credited toward this longer occupation."
  },
  {
    "fromId": "de-ausbildung-chemielaborjungwerker",
    "toId": "de-ausbildung-chemielaborant",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The junior chemical-lab worker is the entry stage of the chemical laboratory assistant."
  },
  {
    "fromId": "de-ausbildung-produktionsfachkraft-chemie",
    "toId": "de-ausbildung-chemikant",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Chemical production work continues into the chemical-plant operator occupation. It is a related trade, not an automatic third year."
  },
  {
    "fromId": "de-ausbildung-fachkraft-kueche",
    "toId": "de-ausbildung-koch",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Kitchen assistance is credited toward the cook apprenticeship. It is not an automatic promotion."
  },
  {
    "fromId": "de-ausbildung-aenderungsschneider",
    "toId": "de-ausbildung-massschneider",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Alterations work is a shorter route into bespoke tailoring."
  },
  {
    "fromId": "de-ausbildung-aenderungsschneider",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Alterations work is a shorter route into fashion tailoring."
  },
  {
    "fromId": "de-ausbildung-textil-und-modenaeher",
    "toId": "de-ausbildung-textil-und-modeschneider",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Production sewing is the usual route into the tailor occupation. Both are ranked at entry level."
  },
  {
    "fromId": "de-ausbildung-schuhfertiger",
    "toId": "de-ausbildung-massschuhmacher",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Shoe production is the usual route into bespoke shoemaking. Both are ranked at entry level."
  },
  {
    "fromId": "de-ausbildung-fachkraft-metalltechnik",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The two-year metal trade continues into machining."
  },
  {
    "fromId": "de-ausbildung-fachkraft-metalltechnik",
    "toId": "de-ausbildung-werkzeugmechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The two-year metal trade continues into toolmaking."
  },
  {
    "fromId": "de-ausbildung-fachkraft-metalltechnik",
    "toId": "de-ausbildung-konstruktionsmechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The two-year metal trade continues into construction mechanics."
  },
  {
    "fromId": "de-ausbildung-fachkraft-metalltechnik",
    "toId": "de-ausbildung-stanz-und-umformmechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The two-year metal trade continues into stamping and forming."
  },
  {
    "fromId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-industriemechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Machine operation often continues into industrial mechanics. Several other trades are also open."
  },
  {
    "fromId": "de-ausbildung-maschinen-und-anlagenfuehrer",
    "toId": "de-ausbildung-zerspanungsmechaniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Machine operation often continues into machining. Several other trades are also open."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/046574a1-9bb3-4a80-8a7b-83dc7db1dae2",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Site management is a usual step after the masonry master qualification."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "toId": "http://data.europa.eu/esco/occupation/ba3bacd4-73e9-4861-a9c0-f89f1f28055a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-elektroanlagenmonteur",
    "toId": "http://data.europa.eu/esco/occupation/269c47e7-9017-4aa6-bce8-49e89a696a64",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Installation work continues into electrical work on building sites."
  },
  {
    "fromId": "de-ausbildung-gebaeudereiniger",
    "toId": "de-cleanup2026-objektleiter-gebaeudereinigung",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-textilreinigungsmeister",
    "toId": "http://data.europa.eu/esco/occupation/0da51178-e386-4534-ae71-15ba789ad756",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-installateur-heizungsbauermeister",
    "toId": "http://data.europa.eu/esco/occupation/0763c810-8ac6-4e39-867d-780a11af26e0",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kraftfahrzeugmechatroniker",
    "toId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The technician qualification is the usual further step after motor-vehicle mechatronics."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4ad4024e-d1d3-4dea-b6d1-2c7948111dce",
    "toId": "http://data.europa.eu/esco/occupation/264b00c9-84d0-4dc9-b590-aed2cea2b904",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-holzmechaniker",
    "toId": "de-cleanup2026-holztechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The state-certified wood technician is a recognized further qualification after this trade. It is not a university degree."
  },
  {
    "fromId": "de-ausbildung-holzbearbeitungsmechaniker",
    "toId": "de-cleanup2026-holztechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The state-certified wood technician is a recognized further qualification after wood machining. It is not a university degree."
  },
  {
    "fromId": "de-ausbildung-textil-und-modeschneider",
    "toId": "http://data.europa.eu/esco/occupation/2bf5169b-2c89-451a-9274-e2b4bc1f9487",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Clothing technology is the usual technical step after fashion tailoring. It is not a university degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7aedaa07-3884-4c5b-88f9-80997b2aa54b",
    "toId": "http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7ddb68a-beba-4aa9-b5cb-d174d70ea724",
    "toId": "http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Welding inspection is a usual route into welding coordination."
  },
  {
    "fromId": "de-cleanup2026-industriemeister",
    "toId": "de-cleanup2026-produktionsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "toId": "http://data.europa.eu/esco/occupation/109e0a5d-203d-4af6-8f70-692111335ec3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Quality management is the usual lead step from quality engineering in manufacturing."
  },
  {
    "fromId": "de-cleanup2026-instandhaltungstechniker",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-bergbautechnologe",
    "toId": "http://data.europa.eu/esco/occupation/107d21c6-973b-411c-89fd-69da48d29ada",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Mine operations leadership is the lead step from mining technology. The mining engineer is a separate degree and is not linked."
  },
  {
    "fromId": "de-ausbildung-landwirt",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-landwirt",
    "toId": "http://data.europa.eu/esco/occupation/1f8314c2-01bd-4af4-babc-04d7034591b8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The state-certified agricultural technician is a recognized further qualification. Taking over the farm is the other usual step."
  },
  {
    "fromId": "de-ausbildung-fachkraft-agrarservice",
    "toId": "de-ausbildung-landwirt",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Agricultural service work continues into farming. It is related experience, not an automatic third year."
  },
  {
    "fromId": "de-ausbildung-winzer",
    "toId": "http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6630d23f-4c8e-4855-abb0-8ca1e72c74ba",
    "toId": "de-ausbildung-pferdewirt",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Horse care continues into the skilled horse-keeping occupation."
  },
  {
    "fromId": "de-ausbildung-pferdewirt",
    "toId": "http://data.europa.eu/esco/occupation/5734feab-60be-4f11-8e3f-e983ca6fb07a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-fischwirt",
    "toId": "http://data.europa.eu/esco/occupation/270528cf-2bf9-463d-aeaa-d169b1f767c1",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The fisher role is the usual working step after the fish-farming apprenticeship."
  },
  {
    "fromId": "de-ausbildung-forstwirt",
    "toId": "http://data.europa.eu/esco/occupation/699057b7-7aeb-4b5c-bb90-01d935ff32c1",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Forest-machine operation is a usual skilled step after forestry work. The forester is a separate degree and is not linked."
  },
  {
    "fromId": "de-ausbildung-tierpfleger",
    "toId": "de-cleanup2026-tierheimleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-koch",
    "toId": "http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "Head of kitchen is the recognized next title in this occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/01484951-15e6-4b88-a20f-1201868d36a0",
    "toId": "de-cleanup2026-food-beverage-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-hotelfachmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82025c02-9082-416c-998b-f51eb0359ee6",
    "toId": "de-cleanup2026-guest-relations-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-guest-relations-manager",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-hotelmanagement",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Hotel management training leads toward running the hotel. Reception is the other route in."
  },
  {
    "fromId": "de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/53ed8787-3423-4843-8c63-7be1877d29e2",
    "toId": "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-fachkraft-systemgastronomie",
    "toId": "http://data.europa.eu/esco/occupation/d5eb6150-bbff-4a9c-9d0c-21eab4dbe2b6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "System catering trains toward running a restaurant unit."
  },
  {
    "fromId": "de-ausbildung-veranstaltungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-hauswirtschafter",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "Household-services leadership is the recognized qualification above this apprenticeship."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bf7d8b16-4e2c-48ef-b44e-dc25b2d0ab61",
    "toId": "http://data.europa.eu/esco/occupation/2f5e38a0-6578-4665-bdbd-e2ab505be140",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Barista work is the usual entry before bar work. The catalog ranks both at the same level."
  },
  {
    "fromId": "de-ausbildung-friseur",
    "toId": "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The catalog has no Friseurmeister. Senior styling is the closest step up from hairdressing."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82dea303-26e1-4bbc-a07c-cff3cac6b50e",
    "toId": "http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kosmetiker",
    "toId": "http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/87d0795a-d41f-47ee-979f-0ab7d73836e7",
    "toId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The nursing professional qualification is the recognized step after nursing assistance."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "toId": "http://data.europa.eu/esco/occupation/36494988-69d2-4420-9db4-eb56605ac983",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A specialist nursing qualification. It is further training, not an automatic promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "toId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/36494988-69d2-4420-9db4-eb56605ac983",
    "toId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Specialist nursing is a usual route into running a care home."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a care home can continue into running a larger health facility."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/976f752c-5f10-42ca-84fb-89aa529af04f",
    "toId": "de-cleanup2026-rettungssanitaeter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A common further qualification. It is a new license, not an automatic promotion."
  },
  {
    "fromId": "de-cleanup2026-rettungssanitaeter",
    "toId": "http://data.europa.eu/esco/occupation/0b5dfc02-b825-4445-811d-d39ed442657e",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The paramedic qualification is the recognized next license after the rescue-medic role."
  },
  {
    "fromId": "de-ausbildung-medizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Practice management is a recognized further qualification for medical assistants."
  },
  {
    "fromId": "de-ausbildung-zahnmedizinischer-fachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Practice management is a recognized further qualification for dental assistants."
  },
  {
    "fromId": "de-ausbildung-augenoptiker",
    "toId": "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A common further qualification. It is a new license, not an automatic promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1978c6ff-37b4-48f1-9aa6-88b9c568f74f",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A common further qualification. It is a new license, not an automatic promotion."
  },
  {
    "fromId": "de-cleanup2026-apotheker",
    "toId": "http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Industry pharmacy is a usual later setting for a licensed pharmacist."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "toId": "de-cleanup2026-clinical-research-associate",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-clinical-research-associate",
    "toId": "de-cleanup2026-clinical-research-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-pharmakant",
    "toId": "de-cleanup2026-verfahrenstechniker-pharma",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Pharmaceutical production continues into pharmaceutical process technology."
  },
  {
    "fromId": "de-ausbildung-steuerfachangestellter",
    "toId": "http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The tax-advisor exam is the professional title this apprenticeship is built toward."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1f665529-96e9-46c1-99f4-9ffbf9ffa036",
    "toId": "http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The auditor exam is the professional title this assistant role is built toward."
  },
  {
    "fromId": "de-ausbildung-bankkaufmann",
    "toId": "de-cleanup2026-firmenkundenberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Corporate-client advice is a usual step after the bank apprenticeship."
  },
  {
    "fromId": "de-ausbildung-bankkaufmann",
    "toId": "http://data.europa.eu/esco/occupation/5e4d156a-1f05-4b2c-b0f0-5abb82d52ed6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Retail-client advice is a usual step after the bank apprenticeship. The catalog ranks that advisor at lead level."
  },
  {
    "fromId": "de-cleanup2026-firmenkundenberater",
    "toId": "de-cleanup2026-bankfilialleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5e4d156a-1f05-4b2c-b0f0-5abb82d52ed6",
    "toId": "de-cleanup2026-bankfilialleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Branch management is the lead step from retail advice. The catalog ranks both at the same level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "toId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ab5a5073-453c-4a93-aff7-345a19f8b954",
    "toId": "http://data.europa.eu/esco/occupation/32fafe2c-0099-4852-889e-46614ce9a9ae",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Credit review is the other usual route into credit management."
  },
  {
    "fromId": "de-cleanup2026-finanzmarktanalyst",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The next seniority of the same analytical occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "toId": "http://data.europa.eu/esco/occupation/ade351da-7bda-424e-8682-bbdcab2a25be",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Payroll is a usual specialization of bookkeeping."
  },
  {
    "fromId": "de-ausbildung-investmentfondskaufmann-frau",
    "toId": "de-cleanup2026-fondsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-broker",
    "toId": "http://data.europa.eu/esco/occupation/3b6d4443-4518-4fb3-ae44-188a958e328d",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/38d9c76b-1a7b-4d65-879b-733ae7e9364e",
    "toId": "http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/21de0f3b-a71a-4263-a9ba-90c5f3721b4d",
    "toId": "http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Financial planning is the other usual route into wealth management."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3f277813-3cab-4c5d-bfeb-613e449b31c5",
    "toId": "de-cleanup2026-immobilienfinanzierungsberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-oekonom",
    "toId": "de-cleanup2026-geldpolitik-oekonom",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Monetary-policy economics is a usual specialization of this economist role."
  },
  {
    "fromId": "de-cleanup2026-zentralbank-analyst",
    "toId": "de-cleanup2026-geldpolitik-oekonom",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "toId": "de-cleanup2026-versicherungsberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen",
    "toId": "http://data.europa.eu/esco/occupation/a198de8c-24b1-4002-982f-a57ae6d6c19c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Insurance brokerage is the other usual step after this apprenticeship."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a198de8c-24b1-4002-982f-a57ae6d6c19c",
    "toId": "http://data.europa.eu/esco/occupation/594170bc-5663-40b0-97ef-c9f1ad51b2a0",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    "toId": "http://data.europa.eu/esco/occupation/01a83071-6533-4675-b2da-f0c6d02669f5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-lebensmittelkontrolleur",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53",
    "toId": "http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Moving in-house is a usual later step for an attorney. It is not a new qualification."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e",
    "toId": "http://data.europa.eu/esco/occupation/d2ff134e-b41a-4fa3-aceb-1b9f5f5cf015",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "School leadership is open to this teaching post. A further qualification is usually required."
  },
  {
    "fromId": "de-cleanup2026-realschullehrer",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "School leadership is open to this teaching post. A further qualification is usually required."
  },
  {
    "fromId": "de-cleanup2026-gymnasiallehrer",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "School leadership is open to this teaching post. A further qualification is usually required."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "School leadership is open to this teaching post. A further qualification is usually required."
  },
  {
    "fromId": "de-cleanup2026-foerderschullehrer",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "School leadership is open to this teaching post. A further qualification is usually required."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/55d60ead-0343-4008-b9e4-fb4b5a179c83",
    "toId": "de-cleanup2026-kindheitspaedagoge",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A common further qualification. It is a new license, not an automatic promotion."
  },
  {
    "fromId": "de-cleanup2026-berufsausbilder",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-pruefer-ausbildung",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Examining apprentices is a usual route into leading the training function."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "toId": "de-cleanup2026-learning-development-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Adult education is a usual route into learning-and-development leadership."
  },
  {
    "fromId": "de-ausbildung-fachkraft-arbeitsmarktdienstleistungen",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Career guidance is a usual later role in the employment service after this apprenticeship."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4fa660b3-ab97-4a99-ad73-ce3c2612f2c3",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A common further qualification. It is a new license, not an automatic promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "toId": "http://data.europa.eu/esco/occupation/b73f4ce5-13fa-43a0-bbf6-01d7315849b8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "toId": "http://data.europa.eu/esco/occupation/0d423a2e-6fb7-4704-8544-bd6c522b3c62",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Child-protection work is a regulated add-on qualification in social work."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "toId": "http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/1d6fbb43-f4c7-4839-8099-55eae5d424a5",
    "toId": "http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "toId": "de-cleanup2026-monitoring-evaluationsmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The next seniority of the same monitoring occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc",
    "toId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Criminal investigation is a usual later assignment after uniformed police work."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc",
    "toId": "http://data.europa.eu/esco/occupation/6b304370-0112-4881-a1bd-27d8df645d00",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Police training is a usual later assignment. It is not a promotion every officer takes."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/88721b6c-d2ce-41c6-8878-73c0d3aacf39",
    "toId": "http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817",
    "toId": "http://data.europa.eu/esco/occupation/a05d0a6d-7b60-445a-8dcb-282c7d5a6852",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312",
    "toId": "http://data.europa.eu/esco/occupation/6db9eeae-aef5-4f56-913d-4650e4c720c6",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-bestattungsfachkraft",
    "toId": "http://data.europa.eu/esco/occupation/857ed740-f4ae-43d0-8295-d6181f1d7eed",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-fachkraft-schutz-sicherheit",
    "toId": "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/37442765-f7bb-4ccd-9de1-4790296f3d37",
    "toId": "http://data.europa.eu/esco/occupation/e9507d34-c70f-474f-a4a3-d2cbfe50f6e9",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The next seniority of the same security-leadership occupation."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-bueromanagement",
    "toId": "http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "toId": "http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Executive assistance is the other usual route into running an office."
  },
  {
    "fromId": "de-ausbildung-personaldienstleistungskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/d8ed1703-9c03-4ea0-83cc-b6169bc54ffd",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "toId": "http://data.europa.eu/esco/occupation/a6e8a6bf-9209-4d19-a131-a8b6431e0f75",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "toId": "de-cleanup2026-operations-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/94e0bedd-e56e-42be-a5a4-b74a260f437c",
    "toId": "http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "General management is a usual later step from running a department. It is not automatic."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c64a6e4e-5b38-4f93-b26d-aded817aeaf3",
    "toId": "http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The deputy is the usual step into the managing-director role. The catalog ranks both at lead level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "toId": "http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5c1eba1e-7820-4287-9746-4c5906320100",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The next title in this sales occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Business development is a usual route into sales leadership."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "toId": "http://data.europa.eu/esco/occupation/2d3d7188-47ab-49b9-9045-e452d9db06f1",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/13d1b2b4-99dd-44da-9734-c9f74bae18f7",
    "toId": "http://data.europa.eu/esco/occupation/725090a7-9943-4dae-8079-a6999d21ddba",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-sales-development-representative",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-aussendienstmitarbeiter",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-innendienstmitarbeiter-vertrieb",
    "toId": "de-cleanup2026-aussendienstmitarbeiter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Inside sales often moves to field sales. The catalog ranks both at the same level."
  },
  {
    "fromId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "toId": "de-cleanup2026-key-account-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Technical sales is a usual route into key-account work."
  },
  {
    "fromId": "de-ausbildung-immobilienkaufmann-frau",
    "toId": "http://data.europa.eu/esco/occupation/8ec8df02-e9dd-43b7-b416-5846ae0414ab",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Brokerage is a usual step after the real-estate apprenticeship."
  },
  {
    "fromId": "de-ausbildung-immobilienkaufmann-frau",
    "toId": "de-cleanup2026-immobilienverwalter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Property management is the other usual step after the real-estate apprenticeship."
  },
  {
    "fromId": "de-cleanup2026-immobilienverwalter",
    "toId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-cleanup2026-projektmanager-immobilien",
    "toId": "http://data.europa.eu/esco/occupation/b9711647-463f-4991-a858-d5de66ff2f83",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Property development is a usual later step from real-estate project management."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-einzelhandel",
    "toId": "http://data.europa.eu/esco/occupation/0917ab6b-18a8-4cfd-8e7a-843b88cf9457",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-drogist",
    "toId": "http://data.europa.eu/esco/occupation/d871af8b-f6d7-4377-b609-d422afe3b5de",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-e-commerce",
    "toId": "http://data.europa.eu/esco/occupation/586fe133-1987-41f4-b89a-f39d4bc58e1e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Application development is a usual skilled step after this apprenticeship. It is not the computer-science degree."
  },
  {
    "fromId": "de-ausbildung-fachinformatiker",
    "toId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "System integration is the other usual skilled step after this apprenticeship."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/aaeec9a7-dc57-4485-890c-86b3eef735f9",
    "toId": "http://data.europa.eu/esco/occupation/3e7bf729-4442-4b9f-ad5e-83111963795c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Helpdesk work is the usual entry before network support. The catalog ranks both at the same level."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-it-system-management",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Enterprise architecture is a usual later step for a software developer. It is one of several."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "IT project leadership is a usual later step for a software developer. It is one of several."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7",
    "toId": "http://data.europa.eu/esco/occupation/7754d570-9519-48c2-b1c9-8e165f8bca0f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f0ca39a8-1e30-487c-95f9-ef2d5e734adc",
    "toId": "http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b",
    "toId": "http://data.europa.eu/esco/occupation/a28dff76-74df-46ee-929f-d1fffbb63cd7",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-netzwerktechniker",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Network engineering is the closest higher title in the catalog. The German Ingenieur title usually needs a degree, so this is a possible step rather than a master-craft promotion."
  },
  {
    "fromId": "de-ausbildung-informationselektroniker",
    "toId": "de-cleanup2026-telekommunikationstechniker",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Telecommunications craft training continues into telecommunications technician work."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Marketing management is the generalist step up. The specialist manager roles are sideways, not rungs between these two."
  },
  {
    "fromId": "de-cleanup2026-social-media-content-creator",
    "toId": "de-cleanup2026-social-media-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A brand lead can move into heading marketing. It is one of several specialist routes."
  },
  {
    "fromId": "de-cleanup2026-performance-marketing-manager",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A performance-marketing lead can move into heading marketing. It is one of several specialist routes."
  },
  {
    "fromId": "de-cleanup2026-social-media-manager",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A social-media lead can move into heading marketing. It is one of several specialist routes."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "Editor is the next title after editorial assistance."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "toId": "http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "toId": "http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Editing a newsroom is a usual later step from reporting. The editor role is the other route."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "toId": "http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "Director is the next title after assistant director."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "toId": "http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-mediengestalter-digital-und-print",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-mediengestalter-bild-und-ton",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Sound and picture production continues into recording work."
  },
  {
    "fromId": "de-ausbildung-fotograf",
    "toId": "http://data.europa.eu/esco/occupation/480d2853-db07-43d4-847f-7ffdd8d368f5",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Choreography is a usual later role for a dancer. The catalog ranks both at mid-level."
  },
  {
    "fromId": "de-ausbildung-fachkraft-lagerlogistik",
    "toId": "de-cleanup2026-warehouse-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung",
    "toId": "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/39803100-c338-4f01-ad2c-085d488920ca",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-logistikplaner",
    "toId": "de-cleanup2026-logistikmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Logistics planning is a usual route into logistics management."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-gross-aussenhandel",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-berufskraftfahrer",
    "toId": "http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Training professional drivers is a usual later qualification after driving."
  },
  {
    "fromId": "de-ausbildung-fachkraft-fahrbetrieb",
    "toId": "http://data.europa.eu/esco/occupation/00cee175-1376-43fb-9f02-ba3d7a910a58",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Passenger driving is a usual step after this transport apprenticeship."
  },
  {
    "fromId": "de-ausbildung-binnenschiffer",
    "toId": "de-ausbildung-binnenschifffahrtskapitaen",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The inland captain license is the step up from inland navigation. The catalog still ranks the captain at entry level."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f20d3ae6-baeb-482c-b68d-c2fb115e5dde",
    "toId": "http://data.europa.eu/esco/occupation/95f56fc4-99f9-49da-b942-1dfbc857e933",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "Purser is the next cabin rank."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/476420bb-2577-4f79-ad32-186f19c4fd02",
    "toId": "http://data.europa.eu/esco/occupation/b3b32930-05f0-4b2e-93bf-34d1e3f89a3b",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "A flight instructor rating follows a pilot license."
  },
  {
    "fromId": "de-ausbildung-fluggeraetmechaniker",
    "toId": "http://data.europa.eu/esco/occupation/036dc42f-bd4d-4533-a3cc-fcd313227ce3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Aircraft assembly is a usual skilled step after aircraft mechanics."
  },
  {
    "fromId": "de-ausbildung-leichtflugzeugbauer",
    "toId": "http://data.europa.eu/esco/occupation/036dc42f-bd4d-4533-a3cc-fcd313227ce3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Light-aircraft building continues into aircraft assembly."
  },
  {
    "fromId": "de-ausbildung-luftverkehrskaufmann",
    "toId": "de-cleanup2026-airport-operations-manager",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-verkehrsservice",
    "toId": "de-cleanup2026-kundenberater-oeffentlicher-verkehr",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-eisenbahner-zugverkehrssteuerung",
    "toId": "http://data.europa.eu/esco/occupation/a2fa73d0-7e51-456f-95c6-90f126f52ab8",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-tourismuskaufmann",
    "toId": "de-cleanup2026-reiseberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-kaufmann-frau-tourismus-freizeit",
    "toId": "de-cleanup2026-reiseberater",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Leisure and tourism training is the other route into travel advice."
  },
  {
    "fromId": "de-cleanup2026-reiseberater",
    "toId": "http://data.europa.eu/esco/occupation/9358775a-3769-4327-bf25-6c0d9d69d192",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-sportfachmann",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-sport-und-fitnesskaufmann",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Fitness retail and studio training continues into fitness instruction."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-servicetechniker-photovoltaikanlagen",
    "toId": "http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6d823dbb-4008-4fb7-b98d-f9d934478647",
    "toId": "de-cleanup2026-projektleiter-solarenergie",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "Running a solar plant can continue into leading solar projects."
  },
  {
    "fromId": "de-cleanup2026-windenergietechniker",
    "toId": "de-cleanup2026-servicetechniker-windenergieanlagen",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The next seniority of wind-turbine service."
  },
  {
    "fromId": "de-cleanup2026-servicetechniker-energieanlagen",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-cleanup2026-klimaschutzbeauftragter",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "relationType": "advancement",
    "directed": true,
    "strength": 3,
    "reason": "The next seniority of the same climate-protection occupation."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/e8461d2e-3d75-477c-93a2-ea8d342bb55b",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "A usual next post in this occupation. It is not the only move, and it is not a new degree."
  },
  {
    "fromId": "de-ausbildung-umwelttechnologe-abwasserbewirtschaftung",
    "toId": "http://data.europa.eu/esco/occupation/1ab184b6-de00-4476-ba1d-c6a71c668be3",
    "relationType": "advancement",
    "directed": true,
    "strength": 2,
    "reason": "The leadership post of this occupation. Experience is expected. It is not a protected exam."
  },
  {
    "fromId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 3,
    "reason": "The same occupation under the other training law. This link is undirected."
  }
];

const roleRoleLinks = memoize(function roleRoleLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    if (link.relationType !== 'advancement' && link.relationType !== 'lateral') {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement or lateral`);
    }
    if (link.relationType === 'lateral' && link.directed !== false) {
      throw new Error(`${link.fromId}|${link.toId}: a lateral link is undirected`);
    }
    if (link.relationType === 'advancement' && link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: an advancement link is directed`);
    }
    if (![1, 2, 3].includes(link.strength)) {
      throw new Error(`${link.fromId}|${link.toId}: strength must be 1, 2, or 3`);
    }
    if (typeof link.reason !== 'string' || link.reason.trim() === '' || link.reason.length > 500) {
      throw new Error(`${link.fromId}|${link.toId}: reason must be 1 to 500 characters`);
    }
    const stored = canonicalizeUndirectedLink({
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
    if (stored.fromId === stored.toId) {
      throw new Error(`A role link cannot connect ${stored.fromId} to itself`);
    }
    const key = `${stored.fromId}|${stored.toId}|${stored.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate role link: ${key}`);
    seen.add(key);
    return stored;
  });
});

function generatedRoleRoleFilter() {
  return {
    $or: roleRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  roleRoleLinks,
  generatedRoleRoleFilter,
};
