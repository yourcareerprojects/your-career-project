/**
 * Reviewed links from a Staatsexamen to a role.
 * Strength 3 is the profession the examination licenses.
 * On the second examination that is the profession the second examination opens.
 * On the third section it is the pharmacist and the dentist.
 * Strength 2 is a usual exit. From the second examination it is a usual
 * further post that the first examination also opens.
 * Strength 1 is a later or broader exit.
 * Medicine has no licensed-physician role. Specialist titles, drug safety,
 * and pharmacology sit on the third section at strength 1, because the
 * further training is not stored as its own document.
 */

const LINKS = [
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 2,
    reason: 'Usual academic post at a law faculty after the first exam. The Referendariat continues into the second examination and is not this role.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c',
    strength: 2,
    reason: 'Legal analysis for an organization. The post does not require admission to the bar. Seniority 4, so it is not a first job.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
    strength: 2,
    reason: 'In-house legal work for the employer. Many of these jobs accept the first exam. Court representation and the bar need the second exam.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen',
    toId: 'de-cleanup2026-lebensmittelchemiker',
    strength: 2,
    reason: 'Analytical food-chemistry work in industry and private laboratories. Official certification for public food control is the second exam.',
  },
  {
    fromId: 'stud.berufs-und-wirtschaftspaedagogik.staatsexamen',
    toId: 'de-cleanup2026-berufsausbilder',
    strength: 2,
    reason: 'Training apprentices inside a company. The vocational-school teacher post is the second exam. The chamber trainer aptitude test is separate.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen',
    toId: 'de-cleanup2026-berufsausbilder',
    strength: 2,
    reason: 'Company training in business occupations. The vocational-school teacher post is the second exam of this subject.',
  },
  {
    fromId: 'stud.kunstpaedagogik.staatsexamen',
    toId: 'de-cleanup2026-kulturpaedagoge',
    strength: 2,
    reason: 'Art education in museums and cultural programs. The school art-teacher role is excluded from the active pool and still needs the second exam.',
  },
  {
    fromId: 'stud.musikpaedagogik.staatsexamen',
    toId: 'de-cleanup2026-kulturpaedagoge',
    strength: 1,
    reason: 'Music teaching outside school, through the broader cultural-education role. There is no music-school instructor in the catalog.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen',
    toId: 'de-cleanup2026-ausbildungsleiter',
    strength: 1,
    reason: 'Leads a company\'s vocational-training department. Berufsausbilder*in is the direct exit at strength 2; this post comes later.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen',
    toId: 'de-cleanup2026-learning-development-manager',
    strength: 1,
    reason: 'Sets company learning strategy. A later post, also reached from the bachelor and master of this subject.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen',
    toId: 'de-cleanup2026-compliance-manager',
    strength: 1,
    reason: 'Compliance work in an organization. The first exam is relevant background, and the post is also filled from other degrees.',
  },
  {
    fromId: 'stud.sonderpaedagogik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/034cad59-e666-4770-a7ef-a337257f8072',
    strength: 1,
    reason: 'Support for pupils with disabilities. Förderschullehrer*in, the full special-school post, stays on the second examination.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'de-cleanup2026-lebensmittelchemiker',
    strength: 3,
    reason: 'The second examination is the state certification as a food chemist. The first examination already links to this role at strength 2.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'de-cleanup2026-lebensmittelsicherheitsmanager',
    strength: 1,
    reason: 'A later food-safety post. Beauftragte*r für Lebensmittelsicherheit sits on this record. The chemist remains the profession at strength 3.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'de-cleanup2026-qualitaetsmanager-lebensmittel',
    strength: 1,
    reason: 'A later quality post in food production. The general quality manager and the industrial quality manager are different records.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'de-cleanup2026-lebensmittelwissenschaftler',
    strength: 1,
    reason: 'A broader food-science exit. The brewing master also holds this record. The certified profession remains the food chemist.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f',
    strength: 1,
    reason: 'A broader regulatory exit. Regulatorische*r Manager*in sits on this record. Legal assessment of food is part of this examination.',
  },
  {
    fromId: 'stud.lebensmittelchemie.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19',
    strength: 1,
    reason: 'A broader product-chemistry exit. Cosmetic formulation is neighboring laboratory chemistry. The certified profession remains food.',
  },
  {
    fromId: 'stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a',
    strength: 3,
    reason: 'The second examination qualifies the person as a vocational school teacher.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a',
    strength: 3,
    reason: 'The second examination qualifies the person as a vocational school teacher in business.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be',
    strength: 3,
    reason: 'The second state examination confers the qualification for judicial office.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4',
    strength: 3,
    reason: 'The same qualification admits a person to the public prosecutor\'s office.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    strength: 3,
    reason: 'The second state examination is required for admission to the bar.',
  },
  {
    fromId: 'stud.grundschul-primaerstufenpaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302',
    strength: 3,
    reason: 'The second state examination qualifies the person as a primary school teacher.',
  },
  {
    fromId: 'stud.grundschul-primaerstufenpaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-museumspaedagoge',
    strength: 1,
    reason: 'A broader education exit outside school. The record develops learning programmes for children and school groups.',
  },
  {
    fromId: 'stud.sonderpaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-foerderschullehrer',
    strength: 3,
    reason: 'The second state examination qualifies the person as a special-education teacher.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029',
    strength: 3,
    reason: 'The veterinary examination is the license to practise as a veterinarian. This document is that examination.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 1,
    reason: 'A fully qualified lawyer can still take a faculty research post. The usual academic entry remains the first examination, at strength 2.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/5d601b40-7e0e-404e-bbff-bb98e147437c',
    strength: 2,
    reason: 'Legal analysis for an authority or organization. The second examination is the qualification the higher civil service expects. The post does not require admission to the bar.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e',
    strength: 2,
    reason: 'In-house legal work is a usual post for a fully qualified lawyer. Admission to the bar remains Rechtsanwalt*in.',
  },
  {
    fromId: 'stud.rechtswissenschaft.staatsexamen-2',
    toId: 'de-cleanup2026-compliance-manager',
    strength: 1,
    reason: 'A later compliance post a fully qualified lawyer often takes. The role is also filled from audit, business, and other degrees.',
  },
  {
    fromId: 'stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-berufsausbilder',
    strength: 1,
    reason: 'Company training remains open after the teaching qualification. Berufsschullehrer*in is the profession at strength 3. The chamber trainer test is separate.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-berufsausbilder',
    strength: 1,
    reason: 'Company training in business occupations remains open after the teaching qualification. Berufsschullehrer*in is the profession at strength 3.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-ausbildungsleiter',
    strength: 1,
    reason: 'Leads a company\'s vocational-training department. A later post, also linked from the first examination. Berufsschullehrer*in is the profession at strength 3.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen-2',
    toId: 'de-cleanup2026-learning-development-manager',
    strength: 1,
    reason: 'Sets company learning strategy. A later post, also linked from the first examination, the bachelor, and the master.',
  },
  {
    fromId: 'stud.sonderpaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/034cad59-e666-4770-a7ef-a337257f8072',
    strength: 1,
    reason: 'Support for pupils with disabilities remains open after the teaching qualification. Förderschullehrer*in is the profession at strength 3.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'de-cleanup2026-apotheker',
    strength: 3,
    reason: 'The third section of the pharmaceutical examination is the license to practise as a pharmacist.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba',
    strength: 3,
    reason: 'The third section of the dental examination is the license to practise as a dentist. The catalog rates this role at seniority 4.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7',
    strength: 1,
    reason: 'A later industry post for a licensed pharmacist. Apotheker*in is the profession at strength 3. Community and hospital pharmacy stay on that role.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'de-cleanup2026-pharmakovigilanz-spezialist',
    strength: 1,
    reason: 'The third section completes the pharmacy degree. Drug-safety posts hire that degree. Medicine and life-science degrees lead there as well.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010',
    strength: 1,
    reason: 'The third section completes the pharmacy degree, a usual base for pharmacology research. A doctorate often follows, and that doctorate is not stored as its own document.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'de-cleanup2026-formulierungsentwickler',
    strength: 1,
    reason: 'The third section completes the pharmacy degree. Formulation development is a usual industry post for that degree. Chemistry degrees lead there as well.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9',
    strength: 1,
    reason: 'The third section completes the pharmacy degree. Pharmaceutical quality work is a usual industry post for that degree. Chemistry and biology degrees lead there as well.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in general medicine follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-chirurg',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in surgery follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-internist',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in internal medicine follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-kardiolog',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in cardiology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-kinderarzt',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in pediatrics follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-neurolog',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in neurology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-dermatolog',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in dermatology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-anaesthesist',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in anesthesiology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-patholog',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in pathology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-nuklearmediziner',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in nuclear medicine follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094',
    strength: 1,
    reason: 'The third section licenses a physician. Specialist training in radiology follows that license, and that training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-pharmakovigilanz-spezialist',
    strength: 1,
    reason: 'The third section licenses a physician. Drug-safety review is a post for that license. Pharmacy and life-science degrees lead there as well.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010',
    strength: 1,
    reason: 'The third section licenses a physician. Pharmacology research follows from that license. Further research training is not stored as its own document.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2',
    strength: 1,
    reason: 'Forensic medicine follows the license. This record investigates unexplained deaths. The tissue pathologist is already stored separately. The second examination does not license a physician.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'de-cleanup2026-clinical-research-manager',
    strength: 1,
    reason: 'A later post managing clinical studies. Pharmakolog*in is already the research scientist on this examination. The study monitor is a different record.',
  },
  {
    fromId: 'stud.medizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa',
    strength: 1,
    reason: 'A later post running a hospital, rehabilitation centre, or care service. Specialist practice stays on the stored physician titles. The second examination does not open this post.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085',
    strength: 1,
    reason: 'A broader manufacturing-engineering exit. The industrial pharmacist and the formulation scientist are already stored. The second section does not license a pharmacist.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f',
    strength: 1,
    reason: 'A broader regulatory exit for a licensed pharmacist. Regulatorische*r Manager*in sits on this record. The food-chemistry examination holds the same record for a different product field.',
  },
  {
    fromId: 'stud.pharmazie.staatsexamen-3',
    toId: 'de-cleanup2026-clinical-research-manager',
    strength: 1,
    reason: 'A later post managing clinical studies. Pharmakolog*in is already the research scientist on this examination. The study monitor is a different record.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/2de007c6-3223-4cd1-9561-e8a2e16e049d',
    strength: 1,
    reason: 'A broader animal-welfare exit. The record investigates reports of cruelty or neglect. Tierschutzbeauftragte*r also sits on this record. The officer inside an organisation is stored separately.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'de-cleanup2026-tierschutzbeauftragter',
    strength: 1,
    reason: 'A broader welfare-officer exit in a company, laboratory, shelter, or farm. The inspector who investigates cruelty is the separate record.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/93dfef83-579c-4bef-b0ba-d41ee9cbda85',
    strength: 1,
    reason: 'A later post running a zoo or aquarium. This record is that facility leadership. Livestock-husbandry advice is a different record.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'de-cleanup2026-tierheimleiter',
    strength: 1,
    reason: 'A later post running an animal shelter. Animal welfare is part of this examination.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'de-cleanup2026-lebensmittelwissenschaftler',
    strength: 1,
    reason: 'A broader food-science exit. Food-producing animals and food hygiene are part of this examination. The food-chemistry examination holds this record for a different qualification.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 1,
    reason: 'A research post this examination qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The veterinary lecturer is excluded.',
  },
  {
    fromId: 'stud.tiermedizin-veterinaermedizin.staatsexamen-2',
    toId: 'de-cleanup2026-clinical-research-manager',
    strength: 1,
    reason: 'A later post managing clinical studies. This examination licenses a veterinarian. Medicine and pharmacy hold the same record for human studies.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 1,
    reason: 'A research post this examination qualifies for. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. The dentistry lecturer is excluded. The second section does not license a dentist.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-3',
    toId: 'de-cleanup2026-clinical-research-manager',
    strength: 1,
    reason: 'A later post managing clinical studies. The third section licenses a dentist. Medicine and pharmacy hold the same record for other fields. The second section does not license a dentist.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa',
    strength: 1,
    reason: 'A later post running a dental clinic, medical centre, or hospital. Clinical dentistry stays on the stored dentist. The second section does not open this post.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-3',
    toId: 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00',
    strength: 1,
    reason: 'A later post running a dental practice. Praxismanager*in sits on this record. Clinical dentistry stays on the stored dentist.',
  },
  {
    fromId: 'stud.zahnmedizin.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 1,
    reason: 'A research post during this section. Wissenschaftliche*r Mitarbeiter*in is the active research employee. The third section holds the same record. This section does not license a dentist.',
  },
  {
    fromId: 'stud.arbeitslehre-wirtschaftslehre.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This second examination is the teaching license.',
  },
  {
    fromId: 'stud.berufsbezogene-fremdsprachenausbildung.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.evangelische-theologie-religionslehre.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.grundschul-primaerstufenpaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This second examination is the teaching license.',
  },
  {
    fromId: 'stud.kunstpaedagogik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.lernbereich-geisteswissenschaften.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.lernbereich-gesellschaftslehre.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.lernbereich-technik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. E-Learning-Autor*in sits on the technical communicator, a different record. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.musikpaedagogik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.sachunterricht-einschliesslich-schulgarten.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.schulpaedagogik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.sonderpaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This second examination is the teaching license.',
  },
  {
    fromId: 'stud.sozialkunde.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.sportpaedagogik-sportpsychologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.werken-technisch-technologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. E-Learning-Autor*in sits on the technical communicator, a different record. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.werkerziehung.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.wirtschaftspaedagogik.staatsexamen-2',
    toId: 'http://data.europa.eu/esco/occupation/ec5b72d1-0206-4179-9abd-570c66bc44b9',
    strength: 1,
    reason: 'A broader digital-learning exit. The record builds online courses. Webentwickler*in sits on it. This second examination is the teaching license.',
  },
  {
    fromId: 'stud.grundschul-primaerstufenpaedagogik.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302',
    strength: 2,
    reason: 'Primary teaching is the profession this examination prepares. The second examination holds this role at strength 3 as the teaching license. The master holds it at strength 2.',
  },
  {
    fromId: 'stud.islamische-studien-islamische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/5a282a39-5346-454a-b1ef-c1217c50e156',
    strength: 1,
    reason: 'A broader education-research exit. Religious education is part of this examination. The primary-education master holds this role.',
  },
  {
    fromId: 'stud.katholische-theologie.staatsexamen',
    toId: 'de-cleanup2026-gymnasiallehrer',
    strength: 2,
    reason: 'Upper-secondary teaching is the profession this examination prepares when it is taken with a second subject. Lehrer*in für Religionspädagogik is excluded. The catalog ranks the role at seniority 2.',
  },
  {
    fromId: 'stud.katholische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a',
    strength: 1,
    reason: 'A broader vocational-teaching exit. The religion-teacher record is excluded. The second examination in vocational pedagogy holds this role at strength 3. The catalog ranks the role at seniority 3.',
  },
  {
    fromId: 'stud.katholische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    strength: 1,
    reason: 'A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The master holds this role. This examination is the teaching qualification.',
  },
  {
    fromId: 'stud.katholische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1',
    strength: 1,
    reason: 'A research post after this examination. The master holds this role. Subject lecturers are excluded.',
  },
  {
    fromId: 'stud.islamische-studien-islamische-theologie.staatsexamen',
    toId: 'de-cleanup2026-gymnasiallehrer',
    strength: 2,
    reason: 'Upper-secondary teaching is the profession this Islamic theology examination prepares when it is taken with a second subject. Lehrer*in für Religionspädagogik is excluded. The catalog ranks the role at seniority 2.',
  },
  {
    fromId: 'stud.islamische-studien-islamische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b',
    strength: 1,
    reason: 'A broader textbook-writing exit. Lehrbuchautor*in sits on this record. Buchredakteur*in is excluded.',
  },
  {
    fromId: 'stud.islamische-studien-islamische-theologie.staatsexamen',
    toId: 'http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a',
    strength: 1,
    reason: 'A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. This examination includes religious education.',
  },
  {
    fromId: "stud.medizin.staatsexamen-2",
    toId: "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    strength: 1,
    reason: "A research post during this section. The record does university research. This is the active research employee. The teaching assistant is excluded. This section does not license a physician. The third examination holds Pharmakolog*in as the research scientist.",
  },
  {
    fromId: "stud.medizin.staatsexamen-2",
    toId: "de-cleanup2026-clinical-research-associate",
    strength: 1,
    reason: "A broader study-monitoring exit. Klinische*r Studienmonitor*in sits on this record. The second pharmacy section holds this record. Studienärzt*in treats people in the study and follows the license. The third examination holds Clinical Research Manager*in, a different record.",
  },
  {
    fromId: "stud.medizin.staatsexamen-2",
    toId: "de-cleanup2026-pharmakovigilanz-spezialist",
    strength: 1,
    reason: "A broader drug-safety exit. The second pharmacy section holds this record before the pharmacist license. The third medical examination already holds it. No medical advisor is stored. This section does not license a physician.",
  },
  {
    fromId: "stud.pharmazie.staatsexamen-2",
    toId: "de-cleanup2026-formulierungsentwickler",
    strength: 1,
    reason: "A broader formulation exit. The second section has finished pharmaceutical technology. The third examination already holds this record for the completed degree. The first section is basic science.",
  },
  {
    fromId: "stud.pharmazie.staatsexamen-2",
    toId: "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    strength: 1,
    reason: "A broader regulatory exit. Regulatorische*r Manager*in sits on this record. The second section has finished the scientific study. The third examination already holds this record. The first section is basic science.",
  },
  {
    fromId: "stud.pharmazie.staatsexamen-2",
    toId: "de-cleanup2026-pharmakovigilanz-spezialist",
    strength: 1,
    reason: "A broader drug-safety exit. The second section has finished pharmacology. The third examination already holds this record. The first section is basic science.",
  },
  {
    fromId: "stud.pharmazie.staatsexamen-2",
    toId: "http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9",
    strength: 1,
    reason: "A broader quality-testing exit. No separate drug-testing analyst is stored. Analytische*r Chemiker*in is the chemistry profession. The third examination already holds this record. The first section is basic science.",
  },
  {
    fromId: "stud.pharmazie.staatsexamen-2",
    toId: "de-cleanup2026-clinical-research-associate",
    strength: 1,
    reason: "A broader study-monitoring exit. The third examination holds Clinical Research Manager*in, a different record. The second section has finished the scientific study. The first section is basic science.",
  },
  {
    "fromId": "stud.tiermedizin-veterinaermedizin.staatsexamen-2",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A broader regulatory exit. Regulatorische*r Manager*in sits on this record. The second examination licenses a veterinarian, and veterinary medicinal products are part of that practice. The preliminary examination does not open this post. Pharmacy holds the same record for human medicines."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "Sekundarstufe I teaching is the profession this examination prepares. Lehrer*in der Sekundarstufe I sits on this record. No separate teacher of work, technology, or household is stored. There is no second examination in the catalog. Berufsschullehrer*in stays the profession of the vocational-pedagogy second examination."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader vocational-orientation exit. Berufsberater*in für Schulen sits on this record. The bachelor holds it as the usual exit. This examination is the teaching qualification."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. No education officer for consumer or economic education is stored. The record advises in educational institutions. Verbraucherberater*in advises on consumer rights and is a different occupation."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. The bachelor and the master hold it. School teaching stays the Realschullehrer*in link. The chamber trainer test is separate."
  },
  {
    "fromId": "stud.arbeitslehre-wirtschaftslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-teaching exit. Dozent*in für Erwachsenenbildung sits on this record. The bachelor holds it. School teaching stays the Realschullehrer*in link."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. The record leads vocational training inside an organisation. The business-education examination holds it. Berufsausbilder*in remains the stored exit of this examination. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in sits on this record. The school-pedagogy bachelor holds it. The record runs the administration of an education institution. School leadership stays off this examination."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this examination qualifies for. The record does university research. Hochschuldozent*in and Professor*in sit on Universitätsdozent*in and are not stored. Subject lecturers are excluded. Berufsschullehrer*in stays on the second examination."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a",
    "strength": 2,
    "reason": "Vocational-school teaching is the profession this examination prepares. Lehrer*in an Berufskollegs sits on this record. No separate foreign-language teacher for vocational or business schools is stored. This subject has no second examination. The second vocational-pedagogy examination holds the same record at strength 3."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/9711dcfc-d9a8-4fba-9c5e-8428d8bcb53e",
    "strength": 1,
    "reason": "A broader language-teaching exit outside the vocational school. Dozent*in an einer Sprachschule and the English-for-speakers-of-other-languages teacher sit on this record. The bachelor and the master hold it as the usual exit outside school."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader company-language exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education degrees hold it as the usual exit. Company language training is part of this subject."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader writing exit. Lehrbuchautor*in sits on this record. No specialized-language textbook author is stored separately. Occupational texts are part of this subject."
  },
  {
    "fromId": "stud.berufsbezogene-fremdsprachenausbildung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader study-guidance exit. Studierendenberater*in and Studienkoordinator*in sit on this record. No study-abroad adviser is stored. The record advises on educational paths."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 2,
    "reason": "Upper-secondary teaching is the profession this examination prepares when it is taken with a second subject. Lehrer*in für Religionspädagogik is excluded. The Catholic and Islamic theology examinations hold this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit outside school. Dozent*in für Erwachsenenbildung sits on this record. The master of this subject holds it. The Catholic theology examination holds it. Church education for adults is part of this examination."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 2,
    "reason": "Upper-secondary teaching is the profession this examination prepares when it is taken with a second subject. The religion-teacher record is excluded. The Catholic theology examination holds this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit outside school. Dozent*in für Erwachsenenbildung sits on this record. No director of church study programmes is stored. The master holds this role. The Catholic theology examination holds it."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b",
    "strength": 1,
    "reason": "A later communications post. Manager*in für Öffentlichkeitsarbeit sits on this record. The public-relations manager is excluded. The Catholic theology bachelor holds it. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.staatsexamen",
    "toId": "de-cleanup2026-ngo-programmmanager",
    "strength": 1,
    "reason": "A broader welfare exit. Programmleiter*in einer gemeinnützigen Organisation sits on this record. The bachelor of this subject holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "de-cleanup2026-produktentwickler-lebensmittel",
    "strength": 1,
    "reason": "A broader industry-development exit. Lebensmittelentwickler*in and Rezepturentwickler*in Lebensmittel sit on this record. Household science holds it, and the household-science master holds it as a usual exit. No supplement developer is stored."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen-2",
    "toId": "de-cleanup2026-lebensmittelkontrolleur",
    "strength": 2,
    "reason": "Official food control is a usual exit of this second examination. Amtliche*r Lebensmittelkontrolleur*in and Fachkraft für Lebensmittelüberwachung sit on this record. The first examination keeps public food control on this second examination. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "Primary teaching is a profession this examination prepares. The primary-education examination holds this record at strength 2, and its second examination holds it at strength 3 as the teaching license. This subject has no second examination. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "Sekundarstufe I teaching is a profession this examination prepares. Lehrer*in der Sekundarstufe I sits on this record. The work-and-economics examination holds it as the profession. No separate humanities teacher is stored."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. No foundation education officer is stored. Bildungsreferent*in sits on the excluded zoo educator. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader textbook-editing exit. The record edits manuscripts. Buchredakteur*in is excluded. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader textbook-writing exit. Lehrbuchautor*in sits on this record. The primary-science master holds it for learning materials."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs tours and workshops. No exhibition educator is stored separately. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. The stored digital-learning record builds online courses and stays in place. The primary-science bachelor holds this record."
  },
  {
    "fromId": "stud.lernbereich-geisteswissenschaften.staatsexamen",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader political-education exit. Referent*in für politische Bildung sits on this record. The social-studies master holds it as the usual out-of-school exit."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "Sekundarstufe I teaching is the profession this examination prepares. Lehrer*in der Sekundarstufe I sits on this record. No separate social-studies teacher is stored. This subject has no second examination."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader out-of-school exit. Referent*in für politische Bildung and Pädagog*in für politische Bildung sit on this record. No youth-education officer and no democracy educator are stored. The master holds this record as the usual out-of-school exit."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-migrations-integrationsberater",
    "strength": 1,
    "reason": "A broader migration-counseling exit. Integrationsberater*in and Fachkraft für Migrationssozialarbeit sit on this record. Education for migrants holds it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. Berater*in in Bildungseinrichtungen sits on this record. The work-and-economics examination holds it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader place-based education exit. The record designs tours and workshops for a collection. No memorial educator is stored."
  },
  {
    "fromId": "stud.lernbereich-gesellschaftslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/403be630-8d1e-43b7-9f07-098aca5bb689",
    "strength": 1,
    "reason": "A broader mediation exit after the additional qualification the suggestion names. Konfliktmediator*in sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "Primary teaching is the profession this examination prepares. No separate Sachunterricht teacher is stored. The primary-education examination holds this record at strength 2, and its second examination holds it at strength 3. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs tours and workshops, including for children. No science-centre educator is stored. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltpädagog*in and Umweltbildner*in sit on this record. No national-park educator is stored. Ranger titles sit on the excluded park guide. The bachelor and the master hold this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-materials exit. The record designs learning paths and materials. Lehrbuchautor*in sits on Autor*in, which the master holds. The bachelor holds this record."
  },
  {
    "fromId": "stud.lernbereich-naturwissenschaft-sachunterricht.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader science-communication exit. Wissenschaftliche*r Kommunikator*in sits on this record. Wissenschaftsjournalist*in sits on Journalist*in, which the master holds."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "Sekundarstufe I teaching is the profession this examination prepares. Lehrer*in der Sekundarstufe I sits on this record. No separate teacher of technology or work is stored. The work-and-economics examination holds the same record. This subject has no second examination."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/5d0cc30d-068a-424c-8463-f42872a7149e",
    "strength": 1,
    "reason": "A broader vocational-orientation exit. Berufsberater*in für Schulen sits on this record. The work-and-economics bachelor holds it as the usual exit, and that examination holds it. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/8cb59bc4-1f39-477e-beea-effed12d186c",
    "strength": 1,
    "reason": "A broader technical-learning exit. Technische*r Redakteur*in and E-Learning-Autor*in sit on this record. No kit developer is stored. The bachelor and the master hold this record. The stored digital-learning record builds online courses."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. The bachelor and the master hold it. The chamber trainer test is separate. School teaching stays the Realschullehrer*in link."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. Leiter*in der Berufsausbildung sits on this record, which leads vocational training inside an organisation. The business-education examination holds it. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lernbereich-technik.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record designs tours and workshops. No technology-museum educator is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "Primary teaching is the profession this examination prepares. No separate Sachunterricht teacher is stored. The science learning-area examination holds this record at strength 2. The primary-education second examination holds the teaching license at strength 3. This subject has no second examination."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9",
    "strength": 1,
    "reason": "A broader nature-education exit. Umweltpädagog*in sits on this record. No education-for-sustainable-development officer is stored. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.sachunterricht-einschliesslich-schulgarten.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops for children. No science-centre educator is stored. The master holds this record."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "A usual teaching exit when the school form is primary school. This examination does not fix the school form. The primary-education examination holds this record at strength 2, and its second examination holds the teaching license at strength 3."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "A usual teaching exit when the school form is Sekundarstufe I. Lehrer*in der Sekundarstufe I sits on this record. This examination does not fix the school form. The social-studies learning-area examination holds it as the profession."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 2,
    "reason": "A usual teaching exit when the school form is the Gymnasium. Lehrer*in der Sekundarstufe II sits on this record. This examination does not fix the school form. The Catholic theology examination holds it as a profession."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/55b4faa3-286f-4fc8-ac67-8bbb97d08820",
    "strength": 1,
    "reason": "A broader education-administration exit. Hochschuladministrator*in and Schulsekretär*in sit on this record. No school-authority manager and no foundation education manager are stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader counselling exit. Berater*in in Bildungseinrichtungen sits on this record. Lernberater*in sits on an excluded education social worker. The bachelor and the master hold this record."
  },
  {
    "fromId": "stud.schulpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as the usual exit. The bachelor and the master of this subject hold it."
  },
  {
    "fromId": "stud.sonderpaedagogik.staatsexamen-2",
    "toId": "de-cleanup2026-heilpaedagoge",
    "strength": 1,
    "reason": "A broader early-support exit. The record supports people whose development is limited by a disability. No early-intervention teacher is stored. The special-education bachelor holds this record as a usual exit. Förderschullehrer*in remains the profession."
  },
  {
    "fromId": "stud.sonderpaedagogik.staatsexamen-2",
    "toId": "de-cleanup2026-inklusionsberater",
    "strength": 1,
    "reason": "A broader inclusion-advice exit. Fachberater*in für Inklusion sits on this record, which helps schools and organisations remove barriers. No school-office subject adviser is stored."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 2,
    "reason": "A usual teaching exit where this subject is taught at a Gymnasium. Lehrer*in der Sekundarstufe II sits on this record. The school form depends on the state, and this subject has no second examination. The Catholic theology examination holds this record as a profession."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "A usual teaching exit where this subject is taught at Sekundarstufe I. Lehrer*in der Sekundarstufe I sits on this record. The school form depends on the state. The social-studies learning-area examination holds this record as the profession."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "de-cleanup2026-fachkraft-politische-bildung",
    "strength": 1,
    "reason": "A broader civic-education exit outside school. Referent*in für politische Bildung sits on this record, which runs courses on democracy and political systems. The bachelor holds this record, and the master holds it as the usual exit."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader place-based education exit. The record designs tours and workshops for a collection. No memorial educator is stored. The social-studies learning-area examination holds this record."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "de-cleanup2026-buergerbeteiligungsmanager",
    "strength": 1,
    "reason": "A later participation post. The record organises public dialogue for a municipality. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit for political learning materials. Sprachredakteur*in sits on this record, which edits texts. The newsroom Redakteur*in is a different record the master holds. Lehrbuchautor*in sits on Autor*in."
  },
  {
    "fromId": "stud.sozialkunde.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The adult-education bachelor holds it as the usual exit."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e",
    "strength": 1,
    "reason": "A later programme post. Sportentwicklungskoordinator*in sits on this record, which organises sport courses and training. No school-sport coordinator is stored. The bachelor holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052",
    "strength": 1,
    "reason": "A coaching exit after the trainer licence the suggestion names. Trainer*in sits on this record, which plans and leads training. No federation or state coach is stored. The bachelor holds this record."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/e9cf8b24-6b8b-47cc-9dd3-b601aa135960",
    "strength": 1,
    "reason": "A later federation post. Mitarbeiter*in eines Sportverbands sits on this record, which represents an organisation toward politics and administration. No sports-youth education officer is stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "de-cleanup2026-sportpsychologe",
    "strength": 1,
    "reason": "A counselling exit after the further qualification the suggestion names. The record works with athletes on performance and mental routines. The bachelor holds this record for mental training."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7",
    "strength": 1,
    "reason": "A broader group-exercise exit. Gruppenfitnessinstruktor*in sits on this record. No health-sport course leader is stored. The bachelor holds this record as a usual exit."
  },
  {
    "fromId": "stud.sportpaedagogik-sportpsychologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/8bd74371-1818-47d5-a253-d703c51c5f26",
    "strength": 1,
    "reason": "A broader editorial exit for learning materials. The record edits texts for content, structure, and language. No sport-didactics editor is stored. Lehrbuchautor*in sits on Autor*in."
  },
  {
    "fromId": "stud.werken-technisch-technologie.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "A usual secondary-school exit. Lehrer*in der Sekundarstufe I sits on this record. No technology teacher and no work-studies teacher are stored. Technical craft is taught at this school form."
  },
  {
    "fromId": "stud.werken-technisch-technologie.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 1,
    "reason": "A broader upper-secondary exit. Lehrer*in der Sekundarstufe II sits on this record. Technology is also taught at a Gymnasium. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werken-technisch-technologie.staatsexamen",
    "toId": "de-cleanup2026-berufsausbilder",
    "strength": 1,
    "reason": "A broader company-training exit. Betriebliche*r Ausbilder*in sits on this record. The bachelor and the master hold it. School teaching remains the examination exit."
  },
  {
    "fromId": "stud.werken-technisch-technologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. The bachelor and the master hold it. School teaching remains the examination exit."
  },
  {
    "fromId": "stud.werken-technisch-technologie.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record builds tours and workshops. No technology-museum educator is stored."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "de-cleanup2026-realschullehrer",
    "strength": 2,
    "reason": "A usual secondary-school exit. Lehrer*in der Sekundarstufe I sits on this record. No craft teacher is stored. The school art teacher is excluded."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "de-cleanup2026-gymnasiallehrer",
    "strength": 1,
    "reason": "A broader upper-secondary exit. Lehrer*in der Sekundarstufe II sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302",
    "strength": 2,
    "reason": "A usual exit when the teaching qualification is primary school. Craft work is part of that school form. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "de-cleanup2026-foerderschullehrer",
    "strength": 2,
    "reason": "A usual exit when the teaching qualification is a special school. Lehrkraft an einer Förderschule sits on this record. The catalog ranks the role at seniority 2."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "de-cleanup2026-kulturpaedagoge",
    "strength": 1,
    "reason": "A broader cultural-education exit. Kunstpädagog*in sits on this record, which builds workshops outside school. The bachelor and the master hold it. The school art teacher is excluded."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record builds tours and workshops. The bachelor and the master hold it."
  },
  {
    "fromId": "stud.werkerziehung.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader adult-education exit. Dozent*in für Erwachsenenbildung sits on this record. Craft and design courses meet that work. The bachelor holds it."
  },
  {
    "fromId": "stud.ev-religionspaedagogik-kirchliche-bildungsarbeit.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit outside school. Upper-secondary teaching is already stored on Gymnasiallehrer*in. The school religion teacher is excluded. An earlier review left the link unwritten because no congregational educator was stored."
  },
  {
    "fromId": "stud.islamische-studien-islamische-theologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit outside school. This examination prepares upper-secondary teaching on Gymnasiallehrer*in. The school religion teacher is excluded. Religious education is part of this subject."
  },
  {
    "fromId": "stud.katholische-theologie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader lay-parish exit outside school. Upper-secondary teaching is already stored on Gymnasiallehrer*in. Pastoralreferent*in sits on this record. The pastoral course is not stored."
  },
  {
    "fromId": "stud.evangelische-theologie-religionslehre.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/665266cb-50dd-44a5-a920-ab04c67e251a",
    "strength": 1,
    "reason": "A broader congregational-education exit outside school. Upper-secondary teaching is already stored on Gymnasiallehrer*in. The pastor stays off. The school religion teacher is excluded."
  },
  {
    "fromId": "stud.kunstpaedagogik.staatsexamen",
    "toId": "de-cleanup2026-museumspaedagoge",
    "strength": 1,
    "reason": "A broader museum-education exit. The record develops tours and workshops. The catalog title Kunstvermittler*in is the art restorer. The bachelor holds this record. The school art teacher is excluded."
  },
  {
    "fromId": "stud.kunstpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/02f1ae71-f89c-47b7-af2c-50d7ab1d9b8a",
    "strength": 1,
    "reason": "A broader teacher-training exit. Dozent*in für Erwachsenenbildung sits on this record, which teaches adults. No teacher-education lecturer is stored."
  },
  {
    "fromId": "stud.kunstpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/b06a1dde-e5a1-4219-9491-2bedd0282e4b",
    "strength": 1,
    "reason": "A broader textbook-writing exit. Lehrbuchautor*in sits on this record, which writes books. No educational-media developer is stored."
  },
  {
    "fromId": "stud.kunstpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac",
    "strength": 1,
    "reason": "A later school-leadership post. The record leads a school. The secondary-school art teacher is excluded, so the classroom post is not stored. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "de-cleanup2026-qualitaetsmanager-lebensmittel",
    "strength": 1,
    "reason": "A later food-quality post. The record runs quality systems in food production. The second examination holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f",
    "strength": 1,
    "reason": "A broader regulatory exit. The record keeps products inside legal rules. The second examination holds this record. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19",
    "strength": 1,
    "reason": "A broader product-chemistry exit. The record develops cosmetic formulations. The second examination holds this record. Lebensmittelchemiker*in remains the stored analytical profession."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/3f7b7ce5-94b6-4e0c-98e7-a4ee5a6accf4",
    "strength": 1,
    "reason": "A broader toxicology exit. The record studies how chemical substances affect living organisms. Agricultural biology holds it. Toxikologe*in also sits on the analytical chemist, a different record."
  },
  {
    "fromId": "stud.lebensmittelchemie.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post this examination qualifies for. The record does university research. Lebensmittelchemiker*in remains the stored analytical profession. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.musikpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/5b6c0c64-1321-4fe7-a274-3287c13b489c",
    "strength": 2,
    "reason": "Music teaching in secondary school is the profession this examination prepares. Musiklehrer*in an der Sekundarschule sits on this record. Music-school and instrumental teaching sit on it as well. The bachelor and master hold it for teaching outside school. There is no second-examination document for this subject."
  },
  {
    "fromId": "stud.musikpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/0e216d47-fc12-43e9-8953-ad8ba11f4b96",
    "strength": 1,
    "reason": "A broader conducting exit. Dirigent*in sits on this record, which leads musicians in rehearsal and performance. The bachelor holds this record. School teaching stays the proposed Musikpädagog*in."
  },
  {
    "fromId": "stud.musikpaedagogik.staatsexamen",
    "toId": "http://data.europa.eu/esco/occupation/0bce6d52-a45e-4826-91ea-68976f1b9d1c",
    "strength": 1,
    "reason": "A later programme post. No head of music-education programmes is stored. The record organises cultural projects, and performing-arts administration sits on it. Out-of-school teaching stays the stored Kulturpädagog*in. The catalog ranks the role at seniority 5."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A broader learning-design exit. E-Learning-Designer*in and Lernkonzepter*in sit on this record, which designs learning paths and materials. Curriculum-Entwickler*in sits on the excluded curriculum administrator. The stored E-Learning-Entwickler*in builds the courses. The master holds this design record."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2",
    "toId": "de-cleanup2026-ausbildungsleiter",
    "strength": 1,
    "reason": "A later company-training post. Leiter*in der Berufsausbildung sits on this record, which leads vocational training in an organisation. The first examination, the master, and the business-education second examination hold it. Berufsausbilder*in remains the stored training occupation. The catalog ranks the role at seniority 4."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2",
    "toId": "de-cleanup2026-pruefer-ausbildung",
    "strength": 1,
    "reason": "A broader examination exit. No chamber officer for vocational education is stored. Prüfer*in der beruflichen Bildung sits on this record, which prepares and assesses vocational final examinations. School teaching stays the stored Berufsschullehrer*in."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2",
    "toId": "http://data.europa.eu/esco/occupation/2412bbb1-29ca-4e17-a2b8-70694f0cb14f",
    "strength": 1,
    "reason": "A broader education-counseling exit. Berater*in an Berufsschulen sits on this record, which advises on educational paths. The master holds this record. Berufsberater*in is employment-service guidance and is a different record."
  },
  {
    "fromId": "stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2",
    "toId": "http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1",
    "strength": 1,
    "reason": "A research post that remains open after the teaching licence. The record does university research. The first examination already holds it. Berufsschullehrer*in stays the profession at strength 3. Hochschuldozent*in and Professor*in are not stored."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.staatsexamen",
    "toId": "de-cleanup2026-pruefer-ausbildung",
    "strength": 1,
    "reason": "A chamber-examination exit from the first business-education examination. Prüfer*in der beruflichen Bildung sits on this record, which assesses vocational final examinations. No chamber education officer is stored. The related second examination holds this record. Catalog seniority 3."
  },
  {
    "fromId": "stud.wirtschaftspaedagogik.staatsexamen",
    "toId": "de-cleanup2026-instructional-designer",
    "strength": 1,
    "reason": "A learning-design exit from the first business-education examination. E-Learning-Designer*in and Lernkonzepter*in sit on this record, which designs learning paths and materials. No textbook author is stored. The related second examination holds this record. Catalog seniority 3."
  }
];

function staatsexamenRoleLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const key = `${link.fromId}|${link.toId}`;
    if (seen.has(key)) throw new Error(`Duplicate Staatsexamen role link: ${key}`);
    seen.add(key);
    if (![1, 2, 3].includes(link.strength)) {
      throw new Error(`${key}: strength must be 1, 2, or 3`);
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

function generatedStaatsexamenRoleFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'role',
    relationType: 'leads_to',
    source: 'manual',
    reason: { $in: LINKS.map((link) => link.reason) },
  };
}

module.exports = {
  staatsexamenRoleLinks,
  generatedStaatsexamenRoleFilter,
};
