/**
 * Reviewed sideways links between neighboring role specializations.
 * Application development, Elektroniker specializations, and social-work settings.
 * Every link is undirected. Strength 2 is a usual sideways move, not a promotion.
 * Endpoints are stored in canonical order.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');

const LINKS = [
  {
    "fromId": "de-cleanup2026-frontend-entwickler",
    "toId": "de-cleanup2026-backend-entwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "de-cleanup2026-frontend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "de-cleanup2026-backend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "de-cleanup2026-frontend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "de-cleanup2026-backend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between application-development specializations. The same training covers more than one of these stacks."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "de-cleanup2026-frontend-entwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general software-developer title and this stack are the same occupation. People move between them without a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "de-cleanup2026-backend-entwickler",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general software-developer title and this stack are the same occupation. People move between them without a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general software-developer title and this stack are the same occupation. People move between them without a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The general software-developer title and this stack are the same occupation. People move between them without a new degree."
  },
  {
    "fromId": "de-cleanup2026-frontend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "relationType": "adjacent",
    "directed": false,
    "strength": 2,
    "reason": "A neighboring design role beside frontend development. It is not the same development specialization."
  },
  {
    "fromId": "de-cleanup2026-frontend-entwickler",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "relationType": "adjacent",
    "directed": false,
    "strength": 2,
    "reason": "A neighboring design role beside frontend development. It is not the same development specialization."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "relationType": "adjacent",
    "directed": false,
    "strength": 2,
    "reason": "UI/UX design and web design are neighboring titles. People move between them without a new degree."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The analyst and the designer are the same design occupation under two titles."
  },
  {
    "fromId": "de-cleanup2026-schulsozialarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schulsozialarbeiter",
    "toId": "http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "toId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-familienhelfer",
    "toId": "http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-familienhelfer",
    "toId": "http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-inklusionsberater",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b9dd2ee7-5fea-46f8-b226-ddae9501f728",
    "toId": "http://data.europa.eu/esco/occupation/90569478-805c-4d14-a1ba-e9c9c4ac2818",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/90569478-805c-4d14-a1ba-e9c9c4ac2818",
    "toId": "http://data.europa.eu/esco/occupation/f7f8c077-26ec-455f-8311-aeafbc24d9a5",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/f7f8c077-26ec-455f-8311-aeafbc24d9a5",
    "toId": "http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "toId": "http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "toId": "de-cleanup2026-familienhelfer",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "toId": "de-cleanup2026-schuldnerberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-schuldnerberater",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "toId": "http://data.europa.eu/esco/occupation/92df4ee3-bce3-45f6-a693-597df1b96f43",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/b9dd2ee7-5fea-46f8-b226-ddae9501f728",
    "toId": "http://data.europa.eu/esco/occupation/7591db5b-ee01-4b6b-b626-ddaf892458d4",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-streetworker",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-cleanup2026-streetworker",
    "toId": "http://data.europa.eu/esco/occupation/6a6ce738-b049-4521-b402-8e1f346c7eca",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4edbde9f-218e-49c7-812f-c45262fb4128",
    "toId": "http://data.europa.eu/esco/occupation/6a6ce738-b049-4521-b402-8e1f346c7eca",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/4edbde9f-218e-49c7-812f-c45262fb4128",
    "toId": "de-cleanup2026-schuldnerberater",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925",
    "toId": "http://data.europa.eu/esco/occupation/9aa2115d-83cb-4db1-af1d-b426c87c2393",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925",
    "toId": "http://data.europa.eu/esco/occupation/90569478-805c-4d14-a1ba-e9c9c4ac2818",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "http://data.europa.eu/esco/occupation/738257d3-7e56-4745-9b2e-014e60d41d48",
    "toId": "http://data.europa.eu/esco/occupation/d6bffef4-f09a-4711-9ecb-92ec04353b21",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The same social-work qualification in a neighboring setting. The catalog level can differ. This is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-betriebstechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-automatisierungstechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-betriebstechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "toId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeude-infrastruktur",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "toId": "de-ausbildung-elektroniker-geraete-systeme",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-gebaeudesystemintegration",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-geraete-systeme",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-geraete-systeme",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-geraete-systeme",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-bb",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "toId": "de-ausbildung-elektroniker-maschinen-antriebstechnik-hwo",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "A sideways move between Elektroniker specializations. The apprenticeship is chosen once. Changing specialization is possible, and it is not a promotion."
  },
  {
    "fromId": "de-ausbildung-informationselektroniker",
    "toId": "de-ausbildung-elektroniker-informations-systemtechnik",
    "relationType": "lateral",
    "directed": false,
    "strength": 2,
    "reason": "The information-electronics craft and the Elektroniker specialization for information and systems are neighboring trainings."
  }
];

const neighboringSpecializationLinks = memoize(function neighboringSpecializationLinks() {
  const seen = new Set();
  const stored = new Set(roleRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')));
  return LINKS.map((link) => {
    if (link.relationType !== 'lateral' && link.relationType !== 'adjacent') {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be lateral or adjacent`);
    }
    if (link.directed !== false) {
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
      directed: false,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    });
    if (storedLink.fromId === storedLink.toId) {
      throw new Error(`A role link cannot connect ${storedLink.fromId} to itself`);
    }
    const pairKey = [storedLink.fromId, storedLink.toId].sort().join('|');
    if (stored.has(pairKey)) {
      throw new Error(`Neighboring link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate neighboring link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedNeighboringSpecializationFilter() {
  return {
    $or: neighboringSpecializationLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  neighboringSpecializationLinks,
  generatedNeighboringSpecializationFilter,
};
