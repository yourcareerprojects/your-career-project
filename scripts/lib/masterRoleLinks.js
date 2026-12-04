/**
 * Reviewed links from a master study program to a role.
 * Direct links and broader options are both included.
 * Strength 3 is the protected title this master opens.
 * Strength 2 is a usual exit, including a scientific or scholarly title.
 * Strength 1 is a later or broader exit.
 * School teaching, church office, and admission to the bar stay off the master.
 */

const LINKS = [
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-luft-und-raumfahrtingenieur",
    "strength": 2,
    "reason": "A usual engineering exit from this master."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "strength": 2,
    "reason": "The qualifying scientific title. The catalog has no agricultural biologist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "de-cleanup2026-oekonom",
    "strength": 2,
    "reason": "The economist title of this subject. The catalog has no agricultural economist. The role is seniority 4."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4d5bd738-9202-4fd7-bd8c-7dbe914048de",
    "strength": 2,
    "reason": "The agricultural engineer is the usual professional exit from this master."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 2,
    "reason": "Crop-production engineering is the usual exit from this master."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "strength": 2,
    "reason": "Livestock advice is the closest professional exit. The catalog has no animal-production scientist."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b9e51ff4-d7fb-4653-bc72-65086ffc6e65",
    "strength": 2,
    "reason": "Viticulture advice is the usual professional exit from this master."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "http://data.europa.eu/esco/occupation/8c3f536e-ba66-4321-ba40-363dc39f129b",
    "strength": 3,
    "reason": "This master opens the protected professional title. Chamber registration follows the degree. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d",
    "strength": 3,
    "reason": "This master opens the protected professional title. Chamber registration follows the degree."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 2,
    "reason": "Urban planning is the profession of this subject. The catalog has no separate spatial planner."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader mechanical-engineering exit. The catalog has no vehicle-design engineer."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-facility-manager",
    "strength": 2,
    "reason": "Facility management is the profession this master is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "strength": 2,
    "reason": "Civil engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/2a914d26-42aa-46b5-acf3-097d51ba4617",
    "strength": 2,
    "reason": "Structural engineering is a civil-engineering exit. The catalog has no separate structural engineer."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "strength": 1,
    "reason": "Hydraulic engineering is the profession. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader heritage exit. The catalog has no archaeometrist."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 2,
    "reason": "Archival work is the profession this master qualifies for in the upper-intermediate grade."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 2,
    "reason": "Archival work is the usual professional exit from this master."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 1,
    "reason": "A broader performing-arts exit. The catalog's director role is seniority 5."
  },
  {
    "fromId": "stud.dirigieren.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 1,
    "reason": "A broader music exit. The catalog has no conductor role."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this master."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "The higher library service expects this master and a library traineeship. The catalog role is seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.instrumentalmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this master."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Performance as a musician is the usual exit from this master."
  },
  {
    "fromId": "stud.kirchenmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Church music is performed through the musician role. The catalog has no church musician."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 1,
    "reason": "A broader music exit. The catalog has no composer role."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "de-cleanup2026-kunsthistoriker",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.orchestermusik.master",
    "toId": "http://data.europa.eu/esco/occupation/f6803a58-91d9-4251-9a07-09fc387cec16",
    "strength": 2,
    "reason": "Orchestral performance is the musician role."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 2,
    "reason": "Acting is the profession this master is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later analytical post. The catalog has no Betriebswirt, and this role is seniority 4."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "de-cleanup2026-oekonom",
    "strength": 2,
    "reason": "The professional economist title of this subject. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later analytical post. The catalog has no Betriebswirt, and this role is seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "de-cleanup2026-oekonom",
    "strength": 2,
    "reason": "The professional economist title. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/53d2052f-edc0-4f44-8be1-164526412bfe",
    "strength": 2,
    "reason": "Industrial engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/72628f3a-fd49-499a-9741-870b0a1fcef2",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/12ff7f9c-c5b5-4d4a-b585-c350dd1400eb",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counselling exit. School teaching of this subject sits on a Staatsexamen where that examination exists."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 2,
    "reason": "Company training is a usual exit. The vocational-school teacher post stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 2,
    "reason": "Adult education outside school is the usual professional exit from this master."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 2,
    "reason": "Education counselling is a usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A later health-counselling post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "de-cleanup2026-kindheitspaedagoge",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 2,
    "reason": "Art education outside school is a usual exit. The school art teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 2,
    "reason": "Music teaching outside school is a usual exit. The school music teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/034cad59-e666-4770-a7ef-a337257f8072",
    "strength": 2,
    "reason": "Learning support is a usual exit. Förderschullehrer*in stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 1,
    "reason": "A broader coaching exit. The school sports teacher stays on the Staatsexamen."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "strength": 2,
    "reason": "Dance teaching is the usual professional exit from this master."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 2,
    "reason": "Company training in business occupations is a usual exit. The vocational-school teacher post stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/0ea36a48-a27d-4515-b61f-3cab395cf60f",
    "strength": 2,
    "reason": "Electrical engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 2,
    "reason": "Microelectronics engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 2,
    "reason": "Microsystems work is hired as microelectronics engineering. The catalog has no microsystems engineer."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 1,
    "reason": "A broader microelectronics exit. The catalog has no optoelectronics engineer."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 2,
    "reason": "Electrical power engineering is the usual exit from electronic energy technology."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual exit from energy process engineering."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 1,
    "reason": "A broader power-engineering exit. The catalog has no renewable-energy engineer."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "de-cleanup2026-forst-und-holzingenieur",
    "strength": 2,
    "reason": "Forest and wood engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-umweltwissenschaftler",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "de-cleanup2026-oekologe",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.naturschutz.master",
    "toId": "de-cleanup2026-oekologe",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-umweltwissenschaftler",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 2,
    "reason": "Environmental engineering is the profession this master opens. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 2,
    "reason": "Water-resources work is the usual professional exit from this master."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "de-cleanup2026-textil-bekleidungsingenieur",
    "strength": 2,
    "reason": "Textile and apparel engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.textilgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "Textile and fashion design sit on this record. Textildesigner*in, Textilkünstler*in, and Textilproduktentwickler*in are alternatives of it."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 2,
    "reason": "A usual industry exit. The catalog has no nutrition scientist, and the state-recognised dietetic profession is a separate qualification."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 2,
    "reason": "A usual industry exit. The catalog has no household scientist, and the state-recognised dietetic profession is a separate qualification."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 2,
    "reason": "Food technology is the usual professional exit from this master."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.master",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 1,
    "reason": "A broader food-technology exit. The catalog has no dairy technologist."
  },
  {
    "fromId": "stud.landschaftsgestaltung.master",
    "toId": "de-cleanup2026-landschaftsarchitekt",
    "strength": 2,
    "reason": "The planning profession of this field. Chamber registration can still require a degree the chamber accepts."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "http://data.europa.eu/esco/occupation/bffbe18a-cb8b-4f90-bd87-7505cd3b16f5",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/f9395e4d-d66f-49ce-a8f5-721991139e79",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 2,
    "reason": "A usual industry exit. The catalog has no nutrition scientist, and the state-recognised dietetic profession is a separate qualification."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "de-cleanup2026-clinical-engineer",
    "strength": 2,
    "reason": "Clinical engineering is the usual exit from this master. The medical-physics expert still needs specialist recognition, and this program is health technology."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A later health-counselling post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.hebammenwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.logopaedie-sprachtherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/8021f3a2-e3de-43c0-b366-075da74dc5b7",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    "strength": 1,
    "reason": "A broader computing exit. The catalog's clinical-informatics post is a management role."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/36494988-69d2-4420-9db4-eb56605ac983",
    "strength": 1,
    "reason": "A related later post. Advanced practice nursing is a master's qualification, and this program is nursing science and management. It does not by itself confer the title. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 2,
    "reason": "A usual exit that does not need a psychotherapy licence."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4f5bc9a5-e989-409b-bfb5-973b472163cd",
    "strength": 1,
    "reason": "A later clinical post. This psychology master is not the licence to practise. Approbation needs further training."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/2c9939ef-ebab-4111-8f27-605ae8782791",
    "strength": 2,
    "reason": "Contract work in a company is a usual exit. Admission to the bar stays on the law Staatsexamen. The role is seniority 4."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "de-cleanup2026-chemieingenieur",
    "strength": 2,
    "reason": "Chemical engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader mechanical-engineering exit. The catalog has no precision engineer."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0",
    "strength": 2,
    "reason": "Manufacturing engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 2,
    "reason": "Industrial design is the usual professional exit from this master. Verpackungsdesigner*in and CAD-Design-Expert*in sit on this record."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual exit from this master. The catalog has no plastics engineer."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 2,
    "reason": "Mechanical engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 2,
    "reason": "Automation engineering is the usual exit. The catalog has no mechatronics engineer."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual professional exit. The catalog has no separate physical-technology engineer."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88",
    "strength": 2,
    "reason": "Naval architecture is the usual professional exit from this master."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 2,
    "reason": "Automation engineering is the usual exit from technical cybernetics."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 2,
    "reason": "Process engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/53d2052f-edc0-4f44-8be1-164526412bfe",
    "strength": 2,
    "reason": "Industrial engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/6fed206a-ac4d-492b-a81a-5a3a0f2b67bc",
    "strength": 2,
    "reason": "Camera work is a usual exit from this master."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/ac734172-ae9a-41ab-80a0-a7b33694e027",
    "strength": 1,
    "reason": "A later editing post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 2,
    "reason": "Graphic design is the profession this master is built for. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 2,
    "reason": "Journalism is a usual professional exit from this master."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 2,
    "reason": "Audio and media technology is the closest technical exit. The catalog has no media engineer."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The catalog has no media-management role."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 2,
    "reason": "Journalism is a usual exit. The catalog has no media scholar."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "strength": 2,
    "reason": "Web development is a usual exit from a new-media master."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93",
    "strength": 2,
    "reason": "Audio work is the usual exit. The catalog has no Tonmeister role."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6",
    "strength": 1,
    "reason": "Mining engineering is the profession. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.nautik-seefahrt.master",
    "toId": "http://data.europa.eu/esco/occupation/e3df1f82-3df9-41e5-8487-635e184653d1",
    "strength": 2,
    "reason": "Deck-officer work is the usual exit. The certificate of competency sits beside this master."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c4071145-a774-4cf4-aefa-ae18a385cca4",
    "strength": 2,
    "reason": "Logistics engineering is the usual professional exit from transport and materials-handling technology."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e",
    "strength": 2,
    "reason": "Transport engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 2,
    "reason": "Transport planning is the usual professional exit from this master."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader planning exit from transport economics."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "strength": 2,
    "reason": "The scientific title of this subject. The catalog has no separate human biologist."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/57a12047-4f1e-40ed-add5-9736923f231b",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/6df6c5cb-c1a2-42c8-acd0-1ee5563c36c1",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "de-cleanup2026-biotechnologe",
    "strength": 2,
    "reason": "Biotechnology is the usual professional exit from this master."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-chemiker",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "de-cleanup2026-geologe",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "http://data.europa.eu/esco/occupation/a92a3e24-93f0-42b3-9ebb-d2d7d8a72cc5",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "de-cleanup2026-geologe",
    "strength": 2,
    "reason": "The scientific title of this field. The catalog has no general earth scientist."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "de-cleanup2026-kartograf",
    "strength": 2,
    "reason": "Cartography is the usual professional exit from this master."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/72628f3a-fd49-499a-9741-870b0a1fcef2",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b",
    "strength": 1,
    "reason": "A broader climate-science exit. The catalog has no meteorologist. The role is seniority 4."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "de-cleanup2026-geologe",
    "strength": 1,
    "reason": "A broader earth-science exit. The catalog has no mineralogist."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/4b759f0e-8fec-4cf5-80d4-d112a9fd4e51",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 2,
    "reason": "Data science is a usual quantitative exit. The catalog's Statistiker is an assistant role."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/72628f3a-fd49-499a-9741-870b0a1fcef2",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 2,
    "reason": "Building-services planning is the usual professional exit from supply engineering."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Career guidance is the usual professional exit from this master."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Career guidance in the employment service is the usual exit from this master."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "strength": 2,
    "reason": "Customs is the catalog role for this civil-service master. Tax advice as Steuerberater*in is a separate examination."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no literary scholar."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The qualifying scholarly title. The bachelor alone does not qualify for Linguist*in."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The qualifying scholarly title. The bachelor alone does not qualify for Linguist*in."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this subject."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 2,
    "reason": "Computational linguistics is the usual professional exit from this master."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 2,
    "reason": "Teaching German outside the school system is a usual exit. School teaching of German stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 2,
    "reason": "The qualifying scholarly title. The catalog has no separate European ethnologist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this subject."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "Editorial work is a usual exit from German studies."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. School teaching of German stays on a teaching Staatsexamen."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this subject."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this subject."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59",
    "strength": 1,
    "reason": "A broader social-science exit. The catalog has no general social scientist."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/11df8941-508c-4103-ad40-52cdf9430a59",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this subject."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 2,
    "reason": "The scholarly title of this subject. The catalog treats prehistory through the archaeologist role."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 2,
    "reason": "The qualifying scholarly title. The catalog has no folklorist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/bac64fa2-dcd6-47bb-8e5c-04e04a86a199",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scientific or scholarly title of this subject. The bachelor review kept it off the bachelor because the title expects a master's. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scholarly title of this field. The catalog has no historian of science. The role is seniority 4."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 2,
    "reason": "Social pedagogy is the usual professional exit from this broader social-services master."
  },
  {
    "fromId": "stud.informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e",
    "strength": 2,
    "reason": "The scientific title of this subject. Software development remains the usual job, and the bachelor leads there as well."
  },
  {
    "fromId": "stud.informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 2,
    "reason": "Software development is the usual professional exit from this master."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "strength": 2,
    "reason": "Embedded systems is the usual engineering exit from technical computer science."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 2,
    "reason": "Interface design is a usual exit from media informatics."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
    "strength": 2,
    "reason": "Web development is a usual exit from media informatics."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 2,
    "reason": "Software development is a usual exit from business informatics."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A later consulting post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "de-cleanup2026-sportanalyst",
    "strength": 2,
    "reason": "Sports analysis is a usual exit from sport management and sport economics."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "de-cleanup2026-sporteventmanager",
    "strength": 1,
    "reason": "A later events post. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 2,
    "reason": "Coaching is a usual exit. The school sports teacher stays on the Staatsexamen."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 2,
    "reason": "Recycling engineering is the closest professional exit from waste management."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-nachrichtentechnik",
    "strength": 2,
    "reason": "Telecommunications engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-nachrichtentechnik",
    "strength": 2,
    "reason": "Telecommunications engineering is the usual professional exit from this master."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 2,
    "reason": "Tour operation is a usual exit from this master."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-holztechnologe",
    "strength": 2,
    "reason": "Wood technology is the usual professional exit from this master."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "de-cleanup2026-forst-und-holzingenieur",
    "strength": 2,
    "reason": "Forest and wood engineering is the usual professional exit from wood economy."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "strength": 1,
    "reason": "A broader option. Visualisation work in an architecture office hires this master."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires this master. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires this master. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this master. The catalog role is seniority 4, so it is a later post."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader option. Business analysis hires this master. The catalog role is seniority 4."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this master."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this master."
  },
  {
    "fromId": "stud.naturschutz.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this master."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader option. Environmental consulting hires this master."
  },
  {
    "fromId": "stud.landschaftsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science master."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science master. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science master."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science master."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science master. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science master."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science master. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "de-cleanup2026-clinical-research-associate",
    "strength": 1,
    "reason": "A broader option. Clinical research hires a life-science master."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader option. Pharmaceutical quality roles hire a science master. This is separate from the scientist title and from the pharmacist licence."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader option. Technical sales hires a chemistry master."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader option. Geophysical graduates are hired into geoinformatics."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this master. The catalog role is seniority 4, so it is a later post."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this master. The catalog role is seniority 4, so it is a later post."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this master. The catalog role is seniority 4, so it is a later post."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader option. GIS work hires this master."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A broader option. IT consulting hires this master. The catalog role is seniority 4, so it is a later post."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader option. Employers hire this master into software development or data science."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Afrikanist*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader option. Development programs hire this master. The catalog has no development specialist, and this role is seniority 4."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 2,
    "reason": "Archaeological work is a usual professional exit from this master."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scholarly title. Ägyptologe*in sits on this record. The bachelor alone does not qualify. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this master."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 2,
    "reason": "Product design is the usual professional exit from applied art."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 1,
    "reason": "A broader artistic exit. The catalog artist role is painting and drawing."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 1,
    "reason": "A broader graphic exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Arabist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "Written translation is a usual professional exit from this language master."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader option. Development programs hire this master. The catalog has no development specialist, and this role is seniority 4."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 2,
    "reason": "The cultural-scholar title. Ethnolog*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "Language documentation is the other half of this master. The catalog has no regional linguist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader option. Development programs hire this master. The catalog has no development specialist, and this role is seniority 4."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 2,
    "reason": "International-relations work is the profession of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 2,
    "reason": "Political briefing is a usual exit. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader parliamentary exit."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "strength": 1,
    "reason": "A later foreign-service post. Diplomat*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5",
    "strength": 1,
    "reason": "A later consular post. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Baltist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 2,
    "reason": "Artistic practice is a usual exit. The catalog artist role is painting and drawing."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 2,
    "reason": "Graphic design is a usual professional exit from this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/802a0e5d-5625-4166-a1f0-d13e2586df55",
    "strength": 2,
    "reason": "Printmaking is part of this master. The catalog artist role does not cover it."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader digital-design exit. Interface design of software is a different discipline."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "http://data.europa.eu/esco/occupation/94d94bd0-9ac3-4bd8-81c0-c3fdf551aa16",
    "strength": 2,
    "reason": "Sculpture is the usual exit. The catalog artist role is painting and drawing. Steinbildhauer*in sits on this record."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader object-design exit. The degree itself is sculptural practice."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/9bf4c8ea-e814-4772-ae31-0f29672dc497",
    "strength": 2,
    "reason": "Officer service is the armed-forces track of this subject group. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/3880e9e8-bc2b-48d9-8afc-a0f258c1c4b0",
    "strength": 2,
    "reason": "Criminal investigation is the police track of this subject group."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "de-cleanup2026-rechtspfleger",
    "strength": 2,
    "reason": "Judicial administration is the justice track. Diplom-Rechtspfleger*in sits on this record. Judge and prosecutor require the legal state examinations."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Byzantinist. The bachelor alone does not qualify. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with sources hires this master."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 2,
    "reason": "Jewelry design is the usual exit. The catalog has no jewelry designer, so the product-design role is stored."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e",
    "strength": 1,
    "reason": "A broader gemstone-valuation exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 1,
    "reason": "A broader artistic exit. The catalog artist role is painting and drawing."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Finno-Ugrist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Indologe*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader option. Development programs hire this master. The catalog has no development specialist, and this role is seniority 4."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 2,
    "reason": "General administration in the upper-intermediate grade is the usual exit. Diplom-Verwaltungswirt*in sits on this record."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "strength": 1,
    "reason": "A broader procurement exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A broader digital-administration exit."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader parliamentary exit."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d",
    "strength": 1,
    "reason": "A later administrative post. The catalog ranks this role at seniority 5. Policy-Manager*in is a different policy-leadership record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work is a usual exit. The catalog has no scholar of this combination."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader text-editing exit. Work with sources hires this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 2,
    "reason": "Developing technical products and systems is the usual exit of a cross-disciplinary engineering master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A broader production-systems exit. The industrial-engineering profession is Wirtschaftsingenieur*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 2,
    "reason": "Museum curation is a usual exit of art studies. Museums-Kurator*in sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "de-cleanup2026-kunsthistoriker",
    "strength": 1,
    "reason": "A broader art-historical exit. The scholarly title belongs to the art-history master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Writing about art hires this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader quantitative exit. Industrial Data Scientist is the manufacturing-data record and is not stored."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wissenschaftsjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 2,
    "reason": "Market research is a usual applied exit of empirical social training. The psychologist title stays on the psychology master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "strength": 1,
    "reason": "A broader user-research exit. Empirical social methods hire into this work."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. The catalog ranks it at seniority 4."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Iranist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no Japanologist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with Japanese texts hires this master."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Jewish studies. The bachelor alone does not qualify. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with sources hires this master."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Caucasian languages. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader option. Development programs hire this master. The catalog has no development specialist, and this role is seniority 4."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.malerei.master",
    "toId": "http://data.europa.eu/esco/occupation/374d925a-107b-4c99-bc8b-75483441f062",
    "strength": 2,
    "reason": "Painting is the usual exit. Maler*in sits on this record."
  },
  {
    "fromId": "stud.malerei.master",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.malerei.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.malerei.master",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 2,
    "reason": "Editorial work on music is a usual exit. Musikwissenschaftler*in sits on Anthropolog*in, whose description is anthropology, so that record is not stored."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Writing about music hires this master."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Modern Greek. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Low German. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Dutch. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title for the language half. The catalog has no specialist of cuneiform philology. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 2,
    "reason": "The scholarly title for the historical half. The catalog has no specialist of the Ancient Near East. The bachelor alone does not qualify. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. The archaeology master holds this scholarly title. This degree connects philology with material remains."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation of ancient sources hires this master."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 2,
    "reason": "Object conservation is the profession of this master. Restaurator*in sits on the record titled Kunstvermittler*in. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 2,
    "reason": "Rhythmic-musical teaching is the usual exit. Rhythmiklehrer*in sits on this record. The school music teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Koreanist*in sits on this record. The catalog has no Sinologist. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Slavist*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Sorbian. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 2,
    "reason": "Dramaturgy is the usual exit of theater studies. The other catalog record with this title is excluded."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Writing about performance hires this master."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of Turkic languages. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no specialist of American studies. Philologe*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The catalog title Kunstvermittler*in is the art restorer, so museum education is stored on Museumspädagog*in."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Employment offices counsel migrants. The record is migration social work."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "strength": 1,
    "reason": "A later policy post in this field. Policy-Manager*in is seniority 5 and also carries sustainability and compliance titles. The catalog ranks this officer at seniority 4."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/070e94a8-a933-4557-9b95-fefe7f4f1763",
    "strength": 1,
    "reason": "A later post in the employment service. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "Vocational orientation is a usual exit. Berufsberater*in für Schulen sits on this record. School teaching stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. The vocational-pedagogy master holds this as the usual exit. School teaching stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. The catalog ranks the role at seniority 4. Berufsausbilder*in is the training occupation."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Employment offices counsel migrants. The record is migration social work."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/a1ba7574-cc28-446c-9741-12d7fbb325cb",
    "strength": 1,
    "reason": "A later policy post in this field. Policy-Manager*in is seniority 5 and also carries sustainability and compliance titles. The catalog ranks this officer at seniority 4."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/070e94a8-a933-4557-9b95-fefe7f4f1763",
    "strength": 1,
    "reason": "A later post in the employment service. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 2,
    "reason": "Mine geology is a usual professional exit. Bergbaugeologe*in sits on the record titled Umweltgeologe*in. Geolog*in remains the scholarly title of the geology master."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "de-cleanup2026-ressourcenmanager",
    "strength": 1,
    "reason": "A later raw-materials exit. The catalog ranks this role at seniority 4. The other Ressourcenmanager*in allocates project staff and is seniority 5."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "strength": 1,
    "reason": "A later materials exit. Keeping raw materials in use is part of this field. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "Teaching a foreign language outside the school system is the usual exit. The vocational-school teacher stays on the second Staatsexamen."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation of professional texts hires this master."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 2,
    "reason": "Beverage production is the usual exit. No brewmaster is stored. Bierbraumeister*in sits on an excluded brewery operator, and Brauer und Mälzer*in is an apprenticeship."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "strength": 1,
    "reason": "A broader food-science exit. Analysis of ingredients and fermentation hires this master."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-lebensmittelmikrobiologe",
    "strength": 1,
    "reason": "A broader laboratory exit. Fermentation microbiology is part of this master. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader product-development exit. This record develops recipes and products. Food-Tech-Entwickler*in builds digital and automated food systems, so the product role is stored instead."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "strength": 1,
    "reason": "A broader packaging exit. Beverage production includes the pack."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. The record includes theater instruction. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/1b38a27d-ef98-4d9f-b1b2-8c109bf47e79",
    "strength": 1,
    "reason": "A broader events exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.dirigieren.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 2,
    "reason": "Ensemble conducting is the profession. Dirigent*in, Orchesterleiter*in, and Chefdirigent*in sit on this record."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "de-ausbildung-medientechnologe-druck",
    "strength": 1,
    "reason": "The print occupation in this field. The catalog record is the apprenticeship at level 0."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/3723d7a6-7e65-4735-8235-cb01fb661b2f",
    "strength": 1,
    "reason": "A broader materials exit. The catalog title is the paper engineer, at seniority 3."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. Ethik-Manager*in and Wirtschaftsethiker*in sit on this record. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/f7f8c077-26ec-455f-8311-aeafbc24d9a5",
    "strength": 1,
    "reason": "A broader counseling exit. Trauerbegleiter*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Skandinavist*in sits on this record. The catalog has no specialist of Danish. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93",
    "strength": 1,
    "reason": "Directing is the profession of this master. Theaterregisseur*in and Bühnenregisseur*in sit on this record. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader dramaturgical exit. Theater studies holds this active record as the usual exit. The other Dramaturg*in record is excluded."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A broader production exit. Regieassistent*in sits on this record. The catalog ranks the role at seniority 4. Assistenz der Regie is a separate excluded record."
  },
  {
    "fromId": "stud.dirigieren.master",
    "toId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "strength": 1,
    "reason": "A broader coaching exit. Coaching singers from the score is a usual post beside conducting. Opernrepetitor*in sits on this record."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader technical exit. The catalog has no print engineer. Quality of the printed product is part of this master, so the link is the quality engineer."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. No technical sales advisor is stored. This record sells technical products. The catalog ranks it at seniority 2."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/bfc92738-128b-44f5-92d4-51b10df17961",
    "strength": 2,
    "reason": "The scholarly title. The catalog has no ethicist. Moralist*in sits on this record. The philosophy master holds the same title. The bachelor alone does not qualify. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. The school religion teacher stays on the second Staatsexamen, and church office stays off this master."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Practical theology includes adult education. The pastor, the chaplain, and the school religion teacher stay off this master."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. Finanzcontroller*in is corporate financial controlling. The same title also sits on Finanzmanager*in, which is a different record. The catalog ranks this role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record also carries sustainability, compliance, and Wirtschaftsethiker*in. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A change of occupation into landscape planning. Landscape planning is its own qualification. This master plans forests. The catalog ranks the role at seniority 3."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "de-cleanup2026-klimaschutzbeauftragter",
    "strength": 1,
    "reason": "A broader climate-coordination exit. Klimaschutzmanager*in also sits on this record. The separate climate-strategy lead is seniority 4. The catalog ranks this officer at seniority 3."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "de-cleanup2026-landschaftsarchitekt",
    "strength": 1,
    "reason": "A broader planning exit. Landscape architecture is the profession of the landscape-design master. Freiraumplaner*in sits on this record. This master trains cultivation. The catalog ranks the role at seniority 3."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/de80bbf0-447d-4a6a-845a-fdba4e0dc30c",
    "strength": 1,
    "reason": "A broader brand exit. No brand strategist is stored. Brandmanager*in is marketing leadership. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "de-ausbildung-mediengestalter-digital-und-print",
    "strength": 1,
    "reason": "The digital and print media occupation in this field. The catalog record is the apprenticeship at level 0. Grafikdesigner*in (Ausbildung) sits on this record."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128",
    "strength": 1,
    "reason": "A broader historical exit. Historiker*in is the scholarly title of history and ancient history. This master trains the language and the texts. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "de-cleanup2026-foerster",
    "strength": 1,
    "reason": "District forestry is a usual operational exit. Revierförster*in and Forstbetriebsleiter*in sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader advisory exit. Umweltgutachter*in sits on this record. Nature conservation is part of this master."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "strength": 1,
    "reason": "A broader commercial exit. The wood economy is part of this master. The record assesses timber quality and market value."
  },
  {
    "fromId": "stud.forstwissenschaft-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Forest education is part of public forestry. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 2,
    "reason": "Crop-protection advice is a usual exit. The record advises agricultural and horticultural holdings. Plant protection is part of this master."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader ensemble exit. Leading singers is a post beside performance. The conducting master holds this same record as the profession."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Materials engineering is the usual exit. The catalog has no glass or ceramics engineer. The description of this record is the materials scientist. The materials-engineering master holds the same title."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. No process technician is stored. Melting, firing, and shaping are industrial processes. The process-engineering master holds this record as the usual exit."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader technical exit. Quality testing is part of this master. Quality leadership is seniority 4, so the link is the quality engineer."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. No technical sales advisor is stored. This record sells technical products. The catalog ranks it at seniority 2."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 1,
    "reason": "A broader digital-design exit. UI-Designer*in sits on this record. Media informatics holds it as the usual exit. Digital media are part of this master."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader digital-design exit. UX-Designer*in also sits on this record. The interface role above is the combined UI and UX record."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative post. Art Director*in sits on this record. The catalog ranks it at seniority 5. Künstlerische*r Leiter*in, which also carries the title, is excluded."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Philologe*in sits on this record. The catalog has no specialist of Ancient Greek. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation is part of this master."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "Primary teaching is the profession this master prepares. The second examination remains the state certification and already holds this role at strength 3."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader research exit. The record studies education systems and learning. Education counselling is the usual exit of the education-science master. School teaching stays on the second examination."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours, workshops, and materials for children and school groups."
  },
  {
    "fromId": "stud.hebammenwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "The health-professions lecturer is excluded, as is Lehrer*in für Pflege und Hebammenwesen. A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "de-cleanup2026-moebeldesigner",
    "strength": 1,
    "reason": "A product specialization. Möbelgestalter*in and Industriedesigner*in für Möbel sit on this record. Another furniture-designer record uses English alternative titles, so this German record is stored."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 1,
    "reason": "A broader digital-product exit. UI-Designer*in sits on this record. User requirements are part of this master."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "strength": 1,
    "reason": "A later product-innovation post. Turning a design into a new product is part of this master."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later commercial post for a designed product. IT, fashion, food, and insurance product managers are different records."
  },
  {
    "fromId": "stud.instrumentalmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. The music-education master holds it as the usual exit. School music stays on the second examination."
  },
  {
    "fromId": "stud.instrumentalmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Organizing concerts and ensembles is a move out of performance."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b",
    "strength": 1,
    "reason": "A broader songwriting exit. Songwriter*in sits on this lyric record. The same title also sits on the excluded composer."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. The program includes the production of popular music. Tontechniker*in und Arrangeur*in sits on this record and is not the studio technician."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader studio-recording exit. Studio-Toningenieur*in sits on this record. The producer record is the separate production link."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. The music-education master holds it as the usual exit."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader ensemble exit. Bandleader*in sits on this record. The conducting master holds it as the profession."
  },
  {
    "fromId": "stud.jazz-und-popularmusik.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A broader live-music exit. The record organizes concerts and festivals. Veranstaltungsmanager*in is a separate general-events record."
  },
  {
    "fromId": "stud.katholische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Pastoral practice includes adult education. The adult-education master holds this record as the usual exit. Church office stays off this master."
  },
  {
    "fromId": "stud.katholische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.kirchenmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 2,
    "reason": "Choir leadership is a usual exit. The program trains choir direction for worship. Dirigent*in, Orchesterleiter*in, and Bandleader*in sit on this record. The conducting master holds the same record."
  },
  {
    "fromId": "stud.kirchenmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit. No organ teacher is stored. Instrumentallehrer*in and Musikschullehrer*in sit on this record. School music stays on the second examination."
  },
  {
    "fromId": "stud.kirchenmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Church music includes programme work for worship and the parish."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188",
    "strength": 1,
    "reason": "A broader sound-design exit. Sounddesigner*in sits on this record. No tonmeister is stored. The recording technician is the separate studio link."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader studio-recording exit. Toningenieur*in and Studio-Toningenieur*in sit on this record."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. Musikverleger*in sits on this record. Working with performers is part of this master."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. No music-theory lecturer is stored. Musikschullehrer*in sits on this record. School music stays on the second examination."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Philologe*in sits on this record. The catalog has no specialist of Latin. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Translation of Latin texts is part of this master."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Sprachredakteur*in sits on this record. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language masters hire this record for work with texts."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader heritage exit. Archivar*in sits on this record. Historical sources are part of this master."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. The record organizes works and objects in museums and collections. Classical texts and objects are part of this master."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Cultural education is part of this master."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts is part of this master."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural content hire this record."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. The adult-education master holds this record as the usual exit."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader research exit. The record studies education systems and learning. This master combines subject content with teaching."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Language, history, and cultural education are part of this master."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 2,
    "reason": "Out-of-school political education is the usual professional exit. The record teaches democracy and political systems. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader political exit. The record supports elected office-holders. Politics is part of this master."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader research exit. The record studies education systems and learning."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record also carries sustainability, compliance, and Wirtschaftsethiker*in. Politics is part of this master."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Primary science includes natural phenomena. Umweltpädagog*in sits on this record."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops learning programmes for children, including in museums."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader journalism exit. Wissenschaftsjournalist*in sits on this record. The journalism master holds it as the usual exit."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Lehrbuchautor*in sits on this record. No learning-media developer is stored."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader research exit. The record studies education systems and learning."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. The chamber trainer test is separate. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in and E-Learning-Autor*in sit on this record. No separate learning-media developer is stored."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. The record teaches adults and is not limited to technical subjects."
  },
  {
    "fromId": "stud.logopaedie-sprachtherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.nautik-seefahrt.master",
    "toId": "http://data.europa.eu/esco/occupation/ee646fa1-3f09-4e43-9275-3aa958ca00ae",
    "strength": 1,
    "reason": "A later command post. Seekapitän*in sits on this record. The deck officer remains the usual exit. The inland-shipping captain is an apprenticeship and stays off."
  },
  {
    "fromId": "stud.nautik-seefahrt.master",
    "toId": "http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d",
    "strength": 1,
    "reason": "A broader commercial exit. The record arranges ship sales, cargo space, and charters. Cargo and maritime law are part of this master."
  },
  {
    "fromId": "stud.nautik-seefahrt.master",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "strength": 1,
    "reason": "A broader logistics exit. The record plans the flow of cargo. Port handling itself is stored only as an apprenticeship."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Skandinavist*in sits on this record. The Danish master already holds it. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation of the Scandinavian languages hires this master."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this master."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature, history, and the cultures of the North are part of this master."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this programme qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.orchestermusik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Instrumentallehrer*in and Musikschullehrer*in sit on this record. The music-education master holds it as the usual exit. School music stays on the second examination."
  },
  {
    "fromId": "stud.orchestermusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. No orchestra manager is stored. Ensemble performance includes the organisation of concerts."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later management post. No nursing-service director is stored. This record runs hospitals, home nursing, and care homes. The programme covers the organisation of nursing."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A broader quality post. No health-care quality manager is stored. Quality of nursing services is part of this master. The quality-services manager is a different record."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this programme qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A broader movement-therapy exit. The record treats people with chronic conditions through exercise. A combined sport-therapist title also sits on Personal Trainer*in."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later facility post. Leitung Physiotherapie already sits on the stored physiotherapist. This record runs the institution."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this programme qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title. Romanist*in sits on this record. The catalog has no specialist of Portuguese. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. Written translation hires this master."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this master."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature and the cultures of the Portuguese-speaking countries are part of this master."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/1eb56b85-af25-43d4-9e35-73d8ee78e228",
    "strength": 1,
    "reason": "A broader movement-teaching exit. Tanzpädagog*in sits on this record. The dance-pedagogy master holds it as the usual exit. This master combines music with movement."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "strength": 1,
    "reason": "A broader therapeutic exit. The record uses music with people who have psychological or behavioural difficulties. Music and movement are part of this master."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "strength": 1,
    "reason": "A broader therapeutic exit. The record uses dance and movement. Bewegungstherapeut*in sits on this record. This master combines music with movement."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Artistic practice and group teaching are part of this master."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.master",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 1,
    "reason": "Primary teaching for this subject. The primary-pedagogy master already holds this role at strength 2. The second examination holds the state certification at strength 3."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit outside school. Umweltpädagog*in sits on this record. The school garden and natural phenomena are part of this master. Nationalpark-Ranger sits on an excluded guide."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops learning programmes for children, including in museums and science centres."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader research exit. The record studies education systems and learning. This master combines subject content with teaching."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/8a451ae2-3c31-4f35-90af-6275b1b02f93",
    "strength": 1,
    "reason": "A broader stage exit. Theaterregisseur*in and Bühnenregisseur*in sit on this record. The directing master holds it as its profession. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/09a9a956-db70-436f-8398-d85a17f6cdfe",
    "strength": 1,
    "reason": "A broader presenting exit. Voice, presence, and work for related media are part of this master."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Schauspielschul-Instruktor*in and Theaterdozent*in sit on this record. The directing master already holds it."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/83e45d86-1bce-45c5-ba8b-097738f9f28b",
    "strength": 1,
    "reason": "A broader speaking exit. Sprecher*in sits on this record. Voice work is part of this master."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Stage work includes the organisation of performances."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 2,
    "reason": "The scholarly title. Bildungswissenschaftler*in and Pädagog*in sit on this record. This master studies school as an institution. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. The adult-education master holds this record as the usual exit."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader counselling exit. The record advises on educational paths. The education-science master holds it as the usual exit."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 1,
    "reason": "A broader social-support exit inside school. Sozialpädagog*in an Schulen sits on this record. This master studies school as a place of learning."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 2,
    "reason": "Out-of-school political education is the usual professional exit. Referent*in für politische Bildung sits on this record. School teaching stays on the state examination. The social-studies learning-area master holds the same record."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 1,
    "reason": "A broader political exit. The record supports elected office-holders. Politics is part of this master."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record also carries sustainability, compliance, and Wirtschaftsethiker*in. Politics is part of this master."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader journalism exit. Politics and society are part of this master. The journalism master holds this record as the usual exit."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Political and social reporting hire this record."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counselling exit. The record advises people with a migration history on education, offices, and social structures. Society is part of this master."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 1,
    "reason": "A broader social-work exit. Sozialarbeiter*in sits on Sozialpädagog*in. The catalog has no separate general social worker. The social-work bachelor holds this record as the state-recognised title."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "strength": 1,
    "reason": "A broader artistic exit. The record creates dance. Choreography is part of this master. Tänzer*in already sits on the stored dance teacher."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-and-movement exit. Rhythmiklehrer*in sits on this record. The rhythmics master holds it as the usual exit."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Dance teaching includes programme work for performances."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "http://data.europa.eu/esco/occupation/381b9a17-521c-4702-b7d9-2059bbd8ce76",
    "strength": 1,
    "reason": "A later quality post in textile and clothing production. Textilqualitätsmanager*in and Textilprodukteprüfer*in sit on this record. The product-tester apprenticeship stays off."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "http://data.europa.eu/esco/occupation/32fcdc6f-1c8a-44e9-99b8-5519e4db4414",
    "strength": 1,
    "reason": "A broader production exit. The record runs printing onto fabric. Textile manufacture is part of this master."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "de-cleanup2026-fashion-merchandiser",
    "strength": 1,
    "reason": "A broader commercial exit. The record plans a fashion assortment from sales and trends. Clothing production includes the product range."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later manufacturing post. The record runs a production plant. The stage production manager is a different record."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "de-cleanup2026-fashion-buyer",
    "strength": 1,
    "reason": "A broader buying exit. Bekleidungseinkäufer*in sits on this record. The general buyer is a different record."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader design exit. Textildesigner*in sits on this record. The textile-design master already holds it. The textile product-designer apprenticeship also carries that title and stays off."
  },
  {
    "fromId": "stud.textilgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/b3b79192-f6e0-4aa0-92d1-f876508e05b3",
    "strength": 1,
    "reason": "A broader costume-design exit. Kostümdesigner*in and a combined set-and-costume designer sit on this record. Textile design works with surface, material, and form."
  },
  {
    "fromId": "stud.textilgestaltung.master",
    "toId": "de-cleanup2026-fashion-merchandiser",
    "strength": 1,
    "reason": "A broader commercial exit. The record plans a fashion assortment. Design work meets the product range."
  },
  {
    "fromId": "stud.textilgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/d5ce0c23-6f8a-459f-9bf9-a7cb9768740a",
    "strength": 1,
    "reason": "A broader styling exit. Modeberater*in sits on this record. Colour, surface, and clothing are part of this master."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader studio-recording exit. Toningenieur*in and Studio-Toningenieur*in sit on this record. Live-sound titles sit on it as well. The composition master already holds it."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/790c8dca-f624-4bdc-ac16-27bc13ead188",
    "strength": 1,
    "reason": "A broader sound-design exit. Sounddesigner*in sits on this record. Studio and live sound are part of this master. The composition master already holds it."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/5ff7a990-a306-40c2-9224-b2bf7f15b2f9",
    "strength": 1,
    "reason": "A broader production exit. Recording, mixing, and musical judgment are part of this master. The composition master already holds this record."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    "strength": 1,
    "reason": "A broader acoustic-engineering exit. The record designs sound in rooms and other environments. No separate room-acoustics adviser is stored. Hearing-aid acoustics is a different trade."
  },
  {
    "fromId": "stud.tonmeister.master",
    "toId": "http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e",
    "strength": 1,
    "reason": "A later post running picture and sound after a recording. Studio production is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 2,
    "reason": "Geoinformation is the usual professional exit. GIS-Spezialist*in and Geodatenanalyst*in sit on this record. Vermessungsingenieur*in sits on an excluded surveyor."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader mapping exit. The cartography master holds this record as the usual exit. The other cartographer record is excluded."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader cadastral exit. Katastervermessungsingenieur*in sits on this record. Property boundaries are part of surveying."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. The record reads the Earth's surface from satellites and aircraft. Satellite methods are part of this master."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader land-use planning exit. Smart City Planer*in sits on this record. Mapped land is the base of that planning."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "http://data.europa.eu/esco/occupation/8d463763-5d38-4f47-903c-1c4df32141c1",
    "strength": 1,
    "reason": "A later urban-data post. The record advises on digital city systems. Smart City Planer*in sits on the land-use planner and is a different record."
  },
  {
    "fromId": "stud.vermessungswesen-geodaesie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Materials, tools, and manufacturing are part of this master. Vocational-school teaching stays on that examination. The technical learning-area master holds the same record."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd",
    "strength": 1,
    "reason": "A broader product-development exit. The record develops products from technical work. Workshop practice is part of this master."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in and E-Learning-Autor*in sit on this record. No separate learning-media developer is stored. The technical learning-area master holds the same record."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teaching exit outside school. The adult-education master holds this record as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werkerziehung.master",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstpädagog*in sits on this record. The art-education master holds it as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werkerziehung.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops learning programmes in museums. Making and teaching materials are part of this master."
  },
  {
    "fromId": "stud.werkerziehung.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Guiding practical craft work is part of this master. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. The teaching license is the second examination."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. The teaching license is the second examination."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. E-Learning-Autor*in sits on the stored technical communicator, a different record. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. The teaching license is the second examination."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. E-Learning-Autor*in sits on the stored technical communicator, a different record. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.werkerziehung.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9",
    "strength": 1,
    "reason": "A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. The teaching license is the second examination."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 2,
    "reason": "Data science is a usual professional exit from this quantitative master."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader consulting exit. Managementberater*in sits on this record. No separate management consultant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b",
    "strength": 1,
    "reason": "A broader climate-modeling exit. Wissenschaftler*in in der Klimatologie sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader sustainability-consulting exit. Berater*in für Umweltmanagement sits on this record. Berater*in für Nachhaltigkeit sits on an excluded program coordinator."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "strength": 1,
    "reason": "A broader supply-chain exit. Logistik- und Supply-Chain-Analyst*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "strength": 1,
    "reason": "A later risk post. Quantitative assessment of interventions hires this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "The scholarly title, added because the catalog has no specialist of Asian studies. Philologe*in sits on this record. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "Written translation is a usual professional exit from this language master. Added beside interpreting."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy post. No Asia analyst is stored. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader market-analysis exit. Managementberater*in and Analyst*in für Geschäftsentwicklung sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader commercial exit. Strateg*in für Geschäftsentwicklung sits on this record."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader country-desk exit. No Länderreferent is stored. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Korrespondent*in sits on Journalist*in. The foreign-correspondent record Auslandsreporter*in is excluded."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "strength": 2,
    "reason": "Leading a social-service department is a usual exit from this master. No Fachbereichsleiter is stored. Leitung von Wohnheimen und sozialen Diensten sits on this record. The bachelor holds this role as a later post. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 2,
    "reason": "Work in a welfare association is a usual exit. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The bachelor holds this role as a usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader planning exit. Sozialplaner*in sits on this record. Planning local social services is part of this master."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "strength": 2,
    "reason": "Leading a diaconal institution is a usual exit from this master. No director of a diaconal agency is stored. Leitung von Wohnheimen und sozialen Diensten sits on this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader planning exit. Sozialplaner*in sits on this record. Planning local social services is part of this master."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 2,
    "reason": "Metallurgy and materials engineering are a usual exit of this master as well. No metallurgist is stored. Fachkraft für Werkstofftechnik sits on this record."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-materialphysiker",
    "strength": 1,
    "reason": "A broader materials-science exit. The physical behavior of metals and alloys is part of this master."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader development exit. The record develops technical products from the idea through to production. Alloys and castings are that kind of product."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. The record improves metal surfaces against corrosion and wear."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "A broader recycling exit. Returning metals to production is neighboring this master. Waste management holds this role as a usual exit."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "strength": 1,
    "reason": "A later materials-cycle post. Returning metals to production is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A broader production-systems exit. The record optimizes manufacturing systems. Wirtschaftsingenieur*in is a different degree."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Muslim life is part of this master. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Literature and historical-critical work with texts are part of this master."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a8d05b64-f60b-4dd9-91c2-e2e63d82f2f5",
    "strength": 1,
    "reason": "A broader consular exit. Regional knowledge is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "strength": 1,
    "reason": "A later diplomatic post. Diplomat*in sits on this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a9c7a04d-807a-41b5-b441-87c73c73c9c5",
    "strength": 2,
    "reason": "Philolog*in sits on this record. This is the scholarly exit, as on the Greek and Latin masters. The catalog ranks the role at seniority 3."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 1,
    "reason": "A later teaching exit after the teaching placement. Lehrer*in für klassische Sprachen is excluded. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader manuscript exit. Bibliothekar*in für Archive und Manuskripte sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader curatorial exit. Museums-Kurator*in sits on this record. Kurator*in also sits on Kulturmanager*in."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later scholarly-library exit. The catalog record directs a library. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. Textual criticism is part of this master."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader digital-text exit. There is no separate digital-humanities record. Computational work with language sits on Computerlinguist*in."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader program-management exit. Programmmanager*in einer NGO sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Korrespondent*in sits on this record. Auslandsreporter*in is excluded."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A broader trade exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in Fertigung sits on this record. Gießereileiter*in is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-leadership post. Leiter*in Qualitätsmanagement sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record. There is no separate casting-solidification record."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb",
    "strength": 1,
    "reason": "A broader additive-manufacturing exit. The record is the 3D-printing technician. There is no separate metal-additive engineer. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A later industrial-energy post. Energiemanagementbeauftragte*r sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader association-program exit. Programmmanager*in einer NGO sits on this record. Welfare casework is a social-work qualification. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader humanitarian-program exit. Programmmanager*in für humanitäre Hilfe sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Korrespondent*in sits on this record. Auslandsreporter*in is excluded."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.markscheidewesen.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "The closest stored spatial-data exit. GIS-Spezialist*in and Geodatenanalyst*in sit on this record. Markscheider*in is not stored. Vermessungsingenieur*in sits on an excluded surveyor."
  },
  {
    "fromId": "stud.markscheidewesen.master",
    "toId": "de-cleanup2026-kartograf",
    "strength": 1,
    "reason": "A broader mapping exit. Mine maps are part of this master. The bachelor holds this record. Markscheider*in is not stored. The cartography master holds this record as the usual exit."
  },
  {
    "fromId": "stud.markscheidewesen.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. The record reads the surface from satellites, aircraft, and drones. The bachelor of this subject holds this record. Geoinformatiker*in is already stored and works with those data. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader product-development exit. The record develops technical products from a first idea. The design-engineer record is excluded. Entwicklungsingenieur*in Maschinenbau sits on the mechanical engineer."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader materials exit. Materialwissenschaftler*in is the description of this record. The materials master holds it as the usual exit."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Leiter*in Fertigung sits on this record. Manufacturing engineering stays the bachelor exit."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Leiter*in Qualitätsmanagement sits on this record. The quality engineer is the separate bachelor link."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. The record runs inspection and repair of machines and plants. No maintenance engineer is stored."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. Prozessingenieur*in sits on this record. Metal forming is a manufacturing process. No forming engineer is stored."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader country-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds it as the scholarly title. No country-risk analyst is stored."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. The foreign-affairs master holds it as a usual exit. Regional politics are part of this master."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-programme exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. Caritas holds this role as a usual exit."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Auslandsreporter*in is excluded. Language masters hold Redakteur*in as the usual editorial exit."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later advocacy post. The record represents an organisation toward public bodies. The public-affairs consultant is excluded."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/8801ef16-92a4-4889-8f80-9b78206c7ec0",
    "strength": 1,
    "reason": "A broader human-rights exit. Beauftragte*r für Menschenrechtsprogramme sits on this record."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The languages of the region are part of this master."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded. The bachelor alone does not qualify."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education master holds it as a usual exit."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. The foreign-affairs master holds it as a usual exit. Religion and public life are part of this master."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The communication bachelor holds Journalist*in as a usual exit. Religion and society are part of this master."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later inclusion post. Leiter*in für Chancengleichheit und Vielfalt sits on this record. Inklusionsberater*in is disability-participation advice, a different record."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. Religions, objects, and institutions are part of this master."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with religious texts hires this master."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/0752ed49-03e7-4d75-8314-a051b3771a1d",
    "strength": 1,
    "reason": "A later administrative-leadership post. Direktor*in der öffentlichen Verwaltung sits on this record. No office head is stored. The general-administration master holds this role."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A later change post. Transformationsmanager*in and Change-Management-Berater*in sit on this record. No modernisation-project lead and no public-sector organisation consultant are stored separately."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A later digital-administration post. No e-government manager is stored. E-Government-Berater*in sits on this record. The general-administration master holds this role."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. The record leads personnel work. Personalreferent*in sits on the same record, which is the bachelor link."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/91f93dc4-1b71-4053-b6fb-c579ec19303a",
    "strength": 1,
    "reason": "A later procurement-leadership post. Leitung der Beschaffungsstelle sits on this record. The procurement specialist is the bachelor link."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in sits on this record. University presidency is a different record. School leadership stays on the teaching qualification."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-advice exit. Umweltgutachter*in sits on this record. The record assesses environmental risk for companies and authorities."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "strength": 1,
    "reason": "A later circular-economy post. Fachkraft für Kreislaufwirtschaft sits on this record. Reuse, repair, and recycling strategy are part of this master."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-compliance-manager",
    "strength": 1,
    "reason": "A later compliance post. No product-responsibility officer is stored. The record keeps an organisation inside legal rules. Packaging and equipment take-back are part of this master."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "de-cleanup2026-biotechnologe",
    "strength": 1,
    "reason": "A broader biotechnology exit. The record uses living systems for agriculture, food, and environmental processes. Biotechnologe*in in der Biologie sits on the biologist, which this master already holds. The biotechnology bachelor holds this record as the usual exit."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader soil-science exit. Bodenkundler*in sits on this record. The agricultural-biology bachelor holds it. The biologist title stays the existing link on this master."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "strength": 1,
    "reason": "A broader toxicology exit. No ecotoxicologist is stored. The record studies how chemicals affect living organisms and the environment. Crops, soil, and agricultural chemicals are part of this master."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later authorisation post. No plant-protection authorisation manager is stored. Regulatorische*r Manager*in sits on this record. Pharmacy holds the same record for human medicines."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 1,
    "reason": "A broader plant-health exit. No plant pathologist is stored. The record advises on pests, diseases, and weeds. The agricultural-biology bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "A broader policy exit. The record advises public bodies and organisations on agricultural policy. No ministry desk officer is stored separately."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. Agricultural production is part of this master."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. This record leads an organisation's sustainability work. Nachhaltigkeitsmanager*in Lebensmittel is the food-industry record, a different occupation."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader production exit. The record works on theatre, film, and opera. Dramatic forms are part of this master. The theatre master holds this role as the usual exit."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Literaturkritiker*in sits on an excluded critic. The record edits and writes."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city or region. No literature-house director is stored."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. No literature archivist is stored. The record keeps historical and cultural sources. Literary estates are part of this master."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. No literary scholar is stored. Lektor*in is already the usual editorial exit."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. Ingenieur*in für Sprachtechnologie sits on this record. The computer-linguistics bachelor holds it as the usual exit. Linguist*in stays the existing scholarly title."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "strength": 1,
    "reason": "A broader language-engineering exit. Entwickler*in für dialogbasierte KI sits on this record. No conversation designer is stored. Language as a system is part of this master."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Wirtschaftsübersetzer*in and medizinische*r Übersetzer*in sit on this record. The bachelor holds it as a usual exit. Translation is part of this master."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit. Spoken interpreting is a different occupation from translation. The bachelor holds this record. The agency head is excluded."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Dozent*in für Erwachsenenbildung sits on this record. The German-as-a-foreign-language degrees hold it as the usual exit. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A later digital-content post. No content strategist is stored. The record plans and edits material for an online presence. The bachelor holds this record. Language in use is part of this master."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. Linguist*in is already the scholarly title. The linguistics lecturer is excluded. Language acquisition is part of this master."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Sprachredakteur*in sits on this record. German studies holds it as a usual exit. Redakteur*in is already the stored editorial exit of this master."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. No literary translator is stored. Redaktionelle*r Übersetzer*in sits on this record. Applied linguistics holds it as a usual exit. English literature is part of this master."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Kulturjournalist*in sits on an excluded entertainment journalist. This record researches and writes for the public. The communication bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Internationaler Manager*in and Referent*in für internationale Entwicklung sit on this record. Foreign affairs holds it as the usual exit. The foreign-affairs analyst is excluded."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Lehrbuchautor*in sits on this record. No language-textbook author is stored separately. English language and texts are part of this master."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/684fd8d5-9b40-4b02-a680-438f0082d923",
    "strength": 1,
    "reason": "A broader university-teaching exit. Lehrbeauftragte*r and Hochschuldozent*in sit on this record. Subject lecturers are excluded. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. No scholar of English is stored. Redakteur*in is already the usual editorial exit. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded. Language and texts are part of this master."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city, region, or organisation. No cultural-exchange programme manager is stored."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library-leadership post. Bibliotheksleiter*in and Leiter*in öffentliche Bibliothek sit on this record, and the catalog description directs a library. No subject librarian is stored. The bachelor holds the librarian profession. The information-science master holds this record as the higher service."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader preservation exit. Buchrestaurator*in, Buchkonservator*in, and Papierkonservator*in sit on the record titled Kunstvermittler*in. The restoration master holds this record as the profession. No preservation officer is stored. Preservation of holdings is part of this master."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 2,
    "reason": "Documentation is the profession this master continues. The bachelor holds the same record. The record designs the metadata that makes a source findable. No metadata architect is stored."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "de-cleanup2026-informationsmanager",
    "strength": 1,
    "reason": "A later information-governance exit. Fachkraft für Informationsgovernance and Wissens- und Informationsmanager*in sit on this record. Leiter*in Wissensmanagement is a separate leadership record. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "The counseling profession this master continues. Integrationsberater*in sits on this record. No head of an integration service is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later inclusion post. Diversity and inclusion manager sits on this record. The record builds workplace equality and inclusion. Discrimination and inclusive settings are part of this master. The religious-studies master holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "strength": 1,
    "reason": "A later programme exit. The record plans and runs funding programmes of foundations and public bodies. No integration-project lead and no refugee-aid programme manager are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded. Migration research is part of this master."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "de-cleanup2026-statiker",
    "strength": 1,
    "reason": "A broader structural-design exit. Tragwerksplaner*in and Tragwerksingenieur*in sit on this record. The bachelor holds the same record. Bauingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "strength": 1,
    "reason": "A broader condition-assessment exit. Fachkraft für Bauwerksdiagnostik sits on this record. The record assesses the condition, safety, and durability of existing civil structures. The bachelor holds it for bridge inspection."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. Verkehrsingenieur*in sits on this record. The transport-studies degrees hold it as the profession. Transport routes are part of this master. The bachelor holds the same record for road planning."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "The same technical and site exit the bachelor holds. Bauingenieur*in remains the profession at strength 2. The catalog ranks this technician at 2."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader growth exit. Executive für Geschäftsentwicklung sits on this record. The record finds where a company's offer can grow. Analyst*in für Geschäftsentwicklung sits on the stored Business Analyst*in. Asian-studies degrees hold this record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "strength": 1,
    "reason": "A later strategy post. Unternehmensstratege*in sits on this record. The record turns a long-term direction into goals and measures. Berater*in für Geschäftsstrategien sits on the stored Business Analyst*in. Strategy is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b",
    "strength": 1,
    "reason": "A later finance-leadership post. Finanzdirektor*in, CFO, and Leitung Unternehmensfinanzen sit on this record. No corporate-finance manager is stored. The record leads accounting and financial reporting. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "de-cleanup2026-fondsmanager",
    "strength": 1,
    "reason": "A later investment post. Investmentmanager*in and Portfoliomanager*in sit on this record. The record allocates a fund across securities and other assets. Investment Analyst*in and the private-equity manager are different records. Finanzberater*in advises clients and is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "The controlling profession this master continues. The bachelor holds the same record. The record plans and monitors a company's financial development. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "The human-resources profession this master continues. HR-Direktor*in and Personalreferent*in sit on this record. No HR business partner is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "strength": 1,
    "reason": "A later marketing-leadership post. Direktor*in Marketing and head of marketing sit on this record. The record sets the marketing strategy of a company. Marketingdirektor*in also sits on Marketingmanager*in, which the bachelor holds. The catalog ranks this role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A broader consulting exit. Berater*in für Geschäftsprozesse sits on this record. The record helps an organisation change its structures and processes. Managementberater*in sits on the stored Business Analyst*in. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "The process-engineering profession this master continues. Process Engineering Specialist and Ingenieur*in für Prozessentwicklung sit on this record. The bachelor and the process-engineering degrees hold it as the profession. Chemieingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "de-cleanup2026-biotechnologe",
    "strength": 1,
    "reason": "A broader bioprocess exit. Bioprozessentwickler*in sits on this record. The record uses cells and biological molecules to make industrial products. The biotechnology degrees hold it as the profession. Biochemieingenieur*in is a different record."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader sustainable-process exit. Chemischer Umweltingenieur*in sits on this record. The record designs technical ways to reduce environmental impact. The bachelor holds the same record. The environmental-engineering degrees hold it as the profession."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in Fertigung sits on this record. The record runs manufacturing so that output meets time and quality. Produktionsleiter*in Chemie sits on the excluded chemical-plant manager. Brewing and materials degrees hold this active record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "strength": 1,
    "reason": "A broader hardware exit. Ingenieur*in für IT-Hardware sits on this record. The bachelor holds the same record. No head of hardware development is stored. The microelectronics engineer stays on the microelectronics degrees."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "strength": 1,
    "reason": "The network profession this master continues. Netzwerkarchitekt*in sits on this record. The bachelor holds the same record as the usual exit. The record designs data-network architectures."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "The embedded-systems profession this master continues. No embedded-systems architect is stored. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. The bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "strength": 1,
    "reason": "A broader security-architecture exit. Sicherheitsarchitekt*in IT sits on this record. The bachelor holds the same record for the security engineer. The record designs technical protection for systems and networks. Leiter*in IT-Sicherheit is a different record."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "The language-school profession this master continues. Lehrkraft an einer Sprachschule sits on this record. No DaF or DaZ teacher is stored. The bachelor holds the same record as a usual exit. Erwachsenenbildner*in remains the stored adult-education exit."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Lehrbuchautor*in sits on this record. No textbook developer for German as a foreign language is stored. Teaching materials are part of this master."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later programme-leadership post. Projektleiter*in sits on this record. No head of an education programme is stored. The record leads a project from the idea to delivery. The business bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader integration exit. Integrationsberater*in sits on this record. No integration manager is stored. The record counsels people with migration experience. The migrant-education degrees hold it. German in everyday life and work is part of this master."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "strength": 1,
    "reason": "A broader power-electronics exit. Spezialist*in für Leistungselektronik and Entwicklungsingenieur*in für Leistungselektronik sit on this record. The record designs systems that convert electrical energy. Power electronics is part of this master. Elektroingenieur*in für Energietechnik remains the stored profession."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "strength": 1,
    "reason": "A broader infrastructure exit. Ingenieur*in für Energieinfrastruktur sits on this record. No energy-infrastructure project lead is stored. The bachelor holds the same record for planning supply installations."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "de-cleanup2026-ingenieur-energiespeicher",
    "strength": 1,
    "reason": "A broader storage exit. Ingenieur*in für Energiespeichersysteme sits on this record. The record designs battery, thermal, and hydrogen storage. Energy converters are part of this master."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "de-cleanup2026-ingenieur-energienetze",
    "strength": 1,
    "reason": "A broader grid-planning exit. Ingenieur*in für Stromnetze and Netzingenieur*in Stromversorgung sit on this record. The record plans transmission and distribution grids. Stromnetzingenieur*in and Netzplanungsingenieur*in sit on the stored power engineer."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "strength": 1,
    "reason": "A later plant-operations post. Betriebsleiter*in Energieanlagen sits on this record. The record runs generation, storage, and supply plants. Leiter*in Energieversorgung is excluded and operates a fossil-fuel plant. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/38a7f453-a7f0-45d2-a74d-5b92506e4a21",
    "strength": 1,
    "reason": "A broader hardware exit. Ingenieur*in für IT-Hardware sits on this record. No hardware architect is stored. The bachelor holds the same record. Elektroingenieur*in remains the stored profession."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 1,
    "reason": "A broader microelectronics exit. Mikroelektronikingenieur*in and Chipentwicklungsingenieur*in sit on this record. The microelectronics degrees hold it as the profession. Components and circuits are part of this master."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "strength": 1,
    "reason": "A broader power-electronics exit. Spezialist*in für Leistungselektronik sits on this record. The record designs systems that convert electrical energy. The electronic-energy master holds the same record. Power supply is part of this master."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A broader sensor exit. Ingenieur*in für Sensoren and Techniker*in für elektronische Sensoren sit on this record. The record designs sensors and sensor systems. Measurement is part of this master. The interdisciplinary engineering bachelor holds it."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-wasserstoffingenieur",
    "strength": 1,
    "reason": "Hydrogen technology is a usual specialist exit. Ingenieur*in für Wasserstofftechnologie and Verfahrensingenieur*in Wasserstoff sit on this record. The record develops production, treatment, storage, transport, and use of hydrogen. Verfahrensingenieur*in remains the stored process-engineering exit."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-ingenieur-energiespeicher",
    "strength": 1,
    "reason": "Storage technology is a usual specialist exit. Ingenieur*in für Speichertechnologien and Entwicklungsingenieur*in Energiespeicher sit on this record. The electronic-energy master holds it."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-energieinfrastruktur-ingenieur",
    "strength": 1,
    "reason": "A later plant-construction post. Ingenieur*in für Energieversorgungsanlagen sits on this record. No head of energy-plant construction is stored. The bachelor of this degree holds the same record for plant planning."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-engineering exit. The record develops technical ways to reduce environmental loads. No industrial-decarbonisation specialist is stored. The chemical-engineering master holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "strength": 1,
    "reason": "A later plant-operations post. Betriebsleiter*in Energieanlagen sits on this record, which runs generation and supply plants. No head of energy technology is stored. Leiter*in Energieversorgung is excluded and operates fossil-fuel plants. The electronic-energy master holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "strength": 1,
    "reason": "A broader clinical and public-health nutrition exit. Ernährungswissenschaftler*in im öffentlichen Gesundheitswesen sits on this dietitian record. No nutrition scientist and no public-health nutrition expert are stored as their own titles. The bachelor holds the same record. Produktentwickler*in Lebensmittel remains the stored industry exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "strength": 1,
    "reason": "A later food-safety post. Qualitätskontrolleur*in in der Lebensmittelproduktion sits on this record. No food quality manager is stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record handles regulatory compliance across sectors, including healthcare. No food regulatory manager is stored. The food regulatory adviser is excluded. The agricultural-biology master holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No nutrition researcher and no research-project lead are stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in and Fachkraft für Bildungsadministration sit on this record. The school-pedagogy bachelor holds it. Erwachsenenbildner*in remains the stored adult-education exit."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader counseling exit. Education science holds it as the usual exit. The bachelor of this degree holds the same record. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later personnel-development post. Personalentwickler*in sits on this record, which steers workplace learning. The vocational-pedagogy bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later programme-leadership post. Projektleiter*in and Programmdirektor*in sit on this record. No head of a continuing-education programme is stored. The bachelor of this degree holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No education researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later organizational-development post. Organisationsentwickler*in sits on this record. No education-specific organizational developer is stored. The business degrees hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. The bachelor of this degree holds the same record for education administration. Bildungsberater*in remains the stored counseling exit."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No education researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later organizational-development post. Organisationsentwickler*in sits on this record. No education-specific organizational developer is stored. The adult-education master holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later personnel-development post. Personalentwickler*in sits on this record. The bachelor of this degree holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later programme-leadership post. Projektleiter*in sits on this record. The bachelor of this degree holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. The bachelor holds it. Kurator*in also sits on Kulturmanager*in, which is the separate cultural-management link."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Projektkoordinator*in für Galerien and Koordinator*in für Ausstellungen sit on this record. The bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Kulturwissenschaftler*in remains the stored scholarly title on Anthropolog*in. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A broader cultural-policy exit. Fachkraft Kulturpolitik sits on this record. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. Fachkraft für Denkmalpflege sits on this record, which documents and preserves historic buildings. The folklore bachelor holds it. Material culture is part of this master."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record develops tours and workshops. No cultural mediator is stored. Kunstvermittler*in in the catalog is the art restorer. The bachelor holds this museum educator."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-leiter-facility-management",
    "strength": 1,
    "reason": "A later leadership post. Head of Facility Management sits on this record, which leads building operations, maintenance, space, and services. Facility Manager*in remains the stored profession and is the earlier post. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "http://data.europa.eu/esco/occupation/0f5b4653-50b2-413a-826d-39d447480c21",
    "strength": 1,
    "reason": "A broader property-management exit. The record looks after properties and portfolios. No corporate-real-estate manager and no property-portfolio manager are stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in and Projektmanager*in sit on this record, which leads a project from the idea to completion. No head of vehicle development is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "strength": 2,
    "reason": "A usual driver-assistance exit. Ingenieur*in für ADAS-Tests und -Validierung and Ingenieur*in für hochautomatisiertes Fahren sit on this record. The record develops and validates automated driving."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-batterieingenieur",
    "strength": 2,
    "reason": "A usual battery-system exit. Batteriesystemingenieur*in and Entwicklungsingenieur*in Batteriesysteme sit on this record. The record develops cells, modules, systems, and battery management for electric vehicles. Batteriesimulationsingenieur*in also carries the system title and stays off."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 2,
    "reason": "A usual simulation exit. Simulationsberechnungsingenieur*in sits on this record, which tests strength, stability, and durability in virtual models. No NVH, CFD, or crash specialist is stored. Digital-Twin-Ingenieur*in models industrial systems and stays off."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No head of precision-device research is stored. The vehicle master holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 1,
    "reason": "A broader microsystems exit. The record develops microchips, sensors, and miniaturized circuits. No microsystems engineer is stored. Mikrosystemtechnik-Techniker*in sits on the general electrical engineer, whose work is power systems, and stays off."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 2,
    "reason": "A usual medical-device exit. Ingenieur*in für Medizintechnik sits on this record. The bachelor of this degree holds the same record. Clinical Engineer is hospital engineering and stays off."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "strength": 2,
    "reason": "A usual optical-systems exit. Ingenieur*in für optische Technologie and Lasertechniker*in sit on this record. The bachelor of this degree holds the same record for optomechanics. Laserstrahlschweißer*in is excluded and is a welding trade."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A broader metrology exit. Metrologe*in sits on this record, which calibrates measuring instruments. The bachelor of this degree holds the same record for measurement engineering. The same title also sits on Klimatologe*in, which is a different record."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in Fertigung and Fertigungsleiter*in sit on this record, which runs a manufacturing plant. The live-event production manager is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 2,
    "reason": "A usual industrialization exit. Produktionssystemingenieur*in and Prozessoptimierungsingenieur*in sit on this record, which designs and improves manufacturing systems. No head of manufacturing planning is stored. Fertigungsplaner*in sits on the bachelor's Produktionsplaner*in."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "strength": 2,
    "reason": "A usual digital-factory exit. Smart-Factory-Spezialist*in and Spezialist*in für vernetzte Produktion sit on this record. The record connects machines, sensors, and production data."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-leadership post. Leiter*in Qualitätsmanagement and Qualitätsmanagementbeauftragte*r sit on this record. The bachelor holds Qualitätsingenieur*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "strength": 1,
    "reason": "A later improvement post. Manager*in für operative Exzellenz and Manager*in für Fertigungsexzellenz sit on this record. The bachelor holds the same record for lean and continuous improvement. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A broader consulting exit. Berater*in für Geschäftsprozesse sits on this record, which analyzes processes and operating models. No operations consultant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. The record oversees procurement through to distribution. The bachelor holds Logistikplaner*in for material-flow planning. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No head of an industrialization project is stored. Industrial Engineer is the separate systems link. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No Romance-studies researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 1,
    "reason": "A later teaching exit. The record teaches at a Gymnasium and prepares students for the Abitur. The suggestion names a teaching master alongside this subject master. No separate French teaching degree is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "strength": 1,
    "reason": "A later foreign-service post. Mitarbeiter*in im Auswärtigen Dienst and Diplomat*in sit on this record, which represents a country abroad. No cultural-diplomacy officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural organizations. No head of a language or cultural institute is stored. The bachelor holds the same record for cultural exchange. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader press exit. Korrespondent*in sits on this record, which researches and writes news. No foreign correspondent is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "A usual publishing exit. The record edits texts for a readership. No publishing-programme lead is stored. The bachelor holds the same record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader market-development exit. The record finds where a company's offer can grow. No francophone-market developer is stored."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. Leiter*in betriebliches Gesundheitsmanagement sits on this record, which is responsible for health promotion. No separate prevention lead is stored. The bachelor holds the same record for the officer post. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No health-education researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A later health-policy post. The record develops strategies for health services. No health-department officer is stored. The bachelor holds the same record for public-health-service work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No education officer in a health organization is stored. The bachelor holds the same record for health courses."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 1,
    "reason": "A broader evaluation exit. Evaluator*in sits on this record, which designs and follows program evaluation. The separate evaluations manager leads that work. No health-program evaluator is stored."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No head of medical-device development is stored. The product-development manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader device-engineering exit. Ingenieur*in für biomedizinische Systeme sits on this record. No medical-systems engineer is stored. The bachelor holds the same record as its usual engineering exit."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. Leiter*in für regulatorische Angelegenheiten sits on this record. No head of regulatory affairs is stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5",
    "strength": 1,
    "reason": "A later digital-health post. The record runs clinical information systems and bridges clinical work and technology. No specialist for digital health applications is stored. The bachelor holds the same record for health IT. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "de-cleanup2026-gesundheitsoekonom",
    "strength": 1,
    "reason": "A broader assessment exit. The record compares the costs and results of health services. No health-technology-assessment analyst is stored. The health-sciences master holds the same record as an analytical exit."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No biomedical-engineering researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No medical-device product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa",
    "strength": 1,
    "reason": "A later hospital-leadership post. Leitung Krankenhausoperationen and Geschäftsführung Gesundheitswesen sit on this record. No hospital manager is stored as its own title. The bachelor holds the same record for clinic administration. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans and monitors financial performance. No health-care controller is stored. The same title also sits on Finanzmanager*in, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9",
    "strength": 2,
    "reason": "A usual scientific exit. Wissenschaftler*in in der Epidemiologie sits on this record, which studies how diseases spread. No public-health scientist is stored. Epidemiology is part of this master."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "de-cleanup2026-gesundheitsoekonom",
    "strength": 2,
    "reason": "A usual analytical exit. The record compares the costs and results of health services. No health-economics analyst is stored. The health-technology master holds the same record for technology assessment."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 2,
    "reason": "A usual policy exit. The record develops strategies for health services. The bachelor holds the same record for public-health-service work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A broader consulting exit. Berater*in für Geschäftsprozesse sits on this record, which analyzes how an organization works. No health-strategy or digitalization consultant is stored. Gesundheitsberater*in remains the stored counseling exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No health-services researcher is stored. Health-services research is part of this master. Epidemiolog*in remains the population-science exit."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-leadership post. Leiter*in Qualitätsmanagement sits on this record. No clinic quality lead is stored. The bachelor holds the same record for the quality officer. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record turns political developments into positions for an organization. No ministry or association officer is stored. Gesundheitspolitik-Expert*in remains the health-policy exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f",
    "strength": 1,
    "reason": "A broader clinical and public-health nutrition exit. Ernährungswissenschaftler*in im öffentlichen Gesundheitswesen and Diätologe*in sit on this record. No nutrition scientist is stored. The bachelor holds the same record for counseling. Produktentwickler*in Lebensmittel remains the stored industry exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No nutrition researcher is stored. The nutrition-science master holds the same record."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later food-quality post. Leiter*in Qualitätsmanagement Lebensmittel sits on this record, which runs quality systems in food production. The bachelor holds the food-safety inspector. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. Regulatorische*r Manager*in sits on this record. No food regulatory manager is stored. The food regulatory adviser is excluded. The nutrition-science master holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organization's environmental and social strategy. No food sustainability manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No nutrition product manager is stored. Produktentwickler*in Lebensmittel remains the stored development exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record turns political developments into positions for an organization. No consumer-policy officer and no ministry officer are stored. The bachelor holds Verbraucherberater*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No household or consumption researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d",
    "strength": 1,
    "reason": "A broader consumer-advice exit. The record advises people on consumer rights. No head of a consumer center is stored. The bachelor holds the same record as its usual advice exit."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "strength": 1,
    "reason": "A later household-services post. Leitung Hauswirtschaft sits on this record, which runs domestic services in institutions. The bachelor holds the same record as its usual management exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 2,
    "reason": "A usual market-research exit. Marktforscher*in sits on this record, which studies customers, competitors, and market trends. No consumption researcher is stored. Consumption is part of this master."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organization's environmental and social strategy. No household sustainability adviser is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No household-product manager is stored. Produktentwickler*in Lebensmittel remains the stored development exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. The record advises people in personal and social situations. No neighborhood or family-service consultant is stored. The bachelor holds the same record for family education."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in der Produktion sits on this record. No head of wood-materials production is stored. The bachelor holds the same record for sawmill management. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436",
    "strength": 1,
    "reason": "A broader materials-engineering exit. Ingenieur*in für Holzprodukte and Berater*in für Holztechnik sit on this record. No composites researcher is stored. The bachelor holds the same record as its usual engineering exit."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process-engineering exit. Prozessingenieur*in sits on this record. No pulp or paper process engineer is stored. The titled Papieringenieur*in operates pulp-molding machines. The bachelor holds the same record."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No head of wood-materials development is stored. The product-development manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No wood researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-leadership post. Leiter*in Qualitätsmanagement sits on this record. No wood-industry quality lead is stored. The bachelor holds Qualitätsingenieur*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-assessment exit. The record reviews environmental risks and environmental data for organizations. No life-cycle analyst for wood products is stored."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A later purchasing post. Einkaufsleiter*in sits on this record. No head of timber procurement is stored. The bachelor holds the same record for the buyer. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "strength": 1,
    "reason": "A later strategy post. Strategieberater*in sits on this record, which turns long-term direction into goals. No timber-industry strategist is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/64e38ce7-3901-4261-bfee-77c7a77397f2",
    "strength": 1,
    "reason": "A later policy post. The record turns political developments into positions for an organization. No timber-policy officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No timber-market researcher is stored."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organization's environmental and social strategy. No certification manager is stored. The bachelor holds the same record for sustainability work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. The record oversees the flow from raw materials to production. No timber supply-chain manager is stored. The bachelor holds Transportdisponent*in for dispatch. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader market-development exit. The record finds where a company's offer can grow. No timber or bioeconomy business developer is stored."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 2,
    "reason": "A usual documentation exit. Dokumentationsfachkraft sits on this record, which indexes sources and shapes their metadata. No subject-information specialist and no taxonomy manager are stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "de-cleanup2026-informationsmanager",
    "strength": 1,
    "reason": "A later information-management post. Wissens- und Informationsmanager*in sits on this record, which organizes how an organization captures and structures information. The ICT knowledge manager is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader records exit. Digitalarchivist*in sits on this record, which keeps the records of organizations. No records manager and no data curator are stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No interior-architecture project lead is stored. The building-project manager is excluded. Innenarchitekt*in remains the stored profession. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "de-cleanup2026-lichtplaner",
    "strength": 1,
    "reason": "A broader lighting exit. Lichtdesigner*in sits on this record, which designs light for interiors. Light is part of this master. The bachelor holds the same record. Innenarchitekt*in remains the stored profession."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "de-cleanup2026-moebeldesigner",
    "strength": 1,
    "reason": "A broader furniture-design exit. Möbelgestalter*in sits on this record. Furniture is part of this master. The bachelor holds the same record. Innenarchitekt*in remains the stored profession."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "strength": 1,
    "reason": "A later site-supervision post. The record supervises a building project through to completion. No interior-fit-out supervisor is stored. Innenausbauer*in is the trade. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "strength": 1,
    "reason": "A later strategy post. The record turns long-term direction into goals. Berater*in für Geschäftsstrategien sits on the stored Business Analyst*in, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader market-development exit. The record finds where a company's offer can grow. Analyst*in für Geschäftsentwicklung sits on the stored Business Analyst*in, a different record."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "strength": 1,
    "reason": "A broader transactions exit. Fachkraft für Fusionen und Übernahmen sits on this record, which works on company purchases and mergers. The same title also sits on Finanzanalyst*in, a different record."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans and monitors financial performance. No finance manager of this kind is stored. The bachelor holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. The record oversees the flow from materials to production. The bachelor holds the same record for supply-chain coordination. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/0ddbf393-38f1-4c22-b14c-fe775008f321",
    "strength": 1,
    "reason": "A later marketing-leadership post. The record leads a company's marketing. Marketing Manager*in sits on it. The bachelor holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 1,
    "reason": "A later international-sales post. International Sales Manager*in and Vertriebsleiter*in sit on this record. The bachelor holds the same record for sales leadership. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. The sales-leadership record remains the separate sales link. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later program-leadership post. The record leads a project from idea to completion. The bachelor holds the same record for project management. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. HRM-Manager*in sits on this record. No international HR manager is stored. The bachelor holds the same record for the personnel officer. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. The record translates written documents. The bachelor holds the same record as its usual translation exit. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 2,
    "reason": "A usual interpreting exit. Konferenzdolmetscher*in sits on this record, which interprets spoken language. No conference interpreter is stored as its own title."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 2,
    "reason": "A usual publishing exit. The record edits texts for a readership. The bachelor holds the same record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader press exit. Korrespondent*in sits on this record, which researches and writes news. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No Italian-studies researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural organizations. No cultural-institute officer is stored. The bachelor holds the same record. Diplomatic service is the separate foreign-service link. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353",
    "strength": 1,
    "reason": "A later foreign-service post. Mitarbeiter*in im Auswärtigen Dienst, Diplomat*in, and UN-Diplomat*in sit on this record. No international-organization officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "The GIS profession this master continues. Earth Observation expert and Berater*in für Geoinformationssysteme sit on this record. The bachelor holds it as the usual analysis exit."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 2,
    "reason": "A usual spatial-data exit from this master. Geodatenanalyst*in and Geospatial Software Developer sit on this record. No spatial data scientist is stored. The generic Data Scientist stays with statistics and informatics. The surveying master holds this record as the usual exit."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "The remote-sensing work this master continues. The bachelor holds the same record. Earth Observation expert sits on the GIS record and is the separate expert link."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "The cadastral work this master continues. Katastervermessungsingenieur*in sits on this record. The bachelor holds the same record. Surveying holds it as well."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No geodata-infrastructure lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kartografie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No cartography researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0d423a2e-6fb7-4704-8544-bd6c522b3c62",
    "strength": 1,
    "reason": "A specialist child-protection exit. Sozialarbeiter*in im Kinderschutz sits on this record, which assesses risk to children with other professionals. No experienced-practitioner title is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader training exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No Kita coach is stored. The adult-education master holds this record as the usual exit."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 1,
    "reason": "A broader evaluation exit. Evaluator*in sits on this record, which designs and follows program evaluation. No elementary-education quality developer is stored. The health-pedagogy master holds this record."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Bildungsforscher*in is the scholarly title of school pedagogy. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.kirchenmusik.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A broader concert and festival exit. The record plans concerts and festivals. Kulturmanager*in is already stored on this master for parish programme work. The catalog ranks this record at seniority 4."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-netzwerkingenieur",
    "strength": 1,
    "reason": "The network profession this master continues. Netzwerkarchitekt*in sits on this record. No telecommunications system architect is stored. The bachelor holds the same record as a usual exit. The telecommunications-and-network engineer is a different record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "The embedded-systems profession this master continues. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. The bachelor holds it as a usual exit. The computer-and-communications master holds it the same way."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "The software work this master continues. Softwareingenieur*in sits on this record. The bachelor holds the same record. Informatics holds it as the profession."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "strength": 1,
    "reason": "A broader security-architecture exit. Sicherheitsarchitekt*in IT sits on this record. The bachelor holds the same record for the network-security specialist. Leiter*in IT-Sicherheit is a different record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "The validation work this master continues. The bachelor holds the same record. The record checks systems against requirements and standards."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "The test work this master continues. The bachelor holds the same record. The record plans quality tests during design."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "The technical-sales work this master continues. Vertriebsingenieur*in sits on this record. The bachelor holds the same record. ICT-Presales-Ingenieur*in is excluded."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/24161923-e3e6-4096-b377-f1ee8a7ea31b",
    "strength": 1,
    "reason": "A broader satellite-communication exit. Ingenieur*in für Satellitenkommunikation sits on this record, which plans and develops satellite systems. Raumfahrtingenieur*in is the spacecraft record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "strength": 1,
    "reason": "A broader chip-design exit. The record designs integrated circuits. No FPGA developer and no ASIC developer are stored. The microelectronics engineer stays on the microelectronics degrees."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "strength": 1,
    "reason": "A broader machine-learning exit. The record builds systems that learn from data. No network-optimization engineer is stored. Ingenieur*in für künstliche Intelligenz is a different record."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record. No network-rollout lead is stored. Mobilfunktechniker*in installs radio sites and is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kommunikations-und-informationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Development engineering stays on the stored telecommunications engineer. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "The corporate-communications post this master continues. Manager*in für Unternehmenskommunikation and Manager*in für Öffentlichkeitsarbeit sit on this record. The bachelor holds the same record for public-relations work. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later advocacy post. The record represents an organisation toward public bodies. The public-affairs consultant is excluded. East and southeast European studies holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "The audience-research work this master continues. Öffentliche*r Meinungsforscher*in and Leitung Marktforschung sit on this record. No insight manager is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "The editorial work this master continues. The bachelor holds this record as the usual editorial exit. The record plans and edits content for different media. Journalist*in stays the stored journalism exit."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No media-research post is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "de-cleanup2026-statiker",
    "strength": 1,
    "reason": "The structural-design work this master continues. Tragwerksplaner*in sits on this record. No separate title for complex structures is stored. The bachelor holds it as the usual structural-design exit."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record, which leads a project from the idea to delivery. Bauprojektmanager*in is excluded. The business bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "strength": 1,
    "reason": "A broader diagnostics exit. Fachkraft für Bauwerksdiagnostik and Brückenprüfer*in sit on this record, which assesses the condition and safety of existing structures. Civil engineering holds it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsberechnungsingenieur*in and Berechnungsingenieur*in für Stützen und Strukturen sit on this record, which tests strength and stability in virtual models. No finite-element title is stored. The vehicle-engineering master holds it as the usual simulation exit."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No structural-engineering researcher is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "The same design-support and site exit the bachelor holds. Bauingenieur*in remains the profession. Statiker*in stays the structural-design exit."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "strength": 2,
    "reason": "A usual plastics-engineering exit. Forschungsingenieur*in für Polymere and Entwicklungsingenieur*in für Kunststoffe sit on this record. The bachelor holds the same record as the usual plastics-engineering exit. Werkstoffingenieur*in remains the stored materials exit."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in Fertigung and Fertigungsleiter*in sit on this record, which runs a manufacturing plant. Manufacturing holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "The recycling work this master continues. Ingenieur*in für Recyclingtechnik sits on this record. No plastics-circular-economy expert is stored. Kreislaufwirtschaftsmanager*in is the strategy record and stays off. The bachelor holds the same record."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4cf7be91-fed9-47a7-9ca9-e74c7eb6becb",
    "strength": 1,
    "reason": "A broader additive-manufacturing exit. The record designs and programs additive processes. No polymer additive-process developer is stored. Foundry engineering holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "strength": 1,
    "reason": "A broader food-research exit. Lebensmittelforscher*in and Wissenschaftler*in für Lebensmitteltechnologie sit on this record. No head of food research and development is stored. Brewing holds this record. The second food-chemistry examination holds it."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "The food-quality work this master continues. Leiter*in Qualitätsmanagement Lebensmittel sits on this record. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-food-tech-entwickler",
    "strength": 1,
    "reason": "A broader food-innovation exit. Spezialist*in für FoodTech-Innovationen sits on this record, which builds technology for making and processing food. No alternative-protein developer is stored."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. Regulatorische*r Manager*in sits on this record. The food-law adviser is excluded. The second food-chemistry examination holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in der Produktion and Fertigungsleiter*in sit on this record, which runs a manufacturing plant. No food-plant director is stored. Manufacturing holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4b709f9e-6112-4d58-81b0-2d6e6a69d61b",
    "strength": 1,
    "reason": "A broader packaging exit. The record develops packaging for food and drink. Lebensmitteltechnolog*in also sits on this record. The profession stays the stored food technologist."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/608edf30-fe37-4ae5-bdd1-2d3a8fd347bd",
    "strength": 1,
    "reason": "The flight-test and CFD work this master continues. CFD-Ingenieur*in sits on this record. The bachelor holds it for flight test. Aerodynamik-Ingenieur*in describes an aerospace drafter and stays off."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A broader structural-calculation exit. Simulationsberechnungsingenieur*in sits on this record, which tests strength and stability in virtual models. Luftfahrtspannungsanalytiker*in sits on an excluded materials-stress record. No finite-element title is stored. Vehicle engineering holds this record as the usual simulation exit."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "strength": 1,
    "reason": "A broader mission-systems exit. Missionssystemingenieur*in sits on this record, which integrates a spacecraft and its mission. No system architect and no orbit mechanic are stored. Spacecraft design is the bachelor's Raumfahrtingenieur*in link."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-avionikingenieur",
    "strength": 1,
    "reason": "The flight-control work this master continues. Ingenieur*in für Flugsteuerungssysteme sits on this record. No guidance-and-navigation title is stored. The bachelor holds the same record for avionics."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektleiter*in sits on this record, which leads a project from the idea to delivery. No aerospace development lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-triebwerksingenieur",
    "strength": 1,
    "reason": "The propulsion work this master continues. Raketentriebwerksingenieur*in sits on this record. The bachelor holds it for aircraft engines. Antriebsingenieur*in develops vehicle powertrains and stays off."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader certification exit. Qualifizierungs- und Validierungsingenieur*in sits on this record, which checks systems against requirements and standards. No EASA certification engineer is stored. Communications engineering holds this record."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-drohneningenieur",
    "strength": 1,
    "reason": "A broader unmanned-aircraft exit. UAV-Ingenieur*in and Ingenieur*in für Luftrobotik sit on this record. Drohnenpilot*in flies the aircraft and stays off."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No aerospace research institute post is stored. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsberechnungsingenieur*in sits on this record. No finite-element title is stored. CFD-Ingenieur*in sits on the aircraft flight-test record and stays off. Vehicle engineering holds this record as the usual simulation exit."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "The project-leadership work this master continues. Projektleiter*in sits on this record. The bachelor holds it for plant-construction projects. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product-management post. The record shapes a company's product offer. No technical product manager is stored. Interdisciplinary engineering holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production-leadership post. Leiter*in Fertigung and Fertigungsleiter*in sit on this record, which runs a manufacturing plant. No plant director is stored. Manufacturing holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "strength": 1,
    "reason": "A later improvement post. Lean Engineer*in and Manager*in für kontinuierliche Verbesserung sit on this record. Manufacturing holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "de-cleanup2026-batterieingenieur",
    "strength": 1,
    "reason": "A broader battery-development exit. Batteriesystemingenieur*in sits on this record, which develops cells, modules, and battery management. Ingenieur*in für Batteriewerkstoffe sits on the stored Werkstoffingenieur*in. Vehicle engineering holds this record as a usual exit."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "de-cleanup2026-elektroingenieur-mikroelektronik",
    "strength": 1,
    "reason": "A broader semiconductor exit. Halbleiterentwicklungsingenieur*in sits on this record. No thin-film specialist is stored. Microelectronics holds this record as the profession. Chip-Entwickler*in designs integrated circuits and stays off."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "A broader recycling exit. Ingenieur*in für Recyclingtechnik sits on this record. Material selection stays on the stored Werkstoffingenieur*in, where Berater*in für Werkstofftechnik sits. Waste management holds this record as the profession."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-robotikingenieur",
    "strength": 1,
    "reason": "The robotics work this master continues. Ingenieur*in für autonome Robotersysteme and Roboterentwicklungsingenieur*in sit on this record. No navigation or gripping specialist is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader medical-device exit. Ingenieur*in für medizinische Geräte and Entwickler*in für biomedizinische Systeme sit on this record. Clinical Engineer applies devices in a hospital and stays off. Precision engineering and health technology hold this record."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-industrie-40-spezialist",
    "strength": 1,
    "reason": "A broader networked-production exit. Smart-Factory-Spezialist*in sits on this record, which connects machines and production processes. No industry-4.0 architect is stored."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader digital-twin exit. Ingenieur*in für digitale Zwillinge and Simulationsingenieur*in für industrielle Systeme sit on this record. Foundry engineering holds it."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Technische*r Vertriebsberater*in and Vertriebsingenieur*in sit on this record. No automation consultant is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/b065b637-5cb5-44d9-8c39-08004b51734e",
    "strength": 1,
    "reason": "A broader acoustics exit. Ingenieur*in für akustische Technologie sits on this record, which designs how rooms and products sound. No broadcast acoustics engineer is stored."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/56bff5e1-3c76-4f45-b50e-e3a59bf1053e",
    "strength": 1,
    "reason": "A later technical-production post. Leitung Schnitt Postproduktion and Postproduktionsmanager*in sit on this record, which runs the postproduction of a film or video. No technical production lead for a broadcaster is stored. The sound-engineering master holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "strength": 1,
    "reason": "A broader image-and-video AI exit. KI-Entwickler*in für Bildverarbeitung and Bildverarbeitungsingenieur*in sit on this record. No media-informatics title is stored."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product-management post. The record shapes a company's product offer. No media-technology product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. Business development executive sits on this record. No media-business developer is stored. Business administration holds this record."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8",
    "strength": 1,
    "reason": "The licensing work this master continues. The bachelor holds the same record. No head of licensing is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader audience-research exit. Marktforscher*in sits on this record. No audience-data analyst is stored. Communications studies holds this record."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/ef909843-97c6-4c48-8038-2e7aefdfcad5",
    "strength": 1,
    "reason": "A later clinical-informatics post. Leitung Gesundheitsinformatik sits on this record. The stored Informatiker*in stays the computing exit, because this record is the management post. The organisation-wide CIO stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader data-science exit. Forschungsdatenwissenschaftler*in sits on this record. No health-data scientist is stored. Statistics and bioinformatics hold this record."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "strength": 1,
    "reason": "A broader medical-image exit. Bildverarbeitungsingenieur*in and KI-Entwickler*in für Bildverarbeitung sit on this record. No radiology AI engineer is stored. The media-technology master holds this record for media production."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product-management post. The record shapes a company's product offer. No digital-health product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. Regulatorische*r Manager*in sits on this record, which keeps products inside the rules of their sector. No medical-device-software regulatory manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/68d973df-bf10-4bf7-9a1b-fbd9f604b9db",
    "strength": 1,
    "reason": "A broader genomics-analysis exit. Bioinformatik-Analytiker*in sits on this record. No genome-data analyst is stored. The bioinformatics master holds this record as its scientific title."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "strength": 1,
    "reason": "The chip-design work this master continues. Entwickler*in für analoge und gemischte Signale sits on this record. No radio-frequency chip designer is stored. The bachelor holds the same record. IC-Design-Ingenieur*in also sits on the stored microelectronics engineer."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "strength": 1,
    "reason": "A broader power-electronics exit. Entwicklungsingenieur*in für Leistungselektronik sits on this record, which designs systems that convert electrical energy. No wide-bandgap specialist is stored. Electrical engineering holds this record."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 1,
    "reason": "A broader photonics exit. Optoelektronikingenieur*in and Lasertechnikingenieur*in sit on this record. No quantum-chip developer is stored. Optoelectronics has no engineer of its own and holds the microelectronics engineer."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "The sensor work this master continues. Entwicklungsingenieur*in für Sensoren and Ingenieur*in für Aktuatoren und Sensoren sit on this record. No head of sensor development and no microrobotics developer are stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "The medical-device work this master continues. Entwickler*in für biomedizinische Systeme sits on this record. No implantable microsystem developer is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsberechnungsingenieur*in sits on this record, which tests how a design behaves. No multiphysics title is stored. Vehicle engineering holds this record as the usual simulation exit."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 1,
    "reason": "A broader photonics exit. Optikingenieur*in and Ingenieur*in für optische Technologien sit on this record. No micro-optics technician and no integrated-optics designer are stored. Microelectronics holds this record."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "The plant-leadership work this master continues. Leiter*in der Produktion sits on this record. The bachelor holds the same record. No dairy works manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.master",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "strength": 1,
    "reason": "A broader food-research exit. Lebensmittelforscher*in sits on this record. No head of dairy research and development is stored. Food technology and brewing hold this record."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "The food-quality work this master continues. Leiter*in Qualitätsmanagement Lebensmittel sits on this record. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.milch-und-molkereiwirtschaft.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "The product-development work this master continues. The bachelor holds the same record. No milk-alternative developer and no infant-food developer are stored."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "strength": 1,
    "reason": "A later strategy post. The record sets and runs an organisation's digital marketing strategy. No digital strategist is stored. Designstrateg*in sits on Kreativdirektor*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb",
    "strength": 1,
    "reason": "A later creative-leadership post. Art Directors and Designdirektor*in sit on this record, which leads the visual identity of a brand. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-user-researcher",
    "strength": 2,
    "reason": "A usual research exit. UX-Researcher*in sits on this record, which studies how people use a product. No head of UX is stored. The bachelor holds UI/UX Designer*in for the design post."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    "strength": 1,
    "reason": "A later product post. The record leads ICT products. No digital product manager is stored. Produktmanager*in is a different record and runs a general product portfolio. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "The content work this master continues. The record plans and creates online content. No media concept developer is stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Manager*in für Unternehmenskommunikation and Manager*in für externe Kommunikation sit on this record. Social Media Manager*in also sits on it. The bachelor holds the dedicated social-media record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "The production work this master continues. Videoproduzent*in sits on this record, which runs a film or video production. No head of digital-media production is stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-digital-games-designer",
    "strength": 1,
    "reason": "A broader games exit. Game Designer*in and Spielekonzeptentwickler*in sit on this record, which designs rules, levels, and play. No lead game designer is stored. Digital Games Entwickler*in is the programming record."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/250d6493-68ab-4d69-ba67-c10293a20f49",
    "strength": 2,
    "reason": "A usual optical-systems exit. Technologe*in für optische Systeme and Optoelektronikingenieur*in sit on this record. Berater*in für optoelektronische Systeme also sits on it, so the consultant suggestion uses this record. Optikingenieur*in also sits on Photonikingenieur*in."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 2,
    "reason": "The profession this master continues. Lasertechnikingenieur*in and Optoelektronikingenieur*in sit on this record. The bachelor holds the same record. No separate laser developer is stored."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "The sensor work this master continues. Entwicklungsingenieur*in für Sensoren sits on this record. No lidar developer is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "de-cleanup2026-patentreferent",
    "strength": 1,
    "reason": "A broader in-house patent exit after further patent training. The record assesses an invention and runs an organisation's patent portfolio. Patentanwalt*in is the protected attorney title and stays off."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader plant-science exit. Boden- und Pflanzenwissenschaftler*in sits on this record. No plant breeder, plant pathologist, or field-trial manager is stored. The bachelor holds the same record for trial work."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record keeps products inside the rules of their sector. No crop-protection or seed regulatory manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organisation's environmental and social strategy. No agricultural consultant is stored apart from the crop-production engineer this master already holds. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 1,
    "reason": "The farm-leadership work this master continues. The record runs a holding that grows crops. No head of crop production on a large farm is stored. The bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "The public-policy work this master continues. The record advises public bodies on agricultural policy. No ministry crop-production officer is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "strength": 1,
    "reason": "The digital-agriculture work this master continues. Berater*in für Präzisionslandwirtschaft sits on this record. The bachelor holds the same record. The general data scientist stays off."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "de-cleanup2026-agrardatenanalyst",
    "strength": 1,
    "reason": "A broader agricultural-data exit. The record analyses farm, crop, market, and sensor data. No agricultural data scientist is stored. The general data scientist stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "de-cleanup2026-forschungsgruppenleitung",
    "strength": 1,
    "reason": "A later research-leadership post. The record leads a research group at a university or institute. No head of crop research is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-projektleiter-solarenergie",
    "strength": 1,
    "reason": "A later project-leadership post. Projektmanager*in erneuerbare Energien sits on this record, which leads solar and renewable projects. The bachelor holds the wind-park developer. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-wasserstoffingenieur",
    "strength": 1,
    "reason": "A broader hydrogen exit. The record develops systems that produce, store, move, and use hydrogen. No power-to-X engineer is stored. The excluded hydrogen-and-fuel-cell engineer stays off."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-ingenieur-energiespeicher",
    "strength": 1,
    "reason": "A broader storage exit. Entwicklungsingenieur*in Energiespeicher sits on this record, which develops systems that store energy and release it."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "http://data.europa.eu/esco/occupation/7f46db3a-754b-4bda-b287-5932fa062ee9",
    "strength": 1,
    "reason": "A broader power-electronics exit. The record develops systems that convert and control electrical energy."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "strength": 1,
    "reason": "A later strategy post. The record advises firms and municipalities on their energy strategy. Building advice stays the bachelor's Gebäudeenergieberater*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record keeps products and services inside the rules of their sector. No energy-policy officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "http://data.europa.eu/esco/occupation/1f305576-f57c-42c7-a139-728c72393cd4",
    "strength": 1,
    "reason": "A broader trading exit after the further qualification the suggestion names. Händler*in für erneuerbare Energien sits on this record, which buys and sells energy."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual specialist-translation exit. Wirtschaftsübersetzer*in and medizinische*r Übersetzer*in sit on this record. No legal or literary translator is stored. The bachelor holds the same record."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit after the further training the suggestion names. Konferenzdolmetscher*in sits on this record, which interprets spoken language."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Korrespondent*in sits on this record, which researches and writes news. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "The cultural-organisation work this master continues. The record organises cultural projects and organisations. No cultural-institute officer is stored. The bachelor holds the same record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektmanager*in and Projektleiter*in sit on this record, which leads a project from idea to delivery. No international project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A broader structural-analysis exit. Simulationsberechnungsingenieur*in sits on this record, which tests strength and stability in a model. No ship FEM specialist is stored. CFD is not this record."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "de-cleanup2026-wasserstoffingenieur",
    "strength": 1,
    "reason": "A broader alternative-fuel exit. The record develops systems that produce, store, move, and use hydrogen. No LNG, methanol, or ship-propulsion engineer is stored. The automotive powertrain engineer stays off. The excluded hydrogen-and-fuel-cell engineer stays off."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektleiter*in sits on this record, which leads a project from idea to delivery. No shipbuilding project lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record keeps products and services inside the rules of their sector. No IMO or classification officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "strength": 1,
    "reason": "A later leadership post. Teamleitung Sozialdienste and the leadership of residential homes sit on this record, which runs a social-service team. No separate head of a youth office is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader municipal-planning exit. Sozialplaner*in sits on this record, which plans local social services and infrastructure."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later programme post. Programmleiter*in einer gemeinnützigen Organisation and Projektmanager*in Entwicklungszusammenarbeit sit on this record. No social-enterprise manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-qualitaetsleitung-sozialwesen",
    "strength": 1,
    "reason": "A later quality post. The record runs quality routines in a social organisation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-verfahrensbeistand",
    "strength": 1,
    "reason": "A court exit after the further qualification the suggestion names. The record represents a child in a family-court case. Kinderschutzfachkraft also carries Kindeswohl and is a different record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775",
    "strength": 1,
    "reason": "The clinical work this master continues after the further training the suggestion names. The bachelor holds this record as a usual exit. Sozialtherapeut*in sits on Ergotherapeut*in and on Sozialberater*in, which are different records."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef",
    "strength": 1,
    "reason": "A later facility post. Mitarbeiter*in im Jugendzentrum and the leadership of a youth club sit on this record, which runs services for children and young people. No separate head of a youth-welfare provider is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader municipal-planning exit. The record plans local social services, housing, care, and participation. No youth-welfare planner is stored. The social-work master holds this record."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0d423a2e-6fb7-4704-8544-bd6c522b3c62",
    "strength": 1,
    "reason": "The child-protection function this master names. Fachkraft für Kindeswohl sits on this record, which assesses risk and protects children from harm. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/9cda1c7c-ba07-4381-b831-1bb346ff865f",
    "strength": 1,
    "reason": "A counselling exit after the further training the suggestion names. Ehe- und Familientherapeut*in sits on this record, which supports couples and families in crisis. No systemic counsellor is stored."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later programme post. Programmleiter*in einer gemeinnützigen Organisation sits on this record, which leads nonprofit programmes. No youth-welfare project lead is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "de-cleanup2026-qualitaetsleitung-sozialwesen",
    "strength": 1,
    "reason": "A later quality post. The record runs quality routines in a social organisation. No youth-welfare quality officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/c18fddf5-cfc4-4f9c-94d6-86608faaa1dd",
    "strength": 1,
    "reason": "A later leadership post. The record leads a social-service team. No head of a social-welfare office is stored. Leitung Altenheime sits on this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "strength": 1,
    "reason": "The neighbourhood leadership this master continues. Teamleitung Gemeinwesenentwicklung sits on this record. The bachelor holds the same record as a usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 1,
    "reason": "A later evaluation post. Evaluator*in and Leiter*in der Wirkungsanalyse sit on this record, which checks whether programmes do what they set out to do. The social-science bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "The integration work this master continues. Integrationsberater*in sits on this record. No municipal integration commissioner is stored. The bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/73b10c97-b003-45dc-a36d-c1d585c04be1",
    "strength": 1,
    "reason": "A later founding post. Gründer*in eines sozialen Unternehmens sits on this record, which builds a venture for a social problem. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader benefits exit. Sozialrechtsberater*in and Leistungsberater*in sit on this record, which advises people on social benefits and social-law claims."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A later organisation post. Organisationsentwickler*in and Change-Management-Berater*in sit on this record, which guides a change in strategy or structure. The same developer title also sits on Business Analyst*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual specialist-translation exit. Wirtschaftsübersetzer*in and redaktionelle*r Übersetzer*in sit on this record. No legal or technical translator is stored. The excluded legal linguist stays off. The bachelor holds this record."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "An interpreting exit after the further training the suggestion names. Konferenzdolmetscher*in and vereidigte*r Dolmetscher*in sit on this record. Anwaltsdolmetscher*in also sits on it. No separate court interpreter is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. The record edits texts for content, structure, and language. Literary translation sits on Übersetzer*in, which this master already has as the specialist translator."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural post. The record organises cultural projects and organisations. No cultural-exchange officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektleiter*in sits on this record, which leads a project from idea to delivery. No international project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Korrespondent*in sits on this record, which researches and writes news. The foreign correspondent is excluded. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "de-cleanup2026-sportanalyst",
    "strength": 2,
    "reason": "A usual performance-analysis exit. Leistungsanalyst*in im Sport and Sportdatenanalyst*in sit on this record. No head of performance is stored. The bachelor holds this record for diagnostics work."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "The workplace-health leadership this master continues. Leiter*in betriebliches Gesundheitsmanagement sits on this record. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "strength": 1,
    "reason": "A later development post. Fachkraft für Sportentwicklung sits on this record, which organises sport programmes. No regional sport planner is stored. The sport-pedagogy degrees hold this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "http://data.europa.eu/esco/occupation/e8fca903-6590-48a8-8902-094bb41ee90c",
    "strength": 1,
    "reason": "A broader vehicle-automation exit. Ingenieur*in für autonomes Fahren and Ingenieur*in für ADAS-Tests und -Validierung sit on this record. No separate driver-assistance developer is stored."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "strength": 1,
    "reason": "A broader aerospace-systems exit. The record integrates spacecraft and missions. No guidance, navigation and control engineer is stored."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "strength": 1,
    "reason": "A broader machine-learning exit. The record builds systems that learn patterns from data. No machine-learning engineer limited to control systems is stored."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-robotikingenieur",
    "strength": 1,
    "reason": "The robotics development this master continues. Roboterentwicklungsingenieur*in sits on this record. The bachelor holds it. The mechatronics specialist is excluded."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "The simulation work this master continues. The record builds a digital copy of a machine, line, or plant. The bachelor holds this record for simulation."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader medical-device exit. Entwickler*in für medizinische Geräte sits on this record. The clinical engineer who works inside a hospital stays off."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektleiter*in sits on this record, which leads a project from idea to delivery. No research-and-development project lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 1,
    "reason": "A later farm-leadership post. The bachelor holds this record as the usual farm-management exit. No head of livestock production in a large agribusiness is stored. Leitung Tierhaltungseinrichtung runs a zoo and stays off."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "de-cleanup2026-tierzuchttechniker",
    "strength": 1,
    "reason": "The breeding work this master continues. No breeding director is stored. The record supports breeding programmes for farm animals. The bachelor holds the same record."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/e97ce81a-cf24-4012-b39e-f87bedc5b450",
    "strength": 2,
    "reason": "The nutrition exit of this master. The record analyses the nutritional value of animal feed, and the description names the animal-nutrition scientist. The bachelor holds it as the feeding adviser. No separate nutrition scientist is stored."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d",
    "strength": 1,
    "reason": "A broader inspection exit. Tierschutzkontrolleur*in sits on this record, which investigates welfare cases. No animal-welfare auditor is stored. The in-house officer is the separate Tierschutzbeauftragte*r on the bachelor."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 1,
    "reason": "A broader policy exit. The record advises organisations and public bodies on agricultural policy. Berater*in für Agrarpolitik sits on this record. No livestock-policy officer is stored."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. The record does university research. No doctoral candidate is stored. The excluded teaching-assistant record stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/425ed170-bf90-42c9-b5bd-148282ed96ff",
    "strength": 1,
    "reason": "A later destination-leadership post. The bachelor holds this record. Manager*in der Destinationsmanagementorganisation sits on it. Leitung Tourismuspolitik is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "strength": 1,
    "reason": "A later leadership post in a tourism organisation. Leiter*in der Reiseveranstalter and Reise- und Tourismusmanager*in sit on this record. Destination leadership stays the separate Destination Manager*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-hotelbetriebsleiter",
    "strength": 1,
    "reason": "A later hotel post. Hoteldirektor*in and Hotelmanager*in sit on this record. The general Business Manager*in is excluded. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/002da35b-7808-43f3-83bf-63596b8b351f",
    "strength": 1,
    "reason": "The revenue work this master continues. No separate head of revenue management is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-reiseproduktmanager",
    "strength": 2,
    "reason": "The product work of a tour operator. No separate head of travel product management is stored. Produktmanager*in Reisen sits on this record. The bachelor holds it as the usual product exit."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-tourismusentwickler",
    "strength": 2,
    "reason": "A usual planning exit. Fachkraft für touristische Regionalentwicklung sits on this record. The general Referent*in für Regionalentwicklung is regional policy outside tourism and stays off. The bachelor holds this record."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-tourismus",
    "strength": 1,
    "reason": "A broader sustainability exit. The record steers the environmental and social effects of tourism. The general sustainability manager and the food, construction, and property records stay off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No tourism researcher is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-maschinenbauingenieur",
    "strength": 1,
    "reason": "A broader development exit. The record develops machines and mechanical systems. No materials-handling development engineer is stored. Forschungsingenieur*in is excluded. The bachelor holds this record for design."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "The system-planning work this master continues. No intralogistics architect is stored. Materialflussplaner*in sits on this record. The bachelor holds it as the usual planning exit."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "The closest large-installation exit. No project lead for large materials-handling plants is stored. The record commissions machines and technical systems. The bachelor holds it as the usual commissioning exit."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record, which models machines and production lines. No material-flow simulation engineer is stored."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. Forschungsingenieur*in is excluded. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/51cd3a7a-eae6-4dc6-9f24-179d7ec6d230",
    "strength": 1,
    "reason": "A broader consulting exit. Logistikberater*in sits on this record, which analyses the flow of goods from production to delivery. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 2,
    "reason": "The recycling-process work this master continues. Verfahrensingenieur*in Recycling sits on this record. Entwicklungsingenieur*in is excluded. The bachelor holds this record as the usual recycling exit."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-umweltmanager",
    "strength": 1,
    "reason": "A later environmental-leadership post. Leiter*in Umweltmanagement sits on this record, which steers emissions, waste, and resource use in an organisation. The compliance officer is the separate Umweltbeauftragte*r. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "The closest plant-delivery exit. No project lead for environmental installations is stored. The record commissions machines and technical systems. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-kreislaufwirtschaftsmanager",
    "strength": 1,
    "reason": "A broader circular-economy exit. The record keeps materials in use. Projektmanager*in Kreislaufwirtschaft sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader expert exit. Umweltgutachter*in sits on this record, which assesses environmental risk and advises on permits. Umweltberater*in also sits on the stored environmental engineer. The environmental-protection bachelor holds this record."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. Forschungsingenieur*in is excluded. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "strength": 1,
    "reason": "A broader policy exit. Umweltpolitikreferent*in sits on this record, which works on environmental, climate, and resource policy. Fachkraft für Umweltpolitik is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later plant-leadership post. No works manager is stored. The record runs manufacturing. The bachelor holds it. The stage production manager is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "The closest plant-delivery exit. No project lead for process-plant construction is stored. The bachelor holds this record as the usual commissioning exit."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "de-cleanup2026-digital-twin-ingenieur",
    "strength": 1,
    "reason": "A broader simulation exit. Simulationsingenieur*in für industrielle Systeme sits on this record, which models machines and production lines. No process-simulation engineer is stored."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 1,
    "reason": "The plant-safety work this master continues. Experte*in für Sicherheitsfälle sits on this record. No separate process-safety specialist is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. Forschungsingenieur*in is excluded. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "strength": 1,
    "reason": "A later mobility-concept post. Mobilitätskonzeptmanager*in sits on this record. The adviser is the separate Mobilitätsberater*in on the bachelor. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-planning exit. The record plans urban development. No mobility-only urban planner is stored. The spatial-planning master holds this record."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No transport researcher is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e",
    "strength": 1,
    "reason": "A broader engineering exit. Berater*in für Verkehrstechnik and Transportprojektingenieur*in sit on this record. The transport-engineering degrees hold it as the usual exit. No separate senior transport consultant is stored."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/f643bff3-74ef-48d1-b033-820e2d8659e9",
    "strength": 1,
    "reason": "A later operations post. The record runs the railway operation of a company. Stellwerksleiter*in sits on it. No director of a general transport company is stored. Leiter*in Bahnbetrieb is excluded."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-mobilitaetsmanager",
    "strength": 1,
    "reason": "The mobility strategy this master continues. The record builds sustainable transport concepts. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No transport researcher is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "strength": 1,
    "reason": "The transport-data work this master continues. Verkehrsanalyst*in sits on this record. The bachelor holds it."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later finance post. No head of controlling in a transport company is stored. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "de-cleanup2026-oekonom",
    "strength": 1,
    "reason": "A broader economics exit. No transport economist is stored. Volkswirt*in and Wirtschaftsanalyst*in sit on this record. The economics master holds it as the professional title."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A later strategy post. Berater*in für Geschäftsstrategien and Organisationsentwickler*in sit on this record. No head of strategy in a transport company is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "strength": 2,
    "reason": "A usual advisory exit. Verkehrsberater*in sits on this record, which helps organisations choose transport solutions. The mobility manager is a different record."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-projektmanager-immobilien",
    "strength": 1,
    "reason": "The closest large-project exit. No project lead for building services is stored. The record coordinates specialist planners on a building project. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-energieberater-unternehmen-kommunen",
    "strength": 1,
    "reason": "The closest municipal-energy exit. No planner for districts or heat networks is stored. The record advises companies and municipalities on their energy use. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-bauphysiker",
    "strength": 1,
    "reason": "The closest building-performance exit. No building-simulation engineer and no building-services surveyor are stored. Sachverständige*r für Bauphysik sits on this record, which studies heat, moisture, and sound in buildings."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "strength": 1,
    "reason": "A broader building-sustainability exit. Nachhaltigkeitsberater*in Bau sits on this record, which steers the environmental effect of buildings over their life. No DGNB consultant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-leiter-facility-management",
    "strength": 1,
    "reason": "A later operations post. The record leads building operation and building services. The bachelor holds Facility Manager*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No research engineer for heating or refrigeration is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 2,
    "reason": "A usual museum exit. Museums-Kurator*in sits on this record, which arranges objects in a museum. The bachelor holds it. The scholarly title remains the stored anthropologist."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "strength": 1,
    "reason": "A later museum post. Museumsleitung sits on this record, which leads a museum and its collection. No deputy museum director is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 2,
    "reason": "A usual public-culture exit. The record develops cultural programmes for a city or region. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record develops cultural projects and organisations. No separate cultural-project lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record edits material for a public audience. The bachelor holds Journalist*in, which is reporting."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editing exit. The record revises manuscripts for a reader. Redakteur*in is the separate editorial record."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader research exit. Marktforscher*in and Öffentliche*r Meinungsforscher*in sit on this record. Cultural research sits on the stored anthropologist. The market-research apprenticeship stays off."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record, which keeps historical and cultural sources. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes sources in a documentation centre. Everyday culture is part of this master. The bachelor holds it."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "The closest heritage exit. No homeland-care officer is stored. The record documents and preserves historic structures. The bachelor holds it."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "de-cleanup2026-bauwerkspruefer",
    "strength": 1,
    "reason": "The closest technical-assessment exit. No hydraulic-engineering surveyor is stored. The record inspects the safety of engineering structures. The bachelor holds it."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "The closest authority exit. No water-policy officer is stored. The record plans the use and protection of water resources. The bachelor holds it."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "A broader water-cycle exit. Wasserressourcenforscher*in sits on this record. Hydrolog*in also sits on the environmental geologist, which is mining geology and stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No hydraulic research engineer is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.wasserbau.master",
    "toId": "http://data.europa.eu/esco/occupation/0f5cc4eb-925d-4b99-be6d-b0964a253a9a",
    "strength": 1,
    "reason": "The bachelor already holds this record because Bauleiter*in für Hydraulik sits on it. Wasserbauingenieur*in remains the stored engineering exit."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "The water-cycle work this master continues. The record analyses flow and groundwater data. Wasserressourcenforscher*in sits on it. The bachelor holds it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "strength": 1,
    "reason": "The closest infrastructure exit. No project lead for water infrastructure is stored. The record plans hydraulic structures and supply systems. The bachelor holds it for flood protection. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/28742973-c452-4996-b070-440e437306dc",
    "strength": 1,
    "reason": "The closest assessment exit. No water-management surveyor is stored. Wasserqualitätsinspektor*in sits on this record, which checks water against quality standards. The bachelor holds it as the usual laboratory exit."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805",
    "strength": 1,
    "reason": "A later estate post. Leitung einer Weinkellerei sits on this record, which runs a vineyard and a cellar. No director of a large estate is stored separately. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/497a65bf-04e5-48ed-939e-2a68419f8144",
    "strength": 2,
    "reason": "The wine-making work this master continues. No separate head oenologist is stored. Kellermeister*in sits on this record. The bachelor holds it as the usual cellar exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later quality post. Leiter*in Qualitätsmanagement Lebensmittel sits on this record. No wine laboratory director is stored. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "The closest product-development exit. No wine or beverage developer is stored. The record develops recipes and new food products."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "The quality work this master continues. No director of a testing laboratory is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "de-cleanup2026-materialphysiker",
    "strength": 1,
    "reason": "A broader research exit. Werkstoffphysiker*in sits on this record, which studies metals, ceramics, and polymers. The stored materials engineer remains the engineering exit."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "The closest manufacturing post. Leiter*in Fertigung sits on this record, which runs a factory. No head of manufacturing development is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Leiter*in Fertigung and Leiter*in der Produktion sit on this record, which runs a factory. No plant manager is stored. The bachelor holds the production planner. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. Manager*in für Beschaffung in der Supply Chain sits on this record, which runs procurement and distribution. No technical-purchasing director is stored. The bachelor holds the buyer. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektleiter*in sits on this record, which leads projects from the idea to completion. No large-project engineer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c",
    "strength": 1,
    "reason": "The process-excellence work this master continues. Manager*in für operative Exzellenz sits on this record. No head of process development is stored. The bachelor holds it. The chemical process engineer is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "strength": 1,
    "reason": "A later innovation post. Spezialist*in für technologische Innovation sits on this record, which brings new technologies into the company. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "The product work this master continues. No head of product management is stored. The record defines the product portfolio. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post after this master. No doctoral candidate is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "The controlling work this master continues. The record plans budgets and steers financial results. The bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b",
    "strength": 1,
    "reason": "A later finance post. Leitung Finanzen and CFO sit on this record, which leads financial reporting. Controlling stays the controller record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba",
    "strength": 1,
    "reason": "A later strategy post. Leiter*in strategische Entwicklung and Unternehmensstratege*in sit on this record, which sets long-term direction. Strategieberater*in sits here as the internal strategy job. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 1,
    "reason": "A later sales post. Vertriebsleiter*in sits on this record, which sets sales strategy and leads the sales team. No head of a business division is stored. The bachelor holds Key Account Manager*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "The purchasing work this master continues. Einkaufsleiter*in and Leiter*in für Beschaffung und Versorgung sit on this record. No chief procurement officer is stored. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74",
    "strength": 1,
    "reason": "A later supply-chain post. The record runs procurement through to distribution. The engineering master holds this record. The bachelor holds Logistikmanager*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-finanzmarktanalyst",
    "strength": 1,
    "reason": "A broader investment-analysis exit. Investmentanalyst*in sits on this record, which reads financial-market developments. The bachelor holds Finanzanalyst*in for securities research."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "The project work this master continues at programme level. Programmdirektor*in sits on this record. The bachelor holds it as project management. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/d2ff134e-b41a-4fa3-aceb-1b9f5f5cf015",
    "strength": 1,
    "reason": "A later legal-leadership post. Leiter*in der Rechtsabteilung sits on this record, which leads a legal office. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "de-cleanup2026-compliance-manager",
    "strength": 1,
    "reason": "The compliance work this master continues. Leiter*in Compliance sits on this record. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/18d2b37a-9c31-4393-833e-bc2f7b1ce52a",
    "strength": 1,
    "reason": "A broader transaction exit. Akquisitionsmanager*in sits on this record, which carries out company purchases and mergers. No transaction manager is stored."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "The data-protection work this master continues. DPO sits on this record. No separate head of data protection is stored. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/7a031723-2b2c-4fdd-8ed5-30d67088b8b8",
    "strength": 1,
    "reason": "A later licensing post. Trainee Markenlizenzmanager*in sits on this record, which protects a company's intellectual property and its use. The bachelor holds the patent officer. Patentanwalt*in stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "strength": 1,
    "reason": "A broader policy exit. Wirtschaftspolitik-Referent*in and Referent*in für Wirtschaft sit on this record, which assesses how public measures affect companies and markets. Product regulation is a different record."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 2,
    "reason": "The bachelor opens this profession. This master is further study in the same occupation. The pastor and the chaplain stay off. An earlier review left the link unwritten because no congregational educator was stored."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit. Religious education is part of this master. The bachelor holds the same role. The imam and the chaplain stay off. The school religion teacher is excluded."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader education exit. The bachelor holds the same role. This degree does not train one faith community. The scholarly title is a different occupation."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader community-education exit. The bachelor holds the same role. Jewish religion and Hebrew sources are part of this master. The scholarly title is a different occupation."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader community-education exit. The bachelor holds the same role. Islamic theology holds this role as the closer exit. The imam stays off."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader education exit. The bachelor holds the same role. State recognition as Sozialpädagog*in stays on this degree's own role."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational exit. The bachelor holds the same role. Diaconal leadership stays on the stored welfare roles. The deacon stays off."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational exit. The bachelor holds the same role. Leading a welfare service stays on the stored roles."
  },
  {
    "fromId": "stud.katholische-theologie.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader lay-parish exit. Pastoral practice is part of this master. The bachelor holds the same role. The pastoral course is not stored. The priest and the chaplain stay off."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit. Practical theology includes work in the congregation. The bachelor holds the same role. The pastor and the chaplain stay off."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/98f17395-0f8c-4f51-9072-cb8f66fd6044",
    "strength": 2,
    "reason": "A usual policy and advice exit. Agrarberater*in and Berater*in für Landwirtschaft sit on this record, which advises organisations and public bodies on agricultural policy. The bachelor holds it as the broader advice exit. No separate farm-business consultant is stored."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "de-cleanup2026-agrardatenanalyst",
    "strength": 1,
    "reason": "A broader market-data exit. Data Analyst Landwirtschaft sits on this record, which interprets farm, market, and environmental data. No agricultural-market analyst is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "de-cleanup2026-firmenkundenberater",
    "strength": 1,
    "reason": "A broader banking exit. Firmenkundenbetreuer*in sits on this record, which advises firms on credit, finance, and liquidity. No agricultural-bank adviser is stored. Agricultural banks hire this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3",
    "strength": 1,
    "reason": "A broader commodity exit. The record trades physical commodities, including wheat, cotton, and livestock. No separate agricultural-commodity trader is stored. Rohstoffhändler*in also sits on an excluded commodity broker."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/dab60fc6-c16e-4de7-b969-b323784f5a49",
    "strength": 1,
    "reason": "A later assortment exit. FMCG-Kategoriemanager*in sits on this record, which steers the offer of a product group. No agricultural-trade category manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of non-profit organisations. No rural-development officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.agraroekonomie.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-lebensmittel",
    "strength": 1,
    "reason": "A broader supply-chain exit. Nachhaltigkeitsmanager*in Agrar- und Ernährungswirtschaft sits on this record, which steers the environmental effect of food production and its supply chains. The general sustainability manager is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Historiker*in remains the scholarly title. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungskoordinator*in sit on this record. The bachelor holds it. No scientific museum traineeship is stored as its own role."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in and Bibliothekar*in für Archive und Manuskripte sit on this record. The archive master holds it as the profession, and the bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. The record edits manuscripts for a readership. The literature master holds this record as a usual exit. Subject lecturers are a different set of records and are excluded."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record. Redakteur*in is already stored and does not carry a history-editor title."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record develops tours, workshops, and learning materials for a collection. The bachelor holds it. The catalog title Kunstvermittler*in is the art restorer, a different record."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library exit. The higher library service expects a subject master and a library traineeship. The archive and library degrees hold this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No study-tour guide is stored. Touristenführer*in is on-site guiding and the bachelor holds that record. Reiseleiter*in on the tourism manager is a different record."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. No biological anthropologist is stored. Biolog*in remains the scientific title. The stored Anthropolog*in is cultural anthropology and stays on the ethnology degrees."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9",
    "strength": 1,
    "reason": "A broader population-health exit. Wissenschaftler*in in der Epidemiologie sits on this record, which studies how disease spreads through human populations. The health-science master holds it as a usual exit. Human populations are part of this master."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. No biostatistician is stored. The record turns quantitative data into findings for decisions in health, finance, and the economy. The English catalog title is statistical assistant. The catalog ranks the role at seniority 1."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader human-factors exit. Human Factors Engineers und Ergonom*innen sit on this record, which designs equipment and workplaces around the human body. No anthropometry specialist is stored. Body measurements are part of this master."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A broader health-policy exit. Gesundheitsplaner*in sits on this record, which develops strategies for health services. The health-science master holds it as a usual policy exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage-authority exit. Fachkraft für Denkmalpflege and Bau- und Denkmalpfleger*in sit on this record. No archaeological monument officer is stored. State monument offices hire this master. The bachelor holds this record."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university and institute research. Archäologe*in remains the scholarly title. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record. A scientific volunteering year is the usual entry and is not stored as its own role. The bachelor holds the on-site guide and the restorer, not this curator."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record develops learning offers for a collection. The catalog title Kunstvermittler*in is the art restorer, which the bachelor holds."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No study-tour guide is stored. Touristenführer*in is on-site guiding and the bachelor holds that record."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "de-cleanup2026-geochemiker",
    "strength": 1,
    "reason": "A broader laboratory exit. The record analyzes the composition of earth materials, including trace elements and isotope signatures. No archaeometrist, materials analyst, radiocarbon analyst, dendrochronologist, or geoarchaeologist is stored. The bachelor holds this record. Chemiker*in stays on the chemistry master."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in, Konservator*in, and Artefaktkonservator*in sit on the record titled Kunstvermittler*in. The restoration master holds this record as the profession. No conservation scientist is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. No archaeometrist is stored. Archäologe*in remains the stored heritage exit. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-planning exit. Stadtentwicklungsplaner*in sits on this record. The spatial-planning master holds it as the profession, and the bachelor holds it. Flächenplaner*in also carries Stadtplaner*in and is a different record. Architekt*in remains the protected title."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "http://data.europa.eu/esco/occupation/0dd7e6cd-2e5a-4fae-9ce0-6a3622d4019f",
    "strength": 1,
    "reason": "A site-supervision exit beside the protected title. Bauaufsicht*in sits on this record. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-immobilienentwickler",
    "strength": 1,
    "reason": "A broader development exit. Projektentwickler*in Immobilien sits on this record. The bachelor holds it. A second developer record is seniority 5."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-bim-manager",
    "strength": 1,
    "reason": "A building-information exit. BIM-Koordinator*in sits on this record. The bachelor holds it. The BIM consultant is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "strength": 1,
    "reason": "A broader building-sustainability exit. Nachhaltigkeitsberater*in Bau sits on this record, which steers the environmental effect of buildings over their life. No DGNB auditor is stored. The building-services master holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses the energy use of buildings. The bachelor holds it. Architekt*in remains the protected title."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. Fachkraft für Denkmalpflege and Bau- und Denkmalpfleger*in sit on this record, which documents and conserves historic buildings. No building archaeologist is stored. The archaeology bachelor holds this record."
  },
  {
    "fromId": "stud.architektur.master",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-control exit. Bauordnungsinspektor*in sits on this record, which checks compliance with building regulations. No Baurat is stored. The bachelor holds this record. A second building inspector is excluded."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 1,
    "reason": "A broader optical-development exit. Optikingenieur*in and Ingenieur*in für optische Technologien sit on this record, which develops systems that generate, transmit, and detect light. No spectacle-lens developer is stored. A second record is also titled Optikingenieur*in."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A broader regulatory exit. The record follows a product through regulatory requirements, including in health care. No medical-device-only regulatory specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No ophthalmic product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. The record leads vocational training inside an organisation. The bachelor and the business-education examination hold it. Berufsausbilder*in remains the stored training occupation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later company-learning post. Personalentwickler*in sits on this record, which steers workplace learning. The bachelor and the adult-education master hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. Berater*in an Berufsschulen sits on this record, which advises on educational paths. No chamber education adviser is stored. The bachelor and the education-science degrees hold it."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-design exit. E-Learning-Designer*in and Lernkonzepter*in sit on this record, which designs learning paths and materials. E-Learning-Entwickler*in is already stored and builds the courses. Didaktische*r Designer*in is a second record for the same work."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156",
    "strength": 1,
    "reason": "A broader education-research exit. The record studies education systems and learning. No vocational-education researcher is stored. Education-science degrees hold this record. Wissenschaftliche*r Mitarbeiter*in is the general university research post."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit, and the bachelor holds it. The teaching licence for vocational schools stays on the second examination."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership exit. Projektleiter*in sits on this record. No biotechnology research-project lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/f3e23761-0663-4ae0-97a2-0b2dd3fa38a1",
    "strength": 1,
    "reason": "A broader process-development exit. Prozessentwicklungsingenieur*in sits on this record, which turns research into practical processes. Bioprozessentwickler*in sits on the stored Biotechnolog*in. No separate biopharma process engineer is stored."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    "strength": 1,
    "reason": "A broader pharmaceutical-quality exit. Qualitätsmanager*in für Pharmazeutika sits on this record. No GMP officer is stored. The general Qualitätsmanager*in is a different record."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A broader regulatory exit. The record follows a product through regulatory requirements, including in health care. No biologics-only regulatory manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59",
    "strength": 1,
    "reason": "A broader intellectual-property exit. Patentagent*in sits on this record, which advises on patents and other rights. No patent examiner is stored. Patentanwalt*in is a separate legal qualification."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader commercial exit. The record finds where a company's products can grow. No life-science business-development manager is stored. Business Analyst*in is a different record."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No reagent or enzyme product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "de-cleanup2026-nlp-sprach-ki-ingenieur",
    "strength": 1,
    "reason": "A broader language-engineering exit. NLP-Engineer*in sits on this record, which builds chatbots, speech assistants, and machine translation. Computerlinguist*in remains the stored profession. The general-linguistics master holds this record."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "strength": 1,
    "reason": "A broader machine-learning exit. Machine-Learning-Entwickler*in sits on this record, which builds systems that learn from data. Ingenieur*in für künstliche Intelligenz is a second record also titled machine learning engineer. The communications-engineering master holds this record."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader language-data exit. The record finds patterns in large data sets. No speech-data scientist is stored. Softwareentwickler*in remains the stored development exit."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "de-cleanup2026-ki-forschungswissenschaftler",
    "strength": 1,
    "reason": "A broader artificial-intelligence research exit. Machine Learning Research Scientist sits on this record, which develops new methods and models. No NLP-only research scientist is stored. University research is the proposed Wissenschaftliche*r Mitarbeiter*in."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "de-cleanup2026-ki-produktmanager",
    "strength": 1,
    "reason": "A later product post. Produktmanager*in für künstliche Intelligenz sits on this record, which sets the strategy for AI products. No language-only product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Computerlinguist*in remains the stored profession. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "de-cleanup2026-case-manager-gesundheitswesen",
    "strength": 1,
    "reason": "A later care-coordination exit. Klinische*r Case Manager*in sits on this record, which organises a patient's care across professions. No rehabilitation-only case manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A broader health-policy exit. The record develops strategies for health services. Association work sits on the proposed Public Affairs Manager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later representation exit. Mitarbeiter*in eines Berufsverbands sits on this record, which represents an organisation toward politics and administration. Berater*in für öffentliche Angelegenheiten is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Ethnolog*in sits on the stored Anthropolog*in. The bachelor holds this research record. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises objects and exhibitions. No curator of ethnographic collections is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development and humanitarian exit. Projektmanager*in Entwicklungszusammenarbeit and Programmmanager*in für humanitäre Hilfe sit on this record. Referent*in für internationale Entwicklung sits on the international-relations specialist. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader qualitative-research exit. Marktforscher*in and Interviewer*in für Umfragen sit on this record. No ethnographic market researcher is stored. The psychology bachelor holds this record. User-experience research is a different record."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "strength": 1,
    "reason": "A broader user-research exit. Usability-Analyst*in sits on this record, which studies how people use digital products. No ethnographic user researcher is stored. The social-science degrees hold this record."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader migration exit. Migrationsberater*in and Integrationsberater*in sit on this record, which counsels people with migration experience. The migrant-education degrees hold this record."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later inclusion post. Equity and diversity manager and Leiter*in für Chancengleichheit und Vielfalt sit on this record. The bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-analysis exit. The record follows geopolitical developments. No country analyst and no think-tank researcher are stored. Development-project work sits on the proposed NGO-Programmmanager*in. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later public-affairs exit. The record represents an organisation toward politics and administration. No EU-affairs officer is stored. Berater*in für öffentliche Angelegenheiten is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "strength": 1,
    "reason": "A broader economic-policy exit. Wirtschaftspolitik-Referent*in sits on this record, which assesses the effects of public measures. No EU-institution policy officer is stored. Ökonom*in remains the stored economist. The bachelor holds this record."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6",
    "strength": 1,
    "reason": "A later funding exit. Leitung Fördermittel sits on this record, which runs funding programmes of public bodies and foundations. No EU-programme manager is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade exit. The record coordinates cross-border commerce. Trade-compliance titles sit on this record. Import-Export-Spezialist*in is excluded. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c",
    "strength": 1,
    "reason": "A broader regional-economy exit. The record turns a region's economic development into strategies and measures. Koordinator*in für wirtschaftliche Entwicklung is excluded. The economic-geography bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Filmproduzent*in, Fernsehproduzent*in, and Executive Producer sit on this record, which leads a film or television production. The new-media degrees hold this record. Kameramann/-frau remains the stored camera exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/ebe936e2-64e7-4777-94d6-42caa5a12409",
    "strength": 1,
    "reason": "A broader writing exit. Drehbuchautor*in für TV-Serien sits on this record. No head writer is stored. Drehbuchsupervisor*in is excluded."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader dramaturgical exit. Filmdramaturg*in sits on this record, which develops a production's story and structure. The theatre degrees hold it as a usual exit. A second Dramaturg*in record is excluded."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/cbdb80db-c760-4b68-b074-88c397650ef5",
    "strength": 1,
    "reason": "A later editorial-leadership exit. Redaktionsleiter*in sits on this record, which leads a publication. No broadcast editorial lead is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/35bedc78-1c15-4db7-9c6d-c55e9b5c7b54",
    "strength": 1,
    "reason": "A broader festival-programming exit. The record selects productions for cultural venues and festivals. No film-festival curator is stored. Kulturveranstaltungsmanager*in is a second record that organises events and also carries this title."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-planning exit. Stadtentwicklungsplaner*in sits on this record, which plans cities, municipalities, and districts. The bachelor holds it. Regionalplaner*in sits on Flächenplaner*in, a different record."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader regional-planning exit. Regionalplaner*in and Stadt- und Regionalplaner*in sit on this record, which plans how land is used in cities and regions. The spatial-planning bachelor, economic geography, and surveying hold it. Stadtplaner*in also sits on the dedicated city-planner record."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. Verkehrsplanungsingenieur*in sits on this record, which plans transport from land use and travel demand. The bachelor holds it. The same title also sits on Transportingenieur*in, a different record."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader environmental-planning exit. The record prepares plans for landscape development. No environmental planner is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later municipal climate post. The record coordinates emission reductions in municipalities and organisations. No climate-adaptation manager is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c",
    "strength": 1,
    "reason": "A broader regional-economy exit. The record turns a region's economic development into strategies. Stadt- und Regionalplaner*in also sits here and on Flächenplaner*in. The economic-geography bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the Earth's surface from satellites and aircraft. The bachelor holds it. GIS remains the stored mapping exit."
  },
  {
    "fromId": "stud.geografie-erdkunde.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later development-cooperation post. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of non-profit organisations. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 1,
    "reason": "A broader applied-geology exit. Hydrogeologe*in, Bergbaugeologe*in, and Ressourcengeologe*in sit on this record. Explorationsgeolog*in and Ingenieurgeolog*in also sit on the stored Geolog*in. The bachelor holds this record as the applied exit."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "strength": 1,
    "reason": "A broader geothermal exit. Geothermie-Techniker*in and Berater*in für geothermische Ingenieurwissenschaften sit on this record, which works on geothermal plants and heating systems. No geothermal project developer is stored."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/82e37849-30ec-4461-a40e-263d4c984f88",
    "strength": 1,
    "reason": "The palaeontology research title beside the stored Geolog*in. Paläontologie-Forscher*in sits on this record, which studies ancient life. Geolog*in remains the stored earth-science title."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises objects and exhibitions. No natural-history curator is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader soil-science exit. Bodenkundler*in and Bodenanalyst*in sit on this record, which studies soils, plants, and animals. Agricultural biology and crop production hold it. No separate soil scientist is stored."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "A broader water exit. Grundwasserhydrolog*in sits on this record, which studies the movement and quality of water. The bachelor holds it. Wasserwirtschaftler*in is a different record."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later municipal climate post. The record coordinates emission reductions in municipalities and organisations. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 1,
    "reason": "A later in-house environmental post. Umweltmanagementbeauftragte*r sits on this record, which watches a company's environmental compliance. Berater*in für Umweltmanagement stays on the stored Umweltberater*in. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organisation's environmental and social strategy. Company environmental compliance stays on Umweltbeauftragte*r. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader landscape-planning exit. The record assesses a landscape and prepares development plans. Ökolog*in stays on the landscape-ecology masters. The bachelor holds this record."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Umweltwissenschaftler*in remains the stored scientific title. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 1,
    "reason": "A broader resource-geology exit. Bergbaugeologe*in, Ressourcengeologe*in, and Geologischer Standortberater*in sit on this record. Explorationsgeolog*in also sits on the stored Geolog*in. The bachelor holds this record."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "strength": 1,
    "reason": "A broader geothermal exit. The record works on geothermal plants and heating systems. No wind-site or solar-site assessor is stored. Geological site advice also sits on Umweltgeologe*in."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "http://data.europa.eu/esco/occupation/0809ea8a-4f77-4351-a7f1-b9a7b99b6c0b",
    "strength": 1,
    "reason": "A broader climate-science exit. Forschungsmitarbeiter*in in der Klimawissenschaft sits on this record. The meteorology master holds it because no separate meteorologist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader water-resources exit. The record plans the use and protection of surface water and groundwater. Hydrolog*in is a different record. The water-management master holds this record as the usual exit."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research in literature and language. Germanist*in sits on Linguist*in, which stays on the language masters. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader dramaturgical exit. Theaterdramaturg*in sits on this record, which develops a production's text and structure. The theatre-studies master holds it as the usual exit. A second Dramaturg*in record is excluded."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Manager*in für Unternehmenskommunikation sits on this record, which shapes an organisation's message. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. Festival programming sits on Kulturprogrammmanager*in, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. The record writes literary texts. No ghostwriter is stored. Lektor*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader commercial-writing exit. Copy strategist sits on this record, which writes a brand's texts. No content strategist is stored. Content-Manager*in is a different record for web content."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/26171f39-e85a-448f-bd28-a73a5a99927f",
    "strength": 1,
    "reason": "A broader stage exit. Musicaldarsteller*in sits on this record. Musiker*in remains the stored singing exit. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-teaching exit. Gesangslehrer*in sits on this record. The catalog text describes secondary-school music teaching. The bachelor holds it. The school post as Gymnasiallehrer stays on the teaching degree."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0",
    "strength": 1,
    "reason": "A broader vocal-coaching exit. The record rehearses singers in opera and vocal music between the conductor and the performers. No vocal coach is stored. The conducting degrees hold this record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Historiker*in remains the stored scholarly title. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in and Archivfachkraft sit on this record, which keeps the records of organisations and communities. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungs-Kurator*in sit on this record, which organises objects and exhibitions. No exhibition maker is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader memorial-education exit. The record develops tours and workshops from a collection. No memorial educator is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. Dokumentationsfachkraft sits on this record, which indexes sources in a documentation service. No memorial documentation officer is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy post. Politikberater*in sits on this record, which analyses political developments for decision makers. The politics degrees hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. Denkmalschutzfachkraft and Bau- und Denkmalpfleger*in sit on this record, which documents and conserves historic buildings. The heritage and archaeology degrees hold it."
  },
  {
    "fromId": "stud.hebammenwissenschaft.master",
    "toId": "de-cleanup2026-clinical-trial-manager",
    "strength": 1,
    "reason": "A later study-coordination post. Studienprojektleiter*in sits on this record, which plans and runs clinical studies. No obstetrics study coordinator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.hebammenwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/d4d6842b-27f0-4222-85db-c542acf6d434",
    "strength": 1,
    "reason": "A later health-policy post. The record develops strategies for health services. No midwifery-association officer and no public-health profession are stored. The health-science degrees hold this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "de-cleanup2026-robotikingenieur",
    "strength": 1,
    "reason": "A broader robotics exit. Ingenieur*in für Robotik sits on this record, which develops and programs robot systems. Mechatronics and technical cybernetics hold it. An excluded mechatronics record also carries the title."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/fd1c83b3-60d5-4a5f-86c5-94dc2842c246",
    "strength": 1,
    "reason": "A broader chip-design exit. IC-Designer*in and Ingenieur*in für integrierte Schaltungen sit on this record. Microelectronics holds it. IC-Design-Ingenieur*in also sits on the microelectronics engineer, a different record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "de-cleanup2026-cybersecurity-engineer",
    "strength": 1,
    "reason": "A broader security exit. IT-Sicherheitsingenieur*in sits on this record, which protects applications, networks, and infrastructure. The embedded-systems security engineer is excluded. Communications engineering holds this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8",
    "strength": 1,
    "reason": "A broader artificial-intelligence exit. Maschinenlern-Ingenieur*in sits on this record, which applies AI in engineering, robotics, and computer science. No edge-AI engineer is stored."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A later project post. IT-Projektleiter*in sits on this record, which runs information-technology projects. No research-and-development project lead is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "strength": 1,
    "reason": "A later innovation post. Berater*in für technologische Innovation sits on this record, which turns technologies into practice. No technology scout is stored. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record manages products and services. The bachelor holds it. IT-Produktmanager*in is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. Prozessingenieur*in sits on this record, which develops industrial processes. The bachelor holds it. Process engineering degrees hold it as the usual exit."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. Nachhaltigkeitsspezialist*in sits on this record, which coordinates an organisation's environmental and social strategy. No sustainability engineer is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and explains them to customers. The bachelor holds a vehicle-sales technician, a different record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/9f1d546b-1b4e-4b64-97e8-600fc502304b",
    "strength": 1,
    "reason": "A later technology post. Berater*in für technologische Innovation sits on this record, which turns technologies into practice. No technology scout is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-advice exit. Umweltgutachter*in sits on this record. The bachelor holds it. Nachhaltigkeitsmanager*in is the separate organisational-sustainability record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organisation's environmental and social strategy. Environmental advice stays on Umweltberater*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "de-cleanup2026-patentreferent",
    "strength": 1,
    "reason": "A broader patent exit. The record analyses an invention and prepares the technical disclosure for an application. No patent examiner is stored. Patentanwalt*in is the protected attorney title and stays off."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record keeps products inside the legal rules of health, energy, and other regulated fields. The bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Qualitätsmanagementbeauftragte*r sits on this record. The food-quality record is a different profession. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader exhibition exit. Kurator*in der Kunstgalerie and Museums-Kurator*in sit on this record, which organises objects and exhibitions. The bachelor holds it. Kurator*in also sits on the collection manager."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record develops tours and workshops from a collection. The catalog title Kunstvermittler*in is the art restorer, and the art-mediation officer is excluded. The bachelor holds this record."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cc937d5f-4072-4fe7-bc23-2c9a465b8754",
    "strength": 1,
    "reason": "A later museum-leadership post. Museumsleitung and Leiter*in der Kunstgalerie sit on this record. Kurator*in also sits here and on the exhibition curator. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The record researches and writes for publication. Kunstkritiker*in sits on the excluded critic. Redakteur*in remains the stored editorial exit. The bachelor holds this record."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. Denkmalschutzfachkraft sits on this record, which documents and conserves historic buildings. The history master holds it."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A later collection post. The record documents and develops museum collections. Kurator*in also sits here. Museumsregistrar*in sits on the excluded exhibition registrar. Restoration studies holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. The catalog title Kunstvermittler*in is the art restorer. The bachelor holds this record. Kulturpädagog*in remains the stored out-of-school exit."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No youth-art-school director is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473",
    "strength": 1,
    "reason": "A later therapy exit after the further training the suggestion names. The record uses art-making in psychological support. Dramatherapeut*in sits on this record."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research in subject teaching. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded."
  },
  {
    "fromId": "stud.landschaftsgestaltung.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader landscape-planning exit. The record prepares plans for landscape development. No environmental planner is stored. The bachelor holds this record. Landschaftsarchitekt*in remains the stored design profession."
  },
  {
    "fromId": "stud.landschaftsgestaltung.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-planning exit. The record plans cities, municipalities, and districts. Spatial planning holds it as the profession. The geography bachelor holds it."
  },
  {
    "fromId": "stud.landschaftsgestaltung.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader impact-assessment exit. Umweltgutachter*in and the environmental-impact consultant sit on this record. No compensation planner is stored. Landscape ecology holds this record."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/9af8907f-56a7-4170-83b1-3c6ba0997cfa",
    "strength": 1,
    "reason": "A broader spatial-analysis exit. GIS-Analyst*in sits on this record, which turns spatial data into maps and models. The bachelor holds it. Geography holds it as a usual analysis exit."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the Earth's surface from satellites and aircraft. Geography holds it."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later municipal climate post. The record coordinates emission reductions in municipalities and organisations. No climate-adaptation manager is stored. Geography holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader restoration-planning exit. The record prepares plans for landscape development. No restoration planner is stored. The landscape-design bachelor holds this record."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Ökolog*in remains the stored scientific title. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.logopaedie-sprachtherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/4e82464b-e9d7-4d51-9116-294ab40c5169",
    "strength": 1,
    "reason": "A broader assistive-technology exit. The record advises people with disabilities on technical aids. No communication-aids adviser is stored. The occupational-therapy bachelor holds this record."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "strength": 1,
    "reason": "A broader architecture exit. Anwendungsarchitekt*in sits on this record, which turns specifications into a system design. No development-team lead is stored."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "de-cleanup2026-user-researcher",
    "strength": 1,
    "reason": "A broader user-research exit. UX-Researcher*in sits on this record, which studies how people use a product. UI/UX Designer*in remains the stored design exit. New media holds this record."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "strength": 1,
    "reason": "A broader machine-learning exit. The record builds systems that learn from data. Computational linguistics and communications engineering hold it."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "de-cleanup2026-product-owner",
    "strength": 1,
    "reason": "A later product post. The record sets a product's goals and orders the development work. Product Owner for AI applications is a different record."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8",
    "strength": 1,
    "reason": "A later consulting post. The record advises organisations on information technology. Computer science holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No research engineer is stored. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/19db5ad1-ffbf-41a0-8746-d3878f0d5dbd",
    "strength": 2,
    "reason": "The scholarly title of this subject. Medienforscher*in and Medienanalytiker*in sit on this record, which studies how media shape public life. Journalism remains the stored usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Subject research titles sit on Medienwissenschaftler*in. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. No communications consultant is stored as an active role. Public relations manager sits on this record. The public-relations consultant is excluded. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. No media-concept developer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "de-cleanup2026-mineraloge",
    "strength": 2,
    "reason": "The scholarly title of this subject. The record identifies minerals and analyzes their structure and occurrence. An applied Mineraloge*in alias sits on Umweltgeologe*in, a different record. Geolog*in remains the stored broader earth-science exit."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/1790c821-c582-4944-8597-d2d4a66f6a6d",
    "strength": 1,
    "reason": "A broader applied-geology exit. Ressourcengeologe*in, Explorationsgeologe*in, and Hydrogeologe*in sit on this record. No deposit geologist is stored separately. The bachelor holds this record."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "de-cleanup2026-geochemiker",
    "strength": 1,
    "reason": "A broader laboratory exit. Umweltgeochemiker*in and Explorationsgeochemiker*in sit on this record, which analyzes rocks, minerals, and soils. The bachelor holds this record."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader materials exit. The record develops and tests materials. Materials science holds it as a usual exit. Materialphysiker*in is the physics title and stays off."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Erdwissenschaften is excluded. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record, which keeps the records of organisations and communities. The history bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in and Ausstellungs-Kurator*in sit on this record, which organises objects for exhibition. No museum scholar is stored. The history bachelor holds this record."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. The scholarly title remains the stored Historiker*in. No research officer is stored separately."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. Kurator*in also sits on this record and on Ausstellungskurator*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes sources in a documentation service. The history bachelor holds this record. Documentary-film research is a different job and is not stored."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. No historical-education officer is stored. Fachkraft für kulturelle Bildungsarbeit sits on Kulturpädagog*in, which teaches art. The history bachelor holds this record."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Subject lecturers are excluded. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader conducting exit. Dirigent*in and Chefdirigent*in sit on this record, which leads musicians in rehearsal and performance. No artistic director is stored separately. The bachelor holds this record."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171",
    "strength": 1,
    "reason": "A therapy exit after the additional therapeutic qualification the suggestion names. The record uses music in treatment. The bachelor holds the same record. This master alone does not confer that qualification."
  },
  {
    "fromId": "stud.musikpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later programme post. No head of music-education programmes is stored. The record organises cultural projects, and performing-arts administration sits on it. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.naturschutz.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader landscape-planning exit. The record plans how habitats and land use should change. No nature-conservation planner and no environmental planner are stored. The bachelor holds this record. Ecology remains the stored Ökolog*in."
  },
  {
    "fromId": "stud.naturschutz.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later project post. No conservation-project lead is stored. Programmleiter*in einer gemeinnützigen Organisation sits on this record, which runs projects of non-profit organisations. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Philosophie is excluded. The scholarly title remains the stored Philosoph*in."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes for publication. No science editor is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. The record edits book manuscripts for a readership. Redakteur*in remains the stored editorial exit for periodicals."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organises cultural projects and organisations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit. Referent*in für politische Bildung sits on this record, which designs out-of-school programmes on democracy and political systems. School teaching stays off."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy-advice post. Politikberater*in and Lobbyist*in sit on this record, which briefs decision makers on political developments. The public-affairs consultant is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Politikwissenschaft is excluded. The scholarly title remains the stored Politikwissenschaftler*in."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later public-affairs post. The record represents an organisation toward politics and regulators. Public-affairs consultant titles sit on an excluded record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit. Referent*in für politische Bildung sits on this record, which designs out-of-school programmes on democracy and political systems. Philosophy holds the same record."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later development-cooperation post. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of non-profit organisations. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A later international-cooperation post. The record follows relations between states and international organisations. The foreign-service officer is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/976c7f50-7f9e-4347-bbb9-f0dc842046a3",
    "strength": 1,
    "reason": "A broader health-psychology exit. The record studies health behaviour and prevention. Clinical and school psychology stay on the stored Klinische*r Psychologe*in. This master does not by itself confer a therapy licence."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later personnel-development post. Personalentwickler*in sits on this record, which sets a company's learning strategy. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "de-cleanup2026-user-researcher",
    "strength": 1,
    "reason": "A broader user-research exit. UX-Researcher*in sits on this record, which studies how people use a product. Market research remains the stored Marktforschungsanalyst*in. Media informatics holds this record."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader land-use exit. Regionalplaner*in and Flächennutzungsplaner*in sit on this record, which plans how land is used in cities and regions. The dedicated Stadtplaner*in remains the stored urban-planning exit. The bachelor holds this record."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader transport-planning exit. The record plans transport systems from traffic volumes and land use. A second Verkehrsplaner*in title sits on the transport engineer. The bachelor holds this record."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader landscape-planning exit. The record plans how landscapes and habitats should change. Landscape architecture stays on the landscape-design master. Nature conservation holds this record."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "de-cleanup2026-klimaschutzbeauftragter",
    "strength": 1,
    "reason": "A broader municipal-climate exit. No climate-adaptation manager is stored. Klimaschutzmanager*in sits on this record, which coordinates climate measures in municipalities and public bodies. The bachelor holds this record."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "de-cleanup2026-heilpaedagoge",
    "strength": 1,
    "reason": "A broader curative-education exit. The record supports people whose learning or participation is limited by a disability, and early support is part of that work. The bachelor holds this record as a usual exit. The second examination holds it as well."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "de-cleanup2026-inklusionsberater",
    "strength": 1,
    "reason": "A broader inclusion-advice exit. Fachberater*in für Inklusion sits on this record, which helps schools and organisations remove barriers. The second examination holds this record."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counselling exit. Berater*in in Bildungseinrichtungen sits on this record, which helps people choose a path through school and further education. No pedagogical adviser is stored separately. School pedagogy holds this record."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310",
    "strength": 1,
    "reason": "A later school-leadership post. No head of a support institution is stored. The record titled Sonderpädagog*in leads a special school. Classroom support remains the stored Fachkraft für Sonderpädagogik. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Subject lecturers are excluded. The teaching licence remains the second examination."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader municipal-planning exit. Sozialplaner*in sits on this record, which plans local social services and social infrastructure. Social work holds this record."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy-advice post. Politikberater*in sits on this record, which briefs decision makers on political developments. The social-policy officer is excluded. Political science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader survey exit. Marktforscher*in and Öffentliche*r Meinungsforscher*in sit on this record, which studies markets and opinion. The bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader organisation exit. No organisation consultant is stored. Organisationsentwickler*in sits on this record, which guides a change in how an organisation works. The same title also sits on Business Analyst*in. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later workplace-equality post. No separate diversity manager is stored. Leiter*in für Chancengleichheit und Vielfalt sits on this record, which sets equality and inclusion rules at work. The sociology bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later programme post. No social-development project lead is stored. Programmmanager*in einer NGO sits on this record, which leads nonprofit programmes. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Sozialwissenschaften is excluded. The stored Soziologe*in remains the social-science exit."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "de-cleanup2026-kommunaler-sozialplaner",
    "strength": 1,
    "reason": "A broader municipal-planning exit. Sozialplaner*in sits on this record, which plans local social services and social infrastructure. Social science proposes the same record. Social work holds it."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/ff656b3a-65a8-4b4f-b04e-9db12936519b",
    "strength": 1,
    "reason": "A broader population exit. The record studies births, deaths, migration, and the age structure of a population. Demografische*r Marketer*in sits on the market researcher, a different record. The scholarly title remains the stored Soziologe*in."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader survey exit. Marktforscher*in and Öffentliche*r Meinungsforscher*in sit on this record, which studies markets and opinion. The bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader organisation-development exit. Organisationsentwickler*in sits on this record, which guides organisational change. The same title also sits on Business Analyst*in. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/949ab84f-5d76-4139-a568-45691b7ebc53",
    "strength": 1,
    "reason": "A later workplace-equality post. No separate diversity manager is stored. Mitarbeiter*in für Gleichstellung und Inklusion sits on this record, which sets equality and inclusion rules at work. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy post. The record briefs decision makers on political developments. Politikreferent*in sits on the excluded education-policy officer. Political science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Soziologie is excluded. The scholarly title remains the stored Soziologe*in."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "strength": 1,
    "reason": "A broader sport-development exit. Fachkraft für Sportentwicklung and Sportentwicklungskoordinator*in sit on this record, which organises sport courses and training for different groups. The sport-pedagogy bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "strength": 1,
    "reason": "A later facility post. The record runs sports facilities such as stadiums, halls, and pools. The bachelor proposal uses this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "de-cleanup2026-sportpsychologe",
    "strength": 2,
    "reason": "Sport psychology is a usual exit from this master. The record works with athletes on focus, recovery, and routines. The bachelor holds this record after a further qualification. Sport- und Bewegungspsychologe*in also sits on the clinical psychologist, a different record."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader strength-and-conditioning exit. Kraft- und Konditionstrainer*in sits on this record, which plans fitness training. No athletic trainer is stored. The bachelor holds this record for group exercise. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "de-cleanup2026-sportanalyst",
    "strength": 1,
    "reason": "A broader performance-analysis exit. No performance diagnostician is stored. Leistungsanalyst*in im Sport sits on this record, which reads match and performance data. Sport management holds this record as the usual exit."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A therapy exit after the additional therapeutic qualification the suggestion names. Sport- und Bewegungstherapeut*in and Bewegungsberater*in sit on this record, which works with people who have a chronic condition. The bachelor holds this record. This master alone does not confer that qualification."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No sport scientist is stored. Coaching remains the stored Sporttrainer*in."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "de-cleanup2026-quantitative-analyst",
    "strength": 1,
    "reason": "A broader quantitative-finance exit. The record builds statistical models for investment, pricing, and risk. Finanz-Quantitative Analyst*in also sits on the financial analyst, a different record. Data science remains the stored exit."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "A broader insurance-risk exit. No risk modeller is stored. The record applies statistics and probability to premiums and reserves. The statistics bachelor proposal uses this record. The chamber title is further training."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b73c752b-9858-4f53-82de-f3a340cbcae9",
    "strength": 1,
    "reason": "A broader population-health exit. The record studies how diseases spread through human populations. The health-science master holds it as a usual scientific exit. This master supplies the quantitative work."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Data science remains the stored quantitative exit. The catalog statistician is an assistant role and stays off."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-umweltmanager",
    "strength": 1,
    "reason": "A later environmental-leadership post. No environmental-protection manager is stored. Leiter*in Umweltmanagement sits on this record, which steers emissions, waste, and resource use in an organisation. The compliance officer is the separate Umweltbeauftragte*r. Environmental technology holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record develops an organisation's environmental and social strategy. Industry-specific sustainability managers are different records. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-landschaftsplaner",
    "strength": 1,
    "reason": "A broader planning exit. No environmental planner is stored. The record plans how landscapes and land use should change. Nature conservation holds this record."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-klimaschutzmanager",
    "strength": 1,
    "reason": "A later climate post. The record coordinates emission reductions in municipalities and organisations. The same title also sits on Klimaschutzbeauftragte*r. Geography holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A later project post. No environmental-protection project lead is stored. The record runs programmes of non-profit organisations, including ecological goals. Nature conservation holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 1,
    "reason": "A broader compliance exit. Umweltmanagementbeauftragte*r and Umweltschutzbeauftragte*r sit on this record, which keeps an organisation inside environmental rules. Leiter*in Umweltmanagement sits on the proposed Umweltmanager*in. The bachelor holds this record as a usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Archäologie is excluded. The scholarly title remains the stored Archäologe*in."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. The record documents and preserves historic buildings and structures. The bachelor holds this record for archaeological sites."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises objects for exhibition. The bachelor holds this record."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record, which keeps historical records. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader finance exit. The record researches securities and financial markets. Wirtschaftsanalyst*in also sits on the stored Ökonom*in. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/394a4bdd-7032-4d87-89a2-9d937cebdd09",
    "strength": 1,
    "reason": "A broader economic-policy exit. Wirtschaftspolitik-Berater*in and Wirtschaftspolitik-Referent*in sit on this record, which assesses the effects of economic policy. The bachelor holds this record. Ökonom*in remains the stored professional title."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "strength": 1,
    "reason": "A broader risk exit. Risikomanager*in in Banken sits on this record, which assesses threats to financial stability. Unternehmensrisikomanager*in leads a risk department and is a different record. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/2808c7ec-cdb1-4b48-8429-e160a418ed0c",
    "strength": 1,
    "reason": "A broader regional-development exit. The record analyses regional economic and spatial development and turns that into measures. No economic-development officer is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "de-cleanup2026-stadtplaner",
    "strength": 1,
    "reason": "A broader urban-development exit. Stadtentwicklungsplaner*in sits on this record, which plans cities and districts. Geography holds this record. Regionalplaner*in sits on the proposed Flächenplaner*in."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/44508e7b-f56b-4bfb-9cd6-879838aecd94",
    "strength": 1,
    "reason": "A broader regional-planning exit. Regionalplaner*in and Stadt- und Regionalplaner*in sit on this record, which plans how land is used. The bachelor holds this record. The dedicated Stadtplaner*in is the proposed urban-development exit."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader location-and-market exit. No geomarketing analyst is stored. Marktforscher*in sits on this record, which analyses market data. The bachelor holds this record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "de-cleanup2026-verkehrsplaner",
    "strength": 1,
    "reason": "A broader mobility exit. The record plans transport systems from traffic and land use. No mobility planner is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader geodata exit. Geodatenanalyst*in sits on this record, which works with geographic data. The stored GIS specialist is a different record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record develops an organisation's environmental and social strategy. Environmental protection proposes the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Wirtschaftshistoriker*in remains on the stored Historiker*in."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivmitarbeiter*in sits on this record, which keeps the records of organisations and communities. No company historian is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises exhibitions. The bachelor holds this record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes for publication. Redakteur*in remains the stored editorial exit. The bachelor holds this record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader historical-education exit. No historical-education officer is stored. The record develops tours and workshops from a collection. Prehistory holds this record."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e",
    "strength": 1,
    "reason": "A broader architecture exit. No IT architect is stored. Anwendungsarchitekt*in sits on this record, which turns specifications into a system design. Systemarchitekt*in sits on the IT security lead, a different record. Media informatics holds this record."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/2bef94db-0088-4507-982a-2ca717529adb",
    "strength": 1,
    "reason": "A later architecture post. The record aligns an organisation's technology with its business goals. Software architecture is the proposed Softwarearchitekt*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9",
    "strength": 1,
    "reason": "A later digital-change post. Beauftragte*r für digitale Transformation sits on this record, which steers an organisation through digital change. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader quantitative exit. The record finds patterns in large data sets. Computer science holds this record. Data analysis on the bachelor is the Datenanalyst*in."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/a79170ad-0b7b-4697-864f-1748359aa10a",
    "strength": 1,
    "reason": "A later product post. Leitung IT-Produkt sits on this record, which leads ICT products. New media holds this record. The general product manager is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "strength": 1,
    "reason": "A later reporting post. Business Intelligence Analyst*in sits on this record, which uses data for company decisions. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f",
    "strength": 1,
    "reason": "A later IT-leadership post. IT-Direktor*in and Chief Technology Officer sit on this record, which sets an organisation's information-technology direction. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-learning-development-manager",
    "strength": 1,
    "reason": "A later learning post. Personalentwickler*in and Leiter*in betriebliche Weiterbildung sit on this record, which sets how employees learn. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader continuing-education exit. Dozent*in für Erwachsenenbildung sits on this record. Company apprenticeship training remains the stored Berufsausbilder*in. The corporate trainer record is excluded. The bachelor holds this record."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-provider exit. Administrator*in für Weiterbildung sits on this record, which runs an education institution. The bachelor holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later training-leadership post. Leiter*in der Berufsausbildung sits on this record, which runs company training. The bachelor holds this record. Vocational-school teaching stays on the second examination. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Dozent*in für Wirtschaft is excluded. The teaching licence is the second examination."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "de-cleanup2026-oekonom",
    "strength": 1,
    "reason": "A broader professional-economics exit. Volkswirt*in sits on this record. The stored Wirtschaftswissenschaftler*in is the scholarly title and also carries Ökonom*in. Economics holds this record as its usual title."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans budgets and monitors financial results. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader securities-research exit. The record analyses financial information on companies and securities. Economics holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektmanager*in sits on this record, which leads projects to completion. The bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0",
    "strength": 1,
    "reason": "A later risk post. Leitende*r Risikomanager*in sits on this record, which identifies threats to an organisation. Finanzrisikomanager*in is the bank specialist and stays a different record. Economics holds that bank record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. Senior Einkäufer*in sits on this record, which buys materials and services. No strategic purchaser is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A later events post. Veranstaltungsmanager*in sits on this record, which plans conferences, fairs, and festivals. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. The scholarly title remains the stored Historiker*in. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes news. The stored editor remains the editorial exit. The bachelor holds this record."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises exhibitions. No science-museum specialist is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. The record keeps the records of organisations. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Computational-linguistics research and language-acquisition research share this post. Linguist*in stays the scholarly title. The linguistics lecturer is excluded."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. No localization manager is stored. Übersetzungsprojektmanager*in sits on this record, which translates written language. The localization tester is excluded. Applied linguistics holds this record."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Astrophysiker*in stays the scientific title. Professor*in für Astrophysik sits on the excluded space-science lecturer."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "de-cleanup2026-raumfahrtsystemingenieur",
    "strength": 1,
    "reason": "A broader space-systems exit. Missionssystemingenieur*in sits on this record, which turns mission goals into technical requirements. No mission analyst is stored. The aerospace degree holds this record as its profession."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader public-communication exit. Wissenschaftsjournalist*in sits on this record, which researches and writes for publication. No planetarium director and no science communicator are stored. Technische*r Kommunikator*in writes technical documentation and is a different record."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/7f2761eb-4edc-48ad-9fbf-eed0a0db9a21",
    "strength": 1,
    "reason": "A broader physics exit. No astronomy modelling specialist is stored. The record researches physical models from particles to cosmic phenomena. Astrophysiker*in stays the subject title. The calculation engineer is structural engineering and stays off."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Biochemiker*in stays the scientific title. The chemistry lecturer is excluded."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "de-cleanup2026-biopharmazeutischer-wissenschaftler",
    "strength": 1,
    "reason": "A broader drug-development exit. The record develops medicines made with biological systems, including therapeutic proteins and antibodies. No separate drug-discovery scientist is stored. Pharmakolog*in studies how a substance acts and stays a different record."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/0d93706d-32fd-4de3-aa08-be1003e325da",
    "strength": 1,
    "reason": "A broader analytical-laboratory exit. The record investigates substances with laboratory methods. The general Chemiker*in also carries this title, so that record is not a second link. Biochemiker*in stays the subject title."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. Leiter*in für regulatorische Compliance sits on this record, which takes a product through approval. The finance compliance manager is a different record. Pharmaceutical quality stays the stored Qualitätsspezialist*in Pharma. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/2e8820ba-5b2d-4572-92a1-942dbd02a6d6",
    "strength": 1,
    "reason": "A broader clinical-laboratory exit. No clinical biochemist is stored. Klinische*r Labortechnologe*in and medizinische*r Laborspezialist*in sit on this record. The biomedicine master holds it as the scientific title. Biochemiker*in stays the subject title."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "de-cleanup2026-machine-learning-ingenieur",
    "strength": 1,
    "reason": "A broader machine-learning exit. Machine-Learning-Entwickler*in sits on this record, which builds systems that learn from data. Softwareentwickler*in remains the stored development exit. The computer-linguistics master holds this record."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. No systems biologist is stored. The record does university research. Bioinformatiker*in stays the scientific title."
  },
  {
    "fromId": "stud.bioinformatik.master",
    "toId": "de-cleanup2026-clinical-data-manager",
    "strength": 1,
    "reason": "A broader clinical-data exit. The record runs the capture and validation of data from clinical studies. Data Scientist remains the stored general data exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-oekologe",
    "strength": 1,
    "reason": "A broader ecology exit. The record studies organisms, habitats, and ecosystems. Meeresökologe*in sits on the stored Biolog*in and is not this record. The conservation master holds this record as its scientific title."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-umweltwissenschaftler",
    "strength": 1,
    "reason": "A broader conservation-research exit. No conservation biologist is stored. The record studies natural systems, biodiversity, and human impact. Naturschutzwissenschaftler*in describes forest work and stays off. Ecology remains the proposed Ökolog*in."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader environmental-assessment exit. Umweltgutachter*in sits on this record, which assesses environmental risk and legal requirements for organisations. The conservation and environmental-protection masters hold this record."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-molekularbiologe",
    "strength": 1,
    "reason": "A broader molecular-research exit. The record studies DNA, RNA, proteins, and processes inside cells. Biolog*in stays the scientific title."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a7a74a05-3dd0-46c6-99af-92df8042520c",
    "strength": 1,
    "reason": "A broader microbiology exit. Virologe*in sits on this record, which studies bacteria, fungi, and other microorganisms. The food microbiologist is a different record. Biolog*in stays the scientific title."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Biolog*in stays the scientific title. The biology lecturer is excluded."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on this record, which organises exhibitions. No natural-history curator is stored. Sammlungsmanager*in keeps a collection and is a different record."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record, which researches and writes for publication. The separate business journalist is excluded."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "de-cleanup2026-molekularbiologe",
    "strength": 1,
    "reason": "A broader cell-and-molecular exit. No cell biologist is stored. The record studies processes inside cells, including DNA, RNA, and proteins. The stored Biomedizinische*r Wissenschaftler*in remains the scientific title. Immunolog*in is excluded."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A later regulatory post. The record takes a health product through approval. Pharmaceutical quality stays the stored Qualitätsspezialist*in Pharma. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-advisory exit. The record trains professional users on a manufacturer's device, including its purpose and risks. Medizintechniker*in services the equipment and is a different record."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A university research post. Biomedizinische*r Forscher*in sits on the stored Biomedizinische*r Wissenschaftler*in, which remains the scientific title. This record is the faculty research employee. The biology lecturer is excluded."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-polymerchemiker",
    "strength": 1,
    "reason": "A polymer-research exit. The record synthesizes and modifies polymers and plastics. Makromolekülchemiker*in sits on this record. Chemiker*in remains the stored scientific title. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "No separate materials scientist is stored. This record develops new and improved materials, and its description names that work Materialwissenschaftler*in. Physiker*in für Materialwissenschaften sits on Materialphysiker*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A process-development exit. Ingenieur*in für Prozessentwicklung sits on this record, which designs industrial chemical and physical processes. Chemieprozessingenieur*in sits on the proposed Chemieingenieur*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-chemieingenieur",
    "strength": 1,
    "reason": "A chemical-engineering exit this master is hired into. Chemieprozessingenieur*in sits on this record, which designs manufacturing processes for chemicals and related products. Process development remains the proposed Verfahrensingenieur*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product exit. The record shapes a product range. No chemistry product manager is stored. Technical sales remain the stored industry exit. Catalog seniority 4."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "strength": 1,
    "reason": "A toxicology exit. The record studies how chemical substances affect living organisms. Toxikologe*in also sits on Analytische*r Chemiker*in, whose title sits on the stored Chemiker*in, so this dedicated record is the one link. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-patentreferent",
    "strength": 1,
    "reason": "A patent-drafting exit. The record turns an invention into the technical disclosure a filing needs. Patentagent*in sits on IP-Berater*in, which the chemistry bachelor holds. Patentanwalt*in is a separate legal qualification. Catalog seniority 3."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Forschungschemiker*in sits on the stored Chemiker*in. Hochschuldozent*in and Professor*in are not stored. Catalog seniority 2."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "strength": 1,
    "reason": "A building-energy exit. The record analyses and reduces an organisation's energy use. Chief Sustainability Officer sits on this record, so that title is not a second link. Catalog seniority 2."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-bau",
    "strength": 1,
    "reason": "A construction-sustainability exit. The record coordinates the environmental impact of buildings across their life cycle. Nachhaltigkeitsmanager*in Gebäudemanagement is the other proposed sustainability role. Catalog seniority 4."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-nachhaltigkeitsmanager-immobilien",
    "strength": 1,
    "reason": "A building-portfolio sustainability exit. Nachhaltigkeitsmanager*in Gebäudemanagement and ESG-Manager*in im Gebäudesektor sit on this record. Construction sustainability remains the proposed Nachhaltigkeitsmanager*in Bau. Catalog seniority 4."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 1,
    "reason": "No head of building services is stored. This record plans technical building services. Technischer Gebäudemanager*in sits on the stored Facility Manager*in. The same planning title also sits on Fachplaner*in für Energie- und Gebäudetechnik, so that planner is not a second link. Catalog seniority 3."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "de-cleanup2026-geologe",
    "strength": 1,
    "reason": "A geology exit. Explorationsgeolog*in and Ingenieurgeolog*in sit on this record, which studies the Earth's materials and geological hazards. No ground assessor is stored. Explorationsgeophysiker*in stays on the stored Geophysiker*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "de-cleanup2026-hydrologe",
    "strength": 1,
    "reason": "No hydrogeophysicist is stored. Grundwasserhydrolog*in sits on this record, which studies groundwater and the water cycle. Catalog seniority 2."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in are not stored. Catalog seniority 2."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/febd4100-9a9b-46a0-b964-8623d79d0f32",
    "strength": 1,
    "reason": "An air-quality exit. The record measures and analyses pollutants in the air. Berater*in für Luftqualität sits on this record. Weather forecasting remains the stored Klimatologe*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. The meteorology bachelor holds this record. Catalog seniority 2."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. Hochschuldozent*in and Professor*in are not stored. Catalog seniority 2."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/eee68e13-8248-43bb-a9fb-959832a6c217",
    "strength": 1,
    "reason": "A marine-biology exit. Meeresbiologe*in sits on this record, which studies living organisms and their environment. The biology master holds it as the scientific title. Ozeanograf*in remains the stored profession. Catalog seniority 3."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/13331bd9-0599-47c0-9812-29650c218de3",
    "strength": 1,
    "reason": "A coastal-defence exit. No coastal-protection planner is stored. The record plans dikes, dams, and flood defences. Techniker*in für Hochwasserschutz sits on this record. Catalog seniority 5."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "de-cleanup2026-umweltdatenanalyst",
    "strength": 1,
    "reason": "An environmental-data exit. No marine data analyst is stored. The record evaluates measurements of water, soil, biodiversity, and climate. Quantitative work remains the stored Data Scientist. Catalog seniority 3."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "An environmental-assessment exit. Umweltgutachter*in sits on this record, which assesses environmental risk for organisations and authorities. No offshore assessor is stored. Landscape ecology holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A remote-sensing exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. The oceanography bachelor holds this record. Catalog seniority 2."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this master qualifies for. The record does university research. No polar researcher is stored. Hochschuldozent*in and Professor*in are not stored. Catalog seniority 2."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "de-cleanup2026-verfahrenstechniker-pharma",
    "strength": 1,
    "reason": "A pharmaceutical-process exit. Prozesstechniker*in Pharma sits on this record, which develops and monitors drug-manufacturing processes. Process design remains the stored Verfahrensingenieur*in. Catalog seniority 2."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "de-cleanup2026-lebensmitteltechnologe",
    "strength": 1,
    "reason": "A food-process exit. Lebensmittelverfahrenstechnolog*in sits on this record, which develops and monitors food-production processes. Process design remains the stored Verfahrensingenieur*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "de-cleanup2026-recyclingingenieur",
    "strength": 1,
    "reason": "A recycling-process exit. Verfahrensingenieur*in Recycling sits on this record, which recovers raw materials from waste. Chemical process design remains the stored Verfahrensingenieur*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 1,
    "reason": "A process-safety exit. Ingenieur*in für Arbeitsschutz sits on this record, which reduces technical and organisational risk. Fachkraft für Arbeitssicherheit is the statutory workplace-safety officer and is a different record. Catalog seniority 3."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. No optical-industry representative is stored. Vertriebsingenieur*in sits on this record, which sells technical products and explains them. The bachelor holds this role. Außendienstmitarbeiter*in is general field sales and is a different record."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. Technische*r Vertriebsberater*in sits on this record, which sells technical products and explains them. No reagent adviser and no laboratory-supply clerk are stored. The bachelor holds this role."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader industry-sales exit. Technische*r Vertriebsberater*in sits on this record, which sells technical products and explains them. No life-science sales specialist is stored. The bachelor holds this role."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Brewery technology is sold to plants. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises on the choice. No medical-device sales engineer is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises on the choice. No wood-materials sales engineer is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Scientific products are part of this master. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and explains them. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and advises customers on the fit. Vertriebstechniker*in is the heavy-vehicle sales record. The bachelor holds this role."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit. The bachelor holds this role."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit. No marine-equipment seller is stored. The bachelor holds this role."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers on the fit. No automation-sales engineer is stored. The bachelor holds this role."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader sales exit. Vertriebsingenieur*in sits on this record, which sells technical systems and advises customers. No textile-machinery seller is stored. The bachelor holds this role."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No materials-handling sales engineer is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No environmental-technology sales role is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No plant-engineering sales role is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No building-services sales engineer is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werken-technisch-technologie.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Technische*r Vertriebsberater*in sits on this record. Materials and technical products are part of this master. The bachelor holds this role."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record. No materials-sales role is stored. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-technischer-vertriebsmitarbeiter",
    "strength": 1,
    "reason": "A broader technical-sales exit. Vertriebsingenieur*in sits on this record, which sells technical products and systems. The stored industrial engineer remains the professional title. The bachelor holds this role. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 1,
    "reason": "A broader plant-permit exit. The record watches air, noise, and vibration from a facility. Waste plants are part of this master."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "de-cleanup2026-umweltbeauftragter",
    "strength": 1,
    "reason": "A broader environmental-compliance exit. Umweltschutzbeauftragte*r sits on this record. The record keeps an organisation inside environmental rules. Waste law and plant operation are part of this master."
  },
  {
    "fromId": "stud.abfallwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. This record leads an organisation's sustainability work. The policy manager and the food, construction, and property sustainability managers are different records."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wissenschaftsjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museums and excavation sites hire this master to guide visitors."
  },
  {
    "fromId": "stud.aegyptologie.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archival exit. Archivar*in sits on this record. The archival bachelor holds it as the usual exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this regional bachelor. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.afrikanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this master."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "de-cleanup2026-lebensmittelwissenschaftler",
    "strength": 1,
    "reason": "A broader food-science exit. Crop biology is hired into food research."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "de-cleanup2026-precision-farming-spezialist",
    "strength": 1,
    "reason": "A broader digital-agriculture exit. The bachelor covers the biology that precision farming applies."
  },
  {
    "fromId": "stud.agrarbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/6140be85-2d45-44b2-b0ba-412aadcead1e",
    "strength": 1,
    "reason": "A broader genetics exit. Breeding and molecular work hire this master. The qualifying biologist title stays on the master."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 1,
    "reason": "A broader crop-production exit. Agronom*in für Pflanzenproduktion sits on this record. The crop-production bachelor holds it as the usual exit. Crop production is part of this master."
  },
  {
    "fromId": "stud.agrarwissenschaft-landwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e1fdca51-a0e1-4bea-822f-82a090ece780",
    "strength": 1,
    "reason": "A broader livestock-advice exit. The animal-production bachelor holds this record as the usual exit. Livestock is part of this master."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later cultural-events post. Kulturveranstaltungskoordinator*in sits on this record. No cultural-event assistant is stored. Readings and festivals use this work."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. No journalism traineeship is stored. The communication bachelor holds Journalist*in as a usual exit."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader copywriting exit. Texter*in sits on this record. The catalog record titled Texter*in writes song lyrics."
  },
  {
    "fromId": "stud.allgemeine-literaturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader language-service exit, added beside translation. Spoken interpreting is a different occupation."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with language hires this master."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-writing exit. Technische*r Redakteur*in sits on this record."
  },
  {
    "fromId": "stud.allgemeine-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader copywriting exit. Texter*in sits on Werbetexter*in. The catalog record titled Texter*in is a lyricist."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage exit. The record documents and conserves historic buildings and sites. Ancient places and material sources are part of this master."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museumsführer*in, Stadtführer*in, and Burgführer*in sit on this record. Reiseleiter*in on the tourism manager is a tour representative, a different record."
  },
  {
    "fromId": "stud.alte-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/bcba793e-44fe-45eb-b0fb-56772529cbab",
    "strength": 1,
    "reason": "A junior editorial post. This record supports an editorial desk. Redakteur*in is already stored on this master. The same assistant title also sits on Lektor*in, a different record."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.amerikanistik-amerikakunde.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A later policy post. Politikberater*in sits on this record. Political culture is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 1,
    "reason": "A broader digital exit. The program includes digital realization."
  },
  {
    "fromId": "stud.angewandte-kunst.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. The computer-linguistics bachelor holds this as the usual exit."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with language hires this master."
  },
  {
    "fromId": "stud.angewandte-sprachwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 2,
    "reason": "Technical communication is a usual exit. Technische*r Redakteur*in sits on this record, and professional communication is part of the subject."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "de-cleanup2026-umweltwissenschaftler",
    "strength": 1,
    "reason": "A broader environmental exit. Environmental systems are one application of this master."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. Assessing interventions is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "strength": 1,
    "reason": "A later process post. Modeling how a system changes is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.angewandte-systemwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 2,
    "reason": "Data analysis is a usual professional exit. The subject teaches data analysis and the assessment of interventions. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Dozent*in für Erwachsenenbildung sits on this record. The German-as-a-foreign-language degrees hold it as the usual exit. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.anglistik-englisch.master",
    "toId": "http://data.europa.eu/esco/occupation/47e81c7f-2d04-4a60-a8ff-9913c36d8344",
    "strength": 1,
    "reason": "A broader commercial-language exit. No international marketing assistant is stored. The record supports marketing work. English is a working language of that work."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops from a collection. Human evolution and biological diversity are part of this master."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "de-cleanup2026-praeparationstechnischer-assistent",
    "strength": 1,
    "reason": "A broader laboratory exit. The record prepares biological and medical specimens for research, teaching, and display. The medical laboratory assistant is excluded. Biologielaborant*in is an apprenticeship."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "strength": 1,
    "reason": "A broader clinical-research exit. The record supports the running of clinical studies. Clinical Research Associate is already stored and is the monitoring record."
  },
  {
    "fromId": "stud.anthropologie-humanbiologie.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Wissenschaftsjournalist*in sits on this record. The communication bachelor holds it as a usual exit. Human biology is the subject matter."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.arabisch-arabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with texts hires this master."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. This record advises in schools and higher education. The same title also sits on Berufsberater*in, which this master already holds."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader benefits exit. Leistungsberater*in sits on this record. No benefits clerk is stored. Public benefits and the law behind them are part of this master."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Berater*in für Rehabilitation sits on this record. No vocational-rehabilitation adviser of the employment service is stored. Social support is part of this master."
  },
  {
    "fromId": "stud.arbeits-und-sozialverwaltung-berufsberatung.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record. Advising people about work is part of this master. The work-studies bachelor holds the same record."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. School teaching of this subject stays on the Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. The catalog has no Bildungsreferent. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wirtschaftsjournalist*in sits on Journalist*in. The separate business-journalist record is excluded."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record. The world of work is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "strength": 1,
    "reason": "A broader placement exit. No employer-service adviser of the employment agency is stored. Vermittler*in für Arbeitsplätze sits on this record. The record connects employers with candidates. Working with firms is part of this master."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/4c40c1e8-0584-4a77-8ca3-ec82538f9488",
    "strength": 1,
    "reason": "A broader benefits exit. Leistungsberater*in sits on this record. No unemployment, benefits, or pension clerk is stored. The social-insurance clerk is an apprenticeship, and the social-insurance administrator is excluded. Benefit law is part of this master."
  },
  {
    "fromId": "stud.arbeitsverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. No labour-market statistics assistant is stored. The catalog statistician is the assistant statistical role. Labour-market figures are part of this master."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in, Restaurierungstechniker*in, and Artefaktkonservator*in sit on the record titled Kunstvermittler*in. The restoration master holds this record as the profession. No restoration assistant is stored."
  },
  {
    "fromId": "stud.archaeologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museumsführer*in, Stadtführer*in, and Burgführer*in sit on this record. The record interprets cultural and natural heritage on site. Material remains and places are part of this master."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "de-cleanup2026-umweltchemiker",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Fachchemiker*in für Umweltanalytik sits on this record. The record analyzes air, water, soils, and sediments in the laboratory. The same Umweltanalytiker*in title also sits on the air-quality analyst and the environmental scientist, which are different records."
  },
  {
    "fromId": "stud.archaeometrie.master",
    "toId": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30",
    "strength": 1,
    "reason": "A broader scientific-data exit. Forschungsdatenwissenschaftler*in sits on this record. Datenanalyst*in is business analysis and is a different record. The geophysics bachelor holds this record. Laboratory measurement is part of this master."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record designs the metadata that makes a source findable. No metadata specialist is stored. Thesaurus-Manager*in sits on Bibliothekar*in. The information-science bachelor holds this record."
  },
  {
    "fromId": "stud.archiv-und-bibliothekswesen.master",
    "toId": "de-cleanup2026-informationsmanager",
    "strength": 1,
    "reason": "A broader information-management exit. Informationsmanagement-Spezialist*in sits on this record. The record organizes how an organisation captures, structures, and shares information. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A broader library exit. The eight suggestions sit on stored or excluded records, so this neighboring profession is the added link. Bibliothekar*in, Assistenzbibliothekar*in, and Bibliothekar*in für elektronische Ressourcen sit on this record. The archive-and-library bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.archiv-und-dokumentationswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-documentation exit. Dokumentationsspezialist*in sits on this record, which turns specialist knowledge into usable documentation. Indexing and metadata stay on the stored Dokumentar*in. The eight specialist titles in the list do not open a further record."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.asiatische-sprachen-und-kulturen-asienwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts hires this master."
  },
  {
    "fromId": "stud.astrophysik-und-astronomie.master",
    "toId": "http://data.europa.eu/esco/occupation/b176e5d7-1f94-495c-907f-80a7f61aed59",
    "strength": 1,
    "reason": "A broader earth-observation exit. Analyst*in für Fernerkundungstechnologie sits on this record, which reads the surface from satellites, aircraft, and drones. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.augenoptik.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A later purchasing exit. No optical buyer is stored. The record buys goods for an organisation. Technical sales remain the stored industry exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 1,
    "reason": "A broader school-support exit. Sozialpädagog*in an Schulen sits on this record. The school-pedagogy master holds it. The general Sozialpädagog*in is a different record and stays the social-pedagogy profession. Inclusive learning settings are part of this master."
  },
  {
    "fromId": "stud.auslaenderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit. The integration-course licence is an additional qualification. Language acquisition is part of this master."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.aussereuropaeische-sprachen-und-kultur-in-ozeanien-und-amerika.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts and sources hires this master."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.auswaertige-angelegenheiten.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Politikjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader regional-analysis exit. No analyst for the Baltic region is stored. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.baltistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master. The master stores the same kind of work on Redakteur*in."
  },
  {
    "fromId": "stud.bauingenieurwesen-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-control exit. Bauüberwachungsbeauftragte*r sits on this record. The record checks compliance with building regulations. The architecture bachelor holds it."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "de-cleanup2026-fachkraft-arbeitssicherheit",
    "strength": 1,
    "reason": "A broader safety exit. The record assesses hazards and organises workplace safety. Ingenieur*in für Bergbaugesundheit und -sicherheit is excluded. Mine rescue is not a separate record. Sicherheitsingenieur*in is a different engineering-safety record."
  },
  {
    "fromId": "stud.bergbau-bergtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/df66a6e6-2130-4932-8aaf-263dafa569fa",
    "strength": 1,
    "reason": "Operative production leadership is a field of this master. Produktionsingenieur*in im Bergbau sits on this record. Bergbauingenieur*in is already stored and also carries planning and blasting titles. The catalog ranks this production role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader vocational-guidance exit. Berufsberater*in für Schulen and Mentor*in für vorherige Lernprozesse sit on this record. No chamber career adviser is stored. The work-studies master holds this record as a usual exit. The excluded employment-integration adviser also carries Berufsberater*in."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.master",
    "toId": "http://data.europa.eu/esco/occupation/2a04a1df-a3b9-403e-a245-e7f93fdddd44",
    "strength": 1,
    "reason": "A broader office exit. The record includes a multilingual secretary. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 2,
    "reason": "Account management is a usual commercial exit from this master. Großkundenbetreuer*in and Geschäftskundenmanager*in sit on this record. No separate account manager is stored. The ICT account manager is excluded. Bankkundenberater*in advises bank customers and is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader securities-analysis exit. Wertpapieranalyst*in and Aktienanalyst*in sit on this record. The record researches securities for investment decisions. Finance is part of this master. Financial Data Analyst analyses company figures and is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 2,
    "reason": "Purchasing is a usual exit from this master. Einkaufsleiter*in and the procurement officer sit on this record. The record buys the goods and services an organisation needs. Public procurement is a different record."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 2,
    "reason": "Marketing is a usual exit from this master. Marketingdirektor*in sits on this record. The record develops and runs a company's marketing. Marketing is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 2,
    "reason": "Sales management is a usual exit from this master. Vertriebsleiter*in sits on this record. The record builds sales strategy and leads the sales staff. The stored title Vertriebsmanager*in is excluded and manages distribution. The catalog ranks this role at seniority 5."
  },
  {
    "fromId": "stud.betriebswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektmanager*in and Projektleiter*in sit on this record. The record leads a project from the idea to delivery. IT Projektmanager*in is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.bildende-kunst-grafik.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in sits on this record. The catalog title is Kunstvermittler*in, and that title is the art restorer."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader exhibition exit. No exhibition designer is stored. Ausstellungsmanager*in sits on this record."
  },
  {
    "fromId": "stud.bildhauerei-plastik.master",
    "toId": "http://data.europa.eu/esco/occupation/7a18e959-44fe-49ae-9757-124f46a7487c",
    "strength": 1,
    "reason": "A broader stage exit. No set designer is stored. Bühnenbildner*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "de-cleanup2026-umweltchemiker",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Fachchemiker*in für Umweltanalytik sits on this record, which analyzes air, water, soils, and biological samples. Umweltanalytiker*in also sits on the environmental scientist and the air-quality analyst, which are different records."
  },
  {
    "fromId": "stud.biochemie.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. No life-science editor is stored."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later food-quality exit. The record runs the quality system of a food producer. Pharmaceutical quality is already stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader water-resources exit. The record studies surface water and groundwater and plans their use. No aquatic ecologist is stored. The water-management degrees hold this record as the profession."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltpädagog*in and Umweltbildner*in sit on this record. The nature-conservation bachelor holds it. The zoo educator is excluded. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.biologie.master",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A broader collection exit. Museumstechniker*in and Museumwissenschaftler*in sit on this record, which cares for collections in museums and scientific institutions. No natural-history assistant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "de-cleanup2026-pharmakovigilanz-spezialist",
    "strength": 1,
    "reason": "A broader drug-safety exit. Fachkraft für Pharmakovigilanz sits on this record, which assesses reports of suspected side effects. The pharmacy examination holds it. Life-science degrees lead there as well."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-system exit. Qualitätsmanagementbeauftragte*r sits on this record, which runs quality systems for products and processes. Pharmaceutical quality is already stored. No medical-device quality manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.biomedizin.master",
    "toId": "http://data.europa.eu/esco/occupation/82b5c6dc-6a4d-4415-80d8-5cfedfc54de7",
    "strength": 1,
    "reason": "A study-support exit. The record supports clinical drug trials. Clinical Research Associate remains the stored monitoring exit. The catalog ranks the role at seniority 1."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader food-product exit. The record develops food products and recipes. Enzyme development sits on the stored Biotechnolog*in. No enzyme product developer is stored."
  },
  {
    "fromId": "stud.biotechnologie.master",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. Prozessvalidierungsingenieur*in sits on this record, which checks that processes keep meeting their requirements. No junior validation engineer is stored."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader inspection exit. Hygienic production and analysis are part of this master. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Running the brewhouse and filling is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later quality post. Quality control is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.brauwesen-getraenketechnologie.master",
    "toId": "http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268",
    "strength": 1,
    "reason": "A later plant post. Operating a beverage plant is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 1,
    "reason": "A broader public-administration exit. Diplom-Verwaltungswirt*in sits on this record. The defense-administration record is excluded."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/3327a087-cd36-4b02-ac1b-6455f59f9312",
    "strength": 1,
    "reason": "A broader correctional exit. Prison service is part of the justice field of this subject group."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/5793c124-c037-47b2-85b6-dd4a705968dc",
    "strength": 2,
    "reason": "Uniformed police service is a usual exit of the police track. Polizeikommissar*in is excluded. Detective work is stored on Kriminalpolizist*in."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/5e175ee2-6b07-4f1d-8f5e-962c36ab7bb6",
    "strength": 1,
    "reason": "A broader judicial-enforcement exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/5f16819d-50b9-475b-a2d8-607ee6d99a9d",
    "strength": 1,
    "reason": "A broader customs exit. Border and customs control are adjacent to the police track. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.bundeswehr-justiz-und-polizei.master",
    "toId": "http://data.europa.eu/esco/occupation/c66b4569-09aa-4d8d-93d9-ac9b9176655d",
    "strength": 1,
    "reason": "A broader private-security exit. Security advice is adjacent to the police track. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/09a40a9a-2b60-422c-abe4-96d829bc27df",
    "strength": 1,
    "reason": "A broader conservation exit. Restaurator*in sits on this record. The catalog title is Kunstvermittler*in, and that title is the art restorer."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. Byzantine art and material culture are part of this master. The master holds Historiker*in as the scholarly title."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Wissenschaftsjournalist*in sits on Journalist*in."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Museums and historic sites hire this master to guide visitors."
  },
  {
    "fromId": "stud.byzantinistik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archival exit. Archivar*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.caritaswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Personal and crisis counseling hire this master. The protected social-worker title stays on the social-work degree. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this record. The record carries engineering designs onto the production floor. The process-engineering specialist is a different record and is the Verfahrensingenieur*in link."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet the required standard. Metallurgy and materials degrees hold it. The automotive quality engineer is a different record. Quality of the production process is part of this master."
  },
  {
    "fromId": "stud.chemie-ingenieurwesen-chemieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 1,
    "reason": "A broader plant-safety exit. Ingenieur*in für Arbeitsschutz and Umwelt- und Sicherheitsingenieur*in sit on this record. The record reduces technical and organisational risk in a plant. Sicherheitstechniker*in installs alarm systems and is a different record. Fachkraft für Arbeitssicherheit runs the statutory workplace-safety system and is a different record."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality-system exit. Qualitätssicherungsmanager*in sits on this record. Pharmaceutical quality is already stored. Chemiker*in stays on the master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "strength": 1,
    "reason": "A broader formulation exit. Chemiker*in für Formulierungsentwicklung sits on this record, which develops cosmetic formulas. Coatings and detergents have no formulation record of their own. The chemical-applications specialist who carries product formulation is excluded."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/5a8835bf-65c7-48e3-ab2f-7ad98b3fdb59",
    "strength": 1,
    "reason": "A broader intellectual-property exit. The record advises on patents and other rights. Patentsachbearbeiter*in sits on the patent-clerk apprenticeship. Patentanwalt*in is a separate legal qualification."
  },
  {
    "fromId": "stud.chemie.master",
    "toId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "strength": 1,
    "reason": "A broader application-support exit. Ingenieur*in für Anwendungstechnik sits on this record, which helps customers use a technical product. Technical sales remain the stored industry exit."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "strength": 1,
    "reason": "A broader connected-device exit. The record builds systems in which devices exchange data. Connecting devices is part of this master. Industrial IoT Engineer is a different record for factory systems."
  },
  {
    "fromId": "stud.computer-und-kommunikationstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader software exit. Softwareingenieur*in sits on this record. The informatics bachelor holds it as the profession. This bachelor is built around computer systems and communication. Software is part of that work."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/092fdeeb-a76f-4ed2-b248-90fd6eaaffef",
    "strength": 1,
    "reason": "A broader search exit. SEO-Spezialist*in sits on this record, which improves how pages rank in search results. No search-quality analyst and no information-retrieval engineer are stored."
  },
  {
    "fromId": "stud.computerlinguistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. No language-technology editor is stored."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.daenisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/07b91f36-8272-493a-8e1c-5625e77efe68",
    "strength": 1,
    "reason": "A broader stage-performance exit. Bühnentänzer*in sits on this record. Dance teaching stays on the dance-pedagogy degrees. Stage performance is part of this master."
  },
  {
    "fromId": "stud.darstellende-kunst-buehnenkunst-regie.master",
    "toId": "http://data.europa.eu/esco/occupation/189a337d-f6fb-44e2-9e7a-bc27b7b76e0e",
    "strength": 1,
    "reason": "A broader movement exit for the stage. Theaterchoreograf*in sits on this record. The record designs movement for a production. The dance-pedagogy master holds it. Staging a production is part of this master."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. The record revises texts for clarity and language. German studies hold it as a usual editorial exit. Lehrbuchautor*in sits on Autor*in, which the master of this subject holds."
  },
  {
    "fromId": "stud.deutsch-als-fremdsprache-oder-als-zweitsprache.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader learning-content exit. E-Learning-Autor*in sits on this record, which turns specialist knowledge into usable material. No language-app creator is stored. Social Media Content Creator is a different record."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A migration-counseling exit. Flüchtlingsberater*in and Fachkraft für Migrationssozialarbeit sit on this record. Sozialarbeiter*in stays on the social-work degree. Catalog seniority 2."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 2,
    "reason": "Organizing diaconal services is a usual exit. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/39e9fc8f-02bd-4577-b603-2dc96204ce74",
    "strength": 1,
    "reason": "No neighborhood manager is stored. This record works on local community development. Sozialarbeiter*in für Gemeinwesenentwicklung sits on it, while Sozialarbeiter*in as the profession stays on the social-work degree. Catalog seniority 4."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 1,
    "reason": "A broader counseling exit. Personal and crisis counseling hire this master. The protected social-worker title stays on the social-work degree. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "strength": 1,
    "reason": "No Jugendreferent*in is stored. This record directs youth programmes. The religious-education bachelor holds the same record. Catalog seniority 5."
  },
  {
    "fromId": "stud.diakoniewissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c2e6609d-0abe-4a38-b295-e06edbd52e82",
    "strength": 1,
    "reason": "A fundraising exit. Fundraiser*in and Non-Profit-Fundraiser*in sit on this record. Fundraising does not sit on the stored NGO-Programmmanager*in. Catalog seniority 4."
  },
  {
    "fromId": "stud.dirigieren.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader music-teaching exit. Musikschullehrer*in sits on this record. The music-pedagogy degrees hold it as the profession. Rehearsal work with musicians is part of this master. School music teaching also sits on this record."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Running print production is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Quality of the printed product is part of this master. The catalog ranks the role at seniority 4. The master stores the technical quality exit on Qualitätsingenieur*in."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process-engineering exit. Print processes and machinery are part of this master."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/54ffd31f-ed90-4af4-b877-cd246351ad39",
    "strength": 2,
    "reason": "Prepress is a usual professional exit. Prepress-Spezialist*in sits on this record. The subject teaches prepress."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 1,
    "reason": "A broader packaging-design exit. Verpackungsdesigner*in sits on this record. The food-and-drink packaging technologist is a different occupation."
  },
  {
    "fromId": "stud.druck-und-reproduktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c6bd511a-d966-4df9-a48e-4f800354f268",
    "strength": 1,
    "reason": "A later plant post. Operating a print plant is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "de-ausbildung-gold-silberschmied",
    "strength": 1,
    "reason": "A broader workshop exit. Goldschmied*in sits on this record. The catalog record is the apprenticeship."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef",
    "strength": 1,
    "reason": "A broader accessory-design exit. Accessoire-Designer*in sits on this record."
  },
  {
    "fromId": "stud.edelstein-und-schmuckdesign.master",
    "toId": "http://data.europa.eu/esco/occupation/7706342e-c07b-41d3-bc2e-e5c6e96f016f",
    "strength": 1,
    "reason": "A broader bench-jewelry exit. Edelsteinmontierer*in sits on this record."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "strength": 1,
    "reason": "A broader automation exit. Ingenieur*in für Automatisierungssysteme sits on this record. The mechatronics degrees hold it as the profession. Control of electrical energy is part of this master."
  },
  {
    "fromId": "stud.elektronische-energietechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A broader commissioning exit. The record brings newly installed plants and technical systems into safe operation. Elektroingenieur*in also sits on this record. The interdisciplinary engineering bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-systems exit. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. The computer-and-communications bachelor holds it as a usual exit. Embedded systems are part of this master."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet the required standard. No electronics quality engineer is stored. The chemical-engineering bachelor holds this record. Measurement and components are part of this master."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/5791a961-4717-4230-a245-a4082a675f04",
    "strength": 1,
    "reason": "A broader automation exit. Ingenieur*in für Automatisierungssysteme sits on this record. The mechatronics degrees hold it as the profession. Control of electrical systems is part of this master."
  },
  {
    "fromId": "stud.elektrotechnik-elektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A broader commissioning exit. The record brings installed technical systems into safe operation. Elektroingenieur*in also sits on this record. The electronic-energy bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-energietechnik",
    "strength": 1,
    "reason": "A broader renewable-power exit. Ingenieur*in für erneuerbare Energiesysteme sits on this record. No renewable-energy engineer is stored as its own title. The regenerative-energy bachelor holds it. Verfahrensingenieur*in remains the stored process-engineering exit."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A later efficiency post for industrial plants. Energieeffizienzexpert*in sits on this record, which coordinates measures for buildings, industrial plants, and organisations. No industrial energy-efficiency engineer is stored. Ingenieur*in für Energieeffizienz sits on the domestic energy adviser. The metallurgy master holds this manager. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.energieverfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this manufacturing record. The chemical-engineering bachelor holds it. Prozessingenieur*in as a process title sits on the stored Verfahrensingenieur*in and stays there."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health exit. Leiter*in betriebliches Gesundheitsmanagement sits on this record, which runs an employer's health programme. No general health adviser is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-instruction exit. The record explains a manufacturer's device to professional users. Advice on using aids sits on the proposed Fachberater*in für assistive Technologien."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader workplace-design exit. The record designs equipment, furniture, and systems for safety, health, and efficiency. No ergonomics adviser is stored. The anthropology bachelor holds it. Ergotherapeut*in remains the stored profession."
  },
  {
    "fromId": "stud.ergotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/4e82464b-e9d7-4d51-9116-294ab40c5169",
    "strength": 1,
    "reason": "A broader assistive-technology exit. Techniker*in für assistive Technologien and Gutachter*in für assistive Technologien sit on this record, which helps people use technical aids. Ergotherapeut*in remains the stored profession."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "Official food control is a usual neighboring exit. Fachkraft für Lebensmittelüberwachung sits on this record, which inspects food businesses. The brewing bachelor holds it."
  },
  {
    "fromId": "stud.ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/33fe4c90-c4fd-4860-bdc5-24fcab16f45a",
    "strength": 1,
    "reason": "A broader food-analysis exit. Lebensmittelwissenschaftler*in und -technologe*in sits on this record, which applies chemistry and microbiology to the safety and quality of food. No food scientist is stored as its own title."
  },
  {
    "fromId": "stud.erwachsenenbildung-und-ausserschulische-jugendbildung.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. The social-studies master holds it as the usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Bereich Kinder- und Jugendhilfe sits on this record, which accompanies children and young people in residential care. No general youth-welfare officer is stored."
  },
  {
    "fromId": "stud.erziehungswissenschaften-paedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/fa4a3b52-990c-44eb-a912-490f5d689400",
    "strength": 1,
    "reason": "A broader social-pedagogy exit. Fachkraft für Sozialpädagogik sits on this record. Social work holds it as the profession. Bildungsberater*in remains the stored counseling exit. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader civic exit. Applied ethics includes work in civil society. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education exit. The catalog has no Bildungsreferent. School teaching stays on the Staatsexamen. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A broader sustainability exit. No CSR officer is stored. Manager*in für Unternehmensverantwortung is excluded. Applied ethics includes this field. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Politikberater*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ethnologie.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. The social-studies master holds it as the usual exit. Power and society are part of this master. School teaching stays on the Staatsexamen."
  },
  {
    "fromId": "stud.europaeische-ethnologie-und-kulturwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "de-cleanup2026-logistikmanager",
    "strength": 1,
    "reason": "A later logistics post. Supply-Chain-Logistikmanager*in sits on this record. The separate Supply Chain Manager record is titled supply chain assistant and is not this link. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A later consulting post. Berater*in für Geschäftsprozesse sits on this record. The exact title Unternehmensberater*in sits on the corporate lawyer and the public-funding adviser. Managementberater*in sits on the stored Business Analyst*in. The business master holds this consultant. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.europaeische-wirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a7594892-ff23-4e2a-aedf-2f967ebca15c",
    "strength": 1,
    "reason": "A later international-sales post. International Sales Manager*in sits on this record. No international sales staff role is stored. The business bachelor holds it as a usual exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader project exit. Education work in an NGO, foundation, or association hires this master. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The Protestant theology bachelor holds it. The catalog ranks the role at seniority 4. Fundraising and public relations are not separate links."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a",
    "strength": 1,
    "reason": "Coordination of church youth work is a field of this master. No Jugendreferent*in is stored. This record directs youth programmes. The catalog ranks it at seniority 5, so the link is the later title. Streetworker*in is outreach and stays off. The protected social-pedagogy title stays on its own bachelor."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A museum-education exit. The record develops tours and workshops for a collection. Kunstvermittler*in in the catalog is the art restorer. Catalog seniority 3."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader welfare exit. Church welfare work hires this master. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A cultural-management exit for church and cultural institutions. The record organises cultural projects and organisations. Kulturveranstaltungsmanager*in is a different record. Catalog seniority 5."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses the energy use of buildings. Energy and sustainability of property are part of this master."
  },
  {
    "fromId": "stud.facility-management.master",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Technische*r Instandhaltungsmanager*in sits on this record. Maintenance of buildings is part of facility management. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader electronics exit. The record develops hardware and firmware for control units, including vehicle control units. No vehicle-electronics engineer is stored. Kfz-Elektriker*in repairs vehicle electronics and stays off. Elektromobilitätsingenieur*in is the electric-drive record."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-kfz-sachverstaendiger",
    "strength": 1,
    "reason": "A later assessment exit. Kfz-Gutachter*in and Fahrzeugsachverständige*r sit on this record, which judges damage, technical condition, and vehicle value. Official inspection is the separate Prüfingenieur*in link."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-pruefingenieur",
    "strength": 1,
    "reason": "A later inspection exit. Prüfingenieur*in Kfz sits on this record, which carries the engineering judgement in an official vehicle test. Fahrzeugprüfer*in is the inspection specialist without that engineering title and stays off."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "de-cleanup2026-qualitaetsingenieur-automobil",
    "strength": 2,
    "reason": "A usual quality exit in vehicle development and production. Qualitätsingenieur*in Fahrzeugbau and Qualitätssicherungsingenieur*in Automobil sit on this record. The general Qualitätsingenieur*in is a different record."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/5979893a-0a30-447b-8f33-1ea405600583",
    "strength": 2,
    "reason": "A usual powertrain exit. Ingenieur*in für automotive Antriebssysteme and Ingenieur*in für Antriebssysteme sit on this record. The record develops the systems that drive a vehicle. Maschinenbauingenieur*in remains the stored broader exit."
  },
  {
    "fromId": "stud.fahrzeugtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. Sales Engineer*in für leichte Fahrzeuge and Sales Engineer*in für schwere Fahrzeuge sit on this record. The record matches technical products to customer requirements."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-process exit. Ingenieur*in für Fertigungsprozesse and Produktionsingenieur*in sit on this manufacturing record. No microfabrication engineer is stored. Prozessingenieur*in also sits on Verfahrensingenieur*in, which is chemical process engineering and stays off."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard. No precision-manufacturing quality engineer is stored. Qualitätsingenieur*in Automobil is the vehicle record."
  },
  {
    "fromId": "stud.feinwerktechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 2,
    "reason": "A usual sensor exit. Entwicklungsingenieur*in für Sensoren and Ingenieur*in für Aktuatoren und Sensoren sit on this record. The record designs sensors and sensor systems. Drives and sensors are part of this master."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Leiter*in Instandhaltung sits on this record, which owns inspection and repair of production plants. No maintenance engineer is stored. Instandhaltungstechniker*in is the vocational service role. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader logistics-planning exit. Materialflussplaner*in and Logistikprozessplaner*in sit on this record. No production-logistics planner is stored. The organization of production flows is part of this master."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 2,
    "reason": "A usual planning exit. Fertigungsplaner*in and Arbeitsplaner*in sit on this record, which turns orders into production schedules. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 2,
    "reason": "A usual production-engineering exit. Produktionsingenieur*in and Ingenieur*in für Fertigungsprozesse sit on this record. Fertigungsingenieur*in remains the stored profession. The chemical Verfahrensingenieur*in also carries Prozessingenieur*in and stays off."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials, goods, and services for an organization. No technical buyer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.fertigungstechnik-produktionstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 2,
    "reason": "A usual quality exit. Qualitätssicherungsingenieur*in sits on this record. Quality of products and processes is part of this master. Qualitätsingenieur*in Automobil stays on vehicle engineering."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader motion-graphics exit. Motion-Graphics-Designer*in sits on this record, which designs moving graphics for film, television, and digital media. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader digital-content exit. Content-Produzent*in and Social Content Producer sit on this record, which makes short-form content for digital platforms. No corporate-video producer is stored. Filmproduzent*in is a different record."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader sound exit. Toningenieur*in and Soundtechniker*in sit on this record, which records and processes sound. Boom-Operator*in is excluded. The production job Aufnahmeleiter*in is not this record's work."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A production-support exit. Regieassistent*in and Assistenz der Filmregie sit on this record, which organises film and television shoots. Assistenz der Regie is a second, excluded record. Theatre studies hold this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.film-und-fernsehen.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits content for an audience. No television editor and no editorial traineeship are stored. Video- und Filmredakteur*in remains the stored cutting exit. Journalist*in is a different record."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "de-cleanup2026-geldwaesche-spezialist",
    "strength": 1,
    "reason": "A broader financial-crime exit. Geldwäschebeauftragte*r and Spezialist*in für Geldwäscheprävention sit on this record. The record reviews transactions for money laundering. Examination of financial matters is part of this master."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21",
    "strength": 1,
    "reason": "A broader audit exit. Interne*r Prüfer*in sits on this record, which examines financial records. No internal-audit officer of a tax authority is stored. The separate Wirtschaftsprüfer*in record values companies and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.finanz-zoll-und-steuerverwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/50e00fda-ac7c-4bc5-9f19-69a33ff3d6e7",
    "strength": 1,
    "reason": "A broader tax-policy exit. The record studies tax systems and their effects. Steuerinspektor*in and Steuerprüfer*in sit on Steuerberater*in, which stays off this civil-service degree. An unrelated military title also sits on this record. Catalog seniority 4."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Cultural institutions hire this master. The catalog ranks the role at seniority 5, so the link is the later title."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/4874fa37-0cd1-4a68-aed8-a838851f242d",
    "strength": 1,
    "reason": "A broader language-technology exit. Ingenieur*in für Sprachtechnologie sits on this record. The computer-linguistics bachelor holds it as the usual exit."
  },
  {
    "fromId": "stud.finno-urgistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. Regional cultures are part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 2,
    "reason": "A usual translation exit. Wirtschaftsübersetzer*in and Übersetzungsprojektmanager*in sit on this record, which translates written documents. No specialist translator is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record, which teaches practical use of a language. No language trainer is stored. Upper-secondary teaching of French is on the master."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No France-specific guide is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.franzoesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. No export clerk for francophone markets is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "de-ausbildung-gaertner",
    "strength": 1,
    "reason": "A broader landscape-construction exit. Landschaftsgärtner*in sits on this record. The catalog record is the apprenticeship. No separate site manager for landscape construction is stored."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "de-cleanup2026-pflanzenbauingenieur",
    "strength": 2,
    "reason": "Horticultural engineering is a usual exit. No horticultural engineer is stored. Crop-production engineering is this record."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "http://data.europa.eu/esco/occupation/4552095e-3396-4831-86ad-4fc34ec39a19",
    "strength": 1,
    "reason": "A later holding post. Running a nursery or greenhouse is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gartenbau.master",
    "toId": "http://data.europa.eu/esco/occupation/6a3d3d28-0ab6-49b0-9a32-697e5e104bf1",
    "strength": 1,
    "reason": "A broader plant-science exit. No plant breeder is stored. Pflanzenwissenschaftler*in sits on this record."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "de-cleanup2026-praeparationstechnischer-assistent",
    "strength": 1,
    "reason": "A broader preparation exit. Wissenschaftliche Präparator*in sits on this record, which prepares fossils and minerals for research and exhibition. The animal taxidermist is a different record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geologie-palaeontologie.master",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. Techniker*in für geophysikalische Daten sits on this record, which collects and tests rock and soil samples. No geophysics measurement technician is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.geooekologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Umweltbildner*in sits on this record, which teaches environmental practice to groups. No separate environmental educator is stored."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "http://data.europa.eu/esco/occupation/92b7a42c-b437-4412-ac21-1a750883cf21",
    "strength": 1,
    "reason": "A broader geothermal exit. Geothermie-Techniker*in sits on this record, which works on geothermal plants and heating systems. No geothermal assistant is stored."
  },
  {
    "fromId": "stud.geophysik.master",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. Techniker*in für geophysikalische Daten and Probengeologe*in sit on this record, which collects and tests rock and soil. Feldseismologe*in sits on Geophysiker*in, which stays on the master. The geology bachelor holds this record."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "de-cleanup2026-umweltberater",
    "strength": 1,
    "reason": "A broader advisory exit. Umweltgutachter*in sits on this record, which advises on ecological questions. The geoecology bachelor holds it as the stored consulting exit."
  },
  {
    "fromId": "stud.geowissenschaften-allgemein.master",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader field-measurement exit. The record collects and tests rock and soil. Techniker*in für geophysikalische Daten sits on it. No ground-investigation technician is stored. The geology bachelor holds the same record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into usable documentation. Lektor*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.germanistik-deutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/f8f34041-3640-41a9-852e-c5a7574de780",
    "strength": 1,
    "reason": "A broader proofreading exit. The record checks finished texts for language and formal errors. Lektor*in remains the stored editorial exit and revises content, not only errors."
  },
  {
    "fromId": "stud.gesang.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record. No historical-education officer is stored. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-management post. The record organizes cultural projects and organizations. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. The record edits texts for content and language. Redakteur*in remains the stored editorial exit and is a different record."
  },
  {
    "fromId": "stud.geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Manager*in für Öffentlichkeitsarbeit sits on this record, which shapes an organization's public communication. No press officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. The record shapes an organization's public communication. No health communicator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/d6bffef4-f09a-4711-9ecb-92ec04353b21",
    "strength": 1,
    "reason": "A broader addiction-counseling exit. Sozialarbeiter*in für Sucht sits on this record, which supports people with substance use. Sozialpädagog*in stays on the social-pedagogy degree."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 2,
    "reason": "A usual instruction exit. The record teaches professional users how a manufacturer's device works, including its purpose and risks."
  },
  {
    "fromId": "stud.gesundheitstechnik.master",
    "toId": "de-cleanup2026-medizintechniker",
    "strength": 1,
    "reason": "A broader service exit. Medizintechnische*r Servicetechniker*in and Techniker*in für medizinische Geräte sit on this record, which installs and repairs clinical devices. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs health promotion for an employer. The health-pedagogy bachelor holds the same record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00",
    "strength": 2,
    "reason": "A usual practice-administration exit. Praxismanager*in and Verwaltung des Gesundheitszentrums sit on this record, which runs a medical practice. Clinic leadership is the separate facility link. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project post. Projektkoordinator*in sits on this record, which leads a project from idea to completion. No health-project coordinator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.gesundheitswissenschaften-management.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. The record examines data and makes patterns visible for organizations. No health-data analyst is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. Shaping glass and ceramic products is part of this master. Keramiker*in is excluded and is the craft occupation."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "de-cleanup2026-produktionsleiter",
    "strength": 1,
    "reason": "A later production post. Industrial production of glass and ceramics is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.glastechnik-keramik.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Quality testing is part of this master. The catalog ranks the role at seniority 4. The master stores the technical quality exit on Qualitätsingenieur*in."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader content exit. The record produces graphics, photos, and short videos for social platforms. No social-media designer is stored. Social Media Manager*in is the management record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.grafikdesign-kommunikationsgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775",
    "strength": 1,
    "reason": "A broader product-design exit. Verpackungsdesigner*in sits on this record, which turns ideas into manufacturable products. No packaging graphic designer is stored."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/203ea2ee-bbee-4aaf-83d7-2f2225f916e3",
    "strength": 1,
    "reason": "A broader archaeological exit. The cultural context of ancient texts is part of this master."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7",
    "strength": 1,
    "reason": "A broader museum exit. Museums-Kurator*in sits on Ausstellungskurator*in."
  },
  {
    "fromId": "stud.griechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader option. Journalism and editorial work hire this master."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader out-of-school education exit. Referent*in für politische Bildung sits on this record, which runs civic-education seminars. No youth-education officer is stored. The social-studies master holds it as the usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "de-cleanup2026-kindheitspaedagoge",
    "strength": 1,
    "reason": "A broader early-years exit. Frühpädagog*in sits on this record, which supports children through primary age. The childhood-education bachelor holds it as the profession. Erzieher*in is a different vocational record."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. The catalog has no Bildungsreferent. School teaching stays on the second Staatsexamen. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.grundschul-primaerstufenpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Kinderheim sits on this record, which accompanies children and young people outside the family. Social work and social pedagogy hold it. Leiter*in für Jugendarbeit is the programme-leadership record."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-cateringmanager",
    "strength": 1,
    "reason": "A later catering post. Manager*in Gemeinschaftsverpflegung sits on this record, which runs meals in companies, schools, and hospitals. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 1,
    "reason": "A broader official-control exit. Fachkraft für Lebensmittelüberwachung sits on this record, which inspects food businesses. The suggestion names a further qualification. The nutrition-science bachelor holds the same record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/00ab5610-e715-428f-99f6-b1e5e469dbcd",
    "strength": 1,
    "reason": "A later food-safety post. Qualitätskontrolleur*in in der Lebensmittelproduktion sits on this record. No food-quality specialist is stored. Food-quality leadership is the master's separate record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3",
    "strength": 1,
    "reason": "A broader health-counseling exit. The record advises on nutrition, prevention, and health promotion. No nutrition educator and no insurer health-promotion officer are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cb60beab-7afb-4e99-8162-221abea68e6d",
    "strength": 2,
    "reason": "A usual consumer-advice exit. The record advises people on contracts, complaints, and consumer rights. Consumer decisions are part of this master. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits content for an audience. No nutrition journalist is stored. The food columnist is excluded."
  },
  {
    "fromId": "stud.haushalts-und-ernaehrungswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/fae51298-03a8-4df4-829a-685dddc1580e",
    "strength": 2,
    "reason": "A usual household-management exit. The record runs domestic services in households and institutions. The apprenticeship Hauswirtschafter*in stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "de-cleanup2026-cateringmanager",
    "strength": 1,
    "reason": "A later catering post. Manager*in Gemeinschaftsverpflegung sits on this record, which runs meals in companies, schools, and hospitals. No large-kitchen head is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No consumer-education officer is stored."
  },
  {
    "fromId": "stud.haushaltswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43",
    "strength": 1,
    "reason": "A later building-services post. Facility-Koordinator*in sits on this record, which coordinates building operation. The facility-management bachelor holds the other Facility Manager record as its profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.hebammenwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/83dc2d94-9e30-493a-bd93-6346e05fe146",
    "strength": 1,
    "reason": "A broader counselling exit. Berater*in für reproduktive Gesundheit sits on this record, which advises on reproductive health. Clinical midwifery remains the stored Hebamme."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-holzbautechniker",
    "strength": 1,
    "reason": "A broader timber-construction exit. Holzbau-Konstrukteur*in sits on this record, which prepares workshop drawings for timber buildings. No furniture constructor is stored. Furniture processing stays with the stored Holztechnolog*in."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-holzwerkstofftechniker",
    "strength": 2,
    "reason": "A usual materials exit. Holzverbundwerkstofftechniker*in sits on this record, which develops panels and materials from wood fibers and chips. Fiber products are part of this master. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader production-planning exit. The record turns orders into manufacturing schedules. No wood-industry planner is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.holz-fasertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record checks that products meet quality standards. No wood-materials quality engineer is stored. The wood-materials tester is excluded."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c3dc576e-2a58-4481-9b6f-9853067af8ea",
    "strength": 2,
    "reason": "A usual timber-trade exit. Holzverkäufer*in sits on this record, which judges and trades timber. Purchasing is the separate buyer link. Trade is part of this master."
  },
  {
    "fromId": "stud.holzwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No wood-product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-ausbildung-werkstoffpruefer",
    "strength": 1,
    "reason": "A broader materials-testing exit. The catalog record is the apprenticeship. The ESCO materials-testing technician is excluded."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance post. Furnaces and casting lines need maintenance. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. No process technician is stored. Melting, casting, and metal production are industrial processes."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality-engineering exit. Casting quality is part of this master."
  },
  {
    "fromId": "stud.huetten-und-giessereiwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The record adapts technical equipment to a customer's request."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded. The record develops tours and materials for museum visitors."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Hindi is a living language and part of this master."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Literary traditions are part of this master."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting the culture of a region is part of this master."
  },
  {
    "fromId": "stud.indologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. Regional business is part of this master."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. The record designs products for use, appearance, and manufacture. Fachkraft für Produktdesign sits on the stored Industriedesigner*in, which remains the profession of this master."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/1d8f8111-79dd-41dc-aa2a-12f3192dde3c",
    "strength": 1,
    "reason": "A broader vehicle-design exit. Spezialist*in für Fahrzeugdesign sits on this record, which designs cars, trucks, and buses. No transportation designer is stored."
  },
  {
    "fromId": "stud.industriedesign-produktgestaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/faed411a-f920-4100-86a8-b877928b429c",
    "strength": 1,
    "reason": "A broader user-research exit. No design researcher is stored. The social-science master holds this record for user research."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "de-ausbildung-fachkraft-medien-informationsdienste",
    "strength": 1,
    "reason": "A broader information-services exit. The catalog record is the apprenticeship. Bibliothekar*in is the library director and stays on the master as the higher service."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "de-cleanup2026-egovernment-spezialist",
    "strength": 1,
    "reason": "A broader digital-administration exit. Digital information services are part of this master. The public-administration master holds the same role."
  },
  {
    "fromId": "stud.informations-bibliothekswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "A broader privacy exit. Information handling is part of this master. IT-Sicherheitsberater*in is a different information-security record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 1,
    "reason": "A broader automation exit. SPS-Programmierer*in sits on this record, which plans automated machines and control systems. A dedicated SPS programmer is a second record for the same title. The automation technician and the apprenticeships stay off. Mechatronics holds this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader hardware-near exit. Firmwareentwickler*in and Hardwarenahe*r Softwareentwickler*in sit on this record, which develops hardware and hardware-near software. Embedded software stays on the stored engineer. Electrical engineering and mechatronics hold this record. No FPGA role is stored."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "de-cleanup2026-netzwerktechniker",
    "strength": 1,
    "reason": "A broader network exit. IT-Netzwerktechniker*in sits on this record, which installs and maintains computer networks. The general IT technician is a different record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/6ce5f7e3-a534-4aa2-ab23-255408ddb53a",
    "strength": 1,
    "reason": "A broader connected-device exit. The record builds systems that connect devices and use their data. Softwareentwickler*in also sits here and remains the stored general software exit. Communications engineering holds this record."
  },
  {
    "fromId": "stud.ingenieurinformatik-technische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans and runs quality tests while a system is designed. No hardware-in-the-loop engineer is stored. Mechatronics and communications engineering hold this record."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "de-cleanup2026-architekturvisualisierer",
    "strength": 1,
    "reason": "A broader visualization exit. 3D-Architekturvisualisierer*in sits on this record. Interior presentation uses these models."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "de-cleanup2026-produktdesigner",
    "strength": 1,
    "reason": "A broader product-design exit. Furniture and fittings are part of this master."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "http://data.europa.eu/esco/occupation/35eb0aa6-b40d-449d-9390-719be8912277",
    "strength": 1,
    "reason": "A broader retail-presentation exit. Designing how goods are shown in a shop is neighboring interior work."
  },
  {
    "fromId": "stud.innenarchitektur.master",
    "toId": "http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d",
    "strength": 1,
    "reason": "A broader building-information exit. Interior fit-out uses these models. The catalog ranks the role at seniority 4. The protected interior-architect title stays on the master."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "de-cleanup2026-wahlleiter",
    "strength": 1,
    "reason": "A broader election-administration exit. Conducting an election is a task of public administration. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/578470d7-1848-44cd-a769-96cdd64b2c37",
    "strength": 1,
    "reason": "A broader civil-registration exit. Registering personal status is a task of public administration. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.innere-verwaltung.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. The catalog ranks the role at seniority 4. The social-science master holds this role."
  },
  {
    "fromId": "stud.instrumentalmusik.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A broader concert-organization exit. The record plans concerts and festivals. No concert manager is stored. Eventmanager*in is the general-events record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.instrumentalmusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader ensemble-leading exit. Orchesterleiter*in and Chefdirigent*in sit on this record, which leads musicians in rehearsal and performance. The conducting master holds it as the profession."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader program-management exit. Programmmanager*in einer NGO sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Work with texts is part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Work with texts and sources is part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. Publishing texts is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Work with texts and sources is part of this master. The master holds editorial work on Redakteur*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting culture and heritage is part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-geisteswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A broader communications exit. Manager*in für Öffentlichkeitsarbeit sits on this record. The public-relations manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A later energy post. The record lowers energy use in buildings and industrial plants. Technical systems are part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. Qualifizierungs- und Validierungsingenieur*in sits on this record. Testing technical products is part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality-engineering exit. Technical products are part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/42381741-f3a7-4b26-b35c-da6fad9f1cfd",
    "strength": 1,
    "reason": "A broader product-development exit. This record develops and tests technical products. The same title also sits on Technische*r Zeichner*in, which drafts drawings. The master holds engineering development on Entwicklungsingenieur*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A broader instrumentation exit. The record designs sensors and sensor systems. Technical systems are part of this master."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A later commissioning post. The record brings plants and technical systems into safe operation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The record adapts technical equipment to a customer's request."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-ingenieurwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage-conservation exit. Built heritage is neighboring art studies."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Kunstkritiker*in sits on the excluded critic record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-kunstwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Contextualizing artistic works is part of this master. The master holds editorial work on Lektor*in."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader environmental-education exit. The record explains environmental protection to different audiences. The primary-education master holds this role."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-naturwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data-analysis exit. The master holds the data-scientist record. The catalog ranks this role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. Behavioral and organizational knowledge is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "de-cleanup2026-change-manager",
    "strength": 1,
    "reason": "A broader organizational-development exit. Organisationsentwickler*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader program-management exit. Programmmanager*in einer NGO sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record."
  },
  {
    "fromId": "stud.interdisziplinaere-studien-schwerpunkt-sozial-und-verhaltenswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 1,
    "reason": "A broader evaluation exit. Evaluator*in sits on this record. Empirical social methods are part of this master."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 1,
    "reason": "A later key-account post. The record looks after a company's most important customers. The same title also sits on Sales Account Manager*in, a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. Außendienstmitarbeiter*in sits on this record, which sells a company's offer to organizations. No international sales employee is stored. Sales Manager*in is the separate leadership link."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys the materials and services an organization needs. Supply-chain coordination is the separate supply-chain link. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.internationale-betriebswirtschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines a company's product portfolio. No junior product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Regional culture is part of this master."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f89b0d2-b666-4890-af01-25d1d60da1f3",
    "strength": 1,
    "reason": "A broader regional-analysis exit. Politische*r Analyst*in sits on this record. The political-science master holds the scholarly title at strength 2. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Persian texts are part of this master."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record. The master holds the scholarly title on Linguist*in."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Persian literature and historical sources are part of this master. Journalism stays on the master."
  },
  {
    "fromId": "stud.iranistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting the culture of a region is part of this master."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Cultures shaped by Islam are part of this master."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "strength": 1,
    "reason": "A broader editorial exit. Checking claims against sources is part of work with texts."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with texts is part of this master."
  },
  {
    "fromId": "stud.islamwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting cultures shaped by Islam is part of this master."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record, which teaches practical use of a language. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b1ab3572-fa2f-4624-8eac-3c3d986d237b",
    "strength": 1,
    "reason": "A broader writing exit. Texter*in and Inhaltsersteller*in sit on this record, which writes commercial text. No content manager is stored. The lyric Texter*in is a different record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No Italy-specific guide is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.italienisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. The foreign-trade apprenticeship stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstvermittler*in in the catalog is the art restorer. The arts-education officer is excluded."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-program exit. Projektkoordinator*in sits on the generic programme manager, which is a different record. Programmmanager*in einer NGO is the cooperation role stored here. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. Japanese culture is part of this master."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "strength": 1,
    "reason": "A broader sales exit. Business with Japan is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Interpreting Japanese culture is part of this master."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. Business with Japan is part of this master. Import-export and sales are already stored."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A broader trade exit. Business with Japan is part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.japanologie.master",
    "toId": "http://data.europa.eu/esco/occupation/dc97adbe-f807-4ad8-8f3c-c24b3416cdef",
    "strength": 1,
    "reason": "A broader marketing exit. Marketing Manager*in sits on the digital-marketing record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counseling exit. Fachkraft für Migrationssozialarbeit sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader education exit. Dozent*in für Erwachsenenbildung sits on this record. There is no separate antisemitism-prevention record."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-institute exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/26ca1895-2047-4c76-a678-831c85824f61",
    "strength": 1,
    "reason": "A broader editorial exit. Checking claims against sources is part of work with texts. Journalism stays on the master."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/acf69cab-8629-45c8-ae10-c8fb15f474b6",
    "strength": 1,
    "reason": "A broader cultural-studies exit. Ethnolog*in sits on this record. The master holds the scholarly title on Historiker*in."
  },
  {
    "fromId": "stud.judaistik-hebraeisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Jewish history and cultures are part of this master."
  },
  {
    "fromId": "stud.katholische-theologie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.kaukasistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Reiseleiter*in in the catalog is the holiday representative. Interpreting the region is part of this master."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "de-cleanup2026-familienhelfer",
    "strength": 1,
    "reason": "A broader family-support exit. Sozialpädagogische Familienhelfer*in sits on this record, which supports families in difficult situations. No early-intervention home-visiting title is stored."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. The record designs workshops in art and culture. Art pedagogy holds it as the usual exit. Museum learning is the separate Museumspädagog*in link."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs learning in the museum for children and schools. Cultural education outside the museum is the separate Kulturpädagog*in link."
  },
  {
    "fromId": "stud.kindheitspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A broader youth-welfare exit. Mitarbeiter*in im Bereich Kinder- und Jugendhilfe sits on this record, which accompanies children and young people in residential care. No general youth-welfare officer is stored. Education science holds this record."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "de-ausbildung-medienkaufmann-digital-und-print",
    "strength": 1,
    "reason": "A broader publishing exit. Verlagskaufmann/frau sits on this record. The catalog record is the apprenticeship."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Interpreting ancient cultures is part of this master."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. Lehrer*in für klassische Sprachen is excluded."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Latin and Ancient Greek texts are part of this master."
  },
  {
    "fromId": "stud.klassische-philologie.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The Latin master holds this role at strength 2."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A later channel-management post. Social-Media-Referent*in sits on this record, which plans an organisation's presence on social networks. The same title also sits on Kommunikationsmanager*in. English holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kommunikationswissenschaft-publizistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. Digitale*r Content-Manager*in sits on this record. Applied linguistics holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.komposition.master",
    "toId": "http://data.europa.eu/esco/occupation/e55e1a62-eab4-4829-a71e-e0d294cacf6b",
    "strength": 1,
    "reason": "A broader songwriting exit. Songwriter*in sits on this lyric record. The same title also sits on the excluded composer. Jazz and popular music holds this record."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "de-cleanup2026-bim-manager",
    "strength": 1,
    "reason": "A later building-information post. BIM-Koordinator*in sits on this record. The BIM consultant is a different record. Architecture holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/4a375b68-88a0-4e5f-99ce-9b01341dfb81",
    "strength": 1,
    "reason": "A broader materials-advice exit. Berater*in für Bauwerkstoffe sits on this record. The materials degrees hold it as the profession. No technical adviser at a building-materials manufacturer is stored separately."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/53a362a4-4c83-4ce2-837f-d1faba4cd247",
    "strength": 1,
    "reason": "A later tender post. Ausschreibungsmanager*in sits on this record, which prepares bids and tenders. No construction cost estimator is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.konstruktiver-ingenieurbau.master",
    "toId": "http://data.europa.eu/esco/occupation/f0e479d9-7afd-40b1-b60f-b68c400c15fb",
    "strength": 1,
    "reason": "A broader building-authority exit. Bauüberwachungsbeauftragte*r and Bauordnungsinspektor*in sit on this record, which checks compliance with building regulations. Civil engineering and architecture hold it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.kunstgeschichte-kunstwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. Fachkraft Kulturpolitik sits on this record, which develops cultural programmes for a city or region. European ethnology holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5",
    "strength": 1,
    "reason": "A broader pictorial exit. The record makes stories and information visible as images. Graphic design and fine-art graphics hold it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunstpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/69bcbb0a-8d80-4ecd-b0a4-9adea2a40de2",
    "strength": 1,
    "reason": "A broader graphic exit. The record designs visual communication. Graphic design holds it as the profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.kunststofftechnik.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.landschaftsoekologie-biogeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltbildner*in and Umweltpädagog*in sit on this record. The primary-science bachelor and master hold it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Roman literature and history are part of this master."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader course-teaching exit. Dozent*in für Erwachsenenbildung sits on this record. Subject-tutor records are excluded."
  },
  {
    "fromId": "stud.latein.master",
    "toId": "http://data.europa.eu/esco/occupation/24d39e12-e104-49d3-8224-8b7a5f9b99d1",
    "strength": 1,
    "reason": "A later library exit. The catalog record directs a library. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A broader cultural-management exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader translation exit. Spanish and Portuguese are living languages and part of this master."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/23e692a9-a242-4d4f-988f-ed562f757864",
    "strength": 1,
    "reason": "A broader interpreting exit. Spanish and Portuguese are living languages and part of this master."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with Spanish- and Portuguese-language texts is part of this master."
  },
  {
    "fromId": "stud.lateinamerika-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Reiseleiter*in in the catalog is the holiday representative. Interpreting the region is part of this master."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-lebensmittelsensoriker",
    "strength": 1,
    "reason": "A broader sensory-testing exit. The record tastes, smells, and profiles foods for development and quality. No separate sensory scientist is stored."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-lebensmittelsicherheitsmanager",
    "strength": 1,
    "reason": "A broader food-safety exit. Beauftragte*r für Lebensmittelsicherheit and HACCP-Manager*in sit on this record. The second food-chemistry examination holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader development exit. Rezepturentwickler*in Lebensmittel sits on this record. Household science holds it, and the household-science master holds it as a usual exit."
  },
  {
    "fromId": "stud.lebensmitteltechnologie.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. No food-production planner is stored. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.master",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. Lehrbuchautor*in sits on Autor*in, which the master holds."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. E-Learning-Autor*in sits on the technical communicator, a separate link."
  },
  {
    "fromId": "stud.lernbereich-technik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. No science-centre educator is stored."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-flugzeugbauingenieur",
    "strength": 1,
    "reason": "A broader structures exit. Flugzeugstrukturingenieur*in and Zellenbauingenieur*in sit on this record. Flugzeugkonstrukteur*in also sits on the stored Luft- und Raumfahrtingenieur*in."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-flugzeugwartungsingenieur",
    "strength": 1,
    "reason": "A broader airworthiness exit. Ingenieur*in für Flugzeuginstandhaltung and Lufttüchtigkeitsingenieur*in sit on this record. The aircraft-maintenance inspector is excluded. No continuing-airworthiness manager is stored separately."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "de-cleanup2026-raumfahrtingenieur",
    "strength": 1,
    "reason": "A broader spacecraft exit. Satellitensystemingenieur*in and Ingenieur*in für Raumfahrtsysteme sit on this record. Satelliteningenieur*in is the satellite-communication record and stays off. The stored aerospace engineer also develops spacecraft."
  },
  {
    "fromId": "stud.luft-und-raumfahrttechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No aerospace quality engineer is stored. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.malerei.master",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Kunstpädagog*in sits on this record. The art-education bachelor holds it as the usual exit. No course leader is stored."
  },
  {
    "fromId": "stud.markscheidewesen.master",
    "toId": "http://data.europa.eu/esco/occupation/2561879a-dd0a-454e-ae6e-9be6c488eb56",
    "strength": 1,
    "reason": "A broader boundary-survey exit. Katastervermessungsingenieur*in sits on this record. The surveying master holds this role."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "de-cleanup2026-instandhaltungsleiter",
    "strength": 1,
    "reason": "A later maintenance-leadership post. Technische*r Instandhaltungsmanager*in and Leiter*in Instandhaltung sit on this record. No maintenance engineer is stored. Instandhaltungstechniker*in maintains the machines and stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. Fertigungsplaner*in sits on this record, which turns orders into production schedules. Manufacturing holds it as the usual planning exit. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.maschinenbau-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. Vehicle engineering and communications engineering hold it."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A manufacturing-process exit. The record takes engineering designs onto the production floor. Prozessingenieur*in also sits on Verfahrensingenieur*in, which is chemical process engineering and stays off. Catalog seniority 3."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No materials quality engineer is stored. Manufacturing holds it as a usual quality exit."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. Techniker*in für Oberflächentechnik sits on this record, which improves surfaces against corrosion and wear. Coating-machine operators are excluded. Metallurgy and metal technology hold this record. The coating apprenticeship stays off."
  },
  {
    "fromId": "stud.materialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/fde4372d-8293-42de-afbb-8b5a9b274fe7",
    "strength": 1,
    "reason": "An application-engineering exit. Ingenieur*in für Anwendungstechnik sits on this record, which helps customers use a technical product. No plastics, metals, or ceramics application technician is stored. The chemistry bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "de-cleanup2026-quantitative-analyst",
    "strength": 1,
    "reason": "A quantitative-finance exit. The record builds statistical models for investment, pricing, and risk. Finanz-Quantitative Analyst*in also sits on the financial analyst, a different record. Data science remains the stored exit. The statistics master holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "An insurance-mathematics exit. Aktuar*in sits on this record, which prices risk with statistics and probability. The separate Aktuar*in record is the same occupation. The chamber title is further training. The statistics bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "strength": 1,
    "reason": "A business-intelligence exit. Business Intelligence Analyst*in sits on this record, which uses data for organisational decisions. No separate BI analyst is stored. Catalog seniority 4."
  },
  {
    "fromId": "stud.mathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A business-analysis exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. Data science remains the stored Data Scientist. The statistics bachelor holds this record. Catalog seniority 4."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-systems exit. Embedded-Systems-Ingenieur*in and Firmwareentwickler*in sit on this record. Communications engineering holds it as a usual exit."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. Produktionsingenieur*in sits on this record, which takes a design onto the production floor. Precision engineering holds it. Device development is the master's Biomedizintechniker*in link."
  },
  {
    "fromId": "stud.mechatronik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. No test-bench engineer is stored. Vehicle engineering holds this record."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/106f79e4-6264-45f1-9e7a-297435cd684b",
    "strength": 1,
    "reason": "A broader testing exit. The record finds faults in software before it reaches users."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/2ed56c3f-61d6-4f7e-9ef8-8849eb102e4c",
    "strength": 1,
    "reason": "A broader mobile-software exit. The record builds applications for phones and tablets. Web-Entwickler*in remains the stored web exit."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A later project post. IT-Projektleiter*in sits on this record, which runs information-technology projects. No project coordinator is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-communication exit. Technische*r Redakteur*in sits on this record, which turns specialist knowledge into documentation."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/9ebaf3f0-0be0-47b7-b2b1-b3b04130fa81",
    "strength": 1,
    "reason": "A broader games exit. Games-Programmierer*in sits on this record, which designs and programs digital games. The gambling developer is excluded."
  },
  {
    "fromId": "stud.medieninformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1",
    "strength": 1,
    "reason": "A broader software exit. The record builds software applications. Interface design and web development remain the stored usual exits. Computer science holds this record as the usual exit."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/02eb0ae6-ecdd-4602-9c8e-60ffe6dbe1e2",
    "strength": 1,
    "reason": "A broader transmission exit. Broadcast engineer and Übertragungsingenieur*in sit on this record, which designs communication networks. The transmitter operator that carries Broadcast-Techniker is excluded. Studio work stays on the stored audio roles. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310",
    "strength": 1,
    "reason": "A broader studio-recording exit. Toningenieur*in, Studio-Toningenieur*in, and Techniker*in für Audio-Postproduktion sit on this record. Live sound stays on the stored Audio-Techniker*in. The sound-engineering master and the composition master hold this record."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Videoproduzent*in, Fernsehproduzent*in, and Audiovisuelle*r Produzent*in sit on this record, which runs a film or television production. No multimedia producer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medientechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader documentation exit. Technische*r Redakteur*in and technical writer sit on this record, which turns technical information into usable texts. Studio and live sound stay on the stored audio roles."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A later events post. Veranstaltungsmanager*in sits on this record, which plans conferences, fairs, and festivals. The venue manager is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "strength": 1,
    "reason": "A later advertising-management post. Medienmanager*in and Medienplaner*in für Werbung sit on this record, which runs a company's advertising. Medienkaufmann/frau is the apprenticeship and stays off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A later marketing post. The record develops and runs a company's marketing. No media-marketing manager is stored. Business administration holds this record as a usual exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/bea99fea-0383-4c63-b944-70d4799de2c5",
    "strength": 1,
    "reason": "A later project-leadership post. Projektmanager*in and Projektleiter*in sit on this record. No agency project manager is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwirtschaft-medienmanagement.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product-management post. The record shapes a company's product offer. No digital-media product manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A later social-media post. The record plans and runs an organisation's presence on social networks. The same title also sits on Online-Community-Manager*in and on Kommunikationsmanager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/3b6bea7d-36f4-44fb-ac73-d1cc8a198dcb",
    "strength": 1,
    "reason": "A broader production exit. Audiovisuelle*r Produzent*in, Videoproduzent*in, and Fernsehproduzent*in sit on this record. No media producer is stored separately. Film and television are part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/4ebf2dae-c326-4627-befe-fbc91410f432",
    "strength": 1,
    "reason": "A later advertising-planning post. Medienplaner*in and Medienplaner*in für Werbung sit on this record, which runs a company's advertising. Media management holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A later marketing post. The record develops and runs a company's marketing. Digital Marketing Manager*in is a separate record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.medienwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A later content post. The record plans and maintains an organisation's online content. Editorial reporting stays on the stored Journalist*in and Redakteur*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "de-cleanup2026-clinical-data-manager",
    "strength": 1,
    "reason": "A later clinical-data post. Datenmanager*in klinische Forschung sits on this record, which checks study data. The study monitor is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/0464b062-cea6-4164-b10d-956c61956ae7",
    "strength": 1,
    "reason": "A broader IT-security exit. IT-Sicherheitsbeauftragte*r sits on this record, which leads an organisation's IT security. No healthcare security officer is stored."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/1619d7f3-7d95-407c-a20e-47745bfcde73",
    "strength": 1,
    "reason": "A later data-protection post. The record looks after data-protection duties in an organisation. No healthcare data-protection officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.medizinische-informatik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader software-quality exit. Software-Qualitätsingenieur*in sits on this record. No medical-software quality manager is stored."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader planning exit. The record builds manufacturing schedules. No production-preparation clerk is stored."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Quality testing of metals is part of this master. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/6818c837-072a-4120-b913-bd360b7b14d0",
    "strength": 2,
    "reason": "Forming, joining, and machining are a usual exit. The manufacturing bachelor holds this record as its usual exit."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/8529edc5-96ad-4cde-b34a-f86ad3753e4d",
    "strength": 1,
    "reason": "A broader technical-sales exit. The metallurgy bachelor holds this record. Its alternate titles are vehicle sales."
  },
  {
    "fromId": "stud.metalltechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface-engineering exit. The record improves metal surfaces against corrosion and wear. The metallurgy bachelor holds this role."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader geodata exit. Geodatenanalyst*in sits on this record, which works with geographic data. The stored GIS specialist is a different record and stays on mineralogy. Quantitative analysis remains the stored Data Scientist."
  },
  {
    "fromId": "stud.meteorologie.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Umweltanalyst*in sits on this record, which plans ways to reduce environmental harm. No environmental analyst is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "de-cleanup2026-elektroingenieur-embedded-systems",
    "strength": 1,
    "reason": "A broader embedded-hardware exit. Embedded-Systems-Ingenieur*in and Mikrocontroller-Entwicklungsingenieur*in sit on this record. Mechatronics and communications engineering hold it."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No semiconductor quality engineer is stored."
  },
  {
    "fromId": "stud.mikroelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. No integrated-circuit test engineer is stored. Vehicle engineering holds this record."
  },
  {
    "fromId": "stud.mikrosystemtechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No microsystems quality engineer is stored."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779",
    "strength": 1,
    "reason": "A broader sample-analysis exit. The record collects and tests rock and soil samples. No geology laboratory assistant is stored. Geology holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mineralogie.master",
    "toId": "http://data.europa.eu/esco/occupation/f87779ae-7389-44e7-b155-16e87904857e",
    "strength": 1,
    "reason": "A broader gemstone-appraisal exit after the additional qualification the suggestion names. Edelsteinbewerter*in sits on this record. Edelsteinschleifer*in is the apprenticeship and stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. Fachkraft Kulturpolitik sits on this record, which develops cultural programmes for a city or organisation. No foundation officer and no memory-culture officer are stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader publishing exit. Redaktionsassistent*in sits on this record, which edits texts. No history-publishing assistant is stored. The history bachelor holds this record. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. The record writes texts for a readership. No history author is stored. Redakteur*in remains the stored editorial exit."
  },
  {
    "fromId": "stud.mittlere-und-neuere-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Stadtführer*in sits on this record, which guides visitors through a place. Museum education stays the Museumspädagog*in link."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "de-cleanup2026-dramaturg",
    "strength": 1,
    "reason": "A broader production exit. The record works on theatre, film, and opera. No dramaturgy assistant is stored. The theatre master holds this role as the usual exit."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "de-cleanup2026-kuenstleragent",
    "strength": 1,
    "reason": "A broader representation exit. The record negotiates engagements and bookings. Talentagent*in is excluded."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later concert-programming post. Kulturveranstaltungskoordinator*in sits on this record. No concert manager is stored."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Music history and musical life are part of this master."
  },
  {
    "fromId": "stud.musikwissenschaft-geschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 1,
    "reason": "A broader teaching exit outside school. Musikschullehrer*in and Instrumentallehrer*in sit on this record. No concert educator is stored. School music stays on the second examination."
  },
  {
    "fromId": "stud.naturschutz.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltbildner*in and Umweltpädagog*in sit on this record. The landscape-ecology bachelor holds it. Ranger titles stay off the excluded park guide. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.nautik-seefahrt.master",
    "toId": "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    "strength": 1,
    "reason": "A broader ship-safety inspection exit. The record checks the condition, safety, and equipment of ships. Marine-engine inspector titles also sit on this record. No port-state-control inspector is stored. The marine surveyor is excluded."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-frontend-entwickler",
    "strength": 1,
    "reason": "A more specific development exit beside the stored web developer. The record builds the visible interface of websites and digital products. UI-Entwickler*in sits on this record."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-motion-designer",
    "strength": 1,
    "reason": "A broader moving-image exit. The record designs animated graphics for film, advertising, social media, and digital products. Moving image is part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-performance-marketing-manager",
    "strength": 1,
    "reason": "A broader marketing exit. Online-Marketing-Manager*in sits on this record, which runs measurable digital campaigns. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-social-media-content-creator",
    "strength": 1,
    "reason": "A broader creation exit. Digital Content Creator and Kurzvideo-Creator sit on this record, which makes short videos, graphics, and posts for social platforms."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "de-cleanup2026-social-media-manager",
    "strength": 1,
    "reason": "A broader channel exit. The record runs a brand presence on social networks. Social platforms are part of this master. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/30ed83ba-cc89-4d9f-a59d-5c783c1da56e",
    "strength": 2,
    "reason": "A usual design exit. The record designs websites. UX-Designer*in and Interaktive*r Web-Designer*in also sit on this record. Interface design stays the separate UI/UX Designer*in."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/364d9e9f-b14c-4905-b9e5-5de623dba268",
    "strength": 1,
    "reason": "A broader animation exit. Animator*in, 3D-Animationskünstler*in, and CGI-Animator*in sit on this record. Motion graphics stay the separate Motion Designer*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/866c7813-2c03-47d7-9bdc-192cfbace57c",
    "strength": 2,
    "reason": "A usual design exit. The record designs how a digital product looks and works. Conception and design of interactive media are part of this master."
  },
  {
    "fromId": "stud.neue-medien.master",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A broader project exit. Web-Projektmanager*in and IT-Projektleiter*in sit on this record, which runs a digital project from concept to delivery. No digital producer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. The record builds and sells complete trips. Area knowledge is part of this master."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city, region, or cultural organisation."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. The record leads groups and explains a place. Language and area knowledge are part of this master."
  },
  {
    "fromId": "stud.neugriechisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Regional culture is part of this master."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Language, literature, and regional culture are part of this master."
  },
  {
    "fromId": "stud.niederdeutsch.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later regional-culture post. The record develops cultural programmes for a city or region. Low German culture is part of this master."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.niederlaendisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "de-cleanup2026-reiseveranstalter",
    "strength": 1,
    "reason": "A broader tourism exit. The record builds and sells complete trips. Area knowledge is part of this master."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No language-course teacher is stored. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.nordistik-skandinavistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/01ffb917-98dc-48c1-91ad-93c4104e791d",
    "strength": 1,
    "reason": "A broader medical-device exit. Ingenieur*in für medizinische Geräte sits on this record. No imaging-device engineer is stored. Medizinphysiker*in is the clinical radiation-physics post."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader process exit. The record takes an engineering design onto the production floor. No semiconductor or display process engineer is stored."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard."
  },
  {
    "fromId": "stud.optoelektronik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans and runs quality tests during design. No optical test engineer is stored. Battery-test and agricultural-equipment test titles also sit on this record. Prüfingenieur*in is the vehicle-inspection record."
  },
  {
    "fromId": "stud.orchestermusik.master",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader conducting exit. Orchesterleiter*in, Dirigent*in, and musikalische*r Leiter*in sit on this record, which leads an ensemble in rehearsal and performance. No amateur-orchestra conductor is stored."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-programme exit. Programmmanager*in einer NGO sits on this record. The foreign-affairs officer is excluded."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Languages and cultures of the Ancient Near East are part of this master."
  },
  {
    "fromId": "stud.orientalistik-altorientalistik.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Philological work with ancient texts hires this master."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. History, politics, and the cultures of the region are part of this master."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/1a07bd7d-2e1d-4930-a84a-1a442b8f2a44",
    "strength": 1,
    "reason": "A broader language-service exit. The languages and sources of the region are part of this master."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. The communication bachelor holds Journalist*in as a usual exit. Redakteur*in is the separate editorial link."
  },
  {
    "fromId": "stud.ost-und-suedosteuropa-studien.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "de-cleanup2026-geoinformatiker",
    "strength": 1,
    "reason": "A broader geodata exit. Geodatenanalyst*in sits on this record, which works with geographic data. Quantitative analysis remains the stored Data Scientist. The stored GIS specialist is a different record."
  },
  {
    "fromId": "stud.ozeanografie.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader environmental-analysis exit. Umweltanalyst*in sits on this record, which plans ways to reduce environmental harm. No environmental analyst is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.pflanzenproduktion.master",
    "toId": "de-cleanup2026-pflanzenschutzberater",
    "strength": 1,
    "reason": "A broader advisory exit. The record advises holdings on pests, disease, and weeds. No seed adviser and no fertiliser adviser are stored. Horticulture holds this record."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "de-cleanup2026-case-manager-gesundheitswesen",
    "strength": 1,
    "reason": "A broader care-coordination exit. Klinische*r Case Manager*in sits on this record. No nursing adviser is stored."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba",
    "strength": 1,
    "reason": "The nursing profession. The record provides nursing care. Intensivpflegekraft sits on this record. Management, quality, and case coordination remain the stored exits. Catalog seniority 3."
  },
  {
    "fromId": "stud.pflegewissenschaft-management.master",
    "toId": "http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb",
    "strength": 1,
    "reason": "A care-home leadership exit. No ward lead in elder care is stored. Leiter*in eines Altenpflegeheims sits on this record, which runs a nursing home. Facility leadership remains the stored Leitung einer Gesundheitseinrichtung. Catalog seniority 4."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97",
    "strength": 1,
    "reason": "A later consulting post. The record analyses how an organisation works and helps it change. No junior management consultant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. The record writes texts for a readership. Redakteur*in remains the stored editorial exit. No science writer is stored."
  },
  {
    "fromId": "stud.philosophie.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later association post. Mitarbeiter*in eines Berufsverbands and Mitarbeiter*in einer humanitären Organisation sit on this record. No foundation desk officer is stored. Stiftungsvorstand*in is the board. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "de-cleanup2026-photonikingenieur",
    "strength": 1,
    "reason": "An optics exit. Optikingenieur*in and Lasertechnikingenieur*in sit on this record, which develops technologies that generate and detect light. The separate Optikingenieur*in record describes the same photonics work. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated standard. The physical-technology bachelor holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/4f4d33a1-0b41-4dd9-8a42-aeba5a3974ab",
    "strength": 1,
    "reason": "A sensor-development exit. Entwicklungsingenieur*in für Sensoren sits on this record, which designs sensors and sensor systems. Sensorwissenschaftler*in works on flavour and is a different record. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/c332af81-4481-4494-9786-aea1f5c5ffcf",
    "strength": 1,
    "reason": "A measurement exit. No measurement technician is stored. This record calibrates electrical and electronic instruments. Physiktechniker*in is excluded. Catalog seniority 3."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A business-analysis exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. Data science remains the stored Data Scientist. Catalog seniority 4."
  },
  {
    "fromId": "stud.physik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A simulation exit. Simulationsberechnungsingenieur*in sits on this record, which calculates the strength and behaviour of real systems. Catalog seniority 3."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/11833a96-fc27-4b03-a53d-892ac891a2bb",
    "strength": 1,
    "reason": "A broader production-engineering exit. The record takes a design onto the production floor. No general production technician is stored. Produktionstechnolog*in is the apprenticeship. The process-design title Prozessingenieur*in sits on the proposed Verfahrensingenieur*in, a different record."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes to a stated quality standard. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3",
    "strength": 1,
    "reason": "A broader product-development exit. The record develops technical products from the first idea through to production. Process development sits on the proposed Verfahrensingenieur*in."
  },
  {
    "fromId": "stud.physikalische-technik-mechanische-verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/c8fa93eb-7c2c-42c3-b135-c2e825a6615e",
    "strength": 1,
    "reason": "A broader test exit. The record plans quality tests of systems during design. Prüfingenieur*in is the vehicle inspector and stays off. Mechatronics holds this test record."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs health promotion and the steps that keep employees able to work. No prevention specialist is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "de-cleanup2026-medizinproduktberater",
    "strength": 1,
    "reason": "A broader device-advice exit. The record trains professional users on a manufacturer's device, including its purpose and risks."
  },
  {
    "fromId": "stud.physiotherapie.master",
    "toId": "http://data.europa.eu/esco/occupation/1d75ea5a-f902-4b47-8d63-5c6d2a5c0bb5",
    "strength": 1,
    "reason": "A broader workplace-design exit. The record designs equipment and workplaces for safety and health. No ergonomics adviser is stored."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later press post. Pressevertreter*in and Manager*in für Öffentlichkeitsarbeit sit on this record. Journalist*in remains the stored reporting exit. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.politikwissenschaft-politologie.master",
    "toId": "http://data.europa.eu/esco/occupation/d9004a14-bda2-4c63-ab64-17ca163ac1bd",
    "strength": 2,
    "reason": "A usual parliamentary exit. Assistent*in des Abgeordneten and Assistent*in des MEP sit on this record, which supports elected members."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader cooperation-programme exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record. Caritas holds this role as a usual exit."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. The record leads groups and explains a place. Language and area knowledge are part of this master."
  },
  {
    "fromId": "stud.portugiesisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "de-cleanup2026-betrieblicher-gesundheitsmanager",
    "strength": 1,
    "reason": "A later workplace-health post. The record runs an employer's health promotion and the steps that keep employees able to work. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-training exit. Dozent*in für Erwachsenenbildung sits on this record. No organisational-development specialist is stored."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/068370e0-9c27-4814-87d0-44fbb3140815",
    "strength": 2,
    "reason": "A usual non-clinical exit. Headhunter*in and Berater*in für Rekrutierungsprozesse sit on this record, which matches employers and candidates. Clinical practice stays on the psychology master."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 2,
    "reason": "A usual guidance exit. The record helps people choose training and work. Karrierecoach*in sits on this record. Clinical practice stays on the psychology master."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later human-resources post. Personalreferent*in sits on this record. No personnel-development specialist is stored. Recruiting stays the separate Recruitingberater*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.psychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/d9612966-e295-4d81-ba2b-9f36bad0b392",
    "strength": 1,
    "reason": "A later coaching post after the further training the suggestion names. Coach für berufliche Entwicklung sits on this record. Agile Coach*in is a different record."
  },
  {
    "fromId": "stud.raumplanung.master",
    "toId": "de-cleanup2026-projektmanager-immobilien",
    "strength": 1,
    "reason": "A later development post. Projektentwickler*in Immobilien sits on this record, which runs building and reuse projects. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-betriebsfuehrer-energieanlagen",
    "strength": 1,
    "reason": "A later plant-operation post. The record runs energy plants, including renewable plants and storage. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-fachplaner-tga",
    "strength": 1,
    "reason": "A broader building-services exit. Ingenieur*in für technische Gebäudeausrüstung sits on this record, which plans the technical systems of a building."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 1,
    "reason": "A broader building-energy exit. Energieberater*in für Gebäude sits on this record, which assesses buildings and recommends energy measures. Advice to firms and municipalities is a different record."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-projektentwickler-windenergie",
    "strength": 1,
    "reason": "A broader project-development exit. Projektentwickler*in erneuerbare Energien sits on this record, which develops wind-farm sites. The solar project lead is a different record and stays with the master."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-solarenergieingenieur",
    "strength": 1,
    "reason": "A broader solar-engineering exit. Ingenieur*in für Photovoltaiksysteme sits on this record, which plans solar plants. No biomass plant planner is stored."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "de-cleanup2026-windenergieingenieur",
    "strength": 1,
    "reason": "A broader wind-engineering exit. Ingenieur*in für Windparkplanung sits on this record, which plans wind turbines and wind projects."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "strength": 1,
    "reason": "A broader energy-management exit. The record analyses and improves the energy use of firms and public organisations."
  },
  {
    "fromId": "stud.regenerative-energien.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record, which keeps products to a stated quality standard. No certification engineer is stored."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Religions, rituals, and institutions are part of this master."
  },
  {
    "fromId": "stud.religionswissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Religion and society are part of this master. Journalist*in is the separate reporting link."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "de-cleanup2026-denkmalpfleger",
    "strength": 1,
    "reason": "A broader heritage-conservation exit. The record documents and preserves historic buildings. No heritage-office clerk is stored."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528",
    "strength": 1,
    "reason": "A stored furniture-conservation exit. The record preserves historic and antique furniture. The general conservator is the separate link."
  },
  {
    "fromId": "stud.restaurierungskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A later collection-care post. Museumstechniker*in sits on this record. The record documents and cares for museum collections."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Theaterdozent*in sits on this record. The directing master holds it. Group work with music and movement is part of this master."
  },
  {
    "fromId": "stud.rhythmik.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "de-cleanup2026-customer-success-manager",
    "strength": 1,
    "reason": "A broader customer post. The record helps customers reach their goals with a product, often at a software firm. No multilingual customer-success officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2",
    "strength": 1,
    "reason": "A later tourism post. The record develops and markets travel offers and organisations. Guiding stays the separate Reiseleiter*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. The record teaches practical use of a language. School teaching stays on the teaching degree."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. The record plans and creates an organisation's online content. No international content manager is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places, culture, and history. No Romance-language guide is stored."
  },
  {
    "fromId": "stud.romanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later foreign-trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. The import-export specialist is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schauspiel.master",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A broader production exit. Regieassistent*in sits on this record, which supports a director through planning and the production. Assistenz der Regie is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 1,
    "reason": "A broader production-planning exit. Fertigungsplaner*in sits on this record, which turns orders into a production schedule. No yard planner is stored."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/04849c5c-9236-4a75-aabb-11c6d03e459c",
    "strength": 1,
    "reason": "A later shipboard-engineering post. The record runs the technical systems of a ship. Machinery design sits on the stored Schiffsarchitekt*in as Marineingenieur*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. Qualitätssicherungsingenieur*in sits on this record. No yard quality engineer is stored."
  },
  {
    "fromId": "stud.schiffbau-schiffstechnik-meerestechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/da6220cb-21ee-4076-8796-1e922b44c394",
    "strength": 1,
    "reason": "A broader inspection exit. The record checks the condition, safety, and equipment of ships. Marine-engine inspector titles also sit on this record. No shipping-company superintendent is stored. The classification surveyor is excluded. Nautical science holds this record."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. Unternehmens-Trainer*in is excluded. Vocational-school teaching stays on that second examination."
  },
  {
    "fromId": "stud.schulpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in and Schulsekretär*in sit on this record. School leadership stays on the teaching qualification."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A later purchasing post. The record buys goods and services for an organisation. No Asia-sourcing buyer is stored."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The pupil-exchange coordinator is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains a place. Language and area knowledge are part of this master."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b76178c0-a03a-4793-b079-1e61e636c521",
    "strength": 1,
    "reason": "A broader business-development exit. No business-development assistant is stored. Strateg*in für Geschäftsentwicklung sits on this record. Language and the region are part of this master."
  },
  {
    "fromId": "stud.sinologie-koreanistik.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Literature and the cultures of the Slavic countries are part of this master."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/7819669b-30c2-42e6-a1c4-0bcd6f0379ff",
    "strength": 1,
    "reason": "A broader international-relations exit. Referent*in für internationale Entwicklung sits on this record. The foreign-affairs officer is excluded. The foreign-affairs bachelor holds this role as a usual exit."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.slawistik.master",
    "toId": "http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234",
    "strength": 1,
    "reason": "A broader archive exit. Archivar*in sits on this record. No archive assistant is stored. The master holds this role."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "de-cleanup2026-erziehungsberater",
    "strength": 1,
    "reason": "A broader parent-counselling exit. The record advises parents when bringing up a child is under strain. No counselling-centre officer is stored."
  },
  {
    "fromId": "stud.sonderpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 1,
    "reason": "A residential youth-welfare exit. The record supports children and young people who are not living with their family. Leiter*in für Jugendarbeit directs programmes and is a different record. Catalog seniority 2."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Sorbian culture is part of this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Sorbian language and culture are part of this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A later cultural-programming post. The record develops cultural programmes for a city or region. Sorbian culture is part of this master."
  },
  {
    "fromId": "stud.sorabistik.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-familienhelfer",
    "strength": 2,
    "reason": "A usual family-support exit. Sozialpädagogische Familienhelfer*in sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 2,
    "reason": "A usual migration-counselling exit. Migrationsberater*in and Flüchtlingsberater*in sit on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-schuldnerberater",
    "strength": 2,
    "reason": "A usual debt-counselling exit. Fachkraft für Schuldner- und Insolvenzberatung sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 2,
    "reason": "A usual school-based exit. Sozialpädagog*in an Schulen sits on this record. Sozialpädagog*in remains the stored profession. The school-pedagogy master holds this record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "de-cleanup2026-streetworker",
    "strength": 2,
    "reason": "A usual outreach exit. Aufsuchende*r Sozialarbeiter*in sits on this record."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 2,
    "reason": "A usual residential exit. The record accompanies children and young people who cannot live with their family. No general youth-welfare officer is stored."
  },
  {
    "fromId": "stud.soziale-arbeit.master",
    "toId": "http://data.europa.eu/esco/occupation/6a7212c9-40da-4346-a190-3896bdd9a925",
    "strength": 2,
    "reason": "A usual justice exit. Sozialarbeiter*in im Justizvollzug sits on this record. No court aide is stored. Sozialarbeiter*in in der Straffälligenhilfe is a different record."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "de-cleanup2026-buergerbeteiligungsmanager",
    "strength": 1,
    "reason": "A later participation post. The record organises public dialogue. Politics and society are part of this master."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader programme exit. Programmmanager*in einer NGO sits on this record. Projektkoordinator*in sits on the generic programme manager, a different record."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. The foreign-affairs master holds it as a usual exit. Politics is part of this master."
  },
  {
    "fromId": "stud.sozialkunde.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "de-cleanup2026-schulsozialarbeiter",
    "strength": 2,
    "reason": "A usual school-based exit. Sozialpädagog*in an Schulen sits on this record. No all-day-school coordinator is stored. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd",
    "strength": 2,
    "reason": "A usual residential exit. The record accompanies children and young people who cannot live with their family. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/021663ca-a367-472e-a1f0-6d8ab5b2d860",
    "strength": 2,
    "reason": "A usual legal-support exit. Gerichtlich bestellte*r Betreuer*in sits on this record, which represents people who cannot manage their own affairs. Guardianship of minors also sits on this record."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/3d999108-f37a-4087-a936-b2911240b8c2",
    "strength": 1,
    "reason": "A broader volunteer post. Koordinator*in für Freiwilligenengagement sits on this record, which recruits and guides volunteers. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/4b05bef2-ded4-4b09-ab94-f4c6a555a775",
    "strength": 2,
    "reason": "A usual clinical exit. The record does social work in health and community settings. No separate hospital or rehabilitation social service is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/5727b567-993d-4d41-a13d-81a6af1a9a8e",
    "strength": 2,
    "reason": "A usual counselling exit. The record advises people through personal crises. Sozialtherapeut*in sits on this record. Sozialpädagog*in remains the stored profession."
  },
  {
    "fromId": "stud.sozialwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/6a6ce738-b049-4521-b402-8e1f346c7eca",
    "strength": 2,
    "reason": "A usual homelessness exit. Fallmanager*in für Obdachlose sits on this record, which supports people without stable housing."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader university-administration exit. Hochschuladministrator*in sits on this record, which runs the administration of an education institution. No research-funding officer is stored."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/8213b4bc-60ce-4ffc-9e00-9758fb2003c6",
    "strength": 2,
    "reason": "A usual evaluation exit. Evaluator*in sits on this record, which checks whether programmes reach their aims. The social-services master holds this record as a later post."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. Statistische*r Berichtsersteller*in sits on this record, which turns data into findings for public decisions. No city-research officer is stored. Stadtplaner*in stays on the planning master."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A later personnel post. Personalreferent*in sits on this record, which shapes how an organisation hires and keeps staff. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. The record analyses data for organisations. No social-data analyst is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later association post. Forschungsbeauftragte*r der Gewerkschaft and Mitarbeiter*in eines Berufsverbands sit on this record, which represents an organisation toward politics. Gewerkschaftsvertreter*in sits on the labour-relations officer, a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sozialwissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits editorial content. Journalist*in remains the stored reporting exit and is a different record."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader integration exit. Integrationsberater*in sits on this record. No municipal integration commissioner is stored. The social-services bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "de-cleanup2026-nachhaltigkeitspolitikbeauftragter",
    "strength": 1,
    "reason": "A later policy post. Referent*in für Nachhaltigkeitspolitik sits on this record, which works on sustainability policy. The company sustainability manager is a different record. The corporate-responsibility manager is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.soziologie.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. The record plans and edits editorial content. Journalist*in remains the stored reporting exit and is a different record. Soziolog*in stays on the master."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "de-cleanup2026-customer-success-manager",
    "strength": 1,
    "reason": "A broader customer post. The record helps customers reach their goals with a product. No Spanish-language support officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which leads nonprofit programmes. No Latin-America desk is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 2,
    "reason": "A usual language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The Romance-studies bachelor holds it. School teaching stays on a teaching examination."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/a74f6c51-37e5-423e-aa5b-044e98663027",
    "strength": 1,
    "reason": "A broader content exit. The record plans and creates an organisation's online content. No Spanish-market editor is stored. Liedtexter*in is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950",
    "strength": 1,
    "reason": "A broader guiding exit. The record accompanies groups and explains places. Tourism management is a different record, and a guide title also sits on that manager."
  },
  {
    "fromId": "stud.spanisch.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. Export-Manager*in sits on this record, which coordinates cross-border trade. No Latin-America desk is stored. The foreign-trade apprenticeship and the excluded trade specialist stay off. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "de-cleanup2026-spielerberater",
    "strength": 1,
    "reason": "A later player-representation post. Spieleragent*in sits on this record, which represents professional athletes in contracts. No athlete manager is stored separately. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportmanagement-sportoekonomie.master",
    "toId": "http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea",
    "strength": 1,
    "reason": "A later club-administration post. Administrator*in eines Sportvereins sits on this record, which carries out the administration of clubs, federations, and local sport bodies. No club manager is stored as its own title. The sport-pedagogy bachelor holds this record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/20e39113-05f5-4184-94e2-f5e8e8c8d2ea",
    "strength": 1,
    "reason": "A later club-administration post. Administrator*in eines Sportvereins sits on this record, which carries out the administration of clubs, federations, and local sport bodies. No club chief executive is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader career-advice exit. Berufsberater*in für Schulen and Karrierecoach*in sit on this record, which helps people choose training and work. No athlete career adviser is stored."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.master",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "strength": 1,
    "reason": "A later programme post. Fachkraft für Sportentwicklung and Sportentwicklungskoordinator*in sit on this record, which organises sport courses and training for different groups. No school-club coordinator is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "de-cleanup2026-sporteventmanager",
    "strength": 1,
    "reason": "A later events post. The record plans tournaments, races, and league events. No general sport manager is stored. The sport-management bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21",
    "strength": 1,
    "reason": "A broader exercise-therapy exit. The record uses movement with people who have a chronic condition. No medical training therapist is stored. A sport-therapist title also sits on Personal Trainer*in. The sport-pedagogy bachelor holds this record for rehab sport."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/825ab049-2f0c-4acf-b402-9c6bb51acca2",
    "strength": 1,
    "reason": "A later facility post. Manager*in eines Fitnessstudios sits on this record, which runs sports facilities. The leisure-facility manager is excluded. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Sportjournalist*in sits on this record, which researches and writes news. The dedicated sport journalist is excluded."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader conditioning exit. Kraft- und Konditionstrainer*in sits on this record, which leads fitness sessions. No separate athletic trainer is stored. The sport-pedagogy bachelor holds this record for health sport."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A later product post. The record defines the content and structure of a product portfolio. No sports-goods product manager is stored. The head of apparel development is excluded. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/f7177f79-63e7-4944-8896-044056b62523",
    "strength": 2,
    "reason": "A usual individual-training exit. The record builds a personal training plan. Sporttherapeut*in also sits on this record and is a different stored role. Sporttrainer*in remains the stored coaching exit."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader business-analysis exit. The record studies how an organisation's processes work and where they can change. Organisationsentwickler*in also sits on this record and on the change manager. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader survey exit. Marktforscher*in sits on this record, which studies markets and opinion. Sociology holds this record as a usual bachelor exit."
  },
  {
    "fromId": "stud.statistik.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader analysis exit. The record turns organisational data into findings for decisions. Data Analyst is this record. The social-science bachelor holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/789d9781-8724-4367-936a-3a4cb7c54315",
    "strength": 1,
    "reason": "A therapy exit after the further training the suggestion names. Bewegungstherapeut*in sits on this record, which uses dance and movement for wellbeing. The sport therapist is a different record."
  },
  {
    "fromId": "stud.tanzpaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader group-exercise exit. Gruppenfitnessinstruktor*in sits on this record. No dance-fitness trainer is stored. The sport-pedagogy bachelor holds this record for health sport."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "de-cleanup2026-validierungsingenieur",
    "strength": 1,
    "reason": "A broader validation exit. The record checks that a product or process keeps meeting its requirements. Testingenieur*in is a different record and was not linked."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "http://data.europa.eu/esco/occupation/10469d70-78a3-4650-9e29-d04de13c62c1",
    "strength": 1,
    "reason": "A broader embedded-software exit. Entwickler*in für eingebettete Software sits on this record, which turns a control design into working software. The electrical embedded engineer is a different record."
  },
  {
    "fromId": "stud.technische-kybernetik.master",
    "toId": "http://data.europa.eu/esco/occupation/76abbb82-c103-4d7a-a4c0-14dba4d6199a",
    "strength": 1,
    "reason": "A later commissioning post. The record brings a new plant or machine into safe operation. The commissioning technician is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "de-cleanup2026-automatisierungsingenieur",
    "strength": 1,
    "reason": "A control-engineering exit. Ingenieur*in für Regelungs- und Automatisierungstechnik and Steuerungsingenieur*in sit on this record. The electrical automation engineer also carries Steuerungsingenieur*in, so that record is not a second link. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "de-cleanup2026-computer-vision-engineer",
    "strength": 1,
    "reason": "An image-processing exit. Bildverarbeitungsingenieur*in sits on this record, which builds systems that interpret images and video. Software development remains the stored Softwareentwickler*in. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "de-cleanup2026-industrial-engineer",
    "strength": 1,
    "reason": "A process-optimisation exit. Prozessoptimierungsingenieur*in sits on this record, which improves manufacturing systems and operations. No optimisation analyst is stored. Catalog seniority 3."
  },
  {
    "fromId": "stud.technomathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/fbceeac6-798b-4307-a825-626707a753ad",
    "strength": 1,
    "reason": "A calculation and simulation exit. Simulationsberechnungsingenieur*in and Prozessmodellierungsingenieur*in sit on this record, which calculates how real systems behave. The physics bachelor is proposed for the same record. Catalog seniority 3."
  },
  {
    "fromId": "stud.textil-und-bekleidungstechnik-gewerbe.master",
    "toId": "http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce",
    "strength": 1,
    "reason": "A later sustainability post. The record coordinates an organisation's environmental and social strategy. No supply-chain compliance officer is stored. The compliance manager is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "de-cleanup2026-kulturveranstaltungsmanager",
    "strength": 1,
    "reason": "A later cultural-events post. Kulturveranstaltungskoordinator*in sits on this record. No festival manager is stored. The generic event manager is a different record."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/00747307-6341-4266-a061-25416f7c6a96",
    "strength": 1,
    "reason": "A broader teaching exit. Theaterdozent*in sits on this record. The directing master holds it. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Theatre, performance, and cultural life are part of this master."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/71898b81-fc2f-4a97-826d-f45e49a8160a",
    "strength": 1,
    "reason": "A broader stage exit. Regieassistent*in sits on this record. Assistenz der Regie is a different excluded record. The directing master holds Regisseur*in."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit. Work with plays and performance texts hires this master."
  },
  {
    "fromId": "stud.theaterwissenschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Pressevertreter*in sits on this record. The public-relations manager is excluded."
  },
  {
    "fromId": "stud.tierproduktion.master",
    "toId": "de-cleanup2026-tierschutzbeauftragter",
    "strength": 2,
    "reason": "A usual welfare exit. Beauftragte*r für Tierwohl sits on this record, which works inside farms, companies, and research units. Inspection of welfare cases stays the separate Tierschutzinspektor*in."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A broader events exit. The record plans conferences, fairs, festivals, and other events. Sporteventmanager*in is sports and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.tourismuswirtschaft.master",
    "toId": "de-cleanup2026-tourismusmarketingmanager",
    "strength": 2,
    "reason": "A usual marketing exit. Marketingmanager*in Touristik and Destinationsmarketingmanager*in sit on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-logistik-automatisierungstechniker",
    "strength": 1,
    "reason": "A broader service exit. The record installs and repairs conveyor equipment and other material-flow systems in warehouses. No conveyor service technician is stored. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "de-cleanup2026-warehouse-manager",
    "strength": 1,
    "reason": "A later warehouse post. Lagerleiter*in and Leiter*in Lagerlogistik sit on this record. No technical director of a conveyor plant is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes inside their quality standards. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.transport-foerdertechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/a1273779-d2d4-4708-a406-62f7cdd26aab",
    "strength": 2,
    "reason": "A usual safety exit. The record protects people, installations, and work processes from technical risks. Plant safety is part of this master. The embedded-systems security engineer is excluded."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader counselling exit. Fachkraft für Migrationssozialarbeit sits on this record. Turkish and Central Asian migration is part of the societies this master studies. The Iranian-studies bachelor holds the same record."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later cultural-project post. Turkic languages and cultures are part of this master."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside school. Lehrer*in an einer Sprachschule sits on this record. The vocational language bachelor holds it as a usual exit. School teaching stays on the state examination."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/b87a7a27-ee74-4e5e-b274-84a3cab27bf4",
    "strength": 1,
    "reason": "A later trade post. The record coordinates cross-border commerce. Import-Export-Spezialist*in is excluded. Trade with Turkey and Central Asia is part of this master."
  },
  {
    "fromId": "stud.turkologie.master",
    "toId": "http://data.europa.eu/esco/occupation/f8d14b95-6a36-4290-b226-2342e236406e",
    "strength": 1,
    "reason": "A broader editorial exit. Language and cultural reporting hire this master. The master holds Journalist*in."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 2,
    "reason": "A usual specialist exit. The record watches air, noise, and vibration from a facility. Emissions are part of this master."
  },
  {
    "fromId": "stud.umweltschutz.master",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader education exit. Umweltbildner*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-energieeffizienzmanager",
    "strength": 1,
    "reason": "A broader energy exit. The record cuts energy use in buildings, industrial plants, and organisations. The domestic energy adviser is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-immissionsschutzbeauftragter",
    "strength": 1,
    "reason": "A broader permit exit. No permitting engineer is stored. The record watches air, noise, and vibration from a facility and keeps the file an authority asks for. Emissions control is part of this master."
  },
  {
    "fromId": "stud.umwelttechnik-einschliesslich-recycling.master",
    "toId": "de-cleanup2026-wasserwirtschaftler",
    "strength": 1,
    "reason": "A broader municipal-water exit. Wasserwirtschaftsplaner*in sits on this record. Abwassertechniker*in is excluded and also sits on the wastewater apprenticeship. Sanitäringenieur*in sits on the stored environmental engineer. The water-resources bachelor holds this record."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader mediation exit. The record builds tours, workshops, and material for a museum audience. No separate cultural mediator is stored."
  },
  {
    "fromId": "stud.ur-und-fruehgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/96be6ac3-5932-4bfc-933d-84b267d0d486",
    "strength": 1,
    "reason": "A broader museum exit. Museumverwalter*in sits on this record, which documents and develops a collection. No general museum assistant is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verfahrenstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273",
    "strength": 1,
    "reason": "A broader quality exit. The record keeps products and processes inside their quality standards. The automotive quality engineer is a different record."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "de-cleanup2026-bauleiter-tiefbau",
    "strength": 1,
    "reason": "A later site post. The record leads earthworks and utilities on a construction site. Bauleiter*in für Straßenbau is excluded. No transport-infrastructure site lead is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "de-cleanup2026-mobilitaetsberater",
    "strength": 1,
    "reason": "A broader advice exit. The record helps organisations choose transport solutions. Berater*in für Verkehrstechnik sits on the stored transport engineer and is a different record."
  },
  {
    "fromId": "stud.verkehrsingenieurwesen.master",
    "toId": "http://data.europa.eu/esco/occupation/3f3748a7-4bb3-40b4-9ae3-1c5040c70f52",
    "strength": 1,
    "reason": "A broader rail exit. The record plans and improves railway systems and infrastructure. Rail is part of this master. The stored transport engineer remains the general engineering exit."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-bahnverkehrsplaner",
    "strength": 1,
    "reason": "A broader rail-planning exit. Fahrplanplaner*in Bahn sits on this record, which plans passenger and freight service on the railway. Public-transport planning stays the separate ÖPNV-Planer*in."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader logistics exit. Materialflussplaner*in sits on this record, which plans the flow of goods. Freight is part of this master."
  },
  {
    "fromId": "stud.verkehrswesen.master",
    "toId": "de-cleanup2026-oepnv-planer",
    "strength": 2,
    "reason": "A usual public-transport exit. Fahrplanplaner*in and Nahverkehrsplaner*in sit on this record, which plans bus, tram, metro, and regional service."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "de-cleanup2026-transport-datenanalyst",
    "strength": 2,
    "reason": "A usual analytical exit. Verkehrsanalyst*in sits on this record, which reads traffic, transport, and fleet data. No transport economist is stored. The stored planner remains the planning exit."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. No rail or freight sales role is stored. The record sells products and services to organisations."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/49e28648-4fa8-4b36-ac4d-781c108547bf",
    "strength": 1,
    "reason": "A broader dispatch exit. Disponent*in für Frachttransport sits on this record, which plans freight movements. Speditionskaufmann*frau sits on Speditionsleiter*in and stays off."
  },
  {
    "fromId": "stud.verkehrswirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/84871c2a-abd1-45eb-b03a-65e51a26fd84",
    "strength": 1,
    "reason": "A broader cost-accounting exit. Mitarbeiter*in für Kostenrechnung sits on this record. Fuhrpark-/Flottenmanager*in runs the fleet and is a different record."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-facility-manager",
    "strength": 1,
    "reason": "A broader building-operations exit. Technische*r Gebäudemanager*in sits on this record, which keeps buildings and their plant running. The caretaker record stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "de-cleanup2026-gebaeudeenergieberater",
    "strength": 2,
    "reason": "A usual energy-advice exit. Energieberater*in für Gebäude sits on this record, which assesses heating, ventilation, and the building envelope. The domestic energy seller is a different record."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/23a61ff1-c954-4867-b982-a018b535f98b",
    "strength": 1,
    "reason": "A broader energy-management exit. The record cuts energy use in organisations. The same title also sits on the domestic energy adviser, which stays off. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.versorgungstechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/4be368e3-badb-4b9f-9d0a-4d0f7565540a",
    "strength": 1,
    "reason": "A broader fire-protection exit. Ingenieur*in für Brandschutz sits on this record, which plans fire protection for buildings. No permit clerk is stored. The fire-safety officer is a different record."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "de-cleanup2026-verwaltungswirt",
    "strength": 1,
    "reason": "A broader public-administration exit. Diplom-Verwaltungswirt*in sits on this record. The public-administration clerk is excluded. The general-administration master holds this role as the usual exit."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/8bf76ba6-e661-4574-9887-4f2cb943835a",
    "strength": 1,
    "reason": "A broader policy exit. Lobbyist*in sits on this record. No association officer is stored. The foreign-affairs master holds this role as a usual exit."
  },
  {
    "fromId": "stud.verwaltungswissenschaft-wesen.master",
    "toId": "http://data.europa.eu/esco/occupation/cb4f98c8-6b8d-41d8-87eb-a2a2033a3a25",
    "strength": 1,
    "reason": "A broader procurement exit. The record buys for public authorities. The general-administration bachelor and master hold this role."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader education exit outside school. The record develops tours and workshops. Everyday culture is part of this master."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/a47f82d3-4cf7-4abf-bb36-2c8cbad28234",
    "strength": 1,
    "reason": "A broader reporting exit. Cultural reporting hires this master. The communication bachelor holds Journalist*in as a usual exit."
  },
  {
    "fromId": "stud.volkskunde.master",
    "toId": "http://data.europa.eu/esco/occupation/b476f45f-2c79-44d5-a4d7-fa357aa83074",
    "strength": 1,
    "reason": "A broader guiding exit. Stadtführer*in sits on this record. Local custom and everyday culture are part of this master."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "de-cleanup2026-firmenkundenberater",
    "strength": 1,
    "reason": "A broader banking exit. The record advises companies on loans and bank services. Bankkaufmann*frau is excluded and is also the apprenticeship. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A later controlling post. The record plans budgets and financial results. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post. No officer of an economic-research institute is stored. The record does university research. The excluded teaching-assistant record stays off."
  },
  {
    "fromId": "stud.volkswirtschaftslehre.master",
    "toId": "http://data.europa.eu/esco/occupation/66fb9704-0d56-4673-8e69-7823816b73e1",
    "strength": 1,
    "reason": "A broader market-research exit. Marktforscher*in sits on this record, which studies customers, competitors, and demand."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/11d72bd6-779a-4643-9962-313833740094",
    "strength": 1,
    "reason": "A broader water-protection exit. Ingenieur*in für Gewässerschutz sits on this record. No water-protection officer is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wasserwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/1ab184b6-de00-4476-ba1d-c6a71c668be3",
    "strength": 1,
    "reason": "A later plant-operations post. Betriebsleiter*in für Trinkwasseraufbereitung sits on this record, which runs a treatment plant. No trainee post is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "de-cleanup2026-eventmanager",
    "strength": 1,
    "reason": "A broader events exit. No wine-tourism manager is stored. The record plans festivals, fairs, and other events. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.weinbau-und-kellerwirtschaft.master",
    "toId": "http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc",
    "strength": 1,
    "reason": "A broader service exit. Wein-Sommelier*in sits on this record, which selects and serves wine. The further sommelier qualification sits beside this master. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkerziehung.master",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. No craft-course leader is stored. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as a usual exit."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "de-cleanup2026-verfahrensingenieur",
    "strength": 1,
    "reason": "A broader process exit. Prozessingenieur*in sits on this record, which develops industrial processes. Heat treatment and manufacturing are part of this master. The shop-floor process engineer is a different record."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/654ce97c-9ed1-4614-bc76-36f4a1f67557",
    "strength": 1,
    "reason": "A broader plastics exit. Entwicklungsingenieur*in für Kunststoffe and Ingenieur*in für Kunststoffe sit on this record. No ceramics engineer is stored. Polymerchemiker*in is the chemistry record."
  },
  {
    "fromId": "stud.werkstofftechnik.master",
    "toId": "http://data.europa.eu/esco/occupation/dca305c8-d665-462c-bdc9-c3a19734ba18",
    "strength": 1,
    "reason": "A broader surface exit. Techniker*in für Oberflächentechnik sits on this record, which improves metal surfaces against corrosion and wear."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader development-cooperation exit. Projektmanager*in Entwicklungszusammenarbeit sits on this record, which runs programmes of a non-profit organisation. Domestic regional policy stays the regional-development officer. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/ac8b3cd1-a127-4e6a-8208-5cfcf7111955",
    "strength": 1,
    "reason": "A broader statistics exit. Statistiker*in-Assistent*in sits on this record, which turns data into findings. No statistical-office clerk is stored. The head of population statistics runs the census and stays off. The catalog ranks the role at seniority 1."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeografie.master",
    "toId": "http://data.europa.eu/esco/occupation/afc5a0f4-42e5-4bfb-910c-2b54b44f99c5",
    "strength": 1,
    "reason": "A broader property-market exit. The record analyses properties and sets their market value. No property-market analyst is stored. Immobilienanalyst*in sits on the excluded surveyor. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes documents and media in a documentation service. Archive work stays the archivist record."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit. Referent*in für politische Bildung sits on this record, which runs education on democracy and political systems. Social change is part of this master."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/5fe1b340-9b02-4c40-bbc9-ffd4d5fb5699",
    "strength": 1,
    "reason": "A broader cultural-administration exit. The record develops cultural programmes for a city or region. No assistant post is stored. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschafts-sozialgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editing exit. The record revises texts for content, structure, and language. Redakteur*in is already stored on this master."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader analysis exit. No IT business analyst is stored. The lead ICT business analyst is excluded. The record examines business processes and requirements. Managementberater*in sits on it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/8b6388a4-4904-471b-9331-d3b1211f5525",
    "strength": 1,
    "reason": "A later project post. IT-Projektleiter*in sits on this record, which runs information-technology projects from concept to delivery. Technical computer science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/a330b100-e651-4db1-bcf0-e9cbc025c614",
    "strength": 1,
    "reason": "A later process post. Berater*in für Geschäftsprozesse sits on this record, which designs and improves how an organisation works. Applied systems science holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsinformatik.master",
    "toId": "http://data.europa.eu/esco/occupation/d3edb8f8-3a06-47a0-8fb9-9b212c006aa2",
    "strength": 1,
    "reason": "A broader data exit. Business-Datenanalyst*in sits on this record, which turns data into findings for an organisation. The statistics bachelor holds this record. The catalog statistician is an assistant role and stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A broader supply-chain exit. Supply-Chain-Planer*in sits on this record, which plans the flow of materials. The supply-chain manager is a different record."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-produktionsplaner",
    "strength": 2,
    "reason": "A usual production-planning exit. Arbeitsplaner*in and Fertigungsplaner*in sit on this record, which builds manufacturing schedules. No work-preparation clerk is stored. The stored industrial engineer remains the professional title."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-qualitaetsmanager",
    "strength": 1,
    "reason": "A later quality post. Leiter*in Qualitätsmanagement sits on this record, which keeps products and processes inside their quality system. The excluded industrial quality manager stays off. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-ingenieurwissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/29fa406d-de89-4515-be8d-0fe7bda993f1",
    "strength": 1,
    "reason": "A broader purchasing exit. The record buys materials and services for operations. No technical buyer is stored. Einkaufsleiter*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-key-account-manager",
    "strength": 1,
    "reason": "A broader customer-management exit. The record looks after the main business customers. Vertriebsleiter*in sits on Sales Manager*in. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "de-cleanup2026-logistikmanager",
    "strength": 1,
    "reason": "A later logistics post. Leiter*in Logistik sits on this record, which runs transport, storage, and distribution. The supply-chain planner is a different record. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85",
    "strength": 1,
    "reason": "A broader securities-research exit. The record analyses financial information on companies and securities. Wirtschaftsanalyst*in sits on it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/60082a99-d8ef-4e84-9290-78902681b6ed",
    "strength": 1,
    "reason": "A broader analysis exit. The record examines business processes and requirements. Managementberater*in sits on it, while the job is analysis. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A broader marketing exit. Produktmarketingmanager*in sits on this record, which sets the market strategy. No technical-product marketer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsingenieurwesen-mit-wirtschaftswissenschaftlichen-schwerpunkt.master",
    "toId": "http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063",
    "strength": 1,
    "reason": "A broader product exit. The record defines a product portfolio. The engineering bachelor holds it for technical products. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "de-cleanup2026-financial-data-analyst",
    "strength": 1,
    "reason": "A financial-analysis exit. Finanzdatenanalyst*in sits on this record, which analyses financial and business data. Business-Intelligence-Analyst*in im Finanzbereich also sits on it. General business intelligence is the other proposed record. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "de-cleanup2026-logistikplaner",
    "strength": 1,
    "reason": "A logistics-optimisation exit. Materialflussplaner*in sits on this record, which plans the flow of goods and information. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "de-cleanup2026-quantitative-analyst",
    "strength": 1,
    "reason": "A quantitative-finance exit. The record builds statistical models for investment, pricing, and risk. Data science remains the stored Data Scientist. The statistics master holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "de-cleanup2026-versicherungsmathematiker",
    "strength": 1,
    "reason": "An insurance-mathematics exit. Aktuar*in sits on this record, which prices risk with statistics and probability. The chamber title is further training. The mathematics bachelor is proposed for the same record. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "de-cleanup2026-versicherungspricing-analyst",
    "strength": 1,
    "reason": "A premium-pricing exit. Prämienkalkulationsanalyst*in sits on this record, which builds price models for insurance products. The actuary title remains the proposed Versicherungsmathematiker*in. Catalog seniority 2."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7",
    "strength": 1,
    "reason": "A credit-risk exit. Kreditrisikoanalyst*in sits on this record, which assesses credit applications. Broader financial risk is the proposed Finanzrisikomanager*in. Catalog seniority 2."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/207d7b18-6540-432e-8aa6-785ed434572f",
    "strength": 1,
    "reason": "A business-intelligence exit. Business Intelligence Analyst*in sits on this record, which uses data for organisational decisions. Financial BI sits on the proposed Financial Data Analyst. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f",
    "strength": 1,
    "reason": "A controlling exit. The record plans budgets and monitors financial results. The economics master holds this record. Catalog seniority 5."
  },
  {
    "fromId": "stud.wirtschaftsmathematik.master",
    "toId": "http://data.europa.eu/esco/occupation/7a6ca615-a2bc-499d-8288-d186ce2594ea",
    "strength": 1,
    "reason": "A financial-risk exit. No risk analyst is stored. This record identifies risks to an organisation's capital. Credit risk is the proposed Kreditanalyst*in. Unternehmensrisikomanager*in leads enterprise risk and is a different record. Catalog seniority 4."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-design exit. Lernkonzepter*in and E-Learning-Designer*in sit on this record, which designs learning materials. The master holds the online-course builder."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-advice exit. The record helps people choose a course of study or training. Berater*in an Berufsschulen sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader career-guidance exit. The record helps people choose training and work. Bildungsberater*in also sits here, while the education-path adviser is a separate record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A broader human-resources exit. Personalreferent*in sits on this record, which builds the workforce. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "de-cleanup2026-patentreferent",
    "strength": 1,
    "reason": "A broader patent exit. The record handles inventions inside a company. No trademark officer is stored on this record. Patentanwalt*in is a different profession and stays off."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c",
    "strength": 1,
    "reason": "A broader staff-legal exit. The record analyses legal questions for a company or an authority. No junior counsel is stored. The department head is a different record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/e91bc34c-0c4f-4ac9-8e2f-8f337d75f9ca",
    "strength": 1,
    "reason": "A broader insurance-claims exit. Schadenregulierer*in für Versicherungen sits on this record, which assesses a claim and the loss. Contract work remains the stored exit."
  },
  {
    "fromId": "stud.wirtschaftsrecht.master",
    "toId": "http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e",
    "strength": 2,
    "reason": "A usual company-lawyer exit. Wirtschaftsjurist*in sits on this record, which guides a company through legal rules. Admission to the bar stays on the law examination. Patentanwalt*in sits here as a different profession. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/14031d4a-6e99-442f-b4fe-18262b6432b2",
    "strength": 1,
    "reason": "A broader sales exit. Kaufmännische*r Vertriebsmitarbeiter*in sits on this record, which sells a company's offer."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/2eac08c2-a81a-46fc-8d75-eb0e0f3e0f6d",
    "strength": 1,
    "reason": "A broader account exit. Trainee Account Manager*in and Graduate Sales Account Manager*in sit on this record, which looks after customer accounts. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/6fcf4638-e7c7-4978-9302-9a7b63a3d57c",
    "strength": 1,
    "reason": "A broader marketing exit. The record sets a company's market strategy. Markets are part of this master. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42",
    "strength": 1,
    "reason": "A broader accounting exit. The record records the daily financial transactions of an organisation. No Bilanzbuchhalter*in is stored. Finanzbuchhalter*in sits on the finance director. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.wirtschaftswissenschaften.master",
    "toId": "http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb",
    "strength": 1,
    "reason": "A broader human-resources exit. Personalreferent*in sits on this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "de-cleanup2026-dokumentar",
    "strength": 1,
    "reason": "A broader documentation exit. The record indexes documents and media. Archive work stays the archivist record."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. The record builds workshops that open art and culture outside school. Museum teaching stays the museum educator."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record builds tours and workshops in a museum. No science-museum educator is stored."
  },
  {
    "fromId": "stud.wissenschaftsgeschichte-technikgeschichte.master",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editing exit. The record revises texts for content, structure, and language. Redakteur*in is already stored on this master."
  }
];

function masterRoleLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const key = `${link.fromId}|${link.toId}`;
    if (seen.has(key)) throw new Error(`Duplicate master role link: ${key}`);
    seen.add(key);
    if (![1, 2, 3].includes(link.strength)) {
      throw new Error(`${key}: strength must be 1, 2, or 3`);
    }
    if (!link.fromId.endsWith('.master')) {
      throw new Error(`${key}: fromId must be a master study program`);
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

function generatedMasterRoleFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'role',
    relationType: 'leads_to',
    source: 'manual',
    fromId: { $in: [...new Set(LINKS.map((link) => link.fromId))] },
  };
}

module.exports = {
  masterRoleLinks,
  generatedMasterRoleFilter,
};
