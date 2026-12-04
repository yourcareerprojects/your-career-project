/**
 * Reviewed links from a bachelor study program to a role.
 * Strength 3 is the profession this bachelor opens.
 * Strength 2 is a usual exit.
 * Strength 1 is a later or broader exit, including the reviewed broader options.
 * The scientific title, the chamber title, and a separate state licence stay off
 * the bachelor where that further qualification is required.
 */

const LINKS = [
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "strength": 2,
    "reason": "A usual engineering exit from this bachelor."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    "strength": 2,
    "reason": "The agricultural engineer is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 2,
    "reason": "Crop-production engineering is the usual exit from this bachelor."
  },
  {
    "fromId": "stud.tierproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "strength": 2,
    "reason": "Livestock advice is the closest professional exit. The catalog has no animal-production scientist."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "strength": 2,
    "reason": "Viticulture advice is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader mechanical-engineering exit. The catalog has no vehicle-design engineer."
  },
  {
    "fromId": "stud.facility-management.bachelor",
    "toId": "de-cleanup2026-facility-manager",
    "strength": 2,
    "reason": "Facility management is the profession this bachelor is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "strength": 2,
    "reason": "Civil engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "strength": 2,
    "reason": "Structural engineering is a civil-engineering exit. The catalog has no separate structural engineer."
  },
  {
    "fromId": "stud.wasserbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "strength": 1,
    "reason": "Hydraulic engineering is the profession. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 2,
    "reason": "Archival work is the profession this bachelor qualifies for in the upper-intermediate grade."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 2,
    "reason": "Archival work is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 1,
    "reason": "A broader performing-arts exit. The catalog's director role is seniority 5."
  },
  {
    "fromId": "stud.dirigieren.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 1,
    "reason": "A broader music exit. The catalog has no conductor role."
  },
  {
    "fromId": "stud.gesang.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this bachelor."
  },
  {
    "fromId": "stud.instrumentalmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this bachelor."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this bachelor."
  },
  {
    "fromId": "stud.kirchenmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Church music is performed through the musician role. The catalog has no church musician."
  },
  {
    "fromId": "stud.komposition.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 1,
    "reason": "A broader music exit. The catalog has no composer role."
  },
  {
    "fromId": "stud.orchestermusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Orchestral performance is the musician role."
  },
  {
    "fromId": "stud.schauspiel.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 2,
    "reason": "Acting is the profession this bachelor is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later analytical post. The catalog has no Betriebswirt, and this role is seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later analytical post. The catalog has no Betriebswirt, and this role is seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/53d2052f-edc0-4f44-8be1-164526412bfe",
    "strength": 2,
    "reason": "Industrial engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counselling exit. School teaching of this subject sits on a Staatsexamen where that examination exists."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 2,
    "reason": "Company training is a usual exit. The vocational-school teacher post stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 2,
    "reason": "Adult education outside school is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 2,
    "reason": "Education counselling is a usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A later health-counselling post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.kindheitspaedagogik.bachelor",
    "toId": "de-cleanup2026-kindheitspaedagoge",
    "strength": 3,
    "reason": "This bachelor is the state-recognised qualification as a childhood educator."
  },
  {
    "fromId": "stud.kunstpaedagogik.bachelor",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 2,
    "reason": "Art education outside school is a usual exit. The school art teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.musikpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 2,
    "reason": "Music teaching outside school is a usual exit. The school music teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.sonderpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/034cad59-e666-4770-a7ef-a337257f8072",
    "strength": 2,
    "reason": "Learning support is a usual exit. Förderschullehrer*in stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 1,
    "reason": "A broader coaching exit. The school sports teacher stays on the Staatsexamen."
  },
  {
    "fromId": "stud.tanzpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "strength": 2,
    "reason": "Dance teaching is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 2,
    "reason": "Company training in business occupations is a usual exit. The vocational-school teacher post stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f",
    "strength": 2,
    "reason": "Electrical engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.mikroelektronik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 2,
    "reason": "Microelectronics engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.mikrosystemtechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 2,
    "reason": "Microsystems work is hired as microelectronics engineering. The catalog has no microsystems engineer."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 1,
    "reason": "A broader microelectronics exit. The catalog has no optoelectronics engineer."
  },
  {
    "fromId": "stud.elektronische-energietechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 2,
    "reason": "Electrical power engineering is the usual exit from electronic energy technology."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual exit from energy process engineering."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 1,
    "reason": "A broader power-engineering exit. The catalog has no renewable-energy engineer."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.bachelor",
    "toId": "de-cleanup2026-forst-und-holzingenieur",
    "strength": 2,
    "reason": "Forest and wood engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 2,
    "reason": "Environmental engineering is the profession this bachelor opens. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 2,
    "reason": "Water-resources work is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "strength": 2,
    "reason": "Textile and apparel engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.textilgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader fashion-design exit. The catalog has no textile designer."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 2,
    "reason": "Food technology is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.bachelor",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 1,
    "reason": "A broader food-technology exit. The catalog has no dairy technologist."
  },
  {
    "fromId": "stud.augenoptik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    "strength": 3,
    "reason": "This bachelor is the academic qualification as an optometrist. The craft optician remains an apprenticeship."
  },
  {
    "fromId": "stud.ergotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f9395e4d-d66f-49ce-a8f5-721991139e79",
    "strength": 3,
    "reason": "This bachelor is the state-recognised qualification as an occupational therapist."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A later health-counselling post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.hebammenwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02",
    "strength": 3,
    "reason": "This bachelor is the licence to practise as a midwife."
  },
  {
    "fromId": "stud.logopaedie-sprachtherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8021f3a2-e3de-43c0-b366-075da74dc5b7",
    "strength": 3,
    "reason": "This bachelor is the state-recognised qualification as a speech and language therapist."
  },
  {
    "fromId": "stud.medizinische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    "strength": 1,
    "reason": "A broader computing exit. The catalog's clinical-informatics post is a management role."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "strength": 3,
    "reason": "This bachelor is the state-recognised qualification as a physiotherapist."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791",
    "strength": 2,
    "reason": "Contract work in a company is a usual exit. Admission to the bar stays on the law Staatsexamen. The role is seniority 4."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-chemieingenieur",
    "strength": 2,
    "reason": "Chemical engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader mechanical-engineering exit. The catalog has no precision engineer."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0",
    "strength": 2,
    "reason": "Manufacturing engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 2,
    "reason": "Industrial design is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 2,
    "reason": "Mechanical engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.mechatronik.bachelor",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 2,
    "reason": "Automation engineering is the usual exit. The catalog has no mechatronics engineer."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "strength": 2,
    "reason": "Naval architecture is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 2,
    "reason": "Automation engineering is the usual exit from technical cybernetics."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/53d2052f-edc0-4f44-8be1-164526412bfe",
    "strength": 2,
    "reason": "Industrial engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fed206a-ac4d-492b-a81a-5a3a0f2b67bc",
    "strength": 2,
    "reason": "Camera work is a usual exit from this bachelor."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "strength": 1,
    "reason": "A later editing post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 2,
    "reason": "Graphic design is the profession this bachelor is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 2,
    "reason": "Journalism is a usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.medientechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 2,
    "reason": "Audio and media technology is the closest technical exit. The catalog has no media engineer."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The catalog has no media-management role at bachelor seniority."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "strength": 2,
    "reason": "Web development is a usual exit from a new-media bachelor."
  },
  {
    "fromId": "stud.tonmeister.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 2,
    "reason": "Audio work is the usual exit. The catalog has no Tonmeister role."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    "strength": 1,
    "reason": "Mining engineering is the profession. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/df66a6e6-2130-4932-8aaf-263dafa569fa",
    "strength": 1,
    "reason": "Operative production leadership is a field of this bachelor. Produktionsingenieur*in im Bergbau sits on this record. Bergbauingenieur*in is already stored and also carries planning and blasting titles. The catalog ranks this production role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.bachelor",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "strength": 1,
    "reason": "A broader safety exit. The record assesses hazards and organises workplace safety. Ingenieur*in für Bergbaugesundheit und -sicherheit is excluded. Mine rescue is not a separate record. Sicherheitsingenieur*in is a different engineering-safety record."
  },
  {
    "fromId": "stud.nautik-seefahrt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1",
    "strength": 2,
    "reason": "Deck-officer work is the usual exit. The certificate of competency sits beside this bachelor."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "strength": 2,
    "reason": "Logistics engineering is the usual professional exit from transport and materials-handling technology."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e",
    "strength": 2,
    "reason": "Transport engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 2,
    "reason": "Transport planning is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader planning exit from transport economics."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "de-cleanup2026-biotechnologe",
    "strength": 2,
    "reason": "Biotechnology is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.kartografie.bachelor",
    "toId": "de-cleanup2026-kartograf",
    "strength": 2,
    "reason": "Cartography is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.materialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 2,
    "reason": "Data science is a usual quantitative exit. The catalog's Statistiker is an assistant role."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 2,
    "reason": "Building-services planning is the usual professional exit from supply engineering."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Career guidance is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Career guidance in the employment service is the usual exit from this bachelor."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "strength": 2,
    "reason": "Customs is the catalog role for this civil-service bachelor. Tax advice as Steuerberater*in is a separate examination."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 2,
    "reason": "Computational linguistics is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 2,
    "reason": "Teaching German outside the school system is a usual exit. School teaching of German stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "Editorial work is a usual exit from German studies."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. School teaching of German stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 3,
    "reason": "State recognition from social work uses this sister title. The catalog has no general Sozialarbeiter*in."
  },
  {
    "fromId": "stud.sozialpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 3,
    "reason": "This bachelor is the state-recognised qualification as a social pedagogue."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 2,
    "reason": "Social pedagogy is the usual professional exit from this broader social-services bachelor."
  },
  {
    "fromId": "stud.informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 2,
    "reason": "Software development is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    "strength": 1,
    "reason": "A broader computer-science title. Software development is the usual job at strength 2."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "strength": 2,
    "reason": "Embedded systems is the usual engineering exit from technical computer science."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 2,
    "reason": "Interface design is a usual exit from media informatics."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "strength": 2,
    "reason": "Web development is a usual exit from media informatics."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 2,
    "reason": "Software development is a usual exit from business informatics."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A later consulting post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.bachelor",
    "toId": "de-cleanup2026-sportanalyst",
    "strength": 2,
    "reason": "Sports analysis is a usual exit from sport management and sport economics."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.bachelor",
    "toId": "de-cleanup2026-sporteventmanager",
    "strength": 1,
    "reason": "A later events post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 2,
    "reason": "Coaching is a usual exit. The school sports teacher stays on the Staatsexamen."
  },
  {
    "fromId": "stud.abfallwirtschaft.bachelor",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 2,
    "reason": "Recycling engineering is the closest professional exit from waste management."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-nachrichtentechnik",
    "strength": 2,
    "reason": "Telecommunications engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-nachrichtentechnik",
    "strength": 2,
    "reason": "Telecommunications engineering is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 2,
    "reason": "Tour operation is a usual exit from this bachelor."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-holztechnologe",
    "strength": 2,
    "reason": "Wood technology is the usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.holzwirtschaft.bachelor",
    "toId": "de-cleanup2026-forst-und-holzingenieur",
    "strength": 2,
    "reason": "Forest and wood engineering is the usual professional exit from wood economy."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "strength": 1,
    "reason": "A broader option. Visualisation work in an architecture office hires this bachelor. The protected title Architekt*in expects a master's or a four-year degree the chamber accepts."
  },
  {
    "fromId": "stud.raumplanung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.archaeometrie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires an economics bachelor. The professional economist title expects a master's. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires an economics bachelor. The professional economist title expects a master's. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this quantitative bachelor. The catalog role is seniority 4, so it is a later post. A master's degree is not required."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires an economics bachelor. The professional economist title expects a master's. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this bachelor. The scientist title expects a master's."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this bachelor. The scientist title expects a master's."
  },
  {
    "fromId": "stud.naturschutz.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this bachelor. The scientist title expects a master's."
  },
  {
    "fromId": "stud.naturschutz.bachelor",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader planning exit. The record prepares plans for landscape development. Impact assessment and landscape plans are part of this bachelor. Geography and geoecology hold this record. Landscape architecture stays on the landscape-design master."
  },
  {
    "fromId": "stud.naturschutz.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltbildner*in and Umweltpädagog*in sit on this record. The landscape-ecology bachelor holds it. Ranger titles stay off the excluded park guide. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.naturschutz.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader project exit. Conservation organisations hire this bachelor to run projects. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this bachelor. The scientist title expects a master's."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader option. Food-product development hires this bachelor. The dietetic profession is the state-recognised Diätassistent."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader option. Food-product development hires this bachelor. The dietetic profession is the state-recognised Diätassistent."
  },
  {
    "fromId": "stud.landschaftsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science bachelor. The scientist title of the subject expects a master's."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science bachelor. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader option. Food-product development hires this bachelor. The dietetic profession is the state-recognised Diätassistent."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "de-cleanup2026-clinical-engineer",
    "strength": 1,
    "reason": "A broader option. Clinical engineering hires a health-technology bachelor. The medical physics expert requires a master's and further specialist recognition."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader option. Market research hires a psychology bachelor. Clinical practice requires a master's and further training."
  },
  {
    "fromId": "stud.kunststofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader option. This engineering bachelor qualifies for materials engineering. Polymer chemist expects a master's in chemistry."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science bachelor. The scientist title of the subject expects a master's."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science bachelor. The scientist title of the subject expects a master's."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science bachelor. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.bioinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.bioinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science bachelor. The scientist title of the subject expects a master's."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science bachelor. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science bachelor. The scientist title of the subject expects a master's."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science bachelor. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires a chemistry bachelor. The chemist title expects a master's."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.geologie-palaeontologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.geophysik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.geophysik.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader option. Geophysical bachelor graduates are hired into geoinformatics. The geophysicist title expects a master's."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this quantitative bachelor. The catalog role is seniority 4, so it is a later post. A master's degree is not required."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.meteorologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.meteorologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.mineralogie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.ozeanografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.ozeanografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this quantitative bachelor. The catalog role is seniority 4, so it is a later post. A master's degree is not required."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this quantitative bachelor. The catalog role is seniority 4, so it is a later post. A master's degree is not required."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.anglistik-englisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.archaeologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this bachelor. The scientific or protected title expects a further qualification."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The scholarly title of the subject expects a master's."
  },
  {
    "fromId": "stud.informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this quantitative bachelor. The catalog role is seniority 4, so it is a later post. A master's degree is not required."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this quantitative bachelor into software development or data science. The scientific title of the subject requires a further qualification."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this bachelor."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this regional bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.afrikanistik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 2,
    "reason": "Crop-protection advice is a usual professional exit from this bachelor."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader agricultural-science exit. Bodenkundler*in and Pflanzenwissenschaftler*in sit on this record. The qualifying biologist title stays on the master."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "de-cleanup2026-biotechnologe",
    "strength": 1,
    "reason": "A broader biotechnology exit. Industry and laboratory work hire this bachelor."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "strength": 1,
    "reason": "A broader genetics exit. Breeding and molecular work hire this bachelor. The qualifying biologist title stays on the master."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "strength": 1,
    "reason": "A broader food-science exit. Crop biology is hired into food research."
  },
  {
    "fromId": "stud.agrarbiologie.bachelor",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "strength": 1,
    "reason": "A broader digital-agriculture exit. The bachelor covers the biology that precision farming applies."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. Field and collection work hire this bachelor. The master holds the same role as the usual exit."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungsmanager*in sit on this record."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archival exit. Archivar*in sits on this record. The archival bachelor holds it as the usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museums and excavation sites hire this bachelor to guide visitors."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wissenschaftsjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.aegyptologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this bachelor."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. Ingenieur*in für Sprachtechnologie sits on this record. The computer-linguistics bachelor holds it as the usual exit."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-writing exit. Technische*r Redakteur*in sits on this record."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with language hires this bachelor."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader copywriting exit. Texter*in sits on Werbetexter*in. The catalog record titled Texter*in is a lyricist."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit, added beside translation. Spoken interpreting is a different occupation."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit, added beside translation. The master already holds this role."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy post. Politikberater*in sits on this record. Political culture is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 2,
    "reason": "Product design is the usual professional exit from applied art."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 1,
    "reason": "A broader graphic exit. Surface design is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4. Illustrator*in also sits on Künstler*in, which is stored separately."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader digital exit. The program includes digital realization."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 1,
    "reason": "A broader artistic exit. The catalog artist role is painting and drawing."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.angewandte-kunst.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "Written translation is a usual professional exit. The subject includes translation."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 2,
    "reason": "Technical communication is a usual exit. Technische*r Redakteur*in sits on this record, and professional communication is part of the subject."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. The computer-linguistics bachelor holds this as the usual exit."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with language hires this bachelor."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. Language graduates are hired into content work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. The catalog has no Deutsch-als-Fremdsprache teacher; the DaF bachelor stores this role as the usual exit. School teaching stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 2,
    "reason": "Data analysis is a usual professional exit. The subject teaches data analysis and the assessment of interventions. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader business-analysis exit. Economic applications are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "de-cleanup2026-umweltwissenschaftler",
    "strength": 1,
    "reason": "A broader environmental exit. Environmental systems are one application of this bachelor."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record. No general simulation specialist is stored."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. Assessing interventions is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "strength": 1,
    "reason": "A broader logistics-analysis exit. Logistik- und Supply-Chain-Analyst*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "strength": 1,
    "reason": "A later process post. Modeling how a system changes is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor. The master holds the same role as a usual exit."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.arabisch-arabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Vocational orientation is a usual exit. Berufsberater*in für Schulen sits on this record. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. The master holds this role as well. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record. The world of work is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. The catalog has no Bildungsreferent. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wirtschaftsjournalist*in sits on Journalist*in. The separate business-journalist record is excluded."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. School teaching of this subject stays on the Staatsexamen."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this bachelor."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so cultural education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts and sources hires this bachelor."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 2,
    "reason": "International-relations work is the usual professional exit from this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "strength": 1,
    "reason": "A later foreign-service post. Diplomat*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5",
    "strength": 1,
    "reason": "A later consular post. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Politikjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The master holds the same role."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The master stores the same kind of work on Redakteur*in."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.baltistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader regional-analysis exit. No analyst for the Baltic region is stored. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "Teaching a foreign language outside the school system is a usual exit. The program includes the didactics of vocational language courses. School teaching stays on the Staatsexamen. The master holds this role as well."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "Written translation of professional texts is a usual exit. Mitarbeiter*in für fremdsprachliche Korrespondenz is excluded, so correspondence is stored here."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The master holds this role as well."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "strength": 1,
    "reason": "A broader office exit. The record includes a multilingual secretary. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 2,
    "reason": "Artistic practice is a usual exit. The catalog artist role is painting and drawing. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 2,
    "reason": "Graphic design is a usual professional exit from this bachelor. The catalog ranks the role at seniority 4. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "strength": 2,
    "reason": "Printmaking is a usual exit. The subject teaches print, and the catalog artist role does not cover it. Added beside the artist role. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4. The master holds the same role."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5. The master holds the same role."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so cultural education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The catalog ranks the role at seniority 4. The master holds the same role."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader digital-design exit. Interface design is a different discipline. The master holds the same role."
  },
  {
    "fromId": "stud.bildhauerei-plastik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "strength": 2,
    "reason": "Sculpture is the usual exit. The catalog artist role is painting and drawing. Steinbildhauer*in sits on this record. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.bildhauerei-plastik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in sits on this record. The catalog title is Kunstvermittler*in, and that title is the art restorer."
  },
  {
    "fromId": "stud.bildhauerei-plastik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c",
    "strength": 1,
    "reason": "A broader stage exit. No set designer is stored. Bühnenbildner*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.bildhauerei-plastik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so cultural education is stored on Museumspädagog*in. The master holds the same role."
  },
  {
    "fromId": "stud.bildhauerei-plastik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader exhibition exit. No exhibition designer is stored. Ausstellungsmanager*in sits on this record."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 2,
    "reason": "Beverage production is a usual exit. No brewmaster is stored. Bierbraumeister*in sits on an excluded brewery operator, and Brauer und Mälzer*in is an apprenticeship. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later quality post. Quality control is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Running the brewhouse and filling is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader product-development exit. This record develops recipes and products. The master holds the same role."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader inspection exit. Hygienic production and analysis are part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Brewery technology is sold to plants. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268",
    "strength": 1,
    "reason": "A later plant post. Operating a beverage plant is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc",
    "strength": 2,
    "reason": "Uniformed police service is a usual exit of the police track. Polizeikommissar*in is excluded. Detective work is stored on Kriminalpolizist*in."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "strength": 2,
    "reason": "Criminal investigation is a usual exit of the police track. Kriminalbeamtin sits on this record. Kriminalermittler*in is excluded. The master holds this role."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497",
    "strength": 2,
    "reason": "Officer service is the armed-forces track of this subject group. The catalog ranks the role at seniority 5. The master holds this role."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "de-cleanup2026-rechtspfleger",
    "strength": 2,
    "reason": "Judicial administration is the usual justice-track exit. Diplom-Rechtspfleger*in sits on this record. Judge and prosecutor require the legal state examinations. The master holds this role."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312",
    "strength": 1,
    "reason": "A broader correctional exit. Prison service is part of the justice field of this subject group."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "strength": 1,
    "reason": "A broader customs exit. Border and customs control are adjacent to the police track. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 1,
    "reason": "A broader public-administration exit. Diplom-Verwaltungswirt*in sits on this record. The defense-administration record is excluded."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d",
    "strength": 1,
    "reason": "A broader private-security exit. Security advice is adjacent to the police track. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6",
    "strength": 1,
    "reason": "A broader judicial-enforcement exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. Byzantine art and material culture are part of this bachelor. The master holds Historiker*in as the scholarly title."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in. The master holds the same role."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archival exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in sits on this record. The catalog title is Kunstvermittler*in, and that title is the art restorer."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with sources hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museums and historic sites hire this bachelor to guide visitors."
  },
  {
    "fromId": "stud.byzantinistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wissenschaftsjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.caritaswissenschaft.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 2,
    "reason": "Work in a welfare association is the usual exit. No welfare-association officer is stored. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.caritaswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Personal and crisis counseling hire this bachelor. The protected social-worker title stays on the social-work degree. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.caritaswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "strength": 1,
    "reason": "A later leadership post. Leitung von Wohnheimen und sozialen Diensten sits on this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The master holds the same role."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title. The master holds the same role."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.daenisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 2,
    "reason": "Organizing diaconal services is a usual exit. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Personal and crisis counseling hire this bachelor. The protected social-worker title stays on the social-work degree. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39",
    "strength": 2,
    "reason": "Prepress is a usual professional exit. Prepress-Spezialist*in sits on this record. The subject teaches prepress."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "de-ausbildung-medientechnologe-druck",
    "strength": 1,
    "reason": "The press occupation in this field. No graduate print technologist is stored. The catalog record is the apprenticeship. The master holds this role."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Running print production is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process-engineering exit. Print processes and machinery are part of this bachelor."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Quality of the printed product is part of this bachelor. The catalog ranks the role at seniority 4. The master stores the technical quality exit on Qualitätsingenieur*in."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 1,
    "reason": "A broader packaging-design exit. Verpackungsdesigner*in sits on this record. The food-and-drink packaging technologist is a different occupation."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Print machinery is sold to plants. The master holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268",
    "strength": 1,
    "reason": "A later plant post. Operating a print plant is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.bachelor",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 2,
    "reason": "Jewelry design is the usual exit. The catalog has no jewelry designer, so the product-design role is stored. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.bachelor",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader workshop exit. Goldschmied*in sits on this record. The catalog record is the apprenticeship."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e",
    "strength": 1,
    "reason": "A broader gemstone-valuation exit. The master holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader accessory-design exit. Accessoire-Designer*in sits on this record."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader bench-jewelry exit. Edelsteinmontierer*in sits on this record."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later ethics-management post. No clinical ethics consultant is stored. Ethik-Manager*in sits on this record. The master holds this role. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A broader sustainability exit. No CSR officer is stored. Manager*in für Unternehmensverantwortung is excluded. Applied ethics includes this field. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education exit. The catalog has no Bildungsreferent. School teaching stays on the Staatsexamen. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.ethik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader civic exit. Applied ethics includes work in civil society. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in. Material culture is part of this bachelor."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so cultural education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A broader cultural-policy exit. Fachkraft Kulturpolitik sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "Church adult education is part of this degree. Dozent*in für Erwachsenenbildung sits on this record. An earlier review took the link off this bachelor. The master and the state examination of this subject hold the same role. It does not stand in for Gemeindepädagog*in."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "strength": 1,
    "reason": "Coordination of church youth work is a field of this bachelor. No Jugendreferent*in is stored. This record directs youth programmes. The catalog ranks it at seniority 5, so the link is the later title. Streetworker*in is outreach and stays off. The protected social-pedagogy title stays on its own bachelor."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader project exit. Education work in an NGO, foundation, or association hires this bachelor. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The Protestant theology bachelor holds it. The catalog ranks the role at seniority 4. Fundraising and public relations are not separate links."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Practical theology includes adult education. The pastor, the chaplain, and the school religion teacher stay off. The master holds this role."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader welfare exit. Church welfare work hires this bachelor. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The master holds the same role."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. Regional cultures are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.finno-urgistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. Ingenieur*in für Sprachtechnologie sits on this record. The computer-linguistics bachelor holds it as the usual exit."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 2,
    "reason": "Horticultural engineering is a usual exit. No horticultural engineer is stored. Crop-production engineering is this record."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 1,
    "reason": "A broader advisory exit. Plant protection is part of this bachelor. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader plant-science exit. No plant breeder is stored. Pflanzenwissenschaftler*in sits on this record."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "de-cleanup2026-landschaftsarchitekt",
    "strength": 1,
    "reason": "A broader planning exit. Freiraumplaner*in sits on this record. Landscape architecture is the profession of the landscape-design master. The master holds this role."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 1,
    "reason": "A later holding post. Running a nursery or greenhouse is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gartenbau.bachelor",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader landscape-construction exit. Landschaftsgärtner*in sits on this record. The catalog record is the apprenticeship. No separate site manager for landscape construction is stored."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is a usual exit. The catalog has no glass or ceramics engineer. Fachkraft für Werkstofftechnik sits on this record. The master holds this role as a usual exit."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. No process technician is stored. Melting, firing, and shaping are industrial processes. The master holds this role."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Quality testing is part of this bachelor. The catalog ranks the role at seniority 4. The master stores the technical quality exit on Qualitätsingenieur*in."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Industrial production of glass and ceramics is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. This record sells technical products. The master holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.glastechnik-keramik.bachelor",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. Shaping glass and ceramic products is part of this bachelor. Keramiker*in is excluded and is the craft occupation."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation of ancient texts is part of this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. The cultural context of ancient texts is part of this bachelor."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this bachelor. The catalog ranks the role at seniority 5, so the link is the later title. The master holds the same role."
  },
  {
    "fromId": "stud.griechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this bachelor."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. The catalog has no Bildungsreferent. School teaching stays on the second Staatsexamen. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours, workshops, and materials for children and school groups. The master holds this role."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Metallurgy and materials engineering are a usual exit. No metallurgist is stored. Fachkraft für Werkstofftechnik sits on this record."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. The record improves metal surfaces against corrosion and wear. Surface treatment is part of metal production."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. No process technician is stored. Melting, casting, and metal production are industrial processes."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A broader production-systems exit. The record optimizes manufacturing systems. Wirtschaftsingenieur*in is a different degree."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The record adapts technical equipment to a customer's request."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Furnaces and casting lines need maintenance. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "A broader recycling exit. Returning metals to production is neighboring this bachelor. Waste management holds this role as a usual exit."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded. The record develops tours and materials for museum visitors."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting the culture of a region is part of this bachelor."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Literary traditions are part of this bachelor."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "de-ausbildung-fachkraft-medien-informationsdienste",
    "strength": 1,
    "reason": "A broader information-services exit. The catalog record is the apprenticeship. Bibliothekar*in is the library director and stays on the master as the higher service."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A broader digital-administration exit. Digital information services are part of this bachelor. The public-administration master holds the same role."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "de-cleanup2026-lichtplaner",
    "strength": 1,
    "reason": "A broader lighting-design exit. Light and the use of rooms are part of this bachelor. The protected interior-architect title stays on the master."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d",
    "strength": 1,
    "reason": "A broader building-information exit. Interior fit-out uses these models. The catalog ranks the role at seniority 4. The protected interior-architect title stays on the master."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A broader digital-administration exit. Digital public services are part of this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "strength": 1,
    "reason": "A broader procurement exit. Public purchasing is part of this bachelor. The master holds the same role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader parliamentary exit. The master holds the same role."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "de-cleanup2026-wahlleiter",
    "strength": 1,
    "reason": "A broader election-administration exit. Conducting an election is a task of public administration. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Work with texts and sources is part of this bachelor. The master holds editorial work on Redakteur*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting culture and heritage is part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader development exit. The record develops technical products from the idea through to production. The master holds this role as the usual exit."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A broader production-systems exit. The record optimizes manufacturing systems. Wirtschaftsingenieur*in is a different degree. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd",
    "strength": 1,
    "reason": "A broader product-development exit. This record develops and tests technical products. The same title also sits on Technische*r Zeichner*in, which drafts drawings. The master holds engineering development on Entwicklungsingenieur*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A later commissioning post. The record brings plants and technical systems into safe operation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The record adapts technical equipment to a customer's request."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A later energy post. The record lowers energy use in buildings and industrial plants. Technical systems are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A broader instrumentation exit. The record designs sensors and sensor systems. Technical systems are part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. Kunstvermittler*in in the catalog is the art restorer. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Contextualizing artistic works is part of this bachelor. The master holds editorial work on Lektor*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader environmental-education exit. The record explains environmental protection to different audiences. The primary-education master holds this role."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Persian literature and historical sources are part of this bachelor. Journalism stays on the master."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting the culture of a region is part of this bachelor."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Regional culture is part of this bachelor."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record. The master holds the scholarly title on Linguist*in."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Muslim life is part of this bachelor. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting cultures shaped by Islam is part of this bachelor."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Cultures shaped by Islam are part of this bachelor."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "strength": 1,
    "reason": "A broader editorial exit. Checking claims against sources is part of work with texts."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting Japanese culture is part of this bachelor."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Japanese culture is part of this bachelor."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A broader trade exit. Business with Japan is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "strength": 1,
    "reason": "A broader sales exit. Business with Japan is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. Kunstvermittler*in in the catalog is the art restorer. The master holds this role."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Jewish history and cultures are part of this bachelor."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record. The master holds the scholarly title on Historiker*in."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "strength": 1,
    "reason": "A broader editorial exit. Checking claims against sources is part of work with texts. Journalism stays on the master."
  },
  {
    "fromId": "stud.katholische-theologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The master holds this role."
  },
  {
    "fromId": "stud.katholische-theologie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Georgian and Armenian are living languages. The master holds this role."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Georgian and Armenian are living languages. The master holds this role."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The master holds this role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader regional-reporting exit. The master holds this role."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Reiseleiter*in in the catalog is the holiday representative. Interpreting the region is part of this bachelor."
  },
  {
    "fromId": "stud.kaukasistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with ancient texts is part of this bachelor."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "de-ausbildung-medienkaufmann-digital-und-print",
    "strength": 1,
    "reason": "A broader publishing exit. Verlagskaufmann/frau sits on this record. The catalog record is the apprenticeship."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The Latin master holds this role at strength 2."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Latin and Ancient Greek texts are part of this bachelor."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library exit. The catalog record directs a library. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Interpreting ancient cultures is part of this bachelor."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.klassische-philologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. Lehrer*in für klassische Sprachen is excluded."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. The master holds this role."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The master holds this role at strength 2."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library exit. The catalog record directs a library. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record. The master holds this role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Roman literature and history are part of this bachelor."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. The master holds this role."
  },
  {
    "fromId": "stud.latein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader course-teaching exit. Dozent*in für Erwachsenenbildung sits on this record. Subject-tutor records are excluded."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Spanish and Portuguese are living languages and part of this bachelor."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Spanish and Portuguese are living languages and part of this bachelor."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A broader trade exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Korrespondent*in sits on this record. Auslandsreporter*in is excluded."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Reiseleiter*in in the catalog is the holiday representative. Interpreting the region is part of this bachelor."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lateinamerika-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with Spanish- and Portuguese-language texts is part of this bachelor."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader materials-testing exit. The catalog record is the apprenticeship. The ESCO materials-testing technician is excluded."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality-engineering exit. Casting quality is part of this bachelor."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader design exit. The record develops technical products from the idea through to production. Cast parts are that kind of product. The master holds this role."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Hindi and Sanskrit texts are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Hindi is a living language and part of this bachelor."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. Regional business is part of this bachelor."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The master holds this role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.indologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader regional-reporting exit. The master holds this role."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library exit. The catalog record directs a library. The master holds this role as the higher service. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. Organizing records and information is part of this bachelor."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "A broader privacy exit. Information handling is part of this bachelor. IT-Sicherheitsberater*in is a different information-security record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "de-cleanup2026-moebeldesigner",
    "strength": 1,
    "reason": "A broader furniture-design exit. Furniture and interior fit-out are part of this bachelor."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "strength": 1,
    "reason": "A later site-supervision exit. Interior fit-out is part of this bachelor. Innenausbauer*in is the trade. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277",
    "strength": 1,
    "reason": "A broader retail-presentation exit. Designing how goods are shown in a shop is neighboring interior work."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "strength": 1,
    "reason": "A broader visualization exit. 3D-Architekturvisualisierer*in sits on this record. Interior presentation uses these models."
  },
  {
    "fromId": "stud.innenarchitektur.bachelor",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. Furniture and fittings are part of this bachelor."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 1,
    "reason": "A broader public-administration exit. Diplom-Verwaltungswirt*in sits on this record. The master holds this role at strength 2."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. The catalog ranks the role at seniority 4. The social-science master holds this role."
  },
  {
    "fromId": "stud.innere-verwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37",
    "strength": 1,
    "reason": "A broader civil-registration exit. Registering personal status is a task of public administration. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The master holds this role at strength 2."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Work with texts and sources is part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader text-editing exit. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Work with texts is part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A broader communications exit. Manager*in für Öffentlichkeitsarbeit sits on this record. The public-relations manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. Publishing texts is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader program-management exit. Programmmanager*in einer NGO sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A broader product-management exit. The record manages products and services. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality-engineering exit. Technical products are part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. Prozessingenieur*in sits on this record. Industrial processes are part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. Qualifizierungs- und Validierungsingenieur*in sits on this record. Testing technical products is part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "strength": 1,
    "reason": "A later innovation post. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A broader sustainability exit. Nachhaltigkeitsspezialist*in sits on this record. The construction and food records are different professions. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Kunstkritiker*in sits on the excluded critic record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage-conservation exit. Built heritage is neighboring art studies."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-advice exit. Environmental protection is part of this bachelor. Umweltbildung is already stored."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätsmanagementbeauftragte*r sits on this record. The food-quality record is a different profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data-analysis exit. The master holds the data-scientist record. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Scientific products are part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. The master holds this role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader research exit. Marktforscher*in sits on this record. The master holds this role at strength 2."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "strength": 1,
    "reason": "A broader user-research exit. The master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader organizational-development exit. Organisationsentwickler*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 1,
    "reason": "A broader evaluation exit. Evaluator*in sits on this record. Empirical social methods are part of this bachelor."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. Behavioral and organizational knowledge is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader program-management exit. Programmmanager*in einer NGO sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Persian is a living language and part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Persian is a living language and part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader regional-reporting exit. The master holds this role."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Persian texts are part of this bachelor."
  },
  {
    "fromId": "stud.iranistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader regional-reporting exit. Work with sources is part of this bachelor."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts is part of this bachelor."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Japanese is a living language and part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Japanese is a living language and part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. Business with Japan is part of this bachelor. Import-export and sales are already stored."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "strength": 1,
    "reason": "A broader marketing exit. Marketing Manager*in sits on the digital-marketing record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Japanese texts are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.japanologie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-program exit. Projektkoordinator*in sits on the generic programme manager, which is a different record. Programmmanager*in einer NGO is the cooperation role stored here. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader education exit. Dozent*in für Erwachsenenbildung sits on this record. There is no separate antisemitism-prevention record."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record. The master holds this role. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Hebrew is part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. The master holds this role. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. Language and cultural education are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts is part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural content hire this record. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Language, history, and cultural education are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader political-education exit. Referent*in für politische Bildung sits on this record. The master holds it as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader political exit. The record supports elected office-holders. Politics is part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Primary science includes natural phenomena. Umweltpädagog*in sits on this record. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops learning programmes for children, including in museums. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader journalism exit. Wissenschaftsjournalist*in sits on this record. The master holds it. The journalism master holds it as the usual exit."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.bachelor",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. Lehrbuchautor*in sits on Autor*in, which the master holds."
  },
  {
    "fromId": "stud.lernbereich-technik.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. The master holds this role. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.lernbereich-technik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record. The master holds this role."
  },
  {
    "fromId": "stud.lernbereich-technik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. The master and the state examination hold this role. E-Learning-Autor*in sits on the technical communicator."
  },
  {
    "fromId": "stud.lernbereich-technik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. No science-centre educator is stored."
  },
  {
    "fromId": "stud.lernbereich-technik.bachelor",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. E-Learning-Autor*in sits on the technical communicator, a separate link."
  },
  {
    "fromId": "stud.malerei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 1,
    "reason": "Painting practice is part of this bachelor. Maler*in sits on this record. The master holds it as the usual exit."
  },
  {
    "fromId": "stud.malerei.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The master holds this role."
  },
  {
    "fromId": "stud.malerei.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer. The art-education record is excluded. The master holds museum education."
  },
  {
    "fromId": "stud.malerei.bachelor",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Kunstpädagog*in sits on this record. The art-education bachelor holds it as the usual exit. No course leader is stored."
  },
  {
    "fromId": "stud.markscheidewesen.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader spatial-data exit. GIS-Spezialist*in and Geodatenanalyst*in sit on this record. Mine maps are part of this bachelor. The master holds the same role."
  },
  {
    "fromId": "stud.markscheidewesen.bachelor",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader mapping exit. Mine maps are part of this bachelor. The cartography bachelor holds this record as the usual exit."
  },
  {
    "fromId": "stud.markscheidewesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader boundary-survey exit. Katastervermessungsingenieur*in sits on this record. The surveying master holds this role."
  },
  {
    "fromId": "stud.markscheidewesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. The record reads the surface from satellites, aircraft, and drones. Surface surveying is part of this bachelor."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0",
    "strength": 2,
    "reason": "Forming, joining, and machining are a usual exit. The manufacturing bachelor holds this record as its usual exit."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader materials exit. Materialwissenschaftler*in is the description of this record. The materials bachelor holds it as the usual exit."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Quality testing of metals is part of this bachelor. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. The record builds manufacturing schedules. No production-preparation clerk is stored."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. The record improves metal surfaces against corrosion and wear. The metallurgy bachelor holds this role."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The metallurgy bachelor holds this record. Its alternate titles are vehicle sales."
  },
  {
    "fromId": "stud.metalltechnik.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Musikjournalist*in sits on an excluded entertainment journalist. The master holds Redakteur*in as the usual editorial exit."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader production exit. The record works on theatre, film, and opera. No dramaturgy assistant is stored. The theatre master holds this role as the usual exit."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later concert-programming post. Kulturveranstaltungskoordinator*in sits on this record. No concert manager is stored."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Music history and musical life are part of this bachelor."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Writing about music hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Musikschullehrer*in and Instrumentallehrer*in sit on this record. No concert educator is stored. School music stays on the second examination."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. No music-archive assistant is stored. The master holds this role."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.bachelor",
    "toId": "de-cleanup2026-kuenstleragent",
    "strength": 1,
    "reason": "A broader representation exit. The record negotiates engagements and bookings. Talentagent*in is excluded."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Modern Greek is a living language. The master holds this role."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. The record leads groups and explains a place. Language and area knowledge are part of this bachelor."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. The record builds and sells complete trips. Area knowledge is part of this bachelor."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city, region, or cultural organisation."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.neugriechisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later regional-culture post. The record develops cultural programmes for a city or region. Low German culture is part of this bachelor."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. No local-journalist record is stored. The master holds Redakteur*in."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Regional culture is part of this bachelor."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. No archive assistant is stored. The master holds this role."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Language, literature, and regional culture are part of this bachelor."
  },
  {
    "fromId": "stud.niederdeutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Dutch is a living language. The master holds this role."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.niederlaendisch.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. The Scandinavian languages are living languages. The master holds this role."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature, history, and the cultures of the North are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. The record builds and sells complete trips. Area knowledge is part of this bachelor."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. No museum assistant is stored. The master holds this role."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. No excavation assistant is stored. The master holds this role. The archaeology master holds it as the scholarly title."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation of ancient sources hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-programme exit. Programmmanager*in einer NGO sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Languages and cultures of the Ancient Near East are part of this bachelor."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with ancient texts hires this bachelor."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. The EU funds manager is excluded. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Regional politics and culture are part of this bachelor. Journalist*in is the separate reporting link."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The communication bachelor holds Journalist*in as a usual exit. Redakteur*in is the separate editorial link."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. The languages and sources of the region are part of this bachelor."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. History, politics, and the cultures of the region are part of this bachelor."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later management post. No nursing-service director or care-home director is stored. This record runs hospitals, home nursing, and care homes. The nursing master holds it."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A broader quality exit. No nursing quality manager is stored. Leiter*in Qualitätsmanagement im Sozialwesen is a different record. The nursing master holds this role."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.bachelor",
    "toId": "de-cleanup2026-case-manager-gesundheitswesen",
    "strength": 1,
    "reason": "A broader care-coordination exit. Klinische*r Case Manager*in sits on this record. No nursing adviser is stored."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Portuguese is a living language. The master holds this role."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. The record leads groups and explains a place. Language and area knowledge are part of this bachelor."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-programme exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. Caritas holds this role as a usual exit."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.portugiesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature and the cultures of the Portuguese-speaking countries are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Religion and society are part of this bachelor. Journalist*in is the separate reporting link."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The communication bachelor holds Journalist*in as a usual exit. Redakteur*in is the separate editorial link."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. No museum assistant is stored."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Religions, rituals, and institutions are part of this bachelor."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with religious texts hires this bachelor."
  },
  {
    "fromId": "stud.restaurierungskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "Object conservation is this record. Restaurator*in and Buchrestaurator*in sit on it. Painting, sculpture, textile, and excavation restorers are not stored separately. The restoration master holds this role as the profession."
  },
  {
    "fromId": "stud.restaurierungskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "strength": 1,
    "reason": "A stored furniture-conservation exit. The record preserves historic and antique furniture. The general conservator is the separate link."
  },
  {
    "fromId": "stud.restaurierungskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A later collection-care post. Museumstechniker*in sits on this record. The record documents and cares for museum collections."
  },
  {
    "fromId": "stud.restaurierungskunde.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage-conservation exit. The record documents and preserves historic buildings. No heritage-office clerk is stored."
  },
  {
    "fromId": "stud.rhythmik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-teaching exit outside school. The rhythmics master holds this record as the usual exit and records Rhythmiklehrer*in on it. No elementary music pedagogue or music mediator is stored. School music stays on the second examination."
  },
  {
    "fromId": "stud.rhythmik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "strength": 1,
    "reason": "A broader movement-teaching exit. Tanzpädagog*in sits on this record. The dance-pedagogy master holds it as the usual exit. This bachelor combines music with movement."
  },
  {
    "fromId": "stud.rhythmik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Theaterdozent*in sits on this record. The directing master holds it. Group work with music and movement is part of this bachelor."
  },
  {
    "fromId": "stud.rhythmik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit outside school. Umweltpädagog*in sits on this record. Garden, nature, and sustainable-development teaching are not stored separately. The sustainability policy officer is a different record. The master holds this role. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.schulpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader counselling exit. The record advises on educational paths. Lernberater*in sits on an excluded education social worker. The school-pedagogy master holds this role. The education-science bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.schulpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Dozent*in für Erwachsenenbildung sits on this record. The school-pedagogy master holds it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.schulpaedagogik.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. Unternehmens-Trainer*in is excluded. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.schulpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. The school-pedagogy master and the state examination already hold it. Instructional Designer*in is a different record."
  },
  {
    "fromId": "stud.schulpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in and Schulsekretär*in sit on this record. School leadership stays on the teaching qualification."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Chinese and Korean are living languages. The master holds this role."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A later purchasing post. The record buys goods and services for an organisation. No Asia-sourcing buyer is stored."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The pupil-exchange coordinator is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains a place. Language and area knowledge are part of this bachelor."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sinologie-koreanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. No business-development assistant is stored. Strateg*in für Geschäftsentwicklung sits on this record. Language and the region are part of this bachelor."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. The Slavic languages are living languages. The master holds this role."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature and the cultures of the Slavic countries are part of this bachelor."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. No archive assistant is stored. The master holds this role."
  },
  {
    "fromId": "stud.slawistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Redakteur*in für Rundfunknachrichten is excluded. The master holds Redakteur*in."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Sorbian is a living language. The master holds this role."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Sorbian language and culture are part of this bachelor."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city or region. Sorbian culture is part of this bachelor."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sorabistik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Sorbian culture is part of this bachelor."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. No youth-education officer is stored. The social-studies master holds this role as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader political exit. The record supports elected office-holders. No constituency assistant is stored. The social-studies master holds this role."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. The foreign-affairs master holds it as a usual exit. Politics is part of this bachelor."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "de-cleanup2026-buergerbeteiligungsmanager",
    "strength": 1,
    "reason": "A later participation post. The record organises public dialogue. Politics and society are part of this bachelor."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The communication bachelor holds Journalist*in as a usual exit. The social-studies master holds this role."
  },
  {
    "fromId": "stud.sozialkunde.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader production exit. The record works on theatre, film, and opera. No dramaturgy assistant is stored. The theatre master holds this role as the usual exit."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A broader stage exit. Regieassistent*in sits on this record. Assistenz der Regie is a different excluded record. The directing master holds Regisseur*in."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Theaterdozent*in sits on this record. The directing master holds it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Theaterkritiker*in sits on an excluded critic. The theatre master holds Redakteur*in."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later cultural-events post. Kulturveranstaltungskoordinator*in sits on this record. No festival manager is stored. The generic event manager is a different record."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with plays and performance texts hires this bachelor."
  },
  {
    "fromId": "stud.theaterwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Theatre, performance, and cultural life are part of this bachelor."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Turkish and the other Turkic languages are living languages. The master holds this role."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded. Trade with Turkey and Central Asia is part of this bachelor."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counselling exit. Fachkraft für Migrationssozialarbeit sits on this record. Turkish and Central Asian migration is part of the societies this bachelor studies. The Iranian-studies bachelor holds the same record."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this bachelor. The master holds Journalist*in."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.turkologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Turkic languages and cultures are part of this bachelor."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader spatial-data exit. GIS-Spezialist*in and Geodatenanalyst*in sit on this record. Vermessungsingenieur*in sits on an excluded surveyor. Construction surveying is not stored separately. The surveying master holds this role as the usual exit."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.bachelor",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader mapping exit. The cartography bachelor holds this record as the usual exit. The surveying master holds it as well. The other cartographer record is excluded."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. The record reads the surface from satellites, aircraft, and drones. Photogrammetry is not stored separately. The surveying master holds this role."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader cadastral exit. Katastervermessungsingenieur*in sits on this record. No cadastral clerk is stored. The surveying master holds this role."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader planning exit. Stadtplaner*in sits on this record. No property-administration clerk is stored. The surveying master holds this role. The spatial-planning master holds a different city-planner record as its profession."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 1,
    "reason": "A broader public-administration exit. Diplom-Verwaltungswirt*in sits on this record. The public-administration clerk is excluded. The general-administration master holds this role as the usual exit."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. The general-administration bachelor holds this role."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "strength": 1,
    "reason": "A broader procurement exit. The record buys for public authorities. The general-administration bachelor and master hold this role."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A broader digital-administration exit. E-Government-Berater*in sits on this record. The general-administration bachelor and master hold this role."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A later organisational-change post. Organisationsentwickler*in sits on this record. Business Analyst*in is a different record."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. No association officer is stored. The foreign-affairs master holds this role as a usual exit."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. No museum assistant and no exhibition assistant are stored. Everyday culture is part of this bachelor."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Everyday culture is part of this bachelor."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. No archive assistant is stored. The record keeps historical and cultural sources."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. No documentation assistant is stored. The record indexes sources in a documentation centre. Field material is part of this bachelor."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Cultural reporting hires this bachelor. The communication bachelor holds Journalist*in as a usual exit."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. The record documents and preserves historic buildings. No homeland-care officer is stored."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city or region. No culture-office clerk is stored."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Stadtführer*in sits on this record. Local custom and everyday culture are part of this bachelor."
  },
  {
    "fromId": "stud.volkskunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.werken-technisch-technologie.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. No workshop pedagogue and no work instructor are stored. The master holds this role. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werken-technisch-technologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. No technology pedagogue is stored. Dozent*in für Erwachsenenbildung sits on this record. The master holds it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werken-technisch-technologie.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Technische*r Vertriebsberater*in sits on this record. Materials and technical products are part of this bachelor."
  },
  {
    "fromId": "stud.werken-technisch-technologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record. No learning-materials developer is stored. The master holds this role."
  },
  {
    "fromId": "stud.werkerziehung.bachelor",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstpädagog*in sits on this record. No craft pedagogue is stored. The art-education master holds this record as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werkerziehung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. No craft-course leader is stored. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.werkerziehung.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Making and materials are part of this bachelor. The master holds this role."
  },
  {
    "fromId": "stud.werkerziehung.bachelor",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. No work instructor is stored. Betriebliche*r Ausbilder*in sits on this record. The master holds this role. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.abfallwirtschaft.bachelor",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 1,
    "reason": "A broader environmental-compliance exit. Umweltschutzbeauftragte*r sits on this record. The record keeps an organisation inside environmental rules. Waste law and plant operation are part of this bachelor."
  },
  {
    "fromId": "stud.abfallwirtschaft.bachelor",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 1,
    "reason": "A broader plant-permit exit. The record watches air, noise, and vibration from a facility. Waste plants are part of this bachelor."
  },
  {
    "fromId": "stud.abfallwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. This record leads an organisation's sustainability work. The policy manager and the food, construction, and property sustainability managers are different records."
  },
  {
    "fromId": "stud.agraroekonomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "A broader agricultural-advice exit. Agrarberater*in and Berater*in für Landwirtschaft sit on this record. No farm-business consultant is stored. Markets and agricultural policy are part of this bachelor."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.bachelor",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 1,
    "reason": "A broader crop-production exit. Agronom*in für Pflanzenproduktion sits on this record. The crop-production bachelor holds it as the usual exit. Crop production is part of this bachelor."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "strength": 1,
    "reason": "A broader livestock-advice exit. The animal-production bachelor holds this record as the usual exit. Livestock is part of this bachelor."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "A broader public-advice exit. Berater*in für Landwirtschaft sits on this record. The record advises public bodies and organisations on agricultural policy."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Work with literary texts hires this bachelor. Lektor*in is already stored on this bachelor."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader copywriting exit. Texter*in sits on this record. The catalog record titled Texter*in writes song lyrics."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later cultural-events post. Kulturveranstaltungskoordinator*in sits on this record. No cultural-event assistant is stored. Readings and festivals use this work."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. No journalism traineeship is stored. The communication bachelor holds Journalist*in as a usual exit."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record. Literary and documentary sources are part of this bachelor. Redakteur*in is already stored."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader exhibition exit. No exhibition assistant is stored. Ausstellungskoordinator*in sits on this record. Material remains of antiquity are part of this bachelor."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on this record. The art-education officer is excluded."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museumsführer*in, Stadtführer*in, and Burgführer*in sit on this record. Reiseleiter*in on the tourism manager is a tour representative, a different record."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "strength": 1,
    "reason": "A junior editorial post. This record supports an editorial desk. Redakteur*in is already stored on this bachelor. The same assistant title also sits on Lektor*in, a different record."
  },
  {
    "fromId": "stud.alte-geschichte.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. The record documents and conserves historic buildings and sites. Ancient places and material sources are part of this bachelor."
  },
  {
    "fromId": "stud.anglistik-englisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Applied linguistics and professional language training hold this record as a usual exit. English language and texts are part of this bachelor."
  },
  {
    "fromId": "stud.anglistik-englisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "strength": 1,
    "reason": "A broader commercial-language exit. No international marketing assistant is stored. The record supports marketing work. English is a working language of that work."
  },
  {
    "fromId": "stud.anglistik-englisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in and Manager*in für fremdsprachliche Korrespondenz sit on this record. The public-relations manager is excluded. Redakteur*in is already stored."
  },
  {
    "fromId": "stud.anglistik-englisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Dozent*in für Erwachsenenbildung sits on this record. The German-as-a-foreign-language degrees hold it as the usual exit. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "de-cleanup2026-praeparationstechnischer-assistent",
    "strength": 1,
    "reason": "A broader laboratory exit. The record prepares biological and medical specimens for research, teaching, and display. The medical laboratory assistant is excluded. Biologielaborant*in is an apprenticeship."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "strength": 1,
    "reason": "A broader clinical-research exit. The record supports the running of clinical studies. Clinical Research Associate is already stored and is the monitoring record."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. Human evolution and biological diversity are part of this bachelor."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record. The communication bachelor holds it as a usual exit. Human biology is the subject matter."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader human-factors exit. No anthropometry technician is stored. The record uses human measurements for the design of equipment and workplaces. Growth and anatomy are part of this bachelor."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Berater*in für Rehabilitation sits on this record. No vocational-rehabilitation adviser of the employment service is stored. Social support is part of this bachelor."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader benefits exit. Leistungsberater*in sits on this record. No benefits clerk is stored. Public benefits and the law behind them are part of this bachelor."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. This record advises in schools and higher education. The same title also sits on Berufsberater*in, which this bachelor already holds."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record. Advising people about work is part of this bachelor. The work-studies bachelor holds the same record."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Integrationsberater*in sits on this record. Employment offices counsel migrants. The master already holds this record."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader benefits exit. Leistungsberater*in sits on this record. No unemployment, benefits, or pension clerk is stored. The social-insurance clerk is an apprenticeship, and the social-insurance administrator is excluded. Benefit law is part of this bachelor."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "strength": 1,
    "reason": "A broader placement exit. No employer-service adviser of the employment agency is stored. Vermittler*in für Arbeitsplätze sits on this record. The record connects employers with candidates. Working with firms is part of this bachelor."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. No labour-market statistics assistant is stored. The catalog statistician is the assistant statistical role. Labour-market figures are part of this bachelor."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/070e94a8-a933-4557-9b95-fefe7f4f1763",
    "strength": 1,
    "reason": "A later leadership post. Leitung Jobcenter sits on this record. The master already holds it. Berufsberater*in remains the stored counseling exit."
  },
  {
    "fromId": "stud.arbeitsverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "strength": 1,
    "reason": "A broader labour-market exit. No labour-market analyst is stored. Forschung*in für Arbeitsmarktpolitik sits on this record. The master already holds it. Labour-market policy is part of this bachelor."
  },
  {
    "fromId": "stud.archaeologie.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. Fachkraft für Denkmalpflege and Bau- und Denkmalpfleger*in sit on this record. No archaeological-monument clerk is stored. The record documents and conserves historic buildings and sites. Archäologe*in stays on the archaeology master."
  },
  {
    "fromId": "stud.archaeologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museumsführer*in, Stadtführer*in, and Burgführer*in sit on this record. The record interprets cultural and natural heritage on site. Material remains and places are part of this bachelor."
  },
  {
    "fromId": "stud.archaeologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in, Restaurierungstechniker*in, and Artefaktkonservator*in sit on the record titled Kunstvermittler*in. The restoration master holds this record as the profession. No restoration assistant is stored."
  },
  {
    "fromId": "stud.archaeometrie.bachelor",
    "toId": "de-cleanup2026-geochemiker",
    "strength": 1,
    "reason": "A broader laboratory exit. The record analyzes the chemical composition of rocks, minerals, and soils in the field and the laboratory. Umweltgeochemiker*in sits on this record. No materials analyst, radiocarbon technician, or geoarchaeology assistant is stored. Chemiker*in stays on the chemistry master. Geolog*in stays on the geology master."
  },
  {
    "fromId": "stud.archaeometrie.bachelor",
    "toId": "de-cleanup2026-umweltchemiker",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Fachchemiker*in für Umweltanalytik sits on this record. The record analyzes air, water, soils, and sediments in the laboratory. The same Umweltanalytiker*in title also sits on the air-quality analyst and the environmental scientist, which are different records."
  },
  {
    "fromId": "stud.archaeometrie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation-laboratory exit. Konservator*in, Artefaktkonservator*in, and Restaurierungstechniker*in sit on the record titled Kunstvermittler*in. The restoration master holds this record as the profession. No conservation-laboratory technician is stored."
  },
  {
    "fromId": "stud.archaeometrie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader scientific-data exit. Forschungsdatenwissenschaftler*in sits on this record. Datenanalyst*in is business analysis and is a different record. The geophysics bachelor holds this record. Laboratory measurement is part of this bachelor."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "strength": 1,
    "reason": "A later site-supervision exit. Bauaufsicht*in sits on this record. The interior-architecture bachelor holds it. The protected title Architekt*in stays on the architecture master. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "de-cleanup2026-bim-manager",
    "strength": 1,
    "reason": "A later building-information exit. BIM-Koordinator*in sits on this record. The BIM consultant is a different record, and the interior-architecture bachelor holds that consultant. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-control exit. Bauordnungsinspektor*in sits on this record. No building-authority clerk is stored. The record checks compliance with building regulations."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-planning exit. Stadtentwicklungsplaner*in sits on this record. The spatial-planning master holds it as the profession. Urban design is part of this bachelor. Flächenplaner*in also carries Stadtplaner*in and is a different record."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "de-cleanup2026-immobilienentwickler",
    "strength": 1,
    "reason": "A broader development exit. Projektentwickler*in Immobilien and Fachkraft für Immobilienentwicklung sit on this record. No project assistant is stored. A second developer record is seniority 5."
  },
  {
    "fromId": "stud.architektur.bachelor",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses the energy use of buildings. Building design includes the envelope and the energy concept. The protected title Architekt*in stays on the master."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 2,
    "reason": "Library work is the other profession of this bachelor, beside the stored archivist. Bibliothekar*in, Assistenzbibliothekar*in, Bibliothekar*in für elektronische Ressourcen, and Leiter*in öffentliche Bibliothek sit on this record. The catalog description directs a library. The information-science master holds the same record as the higher service. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record designs the metadata that makes a source findable. No metadata specialist is stored. Thesaurus-Manager*in sits on Bibliothekar*in. The information-science bachelor holds this record."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.bachelor",
    "toId": "de-cleanup2026-informationsmanager",
    "strength": 1,
    "reason": "A broader information-management exit. Informationsmanagement-Spezialist*in sits on this record. The record organizes how an organisation captures, structures, and shares information. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 2,
    "reason": "Documentation is the profession of this bachelor. The record indexes documents and media and designs their metadata. Those specialist titles are not stored separately. Dokumentenmanagementbeauftragte*r is excluded. Taxonom*in sits on an excluded knowledge engineer. Archivist*in remains the stored archive exit. The information-science bachelor holds this record as a broader exit."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.bachelor",
    "toId": "de-cleanup2026-informationsmanager",
    "strength": 1,
    "reason": "A broader information-service exit. Informationsmanagement-Spezialist*in sits on this record. No information broker is stored. The record organizes how an organisation captures and shares information. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.augenoptik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. No optical-industry representative is stored. Vertriebsingenieur*in sits on this record. The record sells technical products and explains them to customers. The chemistry bachelor holds this record. Außendienstmitarbeiter*in is general field sales and is a different record."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader migration-counseling exit. Integrationsberater*in, Flüchtlingsberater*in, and Fachkraft für Migrationssozialarbeit sit on this record. No youth-migration-service post is stored. The record counsels people with migration experience. The labour-administration master holds it. Bildungsberater*in remains the stored education-counseling exit."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.bachelor",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 1,
    "reason": "A broader school-support exit. Sozialpädagog*in an Schulen sits on this record. The school-pedagogy master holds it. The general Sozialpädagog*in is a different record and stays the social-pedagogy profession. Inclusive learning settings are part of this bachelor."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit. The integration-course licence is an additional qualification. Language acquisition is part of this bachelor."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "de-cleanup2026-statiker",
    "strength": 1,
    "reason": "A broader structural-design exit. Tragwerksplaner*in and Tragwerksingenieur*in sit on this record. The record calculates the load-bearing capacity of buildings and other structures. Structural design is part of this bachelor. Bauingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-control exit. Bauüberwachungsbeauftragte*r sits on this record. The record checks compliance with building regulations. The architecture bachelor holds it."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "strength": 1,
    "reason": "A broader inspection exit. Brückenprüfer*in sits on this record. The record inspects the condition and safety of bridges, tunnels, and other civil structures. Brückeninspektor*in is a separate bridge-inspection record."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. Verkehrsingenieur*in sits on this record. The transport-studies degrees hold it as the profession. Road and transport construction are part of this bachelor. Transportingenieur*in is a different record."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader technical and site exit. Techniker*in für Bau and Technische*r Mitarbeiter*in im Bauingenieurwesen sit on this record. Bauingenieur*in remains the profession at strength 2. The catalog ranks this technician at 2."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No company education officer is stored. The adult-education degrees hold this record as the usual exit. Berufsausbilder*in remains the stored company-training exit."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. The record leads vocational training inside an organisation. The work-studies master and the business-education examination hold it. Berufsausbilder*in remains the stored training occupation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later company-learning post. Personalentwickler*in sits on this record. The business-education examination holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader vocational-guidance exit. Berufsberater*in für Schulen and Mentor*in für vorherige Lernprozesse sit on this record. No chamber career adviser is stored. The work-studies master holds this record as a usual exit. The excluded employment-integration adviser also carries Berufsberater*in."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. Berater*in an Berufsschulen sits on this record. No chamber education adviser is stored. The education-science degrees hold this record. The record advises on educational paths."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. The master and the second examination of this subject already hold it. Instructional Designer*in is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 2,
    "reason": "Controlling is a usual exit from this bachelor. The record plans budgets and forecasts and prepares the figures management uses. The agricultural-economics bachelor and the finance-administration master hold it. Business Analyst*in remains the stored analytical exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 2,
    "reason": "Human resources is a usual exit from this bachelor. Personalreferent*in and HR-Direktor*in sit on this record. The record builds the workforce of an organisation. Public-administration degrees hold it. Personnel is part of this bachelor."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 2,
    "reason": "Marketing is a usual exit from this bachelor. Marketingdirektor*in sits on this record. The record develops and runs a company's marketing. Marketing is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 2,
    "reason": "Sales management is a usual exit from this bachelor. Vertriebsleiter*in sits on this record. The record builds sales strategy and leads the sales staff. The stored title Vertriebsmanager*in is excluded and manages distribution. The catalog ranks this role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 2,
    "reason": "Purchasing is a usual exit from this bachelor. Einkaufsleiter*in and the procurement officer sit on this record. The record buys the goods and services an organisation needs. Public procurement is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 2,
    "reason": "Account management is a usual commercial exit from this bachelor. Großkundenbetreuer*in and Geschäftskundenmanager*in sit on this record. No separate account manager is stored. The ICT account manager is excluded. Bankkundenberater*in advises bank customers and is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader securities-analysis exit. Wertpapieranalyst*in and Aktienanalyst*in sit on this record. The record researches securities for investment decisions. Finance is part of this bachelor. Financial Data Analyst analyses company figures and is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektmanager*in and Projektleiter*in sit on this record. The record leads a project from the idea to delivery. IT Projektmanager*in is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the other profession of this bachelor, beside the stored chemical engineer. Prozessingenieur*in and Ingenieur*in für Prozessentwicklung sit on this record. The record designs industrial processes that turn raw materials into products. The process-engineering degrees hold it as the profession. Chemieingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this record. The record carries engineering designs onto the production floor. The process-engineering specialist is a different record and is the Verfahrensingenieur*in link."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet the required standard. Metallurgy and materials degrees hold it. The automotive quality engineer is a different record. Quality of the production process is part of this bachelor."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-engineering exit. Chemischer Umweltingenieur*in and Umwelttechniker*in sit on this record. The environmental-engineering degrees hold it as the profession. Plant safety and environmental protection are part of this bachelor."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 1,
    "reason": "A broader plant-safety exit. Ingenieur*in für Arbeitsschutz and Umwelt- und Sicherheitsingenieur*in sit on this record. The record reduces technical and organisational risk in a plant. Sicherheitstechniker*in installs alarm systems and is a different record. Fachkraft für Arbeitssicherheit runs the statutory workplace-safety system and is a different record."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 2,
    "reason": "Embedded systems are a usual exit from this bachelor. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. The record develops the hardware and hardware-near software of devices. A second embedded-systems record is the software developer. Hardware and device interconnection are part of this bachelor."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "strength": 2,
    "reason": "Network engineering is a usual exit from this bachelor. Netzwerkarchitekt*in sits on this record. The record designs and runs data networks. Computer networks and communication protocols are part of this bachelor. The telecommunications-and-network engineer is a different record."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "strength": 1,
    "reason": "A broader hardware exit. Ingenieur*in für IT-Hardware and Hardware-Tester*in sit on this record. No hardware developer is stored separately. The microelectronics engineer develops chips and stays on the microelectronics degrees. Hardware is part of this bachelor."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader software exit. Softwareingenieur*in sits on this record. The informatics bachelor holds it as the profession. This bachelor is built around computer systems and communication. Software is part of that work."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "strength": 1,
    "reason": "A broader security-engineering exit. IT-Sicherheitsingenieur*in and Sicherheitsarchitekt*in IT sit on this record. The record protects networks, systems, and data. IT-Sicherheitsberater*in advises and is a different record. Leiter*in IT-Sicherheit leads the security function and is a different record."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "strength": 1,
    "reason": "A broader connected-device exit. The record builds systems in which devices exchange data. Connecting devices is part of this bachelor. Industrial IoT Engineer is a different record for factory systems."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93",
    "strength": 1,
    "reason": "Directing is a track of this bachelor. Theaterregisseur*in and Bühnenregisseur*in sit on this record. The master holds it as the directing profession. The record stages a theatre production. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68",
    "strength": 1,
    "reason": "A broader stage-performance exit. Bühnentänzer*in sits on this record. Dance teaching stays on the dance-pedagogy degrees. Stage performance is part of this bachelor."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "strength": 1,
    "reason": "A broader movement exit for the stage. Theaterchoreograf*in sits on this record. The record designs movement for a production. The dance-pedagogy master holds it. Staging a production is part of this bachelor."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Theaterinstruktor*in and the conservatory theatre instructor sit on this record. The master of this subject holds it. The record teaches theatre practice. School drama teaching also sits on this record."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.bachelor",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader dramaturgical exit. Theaterdramaturg*in sits on this record. The record develops a production's text, action, and structure. The theatre-studies master holds it as a usual exit. The master of this subject holds it. A second Dramaturg*in record is excluded. Dramaturgy is part of this bachelor."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "Language-school teaching is a usual exit from this bachelor. Lehrkraft an einer Sprachschule and Dozent*in an einer Sprachschule sit on this record. No DaF or DaZ teacher is stored. The vocational-language degrees hold it as the usual exit outside school. Erwachsenenbildner*in remains the stored adult-education exit. School teaching of German stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.dirigieren.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 2,
    "reason": "Conducting is the profession this bachelor prepares. Dirigent*in, Orchesterleiter*in, and Chefdirigent*in sit on this record. No opera conductor and no Kapellmeister*in are stored. Bandmeister*in sits on this record. The master holds it as the profession. Musiker*in remains the stored performance exit."
  },
  {
    "fromId": "stud.dirigieren.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "strength": 1,
    "reason": "A broader rehearsal-coaching exit. Opernrepetitor*in and Probenbegleiter*in sit on this record. The record coaches singers from the score. The master holds it. Score work and rehearsal are part of this bachelor."
  },
  {
    "fromId": "stud.dirigieren.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-teaching exit. Musikschullehrer*in sits on this record. The music-pedagogy degrees hold it as the profession. Rehearsal work with musicians is part of this bachelor. School music teaching also sits on this record."
  },
  {
    "fromId": "stud.elektronische-energietechnik.bachelor",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "strength": 1,
    "reason": "A broader infrastructure exit. Planungsingenieur*in Energieinfrastruktur and Ingenieur*in für Energieversorgungsanlagen sit on this record. The record plans substations, lines, and other supply installations. Projektingenieur*in für Kraftwerke sits on the power-generation engineer. Elektroingenieur*in für Energietechnik remains the stored profession."
  },
  {
    "fromId": "stud.elektronische-energietechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "strength": 1,
    "reason": "A broader automation exit. Ingenieur*in für Automatisierungssysteme sits on this record. The mechatronics degrees hold it as the profession. Control of electrical energy is part of this bachelor."
  },
  {
    "fromId": "stud.elektronische-energietechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A broader commissioning exit. The record brings newly installed plants and technical systems into safe operation. Elektroingenieur*in also sits on this record. The interdisciplinary engineering bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "strength": 1,
    "reason": "A broader hardware exit. Ingenieur*in für IT-Hardware sits on this record. No electronics developer is stored separately. The computer-and-communications degrees hold this record. Components and circuits are part of this bachelor. Elektroingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "strength": 1,
    "reason": "A broader automation exit. Ingenieur*in für Automatisierungssysteme sits on this record. The mechatronics degrees hold it as the profession. Control of electrical systems is part of this bachelor."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-systems exit. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. The computer-and-communications bachelor holds it as a usual exit. Embedded systems are part of this bachelor."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet the required standard. No electronics quality engineer is stored. The chemical-engineering bachelor holds this record. Measurement and components are part of this bachelor."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A broader commissioning exit. The record brings installed technical systems into safe operation. Elektroingenieur*in also sits on this record. The electronic-energy bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 1,
    "reason": "A broader renewable-power exit. Ingenieur*in für erneuerbare Energiesysteme sits on this record. No renewable-energy engineer is stored as its own title. The regenerative-energy bachelor holds it. Verfahrensingenieur*in remains the stored process-engineering exit."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this manufacturing record. The chemical-engineering bachelor holds it. Prozessingenieur*in as a process title sits on the stored Verfahrensingenieur*in and stays there."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "strength": 1,
    "reason": "Plant planning is a usual neighboring exit. Planungsingenieur*in Energieinfrastruktur and Ingenieur*in für Energieversorgungsanlagen sit on this record. No plant engineer is stored. The electronic-energy bachelor holds it. Power-plant processes and the operation of energy installations are part of this bachelor."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-engineering exit. The record develops technical ways to reduce environmental loads. Environmental engineering holds it as the usual exit, and the chemical-engineering bachelor holds it. Efficiency of energy chains is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A later efficiency post for industrial plants. Energieeffizienzexpert*in sits on this record, which coordinates measures for buildings, industrial plants, and organisations. No industrial energy-efficiency engineer is stored. Ingenieur*in für Energieeffizienz sits on the domestic energy adviser. The metallurgy master holds this manager. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ergotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader workplace-design exit. The record designs equipment, furniture, and systems for safety, health, and efficiency. No ergonomics adviser is stored. The anthropology bachelor holds it. Ergotherapeut*in remains the stored profession."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "strength": 1,
    "reason": "A broader clinical and public-health nutrition exit. Ernährungswissenschaftler*in im öffentlichen Gesundheitswesen and Diätologe*in sit on this dietitian record, which assesses the nutritional needs of people and groups. No nutrition scientist is stored as its own title. Diätassistent*in is not an active record. Produktentwickler*in Lebensmittel remains the stored industry exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    "strength": 1,
    "reason": "A broader food-analysis exit. Lebensmittelwissenschaftler*in und -technologe*in sits on this record, which applies chemistry and microbiology to the safety and quality of food. No food scientist is stored as its own title."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "strength": 1,
    "reason": "A later food-safety post. Qualitätskontrolleur*in in der Lebensmittelproduktion sits on this record. No food quality manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "Official food control is a usual neighboring exit. Fachkraft für Lebensmittelüberwachung sits on this record, which inspects food businesses. The brewing bachelor holds it."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this bachelor can enter. The record does university research. No nutrition researcher is stored. The interdisciplinary natural-science bachelor holds it."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader counseling exit. The record helps people choose an educational path. Education science holds it as the usual exit. Erwachsenenbildner*in remains the stored adult-education exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. The social-studies master holds it as the usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later programme-coordination post. Projektkoordinator*in sits on this record. No coordinator of an education programme is stored. The German-as-a-foreign-language master holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 1,
    "reason": "A broader social-pedagogy exit. Fachkraft für Sozialpädagogik sits on this record. Social work holds it as the profession. Bildungsberater*in remains the stored counseling exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later personnel-development post. Personalentwickler*in sits on this record. The vocational-pedagogy bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Bereich Kinder- und Jugendhilfe sits on this record, which accompanies children and young people in residential care. No general youth-welfare officer is stored."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later programme-coordination post. Projektkoordinator*in sits on this record. No coordinator of an education programme is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Fachkraft für Bildungsadministration sits on this record. The school-pedagogy bachelor holds it."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later inclusion post. Equity and diversity manager and Leiter*in für Chancengleichheit und Vielfalt sit on this record. The religious-studies master holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The African-studies bachelor holds it. Global connections are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-cooperation exit. Referent*in für internationale Entwicklung sits on this record. The regional-studies bachelors hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. No museum staff role is stored. The European-ethnology bachelor holds it. Material culture is part of ethnographic work."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. The social-studies master holds it as the usual exit. Power and society are part of this bachelor. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.ethnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this bachelor can enter. The record does university research. Ethnolog*in and Kulturwissenschaftler*in sit on Anthropolog*in, which the master holds as the scholarly title."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded. Exportleiter*in sits on the freight-forwarding lead. The area-studies bachelors hold this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "strength": 1,
    "reason": "A broader economic-policy exit. Wirtschaftspolitik-Referent*in and Referent*in für Wirtschaft sit on this record. The professional economist title stays on Ökonom*in, which the master holds. Business Analyst*in remains the stored exit."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 1,
    "reason": "A later international-sales post. International Sales Manager*in sits on this record. No international sales staff role is stored. The business bachelor holds it as a usual exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "de-cleanup2026-logistikmanager",
    "strength": 1,
    "reason": "A later logistics post. Supply-Chain-Logistikmanager*in sits on this record. The separate Supply Chain Manager record is titled supply chain assistant and is not this link. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A later consulting post. Berater*in für Geschäftsprozesse sits on this record. The exact title Unternehmensberater*in sits on the corporate lawyer and the public-funding adviser. Managementberater*in sits on the stored Business Analyst*in. The business master holds this consultant. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "strength": 1,
    "reason": "A later grant-programme post. The record runs funding programmes of foundations and public bodies. No EU-programme manager is stored. The migrant-education master holds it. European institutions and funding are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.facility-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "strength": 1,
    "reason": "A broader property-management exit. The record looks after properties and portfolios. Facility Manager*in remains the stored profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.facility-management.bachelor",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses the energy use of buildings. Energy and sustainability of property are part of this bachelor."
  },
  {
    "fromId": "stud.facility-management.bachelor",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Technische*r Instandhaltungsmanager*in sits on this record. Maintenance of buildings is part of facility management. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.facility-management.bachelor",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 1,
    "reason": "A broader building-services exit. Fachplaner*in Gebäudetechnik sits on this record. No project manager for building services is stored. Supply engineering holds it as the profession. Technical building equipment is part of this bachelor."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5979893a-0a30-447b-8f33-1ea405600583",
    "strength": 2,
    "reason": "A usual powertrain exit. Ingenieur*in für automotive Antriebssysteme and Ingenieur*in für Antriebssysteme sit on this record. The record develops the systems that drive a vehicle. Maschinenbauingenieur*in remains the stored broader exit."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader electronics exit. The record develops hardware and firmware for control units, including vehicle control units. No vehicle-electronics engineer is stored. Kfz-Elektriker*in repairs vehicle electronics and stays off. Elektromobilitätsingenieur*in is the electric-drive record."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "strength": 2,
    "reason": "A usual quality exit in vehicle development and production. Qualitätsingenieur*in Fahrzeugbau and Qualitätssicherungsingenieur*in Automobil sit on this record. The general Qualitätsingenieur*in is a different record."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "strength": 1,
    "reason": "A later assessment exit. Kfz-Gutachter*in and Fahrzeugsachverständige*r sit on this record, which judges damage, technical condition, and vehicle value. Official inspection is the separate Prüfingenieur*in link."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "de-cleanup2026-pruefingenieur",
    "strength": 1,
    "reason": "A later inspection exit. Prüfingenieur*in Kfz sits on this record, which carries the engineering judgement in an official vehicle test. Fahrzeugprüfer*in is the inspection specialist without that engineering title and stays off."
  },
  {
    "fromId": "stud.fahrzeugtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. Sales Engineer*in für leichte Fahrzeuge and Sales Engineer*in für schwere Fahrzeuge sit on this record. The record matches technical products to customer requirements."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 2,
    "reason": "A usual medical-device exit. Ingenieur*in für medizinische Geräte, Entwickler*in für medizinische Geräte, and Ingenieur*in für Medizintechnik sit on this record. Clinical Engineer works inside a hospital. Medizinproduktberater*in instructs clinical users."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "strength": 2,
    "reason": "A usual optical-systems exit. Optomechanikingenieur*in and Ingenieur*in für optomechanische Systeme sit on this record. The record develops photonic and optical systems."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A broader measurement exit. Messtechnikingenieur*in and Metrologe*in sit on this record, which tests and calibrates measuring instruments. No separate measurement engineer is stored. Measurement accuracy is part of this bachelor."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 2,
    "reason": "A usual sensor exit. Entwicklungsingenieur*in für Sensoren and Ingenieur*in für Aktuatoren und Sensoren sit on this record. The record designs sensors and sensor systems. Drives and sensors are part of this bachelor."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard. No precision-manufacturing quality engineer is stored. Qualitätsingenieur*in Automobil is the vehicle record."
  },
  {
    "fromId": "stud.feinwerktechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-process exit. Ingenieur*in für Fertigungsprozesse and Produktionsingenieur*in sit on this manufacturing record. No microfabrication engineer is stored. Prozessingenieur*in also sits on Verfahrensingenieur*in, which is chemical process engineering and stays off."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 2,
    "reason": "A usual planning exit. Fertigungsplaner*in and Arbeitsplaner*in sit on this record, which turns orders into production schedules. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 2,
    "reason": "A usual production-engineering exit. Produktionsingenieur*in and Ingenieur*in für Fertigungsprozesse sit on this record. Fertigungsingenieur*in remains the stored profession. The chemical Verfahrensingenieur*in also carries Prozessingenieur*in and stays off."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 2,
    "reason": "A usual quality exit. Qualitätssicherungsingenieur*in sits on this record. Quality of products and processes is part of this bachelor. Qualitätsingenieur*in Automobil stays on vehicle engineering."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "strength": 1,
    "reason": "A later improvement post. Manager*in für kontinuierliche Verbesserung and Kaizen Manager*in sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader logistics-planning exit. Materialflussplaner*in and Logistikprozessplaner*in sit on this record. No production-logistics planner is stored. The organization of production flows is part of this bachelor."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Leiter*in Instandhaltung sits on this record, which owns inspection and repair of production plants. No maintenance engineer is stored. Instandhaltungstechniker*in is the vocational service role. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials, goods, and services for an organization. No technical buyer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    "strength": 1,
    "reason": "A broader audit exit. Interne*r Prüfer*in sits on this record, which examines financial records. No internal-audit officer of a tax authority is stored. The separate Wirtschaftsprüfer*in record values companies and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.bachelor",
    "toId": "de-cleanup2026-geldwaesche-spezialist",
    "strength": 1,
    "reason": "A broader financial-crime exit. Geldwäschebeauftragte*r and Spezialist*in für Geldwäscheprävention sit on this record. The record reviews transactions for money laundering. Examination of financial matters is part of this bachelor."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.bachelor",
    "toId": "de-cleanup2026-foerster",
    "strength": 1,
    "reason": "A usual operational forestry exit. Revierförster*in and Forstbetriebsleiter*in sit on this record, which plans and supervises forest work. Private-forest advice is the same profession. The master of this degree already holds the record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "strength": 1,
    "reason": "A broader timber-trade exit. The record assesses the quality, quantity, and market value of timber and handles purchase and sale. No roundwood dispatcher or forest valuer is stored. Umweltgutachter*in sits on Umweltberater*in and is an environmental verifier. The master already holds this trader."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Umweltpädagoge*in and Umweltbildner*in sit on this record. No forest educator is stored. Forest education is part of public forestry. The master of this degree already holds the record."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader conservation-advice exit. Umweltgutachter*in sits on this record, which advises on ecological questions. No nature-conservation officer is stored. Nature conservation is part of this bachelor. The master already holds the record."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual translation exit. Wirtschaftsübersetzer*in and Übersetzungsprojektmanager*in sit on this record, which translates written documents. No specialist translator is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record, which teaches practical use of a language. No language trainer is stored. Upper-secondary teaching of French is on the master."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "A usual publishing exit. The record edits texts for content, structure, and language. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. No Franco-German exchange officer is stored. French culture is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. No export clerk for francophone markets is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.franzoesisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No France-specific guide is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader planning exit. The record plans cities, municipalities, and districts, including land use and mobility. Regionalplaner*in sits on Flächenplaner*in, a different record. Urban and economic geography are part of this bachelor."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader environmental-planning exit. The record prepares plans for landscape development. No environmental planner is stored. Spatial processes are part of this bachelor."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. Verkehrsplanungsingenieur*in sits on this record, which plans transport from land use and travel demand. The same title also sits on Transportingenieur*in, a different record."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later climate post in municipalities and organizations. No climate-adaptation manager is stored. Klimaschutzmanager*in also sits on Klimaschutzbeauftragte*r, a different record. Climatology is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later development-cooperation post. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of non-profit organizations. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geografie-erdkunde.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which captures the Earth's surface from satellites and aircraft. No remote-sensing analyst is stored. GIS remains the stored mapping exit."
  },
  {
    "fromId": "stud.geologie-palaeontologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 2,
    "reason": "A usual applied-geology exit. Baugeologe*in, Geotechniker*in, Hydrogeologe*in, Explorationsgeologe*in, and Bohrlochgeologe*in sit on this record. Ingenieurgeolog*in sits on Geolog*in, which the master holds as the scholarly title."
  },
  {
    "fromId": "stud.geologie-palaeontologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. Techniker*in für geophysikalische Daten sits on this record, which collects and tests rock and soil samples. No geophysics measurement technician is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geologie-palaeontologie.bachelor",
    "toId": "de-cleanup2026-praeparationstechnischer-assistent",
    "strength": 1,
    "reason": "A broader preparation exit. Wissenschaftliche Präparator*in sits on this record, which prepares fossils and minerals for research and exhibition. The animal taxidermist is a different record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geologie-palaeontologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organizes objects in museums and collections. No natural-history museum assistant is stored. Fossils and earth history are part of this bachelor."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "A broader water exit. Grundwasserhydrolog*in sits on this record, which studies the movement and quality of water. No aquatic ecologist is stored. Water is part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader planning exit. The record assesses a landscape and prepares development plans. Landscape analysis is part of this bachelor. The geography bachelor holds the same record for environmental planning."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later municipal climate post. The record coordinates emission reductions in municipalities and organizations. Climate is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 1,
    "reason": "A later in-house environmental post. Umweltmanagementbeauftragte*r sits on this record, which watches a company's environmental compliance. Berater*in für Umweltmanagement sits on the stored Umweltberater*in and stays there. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geooekologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Umweltbildner*in sits on this record, which teaches environmental practice to groups. No separate environmental educator is stored."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 1,
    "reason": "A broader applied-geology exit. Bohrlochgeologe*in and Explorationsgeologe*in sit on this record. No separate drilling geologist is stored. The geology bachelor holds the same record as its applied exit. Geolog*in remains the master's scholarly title."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. The record collects and tests rock and soil. Techniker*in für geophysikalische Daten sits on it. No ground-investigation technician is stored. The geology bachelor holds the same record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader advisory exit. Umweltgutachter*in sits on this record, which advises on ecological questions. The geoecology bachelor holds it as the stored consulting exit."
  },
  {
    "fromId": "stud.gesang.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 1,
    "reason": "A broader stage exit. Musicaldarsteller*in sits on this record. Musiker*in remains the stored performance exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesang.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-teaching exit. Gesangslehrer*in and Musikschullehrer*in sit on this record. The catalog text describes secondary-school music teaching. The school post as Gymnasiallehrer stays on the teaching degree."
  },
  {
    "fromId": "stud.gesang.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader ensemble-leadership exit. The record leads singers in rehearsal and performance. The master of this degree already holds it. Musiker*in remains the stored performance exit."
  },
  {
    "fromId": "stud.gesang.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in and Archivfachkraft sit on this record, which keeps the records of organizations and communities. No archive assistant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. Dokumentationsfachkraft sits on this record, which indexes sources in a documentation service. Archive work is the separate Archivist*in link."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organizes objects for exhibition. No exhibition assistant is stored. The geology bachelor holds the same record."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. The record edits texts for content and language. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. No historical-education officer is stored. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. No memorial educator is stored."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Manager*in für Öffentlichkeitsarbeit sits on this record, which shapes an organization's public communication. No press officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 2,
    "reason": "A usual adult-education exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No health-course leader is stored. Health education is part of this bachelor."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. Leiter*in betriebliches Gesundheitsmanagement sits on this record, which runs health promotion for an employer. No workplace-health officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A broader public-health-service exit. Verwaltungsfachkraft im Gesundheitswesen sits on this record, which develops strategies for health services. No public-health-service clerk is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d6bffef4-f09a-4711-9ecb-92ec04353b21",
    "strength": 1,
    "reason": "A broader addiction-counseling exit. Sozialarbeiter*in für Sucht sits on this record, which supports people with substance use. Sozialpädagog*in stays on the social-pedagogy degree."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. The record shapes an organization's public communication. No health communicator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 2,
    "reason": "A usual device-engineering exit. Ingenieur*in für Medizintechnik and Entwickler*in für medizinische Geräte sit on this record, which develops medical technology. Klinikingenieur*in remains the stored Clinical Engineer."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader service exit. Medizintechnische*r Servicetechniker*in and Techniker*in für medizinische Geräte sit on this record, which installs and repairs clinical devices. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 2,
    "reason": "A usual instruction exit. The record teaches professional users how a manufacturer's device works, including its purpose and risks."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record keeps products, including in healthcare, inside legal requirements. No medical-device regulatory specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5",
    "strength": 1,
    "reason": "A later clinical-informatics post. Leitung Gesundheitsinformatik sits on this record, which runs information systems in medical facilities. No health-IT specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitstechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises on the choice. No medical-device sales engineer is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "strength": 2,
    "reason": "A usual practice-administration exit. Praxismanager*in and Verwaltung des Gesundheitszentrums sit on this record, which runs a medical practice. Clinic leadership is the separate facility link. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later facility-leadership post. Leitung Krankenhausoperationen and Geschäftsführung im Gesundheitswesen sit on this record, which runs hospitals and care facilities. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Qualitätsmanagementbeauftragte*r sits on this record. No health-care quality officer is stored. The health-technology bachelor holds the same record for medical devices. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs health promotion for an employer. The health-pedagogy bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A broader public-health-service exit. Verwaltungsfachkraft im Gesundheitswesen sits on this record. No public-health-service clerk is stored. The health-pedagogy bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. The record examines data and makes patterns visible for organizations. No health-data analyst is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektkoordinator*in sits on this record, which leads a project from idea to completion. No health-project coordinator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative-leadership post. Art Directors sits on this record, which leads visual work for brands. Art Director*in für Werbung sits on Künstlerische*r Leiter*in, which is excluded. The master of this degree already holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 1,
    "reason": "A broader interface exit. UI-Designer*in sits on this record, which designs how a digital product looks and works. UX-Designer*in also sits on Web-Designer*in, the separate web link. The master already holds this record."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 1,
    "reason": "A broader product-design exit. Verpackungsdesigner*in sits on this record, which turns ideas into manufacturable products. No packaging graphic designer is stored."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The record designs animated graphics and moving type. The master of this degree already holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader web exit. The record designs websites, including layout and navigation. UX-Designer*in sits on this record. The interface role above is the separate UI/UX record. The master already holds this record."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader content exit. The record produces graphics, photos, and short videos for social platforms. No social-media designer is stored. Social Media Manager*in is the management record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The record makes stories and information visible as images. No information designer or infographic designer is stored. The master already holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "strength": 1,
    "reason": "A broader clinical-nutrition exit. Diätologe*in sits on this record, which assesses nutritional needs. No nutrition counselor is stored. Diätassistent*in is not an active record. The nutrition-science bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d",
    "strength": 2,
    "reason": "A usual consumer-advice exit. The record advises people on contracts, complaints, and consumer rights. Consumer decisions are part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "strength": 1,
    "reason": "A later food-safety post. Qualitätskontrolleur*in in der Lebensmittelproduktion sits on this record. No food-quality specialist is stored. Food-quality leadership is the master's separate record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A broader health-counseling exit. The record advises on nutrition, prevention, and health promotion. No nutrition educator and no insurer health-promotion officer are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "de-cleanup2026-cateringmanager",
    "strength": 1,
    "reason": "A later catering post. Manager*in Gemeinschaftsverpflegung sits on this record, which runs meals in companies, schools, and hospitals. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader official-control exit. Fachkraft für Lebensmittelüberwachung sits on this record, which inspects food businesses. The suggestion names a further qualification. The nutrition-science bachelor holds the same record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits content for an audience. No nutrition journalist is stored. The food columnist is excluded."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "strength": 2,
    "reason": "A usual household-management exit. The record runs domestic services in households and institutions. The apprenticeship Hauswirtschafter*in stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d",
    "strength": 2,
    "reason": "A usual consumer-advice exit. The record advises people on contracts, complaints, and consumer rights. Everyday economic decisions are part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "strength": 2,
    "reason": "A usual household-management exit. The record runs domestic services in households and institutions. The apprenticeship Hauswirtschafter*in stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No consumer-education officer is stored."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "de-cleanup2026-cateringmanager",
    "strength": 1,
    "reason": "A later catering post. Manager*in Gemeinschaftsverpflegung sits on this record, which runs meals in companies, schools, and hospitals. No large-kitchen head is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "strength": 1,
    "reason": "A later building-services post. Facility-Koordinator*in sits on this record, which coordinates building operation. The facility-management bachelor holds the other Facility Manager record as its profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. The record advises people in personal and social situations. No family-education counselor is stored. Sozialarbeiter*in stays on the social-work degree. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436",
    "strength": 2,
    "reason": "A usual product-engineering exit. Ingenieur*in für Holzprodukte sits on this record, which develops wood-based materials. Holztechnolog*in remains the stored technology exit and is a different record."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader production-planning exit. The record turns orders into manufacturing schedules. No wood-industry planner is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process-engineering exit. The record develops industrial processes that turn raw materials into products. The titled Papieringenieur*in operates pulp-molding machines, so that record stays off."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet quality standards. No wood-materials quality engineer is stored. The wood-materials tester is excluded."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in der Produktion sits on this record, which runs manufacturing operations. No sawmill manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-holzbautechniker",
    "strength": 1,
    "reason": "A broader timber-construction exit. Holzbau-Konstrukteur*in sits on this record, which prepares workshop drawings for timber buildings. No furniture constructor is stored. Furniture processing stays with the stored Holztechnolog*in."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises on the choice. No wood-materials sales engineer is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.bachelor",
    "toId": "de-cleanup2026-holzwerkstofftechniker",
    "strength": 2,
    "reason": "A usual materials exit. Holzverbundwerkstofftechniker*in sits on this record, which develops panels and materials from wood fibers and chips. Fiber products are part of this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holzwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "strength": 2,
    "reason": "A usual timber-trade exit. Holzverkäufer*in sits on this record, which judges and trades timber. Purchasing is the separate buyer link. Trade is part of this bachelor."
  },
  {
    "fromId": "stud.holzwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys the materials an organization needs. No timber buyer is stored. Holzhändler*in remains the trade exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.holzwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No wood-product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.holzwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organization's environmental and social strategy. No forest-certification officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.bachelor",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. The record designs products for use, appearance, and manufacture. Fachkraft für Produktdesign sits on the stored Industriedesigner*in, which remains the profession of this bachelor."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.bachelor",
    "toId": "de-cleanup2026-moebeldesigner",
    "strength": 1,
    "reason": "A broader furniture-design exit. Möbelgestalter*in and Industriedesigner*in für Möbel sit on this record. The master of this degree already holds it. Another furniture-designer record uses English alternative titles."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "strength": 1,
    "reason": "A broader vehicle-design exit. Spezialist*in für Fahrzeugdesign sits on this record, which designs cars, trucks, and buses. No transportation designer is stored."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "strength": 1,
    "reason": "A broader user-research exit. No design researcher is stored. The social-science master holds this record for user research."
  },
  {
    "fromId": "stud.instrumentalmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. The music-education master holds it as the usual exit. School music stays on the second examination."
  },
  {
    "fromId": "stud.instrumentalmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader ensemble-leading exit. Orchesterleiter*in and Chefdirigent*in sit on this record, which leads musicians in rehearsal and performance. The conducting master holds it as the profession."
  },
  {
    "fromId": "stud.instrumentalmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. The instrumental master holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.instrumentalmusik.bachelor",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A broader concert-organization exit. The record plans concerts and festivals. No concert manager is stored. Eventmanager*in is the general-events record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b",
    "strength": 1,
    "reason": "A broader songwriting exit. Songwriter*in sits on this lyric record. Komponist*in is excluded, and the same songwriting title also sits on that excluded record. The jazz master holds this record."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. The record shapes the sound of a recording. Popular-music production is part of this bachelor. The jazz master holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. The music-education master holds it as the usual exit. The jazz master holds the same record."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.bachelor",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A broader live-music exit. The record organizes concerts and festivals. Eventmanager*in is the general-events record. The jazz master holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "strength": 1,
    "reason": "A later marketing post. Marketing Manager*in sits on this record, which leads a company's marketing. No marketing officer below that head is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. Außendienstmitarbeiter*in sits on this record, which sells a company's offer to organizations. No international sales employee is stored. Sales Manager*in is the separate leadership link."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 1,
    "reason": "A later sales-leadership post. Vertriebsleiter*in and International Sales Manager*in sit on this record, which leads a sales team. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 1,
    "reason": "A later key-account post. The record looks after a company's most important customers. The same title also sits on Sales Account Manager*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No junior product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys the materials and services an organization needs. Supply-chain coordination is the separate supply-chain link. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. Koordinator*in Supply Chain sits on this record, which oversees the flow from materials to production. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans and monitors financial performance. No junior controller is stored. The same title also sits on Finanzmanager*in, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record, which shapes how an organization recruits and keeps staff. No separate personnel officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektmanager*in and Projektkoordinator*in sit on this record. No junior project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual translation exit. Wirtschaftsübersetzer*in sits on this record, which translates written documents. No specialist translator is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record, which teaches practical use of a language. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader writing exit. Texter*in and Inhaltsersteller*in sit on this record, which writes commercial text. No content manager is stored. The lyric Texter*in is a different record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "A usual publishing exit. Redaktionsassistent*in sits on this record, which edits texts for content and language. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. Italian culture is part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No Italy-specific guide is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.italienisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. The foreign-trade apprenticeship stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kartografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 2,
    "reason": "A usual analysis exit. GIS-Analyst*in sits on this record, which turns spatial data into maps and models. Geography holds it as a broader exit. Geoinformatiker*in is the separate data-development record."
  },
  {
    "fromId": "stud.kartografie.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader spatial-data exit. Geodatenanalyst*in, Geodatenentwickler*in, and Geospatial Software Developer sit on this record. No geodata manager and no web-mapping developer are stored. The surveying master holds this record as the usual exit."
  },
  {
    "fromId": "stud.kartografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. No image interpreter is stored. Geography and surveying hold this record."
  },
  {
    "fromId": "stud.kartografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader cadastral exit. Katastervermessungsingenieur*in sits on this record, which maps property boundaries and land use. No municipal geoinformation technician is stored. Surveying holds this record. Vermessungsingenieur*in is excluded."
  },
  {
    "fromId": "stud.kindheitspaedagogik.bachelor",
    "toId": "de-cleanup2026-familienhelfer",
    "strength": 1,
    "reason": "A broader family-support exit. Sozialpädagogische Familienhelfer*in sits on this record, which supports families in difficult situations. No early-intervention home-visiting title is stored."
  },
  {
    "fromId": "stud.kindheitspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Bereich Kinder- und Jugendhilfe sits on this record, which accompanies children and young people in residential care. No general youth-welfare officer is stored. Education science holds this record."
  },
  {
    "fromId": "stud.kindheitspaedagogik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs learning in the museum for children and schools. Cultural education outside the museum is the separate Kulturpädagog*in link."
  },
  {
    "fromId": "stud.kindheitspaedagogik.bachelor",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. The record designs workshops in art and culture. Art pedagogy holds it as the usual exit. Museum learning is the separate Museumspädagog*in link."
  },
  {
    "fromId": "stud.kirchenmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 2,
    "reason": "Choir leadership is a usual exit. The program trains choir direction for worship. Dirigent*in and Orchesterleiter*in sit on this record. The church-music master and the conducting master hold the same record."
  },
  {
    "fromId": "stud.kirchenmusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. No organ teacher is stored. The church-music master already holds this record. School music stays on the second examination."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "strength": 2,
    "reason": "Network engineering is a usual exit. Netzwerkarchitekt*in sits on this record, which designs and runs data networks. The computer-and-communications bachelor holds it as a usual exit. The telecommunications-and-network engineer is a different record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 2,
    "reason": "Embedded systems are a usual exit. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record, which develops device hardware and hardware-near software. A second embedded record is the software developer. The computer-and-communications bachelor holds this record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader software exit. Softwareingenieur*in sits on this record. Informatics holds it as the profession. The computer-and-communications bachelor holds it. Communication software is part of this bachelor."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "strength": 1,
    "reason": "A broader security-engineering exit. IT-Sicherheitsingenieur*in and Sicherheitsarchitekt*in IT sit on this record, which protects networks and systems. The computer-and-communications bachelor holds it. Leiter*in IT-Sicherheit and IT-Sicherheitsberater*in are different records."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. Qualifizierungs- und Validierungsingenieur*in sits on this record, which checks systems against requirements and standards. Testingenieur*in is the separate test link. The interdisciplinary engineering bachelor holds this record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. Validierungsingenieur*in checks conformity and is the separate validation link. Testing communication systems is part of this bachelor."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and explains them. ICT-Presales-Ingenieur*in is excluded. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "A usual editorial exit. The record plans and edits content for different media. Language degrees hold Redakteur*in as a usual editorial exit. Journalist*in stays the stored journalism exit."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later public-relations post. Manager*in für Öffentlichkeitsarbeit, Pressevertreter*in, and Manager*in für Unternehmenskommunikation sit on this record. No PR-Referent*in is stored. English holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A later channel-management post. Social-Media-Referent*in sits on this record, which plans an organisation's presence on social networks. The same title also sits on Kommunikationsmanager*in. English holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. Digitale*r Content-Manager*in sits on this record. Applied linguistics holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader research exit. Marktforscher*in and Öffentliche*r Meinungsforscher*in sit on this record. Psychology holds it. The market-research apprenticeship stays off."
  },
  {
    "fromId": "stud.komposition.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. Tontechniker*in und Arrangeur*in and Musikverleger*in sit on this record. The composition master holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.komposition.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188",
    "strength": 1,
    "reason": "A broader sound-design exit. Sounddesigner*in and Sounddesigner*in und Komponist*in sit on this record. The composition master holds it. Soundeditor*in is excluded and also carries Sounddesigner*in."
  },
  {
    "fromId": "stud.komposition.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b",
    "strength": 1,
    "reason": "A broader songwriting exit. Songwriter*in sits on this lyric record. The same title also sits on the excluded composer. Jazz and popular music holds this record."
  },
  {
    "fromId": "stud.komposition.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Musikschullehrer*in sits on this record. No music-theory teacher is stored. The composition master holds it, and the music-education master holds it as the usual exit. School music stays on the second examination."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "de-cleanup2026-statiker",
    "strength": 2,
    "reason": "A usual structural-design exit. Tragwerksplaner*in and Tragwerksingenieur*in sit on this record, which calculates the load-bearing capacity of buildings and other structures. No steel or concrete designer is stored. Civil engineering holds it as a broader exit. Bauingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "de-cleanup2026-bim-manager",
    "strength": 1,
    "reason": "A later building-information post. BIM-Koordinator*in sits on this record. The BIM consultant is a different record. Architecture holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "strength": 1,
    "reason": "A later tender post. Ausschreibungsmanager*in sits on this record, which prepares bids and tenders. No construction cost estimator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-authority exit. Bauüberwachungsbeauftragte*r and Bauordnungsinspektor*in sit on this record, which checks compliance with building regulations. Civil engineering and architecture hold it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader materials-advice exit. Berater*in für Bauwerkstoffe sits on this record. The materials degrees hold it as the profession. No technical adviser at a building-materials manufacturer is stored separately."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader design-support and site exit. Techniker*in für Bauingenieurwesen-Design and Techniker*in für Bau sit on this record. Statiker*in and Bauingenieur*in remain the stored professions."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader exhibition exit. Kurator*in der Kunstgalerie and Ausstellungskoordinator*in sit on this record. No gallery assistant and no exhibition assistant are stored. Egyptology holds this record."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, and Beauftragte*r für Kunstvermittlung is excluded, so museum education is stored on Museumspädagog*in. Egyptology holds this record."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader press exit. The record researches and writes for publication. Kulturredakteur*in stays on the stored Redakteur*in."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. Fachkraft Kulturpolitik sits on this record, which develops cultural programmes for a city or region. European ethnology holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstpaedagogik.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs tours and workshops for a collection. Education work in a cultural institution is part of this bachelor. Egyptology holds this record."
  },
  {
    "fromId": "stud.kunstpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The record makes stories and information visible as images. Graphic design and fine-art graphics hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 1,
    "reason": "A broader graphic exit. The record designs visual communication. Graphic design holds it as the profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunststofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "strength": 2,
    "reason": "A usual plastics-engineering exit. Ingenieur*in für Kunststoffe, Produktionsingenieur*in für Kunststoffe, Qualitätsingenieur*in für Polymere, and Entwicklungsingenieur*in für Kunststoffe sit on this record. Injection-molding and extrusion machine operators are excluded trades. Werkstoffingenieur*in remains the stored materials exit."
  },
  {
    "fromId": "stud.kunststofftechnik.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.kunststofftechnik.bachelor",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "A broader recycling exit. Ingenieur*in für Recyclingtechnik sits on this record. Waste management holds it as the profession. No plastics-recycling title is stored."
  },
  {
    "fromId": "stud.landschaftsgestaltung.bachelor",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader land-use exit. The record plans how habitats and land use should change. No garden-and-landscape planner is stored. Forestry holds this record. The design profession stays on the landscape-design master."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader spatial-analysis exit. GIS-Analyst*in sits on this record, which turns spatial data into maps and models. Landscape design holds it. Geography holds it as a usual analysis exit."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltbildner*in and Umweltpädagog*in sit on this record. The primary-science bachelor and master hold it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. No food-production planner is stored. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A broader food-quality exit. Qualitätssicherungsmanager*in Lebensmittel sits on this record. The general quality manager is a different record. The second food-chemistry examination holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader development exit. Rezepturentwickler*in Lebensmittel sits on this record. Household science holds it, and the household-science master holds it as a usual exit."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-lebensmittelsicherheitsmanager",
    "strength": 1,
    "reason": "A broader food-safety exit. Beauftragte*r für Lebensmittelsicherheit and HACCP-Manager*in sit on this record. The second food-chemistry examination holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.bachelor",
    "toId": "de-cleanup2026-lebensmittelsensoriker",
    "strength": 1,
    "reason": "A broader sensory-testing exit. The record tastes, smells, and profiles foods for development and quality. No separate sensory scientist is stored."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-flugzeugbauingenieur",
    "strength": 1,
    "reason": "A broader structures exit. Flugzeugstrukturingenieur*in and Zellenbauingenieur*in sit on this record. Flugzeugkonstrukteur*in also sits on the stored Luft- und Raumfahrtingenieur*in."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-avionikingenieur",
    "strength": 1,
    "reason": "A broader avionics exit. Avioniksystemingenieur*in and Ingenieur*in für Flugsteuerungssysteme sit on this record. Fluggerätelektroniker*in is the apprenticeship and stays off."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-flugzeugwartungsingenieur",
    "strength": 1,
    "reason": "A broader airworthiness exit. Ingenieur*in für Flugzeuginstandhaltung and Lufttüchtigkeitsingenieur*in sit on this record. The aircraft-maintenance inspector is excluded. No continuing-airworthiness manager is stored separately."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-triebwerksingenieur",
    "strength": 1,
    "reason": "A broader propulsion exit. Flugtriebwerksingenieur*in and Raketentriebwerksingenieur*in sit on this record. The turbine-overhaul technician is excluded."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No aerospace quality engineer is stored. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "strength": 1,
    "reason": "A broader flight-test exit. CFD-Ingenieur*in sits on this record, which validates aircraft in flight. Ingenieur*in für Luftfahrt-Bodensysteme is excluded. The general Testingenieur*in tests systems during design and is a different record."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.bachelor",
    "toId": "de-cleanup2026-raumfahrtingenieur",
    "strength": 1,
    "reason": "A broader spacecraft exit. Satellitensystemingenieur*in and Ingenieur*in für Raumfahrtsysteme sit on this record. Satelliteningenieur*in is the satellite-communication record and stays off. The stored aerospace engineer also develops spacecraft."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No plant-construction project engineer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and explains them. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance-leadership post. Technische*r Instandhaltungsmanager*in and Leiter*in Instandhaltung sit on this record. No maintenance engineer is stored. Instandhaltungstechniker*in maintains the machines and stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.maschinenbau-wesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. Vehicle engineering and communications engineering hold it."
  },
  {
    "fromId": "stud.materialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No materials quality engineer is stored. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.materialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. Techniker*in für Oberflächentechnik sits on this record, which improves surfaces against corrosion and wear. Coating-machine operators are excluded. Metallurgy and metal technology hold this record. The coating apprenticeship stays off."
  },
  {
    "fromId": "stud.mechatronik.bachelor",
    "toId": "de-cleanup2026-robotikingenieur",
    "strength": 1,
    "reason": "A broader robotics exit. Roboterentwicklungsingenieur*in and Ingenieur*in für autonome Robotersysteme sit on this record. Robotiktechniker*in installs and repairs robots and stays off. The mechatronics apprenticeship stays off."
  },
  {
    "fromId": "stud.mechatronik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-systems exit. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. Communications engineering holds it as a usual exit."
  },
  {
    "fromId": "stud.mechatronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. No test-bench engineer is stored. Vehicle engineering holds this record."
  },
  {
    "fromId": "stud.mechatronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this record, which takes a design onto the production floor. Precision engineering holds it. Device development is the master's Biomedizintechniker*in link."
  },
  {
    "fromId": "stud.medientechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader studio-recording exit. Toningenieur*in, Studio-Toningenieur*in, and Techniker*in für Audio-Postproduktion sit on this record. Live sound stays on the stored Audio-Techniker*in. The sound-engineering master and the composition master hold this record."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "strength": 1,
    "reason": "A later advertising-management post. Medienmanager*in and Medienplaner*in für Werbung sit on this record, which runs a company's advertising. Medienkaufmann/frau is the apprenticeship and stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A later marketing post. The record develops and runs a company's marketing. No media-marketing manager is stored. Business administration holds this record as a usual exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8",
    "strength": 1,
    "reason": "A later licensing post. The record looks after licences and intellectual property. No rights manager is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektmanager*in and Projektleiter*in sit on this record. No agency project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A later events post. Veranstaltungsmanager*in sits on this record, which plans conferences, fairs, and festivals. The venue manager is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product-management post. The record shapes a company's product offer. No digital-media product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.bachelor",
    "toId": "de-cleanup2026-clinical-data-manager",
    "strength": 1,
    "reason": "A later clinical-data post. Datenmanager*in klinische Forschung sits on this record, which checks study data. The study monitor is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "A later data-protection post. The record looks after data-protection duties in an organisation. No healthcare data-protection officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7",
    "strength": 1,
    "reason": "A broader IT-security exit. IT-Sicherheitsbeauftragte*r sits on this record, which leads an organisation's IT security. No healthcare security officer is stored."
  },
  {
    "fromId": "stud.medizinische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader software-quality exit. Software-Qualitätsingenieur*in sits on this record. No medical-software quality manager is stored."
  },
  {
    "fromId": "stud.mikroelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "strength": 1,
    "reason": "A broader chip-design exit. IC-Designer*in and Entwickler*in für analoge und gemischte Signale sit on this record. IC-Design-Ingenieur*in also sits on the stored microelectronics engineer. Communications and information technology holds this record."
  },
  {
    "fromId": "stud.mikroelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. No integrated-circuit test engineer is stored. Vehicle engineering holds this record."
  },
  {
    "fromId": "stud.mikroelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No semiconductor quality engineer is stored."
  },
  {
    "fromId": "stud.mikroelektronik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-hardware exit. Embedded-Systems-Ingenieur*in and Mikrocontroller-Entwicklungsingenieur*in sit on this record. Mechatronics and communications engineering hold it."
  },
  {
    "fromId": "stud.mikrosystemtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A broader sensor exit. Entwicklungsingenieur*in für Sensoren and Techniker*in für Sensorentwicklung sit on this record, which designs sensors and sensor systems. No sensor application engineer is stored. Precision engineering holds this record as a usual exit."
  },
  {
    "fromId": "stud.mikrosystemtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader medical-device exit. Ingenieur*in für medizinische Geräte sits on this record. No microsystem medical-device developer is stored. Mechatronics holds this record."
  },
  {
    "fromId": "stud.mikrosystemtechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No microsystems quality engineer is stored."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in der Produktion sits on this record, which runs a manufacturing plant. No dairy plant manager is stored. Manufacturing holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A broader food-quality exit. Qualitätsmanager*in in der Lebensmittelindustrie sits on this record. No dairy quality manager is stored. Food technology holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader product-development exit. Rezepturentwickler*in Lebensmittel sits on this record. No cheese technologist and no dairy product developer are stored. Household science holds this record."
  },
  {
    "fromId": "stud.mineralogie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e",
    "strength": 1,
    "reason": "A broader gemstone-appraisal exit after the additional qualification the suggestion names. Edelsteinbewerter*in sits on this record. Edelsteinschleifer*in is the apprenticeship and stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in and Leiter*in des Kulturarchivs sit on this record, which keeps the records of organizations and communities. No corporate-history officer is stored. The history bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungs-Kurator*in sit on this record, which organizes objects for exhibition. No exhibition assistant is stored. The history bachelor holds this record."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. The record writes texts for a readership. No history author is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. No memorial educator is stored. The history bachelor holds this record."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Stadtführer*in sits on this record, which guides visitors through a place. Museum education stays the Museumspädagog*in link."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. Dokumentationsfachkraft sits on this record, which indexes sources in a documentation service. The history bachelor holds this record. Documentary-film research is a different job and is not stored."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. Redaktionsassistent*in sits on this record, which edits texts. No history-publishing assistant is stored. The history bachelor holds this record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. Fachkraft Kulturpolitik sits on this record, which develops cultural programmes for a city or organisation. No foundation officer and no memory-culture officer are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.musikpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader conducting exit. The record leads the sound and performance of a music group. No community-orchestra conductor and no musical director are stored separately. Music-school teaching stays the stored Musikpädagog*in."
  },
  {
    "fromId": "stud.nautik-seefahrt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    "strength": 1,
    "reason": "A later command post after sea time. Seekapitän*in sits on this record. The deck officer remains the stored usual exit. The master holds this record. The inland-shipping captain is an apprenticeship and stays off."
  },
  {
    "fromId": "stud.nautik-seefahrt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    "strength": 1,
    "reason": "A broader ship-safety inspection exit. The record checks the condition, safety, and equipment of ships. Marine-engine inspector titles also sit on this record. No port-state-control inspector is stored. The marine surveyor is excluded."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 2,
    "reason": "A usual design exit. The record designs how a digital product looks and works. Conception and design of interactive media are part of this bachelor."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 2,
    "reason": "A usual design exit. The record designs websites. UX-Designer*in and Interaktive*r Web-Designer*in also sit on this record. Interface design stays the separate UI/UX Designer*in."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "de-cleanup2026-frontend-entwickler",
    "strength": 1,
    "reason": "A more specific development exit beside the stored web developer. The record builds the visible interface of websites and digital products. UI-Entwickler*in sits on this record."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. The record plans and creates an organisation's online content. Web, moving image, and social platforms are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A broader channel exit. The record runs a brand presence on social networks. Social platforms are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader moving-image exit. The record designs animated graphics for film, advertising, social media, and digital products. Moving image is part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Videoproduzent*in and Filmproduzent*in sit on this record, which runs a film or video production. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader creation exit. Digital Content Creator and Kurzvideo-Creator sit on this record, which makes short videos, graphics, and posts for social platforms."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A broader project exit. Web-Projektmanager*in and IT-Projektleiter*in sit on this record, which runs a digital project from concept to delivery. No digital producer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "strength": 1,
    "reason": "A broader marketing exit. Online-Marketing-Manager*in sits on this record, which runs measurable digital campaigns. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "strength": 1,
    "reason": "A broader animation exit. Animator*in, 3D-Animationskünstler*in, and CGI-Animator*in sit on this record. Motion graphics stay the separate Motion Designer*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 2,
    "reason": "The profession of this bachelor. Optoelektronikingenieur*in and Lasertechnikingenieur*in sit on this record, which develops lasers, photonic sensors, and optical systems. The stored microelectronics engineer stays the broader electronics exit."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A broader sensor exit. Entwicklungsingenieur*in für Sensoren sits on this record, which designs sensors and sensor systems. Optical sensors are part of this bachelor. No lidar engineer is stored."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans and runs quality tests during design. No optical test engineer is stored. Battery-test and agricultural-equipment test titles also sit on this record. Prüfingenieur*in is the vehicle-inspection record."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader process exit. The record takes an engineering design onto the production floor. No semiconductor or display process engineer is stored."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises customers on the fit. Vertriebstechniker*in is the heavy-vehicle sales record."
  },
  {
    "fromId": "stud.optoelektronik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader medical-device exit. Ingenieur*in für medizinische Geräte sits on this record. No imaging-device engineer is stored. Medizinphysiker*in is the clinical radiation-physics post."
  },
  {
    "fromId": "stud.orchestermusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Musikschullehrer*in and Lehrer*in an der Musikschule sit on this record. The music-education bachelor holds it as the usual exit. The orchestral master holds the same record. School music stays on the state examination."
  },
  {
    "fromId": "stud.orchestermusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader conducting exit. Orchesterleiter*in, Dirigent*in, and musikalische*r Leiter*in sit on this record, which leads an ensemble in rehearsal and performance. No amateur-orchestra conductor is stored."
  },
  {
    "fromId": "stud.orchestermusik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-organisation post. The record organises cultural projects and organisations. No orchestra manager is stored. The orchestral master holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 1,
    "reason": "A later farm-leadership post. The record runs the daily work of a holding that grows crops. Zierpflanzengärtner*in is the ornamental gardener and stays off this leadership post. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 1,
    "reason": "A broader advisory exit. The record advises holdings on pests, disease, and weeds. No seed adviser and no fertiliser adviser are stored. Horticulture holds this record."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader plant-science exit. Boden- und Pflanzenwissenschaftler*in sits on this record. No field-trial manager is stored."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "strength": 1,
    "reason": "A broader digital-agriculture exit. Berater*in für Präzisionslandwirtschaft sits on this record, which applies sensors, geodata, and connected machinery to crop production. Agricultural biology holds this record."
  },
  {
    "fromId": "stud.pflanzenproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "A broader public-administration exit. The record advises public bodies, associations, and firms on agricultural policy. No plant-protection-service officer is stored."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "A usual publishing exit. The record edits texts for content, structure, and language. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. The record writes texts for a readership. Redakteur*in remains the stored editorial exit. No science writer is stored."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later association post. Mitarbeiter*in eines Berufsverbands and Mitarbeiter*in einer humanitären Organisation sit on this record. No foundation desk officer is stored. Stiftungsvorstand*in is the board. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A later consulting post. The record analyses how an organisation works and helps it change. No junior management consultant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.philosophie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-organisation post. The record organises cultural projects and organisations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A broader exercise-therapy exit. Bewegungstherapeut*in sits on this record, which builds exercise for people with chronic conditions. No medical training therapist is stored. The physiotherapy master holds the same record."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later facility post. The record runs hospitals, rehabilitation centres, and other care institutions. No owner of a physiotherapy practice is stored. The physiotherapy master holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader workplace-design exit. The record designs equipment and workplaces for safety and health. No ergonomics adviser is stored."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs health promotion and the steps that keep employees able to work. No prevention specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.physiotherapie.bachelor",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-advice exit. The record trains professional users on a manufacturer's device, including its purpose and risks."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 2,
    "reason": "A usual parliamentary exit. Assistent*in des Abgeordneten and Assistent*in des MEP sit on this record, which supports elected members."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later public-affairs post. Mitarbeiter*in eines Berufsverbands and Mitarbeiter*in von Interessengruppen sit on this record. No separate association officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later press post. Pressevertreter*in and Manager*in für Öffentlichkeitsarbeit sit on this record. Journalist*in remains the stored reporting exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later development post. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of a non-profit organisation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "strength": 2,
    "reason": "A usual non-clinical exit. Headhunter*in and Berater*in für Rekrutierungsprozesse sit on this record, which matches employers and candidates. Clinical practice stays on the psychology master."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. No personnel-development specialist is stored. Recruiting stays the separate Recruitingberater*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "de-cleanup2026-user-researcher",
    "strength": 1,
    "reason": "A broader research exit. UX-Researcher*in sits on this record, which studies how people use a product. Market research remains the stored research exit."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "A usual guidance exit. The record helps people choose training and work. Karrierecoach*in sits on this record. Clinical practice stays on the psychology master."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs an employer's health promotion and the steps that keep employees able to work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392",
    "strength": 1,
    "reason": "A later coaching post after the further training the suggestion names. Coach für berufliche Entwicklung sits on this record. Agile Coach*in is a different record."
  },
  {
    "fromId": "stud.psychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-training exit. Dozent*in für Erwachsenenbildung sits on this record. No organisational-development specialist is stored."
  },
  {
    "fromId": "stud.raumplanung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader land-use exit. The record plans how land is used in cities, municipalities, and regions. Stadtplaner*in also sits on this record. The dedicated Stadtplaner*in stays on the spatial-planning master."
  },
  {
    "fromId": "stud.raumplanung.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. The record plans transport systems from traffic volumes and land use. Transport engineering holds this record as the usual exit."
  },
  {
    "fromId": "stud.raumplanung.bachelor",
    "toId": "de-cleanup2026-projektmanager-immobilien",
    "strength": 1,
    "reason": "A later development post. Projektentwickler*in Immobilien sits on this record, which runs building and reuse projects. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.raumplanung.bachelor",
    "toId": "de-cleanup2026-klimaschutzbeauftragter",
    "strength": 1,
    "reason": "A broader climate exit. Klimaschutzmanager*in sits on this record, which coordinates climate measures in municipalities, public bodies, and firms."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-projektentwickler-windenergie",
    "strength": 1,
    "reason": "A broader project-development exit. Projektentwickler*in erneuerbare Energien sits on this record, which develops wind-farm sites. The solar project lead is a different record and stays with the master."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-solarenergieingenieur",
    "strength": 1,
    "reason": "A broader solar-engineering exit. Ingenieur*in für Photovoltaiksysteme sits on this record, which plans solar plants. No biomass plant planner is stored."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-windenergieingenieur",
    "strength": 1,
    "reason": "A broader wind-engineering exit. Ingenieur*in für Windparkplanung sits on this record, which plans wind turbines and wind projects."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses buildings and recommends energy measures. Advice to firms and municipalities is a different record."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "strength": 1,
    "reason": "A later plant-operation post. The record runs energy plants, including renewable plants and storage. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "strength": 1,
    "reason": "A broader energy-management exit. The record analyses and improves the energy use of firms and public organisations."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 1,
    "reason": "A broader building-services exit. Ingenieur*in für technische Gebäudeausrüstung sits on this record, which plans the technical systems of a building."
  },
  {
    "fromId": "stud.regenerative-energien.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard. No certification engineer is stored."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual translation exit. Wirtschaftsübersetzer*in sits on this record, which translates written documents. Redakteur*in remains the stored editorial exit. French and Italian hold this record."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. The record teaches practical use of a language. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. The record plans and creates an organisation's online content. No international content manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-organisation post. The record organises cultural projects and organisations. No cultural-institute officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "strength": 1,
    "reason": "A later tourism post. The record develops and markets travel offers and organisations. Guiding stays the separate Reiseleiter*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No Romance-language guide is stored."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. The import-export specialist is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.romanistik.bachelor",
    "toId": "de-cleanup2026-customer-success-manager",
    "strength": 1,
    "reason": "A broader customer post. The record helps customers reach their goals with a product, often at a software firm. No multilingual customer-success officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.schauspiel.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "strength": 1,
    "reason": "A broader speaking exit. Sprecher*in sits on this record, which reads news on radio and television. No audiobook or radio-play speaker is stored. The acting master holds this record."
  },
  {
    "fromId": "stud.schauspiel.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe",
    "strength": 1,
    "reason": "A broader presenting exit. Fernsehmoderator*in sits on this record. The acting master holds this record."
  },
  {
    "fromId": "stud.schauspiel.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A broader production exit. Regieassistent*in sits on this record, which supports a director through planning and the production. Assistenz der Regie is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.schauspiel.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A teaching exit after the further qualification the suggestion names. Theaterdozent*in and Schauspielschul-Instruktor*in sit on this record. The acting master holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader production-planning exit. Fertigungsplaner*in sits on this record, which turns orders into a production schedule. No yard planner is stored."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c",
    "strength": 1,
    "reason": "A later shipboard-engineering post. The record runs the technical systems of a ship. Machinery design sits on the stored Schiffsarchitekt*in as Marineingenieur*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    "strength": 1,
    "reason": "A broader inspection exit. The record checks the condition, safety, and equipment of ships. Marine-engine inspector titles also sit on this record. No shipping-company superintendent is stored. The classification surveyor is excluded. Nautical science holds this record."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No yard quality engineer is stored."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit. No marine-equipment seller is stored."
  },
  {
    "fromId": "stud.sonderpaedagogik.bachelor",
    "toId": "de-cleanup2026-heilpaedagoge",
    "strength": 2,
    "reason": "A usual curative-education exit outside the special school. The record supports people whose learning or participation is limited by a disability. Förderschullehrer*in stays on the second examination. That examination also holds this record."
  },
  {
    "fromId": "stud.sonderpaedagogik.bachelor",
    "toId": "de-cleanup2026-erziehungsberater",
    "strength": 1,
    "reason": "A broader parent-counselling exit. The record advises parents when bringing up a child is under strain. No counselling-centre officer is stored."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 2,
    "reason": "A usual school-based exit. Sozialpädagog*in an Schulen sits on this record. Sozialpädagog*in remains the stored profession. The school-pedagogy master holds this record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 2,
    "reason": "A usual residential exit. The record accompanies children and young people who cannot live with their family. No general youth-welfare officer is stored."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "de-cleanup2026-familienhelfer",
    "strength": 2,
    "reason": "A usual family-support exit. Sozialpädagogische Familienhelfer*in sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "de-cleanup2026-streetworker",
    "strength": 2,
    "reason": "A usual outreach exit. Aufsuchende*r Sozialarbeiter*in sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "de-cleanup2026-schuldnerberater",
    "strength": 2,
    "reason": "A usual debt-counselling exit. Fachkraft für Schuldner- und Insolvenzberatung sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 2,
    "reason": "A usual migration-counselling exit. Migrationsberater*in and Flüchtlingsberater*in sit on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925",
    "strength": 2,
    "reason": "A usual justice exit. Sozialarbeiter*in im Justizvollzug sits on this record. No court aide is stored. Sozialarbeiter*in in der Straffälligenhilfe is a different record."
  },
  {
    "fromId": "stud.soziale-arbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775",
    "strength": 2,
    "reason": "A usual clinical exit. The record does social work in health and community settings. Familienberatungsarbeiter*in sits on this record. No separate hospital social service is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 2,
    "reason": "A usual residential exit. The record accompanies children and young people who cannot live with their family. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialpaedagogik.bachelor",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 2,
    "reason": "A usual school-based exit. Sozialpädagog*in an Schulen sits on this record. No all-day-school coordinator is stored. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 2,
    "reason": "A usual counselling exit. The record advises people through personal crises. Sozialtherapeut*in sits on this record. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860",
    "strength": 2,
    "reason": "A usual legal-support exit. Gerichtlich bestellte*r Betreuer*in sits on this record, which represents people who cannot manage their own affairs. Guardianship of minors also sits on this record."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775",
    "strength": 2,
    "reason": "A usual clinical exit. The record does social work in health and community settings. No separate hospital or rehabilitation social service is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6a6ce738-b049-4521-b402-8e1f346c7eca",
    "strength": 2,
    "reason": "A usual homelessness exit. Fallmanager*in für Obdachlose sits on this record, which supports people without stable housing."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "strength": 2,
    "reason": "A usual neighbourhood exit. The record works with local communities on their needs. No neighbourhood manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 2,
    "reason": "A usual migration-counselling exit. Migrationsberater*in and Integrationsberater*in sit on this record. No integration manager is stored."
  },
  {
    "fromId": "stud.sozialwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2",
    "strength": 1,
    "reason": "A broader volunteer post. Koordinator*in für Freiwilligenengagement sits on this record, which recruits and guides volunteers. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 2,
    "reason": "A usual survey exit. Öffentliche*r Meinungsforscher*in and Interviewer*in für Umfragen sit on this record, which studies markets and opinion. The field interviewer is excluded. The psychology bachelor holds this record."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. The record analyses data for organisations. No social-data analyst is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 2,
    "reason": "A usual evaluation exit. Evaluator*in sits on this record, which checks whether programmes reach their aims. The social-services master holds this record as a later post."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later association post. Forschungsbeauftragte*r der Gewerkschaft and Mitarbeiter*in eines Berufsverbands sit on this record, which represents an organisation toward politics. Gewerkschaftsvertreter*in sits on the labour-relations officer, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader organisation exit. Organisationsentwickler*in sits on this record, which guides a change in how an organisation works. The same title also sits on Business Analyst*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later programme post. Programmmanager*in einer NGO sits on this record, which leads nonprofit programmes. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits editorial content. Journalist*in remains the stored reporting exit and is a different record."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. Statistische*r Berichtsersteller*in sits on this record, which turns data into findings for public decisions. No city-research officer is stored. Stadtplaner*in stays on the planning master."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record, which shapes how an organisation hires and keeps staff. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader university-administration exit. Hochschuladministrator*in sits on this record, which runs the administration of an education institution. No research-funding officer is stored."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 2,
    "reason": "A usual research exit. Marktforscher*in and Öffentliche*r Meinungsforscher*in sit on this record. The field interviewer is excluded. The social-science bachelor holds this record as a usual exit. Soziolog*in stays on the master."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later inclusion post. Mitarbeiter*in für Gleichstellung und Inklusion sits on this record, which sets equality and inclusion rules. No separate diversity manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "strength": 1,
    "reason": "A later policy post. Referent*in für Nachhaltigkeitspolitik sits on this record, which works on sustainability policy. The company sustainability manager is a different record. The corporate-responsibility manager is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader consulting exit. Change-Management-Berater*in sits on this record, which guides organisational change. Organisationsentwickler*in also sits on Business Analyst*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader integration exit. Integrationsberater*in sits on this record. No municipal integration commissioner is stored. The social-services bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.soziologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits editorial content. Journalist*in remains the stored reporting exit and is a different record. Soziolog*in stays on the master."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual translation exit. The record translates written texts. No Spanish translator is stored. The Romance-studies bachelor holds this record at strength 2. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The Romance-studies bachelor holds it. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Telefon-Dolmetscher*in sits on this record, which interprets spoken language. No community interpreter is stored. The master holds this record for conference and sworn work."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "de-cleanup2026-customer-success-manager",
    "strength": 1,
    "reason": "A broader customer post. The record helps customers reach their goals with a product. No Spanish-language support officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. No Latin-America desk is stored. The foreign-trade apprenticeship and the excluded trade specialist stay off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. The record plans and creates an organisation's online content. No Spanish-market editor is stored. Liedtexter*in is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places. Tourism management is a different record, and a guide title also sits on that manager."
  },
  {
    "fromId": "stud.spanisch.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which leads nonprofit programmes. No Latin-America desk is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 2,
    "reason": "A usual group-exercise exit. Gruppenfitnessinstruktor*in sits on this record, which plans and leads fitness sessions. No prevention trainer is stored. Sporttrainer*in remains the stored coaching exit."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "de-cleanup2026-sportpsychologe",
    "strength": 1,
    "reason": "A mental-performance exit after the further qualification the suggestion names. The record works with athletes on focus, recovery, and routines. No mental trainer is stored."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea",
    "strength": 1,
    "reason": "A later club-administration post. Administrator*in eines Sportvereins sits on this record, which carries out the administration of clubs, federations, and local sport bodies. No club chief executive is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "strength": 1,
    "reason": "A later programme post. Fachkraft für Sportentwicklung and Sportentwicklungskoordinator*in sit on this record, which organises sport courses and training for different groups. No school-club coordinator is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A broader exercise-therapy exit. Sport- und Bewegungstherapeut*in sits on this record, which works with people who have a chronic condition or a health risk. No rehab-sport trainer is stored. Physiotherapeut*in stays the physiotherapy profession."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader career-advice exit. Berufsberater*in für Schulen and Karrierecoach*in sit on this record, which helps people choose training and work. No athlete career adviser is stored."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523",
    "strength": 2,
    "reason": "A usual individual-training exit. The record builds a personal training plan. Sporttherapeut*in also sits on this record and is a different stored role. Sporttrainer*in remains the stored coaching exit."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "strength": 1,
    "reason": "A later facility post. Manager*in eines Fitnessstudios sits on this record, which runs sports facilities. The leisure-facility manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader conditioning exit. Kraft- und Konditionstrainer*in sits on this record, which leads fitness sessions. No separate athletic trainer is stored. The sport-pedagogy bachelor holds this record for health sport."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "de-cleanup2026-sportanalyst",
    "strength": 1,
    "reason": "A broader performance-analysis exit. Leistungsanalyst*in im Sport sits on this record, which reads performance data and match video. No diagnostics-lab officer is stored. The master holds this record as a usual exit."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "de-cleanup2026-sporteventmanager",
    "strength": 1,
    "reason": "A later events post. The record plans tournaments, races, and league events. No general sport manager is stored. The sport-management bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Sportjournalist*in sits on this record, which researches and writes news. The dedicated sport journalist is excluded."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record leads an employer's health management, including health promotion. No separate health-promotion officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines the content and structure of a product portfolio. No sports-goods product manager is stored. The head of apparel development is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A broader exercise-therapy exit. The record uses movement with people who have a chronic condition. No medical training therapist is stored. A sport-therapist title also sits on Personal Trainer*in. The sport-pedagogy bachelor holds this record for rehab sport."
  },
  {
    "fromId": "stud.tanzpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "strength": 1,
    "reason": "A broader artistic exit. The record designs movement for dance. Tanzchoreograf*in sits on it. The master holds this record. Tänzer*in already sits on the stored dance teacher."
  },
  {
    "fromId": "stud.tanzpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader group-exercise exit. Gruppenfitnessinstruktor*in sits on this record. No dance-fitness trainer is stored. The sport-pedagogy bachelor holds this record for health sport."
  },
  {
    "fromId": "stud.tanzpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "strength": 1,
    "reason": "A therapy exit after the further training the suggestion names. Bewegungstherapeut*in sits on this record, which uses dance and movement for wellbeing. The sport therapist is a different record."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "de-cleanup2026-robotikingenieur",
    "strength": 1,
    "reason": "A broader robotics exit. The record develops and programmes robot systems. The mechatronics specialist is excluded. Automatisierungsingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "strength": 1,
    "reason": "A broader embedded-software exit. Entwickler*in für eingebettete Software sits on this record, which turns a control design into working software. The electrical embedded engineer is a different record."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A later commissioning post. The record brings a new plant or machine into safe operation. The commissioning technician is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record, which builds a digital model of a machine or plant. The master holds this record."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. The record checks that a product or process keeps meeting its requirements. Testingenieur*in is a different record and was not linked."
  },
  {
    "fromId": "stud.technische-kybernetik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit. No automation-sales engineer is stored."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader product-development exit. Textilproduktentwickler*in sits on this record, which designs textile products. The textile-design bachelor holds this record as the profession. The head of apparel development is excluded."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later manufacturing post. The record runs production in a plant. The master holds this record. The stage production manager is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "strength": 1,
    "reason": "A later quality post. Textilqualitätsmanager*in and Textilprodukteprüfer*in sit on this record, which checks textile and clothing products. The master holds this record. The product-tester apprenticeship stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "de-cleanup2026-fashion-buyer",
    "strength": 1,
    "reason": "A broader buying exit. Bekleidungseinkäufer*in sits on this record, which selects clothing and accessories for a company. The textile sourcing manager is excluded. The master holds this record."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organisation's environmental and social strategy. No supply-chain compliance officer is stored. The compliance manager is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers. No textile-machinery seller is stored."
  },
  {
    "fromId": "stud.textilgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3",
    "strength": 1,
    "reason": "A broader costume exit. The record designs costumes for theatre, film, and dance. The master holds this record. Modedesigner*in remains the stored design profession."
  },
  {
    "fromId": "stud.textilgestaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a",
    "strength": 1,
    "reason": "A broader styling exit. The record helps a person develop a way of dressing. Modeberater*in sits on this record. The master holds it. The hair stylist stays off."
  },
  {
    "fromId": "stud.tierproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 2,
    "reason": "A usual farm-management exit. The record runs a farm that grows crops and keeps animals. No herd manager and no livestock-only director are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tierproduktion.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450",
    "strength": 2,
    "reason": "A usual feeding exit. Ernährungsberater*in für Futtermittel and Experte*in für Tierernährung sit on this record. The description is the animal-nutrition scientist. No separate feed adviser is stored."
  },
  {
    "fromId": "stud.tierproduktion.bachelor",
    "toId": "de-cleanup2026-tierzuchttechniker",
    "strength": 1,
    "reason": "The breeding work this bachelor prepares. The record supports breeding programmes for farm animals. Zuchtprogrammtechniker*in sits on this record. No breeding adviser is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.tierproduktion.bachelor",
    "toId": "de-cleanup2026-tierschutzbeauftragter",
    "strength": 2,
    "reason": "A usual welfare exit. Beauftragte*r für Tierwohl sits on this record, which works inside farms, companies, and research units. Inspection of welfare cases stays the separate Tierschutzinspektor*in."
  },
  {
    "fromId": "stud.tonmeister.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 2,
    "reason": "A usual studio exit. Studio-Toningenieur*in, Aufnahmeleiter*in, and Techniker*in für Audio-Postproduktion sit on this record. Live sound stays the stored Audio-Techniker*in. The Tonmeister master already holds this record."
  },
  {
    "fromId": "stud.tonmeister.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. The record shapes a recording with the artist. The Tonmeister master already holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tonmeister.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188",
    "strength": 1,
    "reason": "A broader sound-design exit. Sounddesigner*in sits on this record. Soundeditor*in is excluded and is not a second target. The Tonmeister master already holds this record."
  },
  {
    "fromId": "stud.tonmeister.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e",
    "strength": 1,
    "reason": "A later post. The record runs picture and sound after a recording. The mix itself sits on Aufnahme-Techniker*in. The Tonmeister master already holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-reiseproduktmanager",
    "strength": 2,
    "reason": "A usual product exit. Produktmanager*in Reisen sits on this record, which builds package tours and other travel products. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-tourismusentwickler",
    "strength": 2,
    "reason": "A usual destination exit. Destinationsentwickler*in and Fachkraft für touristische Regionalentwicklung sit on this record. The director post is the separate Destination Manager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff",
    "strength": 1,
    "reason": "A later destination post. Manager*in der Destinationsmanagementorganisation and Manager*in für Tourismusstrategien sit on this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "strength": 1,
    "reason": "A later hotel post. Hotelmanager*in and Hoteldirektor*in sit on this record, which runs a hotel. The hotel apprenticeships stay off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    "strength": 1,
    "reason": "A broader commercial exit. The record sets prices and occupancy for hotels and other lodging. No separate head of revenue management is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-tourismusmarketingmanager",
    "strength": 2,
    "reason": "A usual marketing exit. Marketingmanager*in Touristik and Destinationsmarketingmanager*in sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.bachelor",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A broader events exit. The record plans conferences, fairs, festivals, and other events. Sporteventmanager*in is sports and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader design exit. The record designs machines and mechanical systems. No conveyor designer is stored. The technical-product-designer apprenticeship stays off."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 2,
    "reason": "A usual planning exit. Materialflussplaner*in sits on this record, which designs the flow of goods through a supply chain. The stored logistics engineer remains the engineering exit."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 2,
    "reason": "A usual commissioning exit. Inbetriebnahmeingenieur*in für Maschinen sits on this record, which brings new or rebuilt installations into service. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No materials-handling sales engineer is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "de-cleanup2026-warehouse-manager",
    "strength": 1,
    "reason": "A later warehouse post. Lagerleiter*in and Leiter*in Lagerlogistik sit on this record. No technical director of a conveyor plant is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes inside their quality standards. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 2,
    "reason": "A usual safety exit. The record protects people, installations, and work processes from technical risks. Plant safety is part of this bachelor. The embedded-systems security engineer is excluded."
  },
  {
    "fromId": "stud.transport-foerdertechnik.bachelor",
    "toId": "de-cleanup2026-logistik-automatisierungstechniker",
    "strength": 1,
    "reason": "A broader service exit. The record installs and repairs conveyor equipment and other material-flow systems in warehouses. No conveyor service technician is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.umweltschutz.bachelor",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 2,
    "reason": "A usual compliance exit. Umweltschutzbeauftragte*r and Umweltmanagementbeauftragte*r sit on this record, which keeps an organisation inside environmental rules, including waste, emissions, and water use. Leiter*in Umweltmanagement sits on Umweltmanager*in and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.bachelor",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 2,
    "reason": "A usual specialist exit. The record watches air, noise, and vibration from a facility. Emissions are part of this bachelor."
  },
  {
    "fromId": "stud.umweltschutz.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Umweltbildner*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 2,
    "reason": "A usual recycling exit. Ingenieur*in für Abfallaufbereitung and Verfahrensingenieur*in Recycling sit on this record. No separate waste-management engineer is stored. The waste-management bachelor holds this record."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader municipal-water exit. Wasserwirtschaftsplaner*in sits on this record. Abwassertechniker*in is excluded and also sits on the wastewater apprenticeship. Sanitäringenieur*in sits on the stored environmental engineer. The water-resources bachelor holds this record."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 1,
    "reason": "A broader permit exit. No permitting engineer is stored. The record watches air, noise, and vibration from a facility and keeps the file an authority asks for. Emissions control is part of this bachelor."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A broader energy exit. The record cuts energy use in buildings, industrial plants, and organisations. The domestic energy adviser is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No environmental-technology sales role is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A broader museum exit. Museumverwalter*in sits on this record, which documents and develops a collection. No general museum assistant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader curatorial exit. Museums-Kurator*in sits on this record, which arranges objects in a museum. The museum director is a different record."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. The record documents and preserves historic structures. Archaeological sites meet that work. No assistant monument conservator is stored."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record builds tours, workshops, and material for a museum audience. No separate cultural mediator is stored."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record, which keeps historical records. Finds documentation meets that work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. The record runs manufacturing in a plant. No plant operations engineer is stored. The stage production manager is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 2,
    "reason": "A usual commissioning exit. Inbetriebnahmeingenieur*in für Maschinen sits on this record, which brings process installations into service. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes inside their quality standards. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No plant-engineering sales role is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 2,
    "reason": "A usual safety exit. The record protects people, installations, and work processes. Experte*in für Sicherheitsfälle sits on this record. Plant safety is part of this bachelor."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.bachelor",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "strength": 1,
    "reason": "A broader advice exit. The record helps organisations choose transport solutions. Berater*in für Verkehrstechnik sits on the stored transport engineer and is a different record."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "strength": 1,
    "reason": "A broader rail exit. The record plans and improves railway systems and infrastructure. Rail is part of this bachelor. The stored transport engineer remains the general engineering exit."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.bachelor",
    "toId": "de-cleanup2026-bauleiter-tiefbau",
    "strength": 1,
    "reason": "A later site post. The record leads earthworks and utilities on a construction site. Bauleiter*in für Straßenbau is excluded. No transport-infrastructure site lead is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "strength": 1,
    "reason": "A later mobility post. The record organises transport for an organisation or a region. The stored planner remains the planning exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader logistics exit. Materialflussplaner*in sits on this record, which plans the flow of goods. Freight is part of this bachelor."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "strength": 1,
    "reason": "A broader analysis exit. Verkehrsanalyst*in sits on this record, which reads traffic, transport, and fleet data."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-oepnv-planer",
    "strength": 2,
    "reason": "A usual public-transport exit. Fahrplanplaner*in and Nahverkehrsplaner*in sit on this record, which plans bus, tram, metro, and regional service."
  },
  {
    "fromId": "stud.verkehrswesen.bachelor",
    "toId": "de-cleanup2026-bahnverkehrsplaner",
    "strength": 1,
    "reason": "A broader rail-planning exit. Fahrplanplaner*in Bahn sits on this record, which plans passenger and freight service on the railway. Public-transport planning stays the separate ÖPNV-Planer*in."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "strength": 2,
    "reason": "A usual analytical exit. Verkehrsanalyst*in sits on this record, which reads traffic, transport, and fleet data. No transport economist is stored. The stored planner remains the planning exit."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. No controller in a transport company is stored. The record plans budgets and financial results. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. No rail or freight sales role is stored. The record sells products and services to organisations."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader dispatch exit. Disponent*in für Frachttransport sits on this record, which plans freight movements. Speditionskaufmann*frau sits on Speditionsleiter*in and stays off."
  },
  {
    "fromId": "stud.verkehrswirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "strength": 1,
    "reason": "A broader cost-accounting exit. Mitarbeiter*in für Kostenrechnung sits on this record. Fuhrpark-/Flottenmanager*in runs the fleet and is a different record."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 2,
    "reason": "A usual energy-advice exit. Energieberater*in für Gebäude sits on this record, which assesses heating, ventilation, and the building envelope. The domestic energy seller is a different record."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "de-cleanup2026-facility-manager",
    "strength": 1,
    "reason": "A broader building-operations exit. Technische*r Gebäudemanager*in sits on this record, which keeps buildings and their plant running. The caretaker record stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No building-services sales engineer is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "strength": 1,
    "reason": "A broader fire-protection exit. Ingenieur*in für Brandschutz sits on this record, which plans fire protection for buildings. No permit clerk is stored. The fire-safety officer is a different record."
  },
  {
    "fromId": "stud.versorgungstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "strength": 1,
    "reason": "A broader energy-management exit. The record cuts energy use in organisations. The same title also sits on the domestic energy adviser, which stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader market-research exit. Marktforscher*in sits on this record, which studies customers, competitors, and demand."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "strength": 1,
    "reason": "A broader policy exit. Referent*in für Wirtschaft and Wirtschaftspolitik-Referent*in sit on this record, which assesses economic policy. Ökonom*in also sits here. The economist record stays on the master."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans budgets and financial results. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post. No officer of an economic-research institute is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader finance exit. The record researches securities and financial markets. Wirtschaftsanalyst*in also sits here. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "strength": 1,
    "reason": "A broader risk exit. Risikomanager*in in Banken sits on this record, which assesses threats to financial stability. Credit-risk analysis sits on the credit analyst. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.bachelor",
    "toId": "de-cleanup2026-firmenkundenberater",
    "strength": 1,
    "reason": "A broader banking exit. The record advises companies on loans and bank services. Bankkaufmann*frau is excluded and is also the apprenticeship. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wasserbau.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "A broader site exit. Bauleiter*in für Hydraulik sits on this record, which supports the delivery of civil-engineering works. No hydraulic-engineering site lead is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wasserbau.bachelor",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader water-resources exit. Wasserwirtschaftsplaner*in sits on this record. Fachkraft für Wasserwirtschaft also sits on the stored hydraulic engineer. No authority clerk is stored. The water-resources bachelor holds this record."
  },
  {
    "fromId": "stud.wasserbau.bachelor",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "strength": 1,
    "reason": "A broader inspection exit. Brückenprüfer*in sits on this record, which inspects bridges, tunnels, and other engineering structures. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "A broader water-cycle exit. Fachkraft für Hydrologie sits on this record, which measures rivers, groundwater, and the water cycle. The stored planner remains the water-resources exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "strength": 2,
    "reason": "A usual laboratory exit. The record tests whether drinking water and other water meets quality standards. Water quality is part of this bachelor."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1ab184b6-de00-4476-ba1d-c6a71c668be3",
    "strength": 1,
    "reason": "A later plant-operations post. Betriebsleiter*in für Trinkwasseraufbereitung sits on this record, which runs a treatment plant. No trainee post is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader water-protection exit. Ingenieur*in für Gewässerschutz sits on this record. No water-protection officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wasserwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "strength": 1,
    "reason": "A broader flood-protection exit. Techniker*in für Hochwasserschutz sits on this record, which plans dikes, weirs, and retention basins. No river-restoration planner is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144",
    "strength": 2,
    "reason": "A usual cellar exit. Kellermeister*in and Winzer*in sit on this record, which leads wine making in the cellar. The stored adviser remains the vineyard-advice exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805",
    "strength": 1,
    "reason": "A later estate post. The record runs a vineyard and a cellar. Winzer*in sits on Önologe*in. Weinbauleiter*in also sits there, while this record is the operations lead. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A broader quality exit. No wine-only quality manager is stored. The record keeps food production inside its quality system. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A broader events exit. No wine-tourism manager is stored. The record plans festivals, fairs, and other events. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "strength": 1,
    "reason": "A broader service exit. Wein-Sommelier*in sits on this record, which selects and serves wine. The further sommelier qualification sits beside this bachelor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes inside their quality standards. The materials-testing apprenticeship and the excluded tester stay off."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. Prozessingenieur*in sits on this record, which develops industrial processes. Heat treatment and manufacturing are part of this bachelor. The shop-floor process engineer is a different record."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface exit. Techniker*in für Oberflächentechnik sits on this record, which improves metal surfaces against corrosion and wear."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No materials-sales role is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkstofftechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "strength": 1,
    "reason": "A broader plastics exit. Entwicklungsingenieur*in für Kunststoffe and Ingenieur*in für Kunststoffe sit on this record. No ceramics engineer is stored. Polymerchemiker*in is the chemistry record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader spatial-planning exit. Stadt- und Regionalplaner*in and Regionalplaner*in sit on this record, which plans how land is used in cities and regions. No assistant planner and no spatial-planning clerk are stored. The stored GIS specialist remains the data exit."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c",
    "strength": 1,
    "reason": "A broader regional-economy exit. No economic-development officer is stored. The record analyses regional economic and spatial development and turns that into measures. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader market-research exit. Marktforscher*in sits on this record, which analyses market data. No geomarketing analyst is stored. Location and markets are part of this bachelor. The market-research apprenticeship stays off."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. Statistiker*in-Assistent*in sits on this record, which turns data into findings. No statistical-office clerk is stored. The head of population statistics runs the census and stays off. The catalog ranks the role at seniority 1."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "strength": 1,
    "reason": "A broader property-market exit. The record analyses properties and sets their market value. No property-market analyst is stored. Immobilienanalyst*in sits on the excluded surveyor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader mobility exit. The record plans transport systems from traffic, commuting, and land use. No separate mobility planner is stored. Mobilitätsmanager*in leads mobility concepts and is a different record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.bachelor",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of a non-profit organisation. Domestic regional policy stays the regional-development officer. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record, which keeps the records of organisations and communities. No corporate-history officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes documents and media in a documentation service. Archive work stays the archivist record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Ausstellungskoordinator*in and Museums-Kurator*in sit on this record, which organises exhibitions. No exhibition assistant is stored. The museum director stays off."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editing exit. The record revises texts for content, structure, and language. Redakteur*in is already stored on this bachelor."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes news. The stored editor remains the editorial exit. Wirtschaftsjournalist*in is excluded."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A broader cultural-administration exit. The record develops cultural programmes for a city or region. No assistant post is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit. Referent*in für politische Bildung sits on this record, which runs education on democracy and political systems. Social change is part of this bachelor."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 2,
    "reason": "A usual production-planning exit. Arbeitsplaner*in and Fertigungsplaner*in sit on this record, which builds manufacturing schedules. No work-preparation clerk is stored. The stored industrial engineer remains the professional title."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials and services for operations. No technical buyer is stored. Einkaufsleiter*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and systems. The stored industrial engineer remains the professional title. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "strength": 1,
    "reason": "A later process-improvement post. Lean Engineer*in and Manager*in für kontinuierliche Verbesserung sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Leiter*in Qualitätsmanagement sits on this record, which keeps products and processes inside their quality system. The excluded industrial quality manager stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader supply-chain exit. Supply-Chain-Planer*in sits on this record, which plans the flow of materials. The supply-chain manager is a different record."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A broader product exit. The record defines a product portfolio. No technical-product manager is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans budgets and monitors financial results. No junior controller is stored. Unternehmenscontroller*in sits on the finance-director record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A broader product exit. The record defines a product portfolio. The engineering bachelor holds it for technical products. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 1,
    "reason": "A broader customer-management exit. The record looks after the main business customers. Vertriebsleiter*in sits on Sales Manager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials and services. Beschaffer*in and Trainee Einkäufer*in sit on it. The engineering bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "de-cleanup2026-logistikmanager",
    "strength": 1,
    "reason": "A later logistics post. Leiter*in Logistik sits on this record, which runs transport, storage, and distribution. The supply-chain planner is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A broader marketing exit. Produktmarketingmanager*in sits on this record, which sets the market strategy. No technical-product marketer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektmanager*in sits on this record, which leads projects to completion. No junior project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader analysis exit. The record examines business processes and requirements. Managementberater*in sits on it, while the job is analysis. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader securities-research exit. The record analyses financial information on companies and securities. Wirtschaftsanalyst*in sits on it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later training-leadership post. Leiter*in der Berufsausbildung sits on this record, which runs company training. Ausbilder*in is already stored. Vocational-school teaching stays on the second examination. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later learning post. Personalentwickler*in and Leiter*in betriebliche Weiterbildung sit on this record, which sets how employees learn. No chamber or association training officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. Company training remains the stored trainer. Vocational-school teaching stays on the second examination."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader career-guidance exit. The record helps people choose training and work. Bildungsberater*in also sits here, while the education-path adviser is a separate record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-advice exit. The record helps people choose a course of study or training. Berater*in an Berufsschulen sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-provider exit. Administrator*in für Weiterbildung sits on this record, which runs an education institution. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A broader human-resources exit. Personalreferent*in sits on this record, which builds the workforce. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.bachelor",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-design exit. Lernkonzepter*in and E-Learning-Designer*in sit on this record, which designs learning materials. The master holds the online-course builder."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e",
    "strength": 2,
    "reason": "A usual company-lawyer exit. Wirtschaftsjurist*in sits on this record, which guides a company through legal rules. Admission to the bar stays on the law examination. Patentanwalt*in sits here as a different profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "de-cleanup2026-compliance-manager",
    "strength": 1,
    "reason": "A broader compliance exit. Compliance-Beauftragte*r sits on this record, which keeps a company inside legal and internal rules. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c",
    "strength": 1,
    "reason": "A broader staff-legal exit. The record analyses legal questions for a company or an authority. No junior counsel is stored. The department head is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "A broader data-protection exit. The record protects personal data inside an organisation. The further data-protection qualification sits beside this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    "strength": 1,
    "reason": "A broader insurance-claims exit. Schadenregulierer*in für Versicherungen sits on this record, which assesses a claim and the loss. Contract work remains the stored exit."
  },
  {
    "fromId": "stud.wirtschaftsrecht.bachelor",
    "toId": "de-cleanup2026-patentreferent",
    "strength": 1,
    "reason": "A broader patent exit. The record handles inventions inside a company. No trademark officer is stored on this record. Patentanwalt*in is a different profession and stays off."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans budgets and monitors financial results. No trainee controller is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A broader marketing exit. The record sets a company's market strategy. Markets are part of this bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A broader human-resources exit. Personalreferent*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "strength": 1,
    "reason": "A broader accounting exit. The record records the daily financial transactions of an organisation. No Bilanzbuchhalter*in is stored. Finanzbuchhalter*in sits on the finance director. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. Kaufmännische*r Vertriebsmitarbeiter*in sits on this record, which sells a company's offer."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "strength": 1,
    "reason": "A broader account exit. Trainee Account Manager*in and Graduate Sales Account Manager*in sit on this record, which looks after customer accounts. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektmanager*in sits on this record, which leads projects to completion. No junior project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials and services. Trainee Einkäufer*in sits on it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.bachelor",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A later events post. Veranstaltungsmanager*in sits on this record, which plans conferences, fairs, and festivals. Organisation and markets are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungskoordinator*in sit on this record, which organises exhibitions. No science-museum specialist and no exhibition assistant are stored."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record, which keeps the records of organisations. No corporate-history officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes documents and media. Archive work stays the archivist record."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes news. The stored editor remains the editorial exit."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editing exit. The record revises texts for content, structure, and language. Redakteur*in is already stored on this bachelor."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record builds tours and workshops in a museum. No science-museum educator is stored."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.bachelor",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. The record builds workshops that open art and culture outside school. Museum teaching stays the museum educator."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 3,
    "reason": "This bachelor is the qualification as a congregational educator. Confirmation work and church instruction are this same profession. School teaching stays on the state examination. The pastor stays off. An earlier review left the link unwritten because this record was excluded."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit. Religious education and Muslim community life are part of this bachelor. The school religion teacher is excluded. An earlier review left Gemeindepädagog*in in muslimischen Gemeinden unwritten because this record was excluded."
  },
  {
    "fromId": "stud.religionswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader education exit. Comparative study of living religions includes teaching about religious life. This degree does not train one faith community."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader community-education exit. Jewish religion and Hebrew sources are part of this bachelor. The scholarly title is a different occupation."
  },
  {
    "fromId": "stud.islamwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader community-education exit. This is the academic study of Islam, not confessional theology. Islamic theology holds this role as the closer exit. The imam stays off."
  },
  {
    "fromId": "stud.sozialpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader education exit. Congregations hire this qualification for work with children and young people. State recognition as Sozialpädagog*in stays on this degree's own role."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational exit. Church service to people is part of this bachelor. Diaconal leadership stays on the stored welfare roles. The deacon stays off."
  },
  {
    "fromId": "stud.caritaswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational exit. Christian welfare and church practice are part of this bachelor. Leading a welfare service stays on the stored roles."
  },
  {
    "fromId": "stud.katholische-theologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader lay-parish exit. Gemeindereferent*in sits on Gemeindemitarbeiter*in, an alias of this record. The diocesan pastoral course is not stored. The priest stays off."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit. Practical theology includes work in the congregation. The pastor and the chaplain stay off. The religious-education bachelor holds this role as the profession."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader science-communication exit. Wissenschaftsjournalist*in sits on this record. No editorial traineeship is stored. Astrophysiker*in stays on the master. Data Scientist remains the stored scientific-data exit."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader earth-observation exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.augenoptik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A later purchasing exit. No optical buyer is stored. The record buys goods for an organisation. Technical sales remain the stored industry exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this bachelor can enter. The record does university research. Biochemiker*in stays on the master. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "de-cleanup2026-umweltchemiker",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Fachchemiker*in für Umweltanalytik sits on this record, which analyzes air, water, soils, and biological samples. Umweltanalytiker*in also sits on the environmental scientist and the air-quality analyst, which are different records."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. No life-science editor is stored."
  },
  {
    "fromId": "stud.biochemie.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. Technische*r Vertriebsberater*in sits on this record, which sells technical products and explains them. No reagent adviser and no laboratory-supply clerk are stored."
  },
  {
    "fromId": "stud.bioinformatik.bachelor",
    "toId": "de-cleanup2026-clinical-data-manager",
    "strength": 1,
    "reason": "A later clinical-data exit. Datenmanager*in klinische Forschung sits on this record, which checks study data. Data Scientist and Softwareentwickler*in remain the stored quantitative exits. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-consulting exit. Umweltgutachter*in and Fachberater*in für Umweltfragen sit on this record. The nature-conservation bachelor holds it. No species surveyor is stored. Ökolog*in stays on the ecology masters."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader water-resources exit. The record studies surface water and groundwater and plans their use. No aquatic ecologist is stored. The water-management degrees hold this record as the profession."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltpädagog*in and Umweltbildner*in sit on this record. The nature-conservation bachelor holds it. The zoo educator is excluded. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later food-quality exit. The record runs the quality system of a food producer. Pharmaceutical quality is already stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A broader collection exit. Museumstechniker*in and Museumwissenschaftler*in sit on this record, which cares for collections in museums and scientific institutions. No natural-history assistant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "strength": 1,
    "reason": "A study-support exit. The record supports clinical drug trials. Clinical Research Associate remains the stored monitoring exit. The catalog ranks the role at seniority 1."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "de-cleanup2026-pharmakovigilanz-spezialist",
    "strength": 1,
    "reason": "A broader drug-safety exit. Fachkraft für Pharmakovigilanz sits on this record, which assesses reports of suspected side effects. The pharmacy examination holds it. Life-science degrees lead there as well."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A broader regulatory exit. The record follows a product through regulatory requirements, including in health care. No medical-device-only regulatory specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-instruction exit. The record explains a manufacturer's device to professional users. No diagnostics product specialist is stored."
  },
  {
    "fromId": "stud.biomedizin.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-system exit. Qualitätsmanagementbeauftragte*r sits on this record, which runs quality systems for products and processes. Pharmaceutical quality is already stored. No medical-device quality manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader pharmaceutical-quality exit. Spezialist*in für pharmazeutische Qualitätskontrolle and Qualitätsmanager*in für Pharmazeutika sit on this record. No GMP officer is stored. Biotechnolog*in remains the stored profession."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. Prozessvalidierungsingenieur*in sits on this record, which checks that processes keep meeting their requirements. No junior validation engineer is stored."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. Technische*r Vertriebsberater*in sits on this record, which sells technical products and explains them. No life-science sales specialist is stored."
  },
  {
    "fromId": "stud.biotechnologie.bachelor",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader food-product exit. The record develops food products and recipes. Enzyme development sits on the stored Biotechnolog*in. No enzyme product developer is stored."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-system exit. Qualitätssicherungsmanager*in sits on this record. Pharmaceutical quality is already stored. Chemiker*in stays on the master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "strength": 1,
    "reason": "A broader application-support exit. Ingenieur*in für Anwendungstechnik sits on this record, which helps customers use a technical product. Technical sales remain the stored industry exit."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "strength": 1,
    "reason": "A broader formulation exit. Chemiker*in für Formulierungsentwicklung sits on this record, which develops cosmetic formulas. Coatings and detergents have no formulation record of their own. The chemical-applications specialist who carries product formulation is excluded."
  },
  {
    "fromId": "stud.chemie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59",
    "strength": 1,
    "reason": "A broader intellectual-property exit. The record advises on patents and other rights. Patentsachbearbeiter*in sits on the patent-clerk apprenticeship. Patentanwalt*in is a separate legal qualification."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "strength": 1,
    "reason": "A broader language-engineering exit. NLP-Engineer*in and Conversational AI Engineer sit on this record, which builds systems that process and generate language. Computerlinguist*in remains the stored profession. The general-linguistics master holds this record."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. No language-technology editor is stored."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader language-data exit. The record finds patterns in large data sets, including with artificial intelligence. Datenanalyst*in is a different record for business analysis. Softwareentwickler*in remains the stored development exit."
  },
  {
    "fromId": "stud.computerlinguistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef",
    "strength": 1,
    "reason": "A broader search exit. SEO-Spezialist*in sits on this record, which improves how pages rank in search results. No search-quality analyst and no information-retrieval engineer are stored."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader integration exit. Integrationsberater*in sits on this record, which counsels people with migration experience. No integration coordinator is stored. The master of this subject holds this record. Teaching remains the stored exit."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. The record revises texts for clarity and language. German studies hold it as a usual editorial exit. Lehrbuchautor*in sits on Autor*in, which the master of this subject holds."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader learning-content exit. E-Learning-Autor*in sits on this record, which turns specialist knowledge into usable material. No language-app creator is stored. Social Media Content Creator is a different record."
  },
  {
    "fromId": "stud.ergotherapie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4e82464b-e9d7-4d51-9116-294ab40c5169",
    "strength": 1,
    "reason": "A broader assistive-technology exit. Techniker*in für assistive Technologien and Gutachter*in für assistive Technologien sit on this record, which helps people use technical aids. Ergotherapeut*in remains the stored profession."
  },
  {
    "fromId": "stud.ergotherapie.bachelor",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-instruction exit. The record explains a manufacturer's device to professional users. Advice on using aids sits on the proposed Fachberater*in für assistive Technologien."
  },
  {
    "fromId": "stud.ergotherapie.bachelor",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health exit. Leiter*in betriebliches Gesundheitsmanagement sits on this record, which runs an employer's health programme. No general health adviser is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A production-support exit. Regieassistent*in and Assistenz der Filmregie sit on this record, which organises film and television shoots. Assistenz der Regie is a second, excluded record. Theatre studies hold this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader sound exit. Toningenieur*in and Soundtechniker*in sit on this record, which records and processes sound. Boom-Operator*in is excluded. The production job Aufnahmeleiter*in is not this record's work."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits content for an audience. No television editor and no editorial traineeship are stored. Video- und Filmredakteur*in remains the stored cutting exit. Journalist*in is a different record."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. Motion-Graphics-Designer*in sits on this record, which designs moving graphics for film, television, and digital media. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/ebe936e2-64e7-4777-94d6-42caa5a12409",
    "strength": 1,
    "reason": "A broader writing exit. TV-Drehbuchautor*in and Drehbuchautor*in für Filme sit on this record, which writes the scripts of films and series. Drehbuchsupervisor*in is excluded."
  },
  {
    "fromId": "stud.film-und-fernsehen.bachelor",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader digital-content exit. Content-Produzent*in and Social Content Producer sit on this record, which makes short-form content for digital platforms. No corporate-video producer is stored. Filmproduzent*in is a different record."
  },
  {
    "fromId": "stud.geophysik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. Techniker*in für geophysikalische Daten and Probengeologe*in sit on this record, which collects and tests rock and soil. Feldseismologe*in sits on Geophysiker*in, which stays on the master. The geology bachelor holds this record."
  },
  {
    "fromId": "stud.geophysik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "strength": 1,
    "reason": "A broader geothermal exit. Geothermie-Techniker*in sits on this record, which works on geothermal plants and heating systems. No geothermal assistant is stored."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader commercial-writing exit. The record writes advertising and brand texts. No content-marketing manager is stored. Copy strategist sits on this record. Lektor*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in and Manager*in für Unternehmenskommunikation sit on this record, which shapes an organisation's message. Social Media Manager*in also sits here. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. Lektor*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "strength": 1,
    "reason": "A broader proofreading exit. The record checks finished texts for language and formal errors. Lektor*in remains the stored editorial exit and revises content, not only errors."
  },
  {
    "fromId": "stud.germanistik-deutsch.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. No dramaturgy assistant is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.bachelor",
    "toId": "de-cleanup2026-kindheitspaedagoge",
    "strength": 1,
    "reason": "A broader early-years exit. Frühpädagog*in sits on this record, which supports children through primary age. The childhood-education bachelor holds it as the profession. Erzieher*in is a different vocational record."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.bachelor",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader out-of-school education exit. Referent*in für politische Bildung sits on this record, which runs civic-education seminars. No youth-education officer is stored. The social-studies master holds it as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Kinderheim sits on this record, which accompanies children and young people outside the family. Social work and social pedagogy hold it. Leiter*in für Jugendarbeit is the programme-leadership record."
  },
  {
    "fromId": "stud.hebammenwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146",
    "strength": 1,
    "reason": "A broader counselling exit. Berater*in für reproduktive Gesundheit sits on this record, which advises on reproductive health. Clinical midwifery remains the stored Hebamme."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader hardware-near exit. Firmwareentwickler*in and Hardwarenahe*r Softwareentwickler*in sit on this record, which develops hardware and hardware-near software. Embedded software stays on the stored engineer. Electrical engineering and mechatronics hold this record. No FPGA role is stored."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 1,
    "reason": "A broader automation exit. SPS-Programmierer*in sits on this record, which plans automated machines and control systems. A dedicated SPS programmer is a second record for the same title. The automation technician and the apprenticeships stay off. Mechatronics holds this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans and runs quality tests while a system is designed. No hardware-in-the-loop engineer is stored. Mechatronics and communications engineering hold this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "strength": 1,
    "reason": "A broader connected-device exit. The record builds systems that connect devices and use their data. Softwareentwickler*in also sits here and remains the stored general software exit. Communications engineering holds this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.bachelor",
    "toId": "de-cleanup2026-netzwerktechniker",
    "strength": 1,
    "reason": "A broader network exit. IT-Netzwerktechniker*in sits on this record, which installs and maintains computer networks. The general IT technician is a different record."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader software exit. The record builds software applications. Interface design and web development remain the stored usual exits. Computer science holds this record as the usual exit."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "strength": 1,
    "reason": "A broader mobile-software exit. The record builds applications for phones and tablets. Web-Entwickler*in remains the stored web exit."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81",
    "strength": 1,
    "reason": "A broader games exit. Games-Programmierer*in sits on this record, which designs and programs digital games. The gambling developer is excluded."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b",
    "strength": 1,
    "reason": "A broader testing exit. The record finds faults in software before it reaches users."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A later project post. IT-Projektleiter*in sits on this record, which runs information-technology projects. No project coordinator is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medieninformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into documentation."
  },
  {
    "fromId": "stud.medientechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "strength": 1,
    "reason": "A broader transmission exit. Broadcast engineer and Übertragungsingenieur*in sit on this record, which designs communication networks. The transmitter operator that carries Broadcast-Techniker is excluded. Studio work stays on the stored audio roles. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Videoproduzent*in, Fernsehproduzent*in, and Audiovisuelle*r Produzent*in sit on this record, which runs a film or television production. No multimedia producer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader documentation exit. Technische*r Redakteur*in and technical writer sit on this record, which turns technical information into usable texts. Studio and live sound stay on the stored audio roles."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A later social-media post. The record plans and runs an organisation's presence on social networks. The same title also sits on Online-Community-Manager*in and on Kommunikationsmanager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A later content post. The record plans and maintains an organisation's online content. Editorial reporting stays on the stored Journalist*in and Redakteur*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Public relations manager and Manager*in für Öffentlichkeitsarbeit sit on this record, which runs internal and external communication. Pressesprecher*in sits on the excluded head of public relations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A later marketing post. The record develops and runs a company's marketing. Digital Marketing Manager*in is a separate record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "strength": 1,
    "reason": "A later advertising-planning post. Medienplaner*in and Medienplaner*in für Werbung sit on this record, which runs a company's advertising. Media management holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Audiovisuelle*r Produzent*in, Videoproduzent*in, and Fernsehproduzent*in sit on this record. No media producer is stored separately. Film and television are part of this bachelor. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.meteorologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. Geography holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.meteorologie.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader geodata exit. Geodatenanalyst*in sits on this record, which works with geographic data. The stored GIS specialist is a different record and stays on mineralogy. Quantitative analysis remains the stored Data Scientist."
  },
  {
    "fromId": "stud.meteorologie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Umweltanalyst*in sits on this record, which plans ways to reduce environmental harm. No environmental analyst is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.mineralogie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader sample-analysis exit. The record collects and tests rock and soil samples. No geology laboratory assistant is stored. Geology holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mineralogie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 1,
    "reason": "A broader resource-geology exit. Ressourcengeologe*in and Explorationsgeologe*in sit on this record, which locates and assesses mineral resources. No raw-materials analyst is stored. The scholarly Mineralog*in stays on the master."
  },
  {
    "fromId": "stud.mineralogie.bachelor",
    "toId": "de-cleanup2026-geochemiker",
    "strength": 1,
    "reason": "A broader laboratory exit. The record analyzes the chemical composition of rocks, minerals, and soils. No laboratory engineer for material analysis is stored. Kristallograph*in sits on Analytische*r Chemiker*in, which stays on the chemistry master."
  },
  {
    "fromId": "stud.musikpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. No music-project lead is stored. Performing-arts administration sits on this record, which organises cultural projects. Teaching stays on the stored Musikpädagog*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.musikpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "strength": 1,
    "reason": "A therapy exit after the additional therapeutic qualification the suggestion names. The record uses music in treatment. This bachelor alone does not confer that qualification."
  },
  {
    "fromId": "stud.ozeanografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Umweltanalyst*in sits on this record, which plans ways to reduce environmental harm. No environmental analyst is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ozeanografie.bachelor",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader geodata exit. Geodatenanalyst*in sits on this record, which works with geographic data. Quantitative analysis remains the stored Data Scientist. The stored GIS specialist is a different record."
  },
  {
    "fromId": "stud.ozeanografie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader observation exit. No marine-measurement technician is stored. The record reads the surface from satellites, aircraft, and drones. Ocean observation uses that work. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual exit from this bachelor. Prozessingenieur*in and Ingenieur*in für industrielle Verfahrenstechnik sit on this record, which designs physical and chemical production processes. The pharmaceutical process technician is a different industry. Chemikant*in is the apprenticeship."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. The record takes a design onto the production floor. No general production technician is stored. Produktionstechnolog*in is the apprenticeship. The process-design title Prozessingenieur*in sits on the proposed Verfahrensingenieur*in, a different record."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes to a stated quality standard. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader product-development exit. The record develops technical products from the first idea through to production. Process development sits on the proposed Verfahrensingenieur*in."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. Prüfingenieur*in is the vehicle inspector and stays off. Mechatronics holds this test record."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea",
    "strength": 1,
    "reason": "A later club-administration post. Administrator*in eines Sportvereins sits on this record, which carries out the administration of clubs, federations, and local sport bodies. No club manager is stored as its own title. The sport-pedagogy bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "strength": 1,
    "reason": "A later facility post. The record runs sports facilities such as stadiums, halls, and pools. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.bachelor",
    "toId": "de-cleanup2026-spielerberater",
    "strength": 1,
    "reason": "A later player-representation post. Spieleragent*in sits on this record, which represents professional athletes in contracts. No athlete manager is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader analysis exit. The record turns organisational data into findings for decisions. Data Analyst is this record. The social-science bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader business-analysis exit. The record studies how an organisation's processes work and where they can change. Organisationsentwickler*in also sits on this record and on the change manager. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader survey exit. Marktforscher*in sits on this record, which studies markets and opinion. Sociology holds this record as a usual bachelor exit."
  },
  {
    "fromId": "stud.statistik.bachelor",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "A broader insurance-risk exit. The record applies statistics and probability to premiums and reserves. Unternehmensrisikomanager*in leads a risk department and is a different record. Aktuar*in also sits on the actuarial consultant. The chamber title is further training."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader analysis exit. No IT business analyst is stored. The lead ICT business analyst is excluded. The record examines business processes and requirements. Managementberater*in sits on it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A later project post. IT-Projektleiter*in sits on this record, which runs information-technology projects from concept to delivery. Technical computer science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. The statistics bachelor holds this record. The catalog statistician is an assistant role and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "strength": 1,
    "reason": "A later process post. Berater*in für Geschäftsprozesse sits on this record, which designs and improves how an organisation works. Applied systems science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A broader library exit. The eight suggestions sit on stored or excluded records, so this neighboring profession is the added link. Bibliothekar*in, Assistenzbibliothekar*in, and Bibliothekar*in für elektronische Ressourcen sit on this record. The archive-and-library bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-documentation exit. Dokumentationsspezialist*in sits on this record, which turns specialist knowledge into usable documentation. Indexing and metadata stay on the stored Dokumentar*in. The eight specialist titles in the list do not open a further record."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A migration-counseling exit. Flüchtlingsberater*in and Fachkraft für Migrationssozialarbeit sit on this record. Sozialarbeiter*in stays on the social-work degree. Catalog seniority 2."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "strength": 1,
    "reason": "No neighborhood manager is stored. This record works on local community development. Sozialarbeiter*in für Gemeinwesenentwicklung sits on it, while Sozialarbeiter*in as the profession stays on the social-work degree. Catalog seniority 4."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "strength": 1,
    "reason": "No Jugendreferent*in is stored. This record directs youth programmes. The religious-education bachelor holds the same record. Catalog seniority 5."
  },
  {
    "fromId": "stud.diakoniewissenschaft.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82",
    "strength": 1,
    "reason": "A fundraising exit. Fundraiser*in and Non-Profit-Fundraiser*in sit on this record. Fundraising does not sit on the stored NGO-Programmmanager*in. Catalog seniority 4."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.bachelor",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A museum-education exit. The record develops tours and workshops for a collection. Kunstvermittler*in in the catalog is the art restorer. Catalog seniority 3."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A cultural-management exit for church and cultural institutions. The record organises cultural projects and organisations. Kulturveranstaltungsmanager*in is a different record. Catalog seniority 5."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7",
    "strength": 1,
    "reason": "A broader tax-policy exit. The record studies tax systems and their effects. Steuerinspektor*in and Steuerprüfer*in sit on Steuerberater*in, which stays off this civil-service degree. An unrelated military title also sits on this record. Catalog seniority 4."
  },
  {
    "fromId": "stud.landschaftsgestaltung.bachelor",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "No nature-conservation clerk is stored. Umweltgutachter*in sits on this record, which assesses environmental risk for organisations and authorities. The landscape-design master holds the same record. Landschaftsarchitekt*in stays on that master. Catalog seniority 3."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.bachelor",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A planning exit. The record prepares plans for landscape development. No environmental planner and no restoration planner are stored. The landscape-ecology master holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.materialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "strength": 1,
    "reason": "An application-engineering exit. Ingenieur*in für Anwendungstechnik sits on this record, which helps customers use a technical product. No plastics, metals, or ceramics application technician is stored. The chemistry bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.materialwissenschaften.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A manufacturing-process exit. The record takes engineering designs onto the production floor. Prozessingenieur*in also sits on Verfahrensingenieur*in, which is chemical process engineering and stays off. Catalog seniority 3."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A business-analysis exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. Data science remains the stored Data Scientist. The statistics bachelor holds this record. Catalog seniority 4."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "An insurance-mathematics exit. Aktuar*in sits on this record, which prices risk with statistics and probability. The separate Aktuar*in record is the same occupation. The chamber title is further training. The statistics bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "strength": 1,
    "reason": "A business-intelligence exit. Business Intelligence Analyst*in sits on this record, which uses data for organisational decisions. No separate BI analyst is stored. Catalog seniority 4."
  },
  {
    "fromId": "stud.mathematik.bachelor",
    "toId": "de-cleanup2026-quantitative-analyst",
    "strength": 1,
    "reason": "A quantitative-finance exit. The record builds statistical models for investment, pricing, and risk. Finanz-Quantitative Analyst*in also sits on the financial analyst, a different record. Data science remains the stored exit. The statistics master holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.nautik-seefahrt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "strength": 1,
    "reason": "A shore-side commercial exit. The record arranges ship sales, cargo space, and charters. The nautical master holds this record. Deck-officer work remains the stored profession. Catalog seniority 3."
  },
  {
    "fromId": "stud.nautik-seefahrt.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "strength": 1,
    "reason": "A cargo-planning exit. The record plans the flow of cargo. Schiffsleitungsdisponent*in, who coordinates ship movements in port, is excluded. The nautical master holds this record. Catalog seniority 4."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "strength": 1,
    "reason": "The nursing profession. The record provides nursing care. Intensivpflegekraft sits on this record. Management, quality, and case coordination remain the stored exits. Catalog seniority 3."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "strength": 1,
    "reason": "A care-home leadership exit. No ward lead in elder care is stored. Leiter*in eines Altenpflegeheims sits on this record, which runs a nursing home. Facility leadership remains the stored Leitung einer Gesundheitseinrichtung. Catalog seniority 4."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A measurement exit. No measurement technician is stored. This record calibrates electrical and electronic instruments. Physiktechniker*in is excluded. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 1,
    "reason": "An optics exit. Optikingenieur*in and Lasertechnikingenieur*in sit on this record, which develops technologies that generate and detect light. The separate Optikingenieur*in record describes the same photonics work. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A business-analysis exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. Data science remains the stored Data Scientist. Catalog seniority 4."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A simulation exit. Simulationsberechnungsingenieur*in sits on this record, which calculates the strength and behaviour of real systems. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A sensor-development exit. Entwicklungsingenieur*in für Sensoren sits on this record, which designs sensors and sensor systems. Sensorwissenschaftler*in works on flavour and is a different record. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated standard. The physical-technology bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.sonderpaedagogik.bachelor",
    "toId": "de-cleanup2026-inklusionsberater",
    "strength": 1,
    "reason": "A participation-counseling exit. Teilhabeberater*in and Berater*in für Barrierefreiheit und Inklusion sit on this record. Curative education remains the stored Heilpädagog*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.sonderpaedagogik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A residential youth-welfare exit. The record supports children and young people who are not living with their family. Leiter*in für Jugendarbeit directs programmes and is a different record. Catalog seniority 2."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A calculation and simulation exit. Simulationsberechnungsingenieur*in and Prozessmodellierungsingenieur*in sit on this record, which calculates how real systems behave. The physics bachelor is proposed for the same record. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A process-optimisation exit. Prozessoptimierungsingenieur*in sits on this record, which improves manufacturing systems and operations. No optimisation analyst is stored. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 1,
    "reason": "A control-engineering exit. Ingenieur*in für Regelungs- und Automatisierungstechnik and Steuerungsingenieur*in sit on this record. The electrical automation engineer also carries Steuerungsingenieur*in, so that record is not a second link. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.bachelor",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "strength": 1,
    "reason": "An image-processing exit. Bildverarbeitungsingenieur*in sits on this record, which builds systems that interpret images and video. Software development remains the stored Softwareentwickler*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "strength": 1,
    "reason": "A financial-risk exit. No risk analyst is stored. This record identifies risks to an organisation's capital. Credit risk is the proposed Kreditanalyst*in. Unternehmensrisikomanager*in leads enterprise risk and is a different record. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A controlling exit. The record plans budgets and monitors financial results. The economics master holds this record. Catalog seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "de-cleanup2026-financial-data-analyst",
    "strength": 1,
    "reason": "A financial-analysis exit. Finanzdatenanalyst*in sits on this record, which analyses financial and business data. Business-Intelligence-Analyst*in im Finanzbereich also sits on it. General business intelligence is the other proposed record. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "An insurance-mathematics exit. Aktuar*in sits on this record, which prices risk with statistics and probability. The chamber title is further training. The mathematics bachelor is proposed for the same record. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "strength": 1,
    "reason": "A business-intelligence exit. Business Intelligence Analyst*in sits on this record, which uses data for organisational decisions. Financial BI sits on the proposed Financial Data Analyst. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "strength": 1,
    "reason": "A credit-risk exit. Kreditrisikoanalyst*in sits on this record, which assesses credit applications. Broader financial risk is the proposed Finanzrisikomanager*in. Catalog seniority 2."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "de-cleanup2026-quantitative-analyst",
    "strength": 1,
    "reason": "A quantitative-finance exit. The record builds statistical models for investment, pricing, and risk. Data science remains the stored Data Scientist. The statistics master holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A logistics-optimisation exit. Materialflussplaner*in sits on this record, which plans the flow of goods and information. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.bachelor",
    "toId": "de-cleanup2026-versicherungspricing-analyst",
    "strength": 1,
    "reason": "A premium-pricing exit. Prämienkalkulationsanalyst*in sits on this record, which builds price models for insurance products. The actuary title remains the proposed Versicherungsmathematiker*in. Catalog seniority 2."
  }
];

function bachelorRoleLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const key = `${link.fromId}|${link.toId}`;
    if (seen.has(key)) throw new Error(`Duplicate bachelor role link: ${key}`);
    seen.add(key);
    if (![1, 2, 3].includes(link.strength)) {
      throw new Error(`${key}: strength must be 1, 2, or 3`);
    }
    if (!link.fromId.endsWith('.bachelor')) {
      throw new Error(`${key}: fromId must be a bachelor study program`);
    }
    return {
      fromType: 'studyProgram',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    };
  });
}

function generatedBachelorRoleFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'role',
    relationType: 'leads_to',
    source: 'manual',
    fromId: { $in: [...new Set(LINKS.map((link) => link.fromId))] },
  };
}

module.exports = {
  bachelorRoleLinks,
  generatedBachelorRoleFilter,
};
