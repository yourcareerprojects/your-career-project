/**
 * Ways into a bachelor or Staatsexamen, reused across subjects.
 * A master does not use these profiles. It lists qualifying bachelor degrees.
 *
 * Fachabitur names the school Fachrichtung.
 * The vocational line names the related Meister, Techniker, or Fachwirt.
 */

function route(type, de, en) {
  return { type, label: { de, en } };
}

const ABITUR = route(
  'abitur',
  'Abitur',
  'Abitur (general higher-education entrance qualification)'
);

function fach(deArea, enArea) {
  return route('fachabitur', `Fachabitur in ${deArea}`, `Fachabitur in ${enArea}`);
}

function job(de, en) {
  return route('vocational', de, en);
}

const FACH_WIRTSCHAFT = fach('Wirtschaft', 'business and administration');
const FACH_VERWALTUNG = fach('Wirtschaft und Verwaltung', 'business and public administration');
const FACH_TECHNIK = fach('Technik', 'engineering and technology');
const FACH_GESTALTUNG = fach('Gestaltung', 'design');
const FACH_AGRAR = fach('Agrarwirtschaft', 'agriculture');
const FACH_BIO = fach(
  'Agrarwirtschaft, Bio- und Umwelttechnologie',
  'agriculture, biotechnology, and environmental technology'
);
const FACH_ERNÄHRUNG = fach('Ernährung und Hauswirtschaft', 'nutrition and home economics');
const FACH_GESUNDHEIT = fach('Gesundheit und Soziales', 'health and social care');

const KAUFMANN = job(
  'Fachwirt oder Betriebswirt in einem kaufmännischen Beruf',
  'Fachwirt or Betriebswirt in a commercial occupation'
);
const TECHNIK_JOB = job(
  'Meister oder Techniker in einem technischen Beruf',
  'Meister or Techniker in a technical occupation'
);

const PROFILES = {
  abitur: [ABITUR],
  business: [ABITUR, FACH_WIRTSCHAFT, KAUFMANN],
  administration: [
    ABITUR,
    FACH_VERWALTUNG,
    job(
      'Verwaltungsfachwirt oder Fachwirt in der öffentlichen Verwaltung',
      'Verwaltungsfachwirt or Fachwirt in public administration'
    ),
  ],
  it: [
    ABITUR,
    FACH_WIRTSCHAFT,
    FACH_TECHNIK,
    job(
      'Techniker oder ein anerkannter Fortbildungsabschluss in der Informatik',
      'Techniker or another recognized advanced qualification in computing'
    ),
  ],
  business_engineering: [ABITUR, FACH_WIRTSCHAFT, FACH_TECHNIK, KAUFMANN, TECHNIK_JOB],
  electrical: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Elektrotechnik',
      'Meister or Techniker in electrical engineering'
    ),
  ],
  mechanical: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker im Maschinenbau',
      'Meister or Techniker in mechanical engineering'
    ),
  ],
  production: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Fertigungs- oder Produktionstechnik',
      'Meister or Techniker in manufacturing'
    ),
  ],
  process: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Verfahrens- oder Chemietechnik',
      'Meister or Techniker in process or chemical engineering'
    ),
  ],
  automotive: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Fahrzeugtechnik',
      'Meister or Techniker in automotive engineering'
    ),
  ],
  metal: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in einem Metallberuf',
      'Meister or Techniker in a metalworking occupation'
    ),
  ],
  construction: [
    ABITUR,
    FACH_TECHNIK,
    job('Meister oder Techniker im Bauwesen', 'Meister or Techniker in construction'),
  ],
  architecture: [
    ABITUR,
    FACH_TECHNIK,
    FACH_GESTALTUNG,
    job('Meister oder Techniker im Bauwesen', 'Meister or Techniker in construction'),
  ],
  design: [
    ABITUR,
    FACH_GESTALTUNG,
    job(
      'Meister in einem Gestaltungsberuf',
      'Meister in a design or craft occupation'
    ),
  ],
  applied_art: [ABITUR, FACH_GESTALTUNG],
  agriculture: [
    ABITUR,
    FACH_AGRAR,
    job('Meister in einem Agrarberuf', 'Meister in an agricultural occupation'),
  ],
  agrar_business: [
    ABITUR,
    FACH_AGRAR,
    FACH_WIRTSCHAFT,
    job(
      'Fachwirt in der Agrarwirtschaft oder in einem kaufmännischen Beruf',
      'Fachwirt in agriculture or in a commercial occupation'
    ),
  ],
  horticulture: [
    ABITUR,
    FACH_AGRAR,
    job('Gärtnermeister oder Meister im Gartenbau', 'Gärtnermeister or Meister in horticulture'),
  ],
  forestry: [
    ABITUR,
    FACH_AGRAR,
    job(
      'Meister oder Techniker in der Forstwirtschaft',
      'Meister or Techniker in forestry'
    ),
  ],
  wine: [
    ABITUR,
    FACH_AGRAR,
    job('Winzermeister oder Techniker im Weinbau', 'Winzermeister or Techniker in viticulture'),
  ],
  food: [
    ABITUR,
    FACH_ERNÄHRUNG,
    job(
      'Meister in einem Lebensmittelberuf',
      'Meister in a food-production occupation'
    ),
  ],
  brewing: [
    ABITUR,
    FACH_ERNÄHRUNG,
    FACH_TECHNIK,
    job(
      'Braumeister oder Techniker in der Getränketechnologie',
      'Braumeister or Techniker in beverage technology'
    ),
  ],
  health_social: [
    ABITUR,
    FACH_GESUNDHEIT,
    job(
      'Fachwirt im Gesundheits- und Sozialwesen',
      'Fachwirt in health and social services'
    ),
  ],
  health_management: [
    ABITUR,
    FACH_GESUNDHEIT,
    FACH_WIRTSCHAFT,
    job(
      'Fachwirt im Gesundheits- und Sozialwesen',
      'Fachwirt in health and social services'
    ),
  ],
  optics: [
    ABITUR,
    FACH_TECHNIK,
    job('Augenoptikermeister', 'Augenoptikermeister'),
  ],
  environment: [
    ABITUR,
    FACH_BIO,
    job('Techniker in der Umwelttechnik', 'Techniker in environmental technology'),
  ],
  bio: [ABITUR, FACH_BIO],
  bio_applied: [
    ABITUR,
    FACH_BIO,
    job('Techniker in der Biotechnik', 'Techniker in biotechnology'),
  ],
  bio_it: [
    ABITUR,
    FACH_BIO,
    FACH_TECHNIK,
    job(
      'Techniker in der Biotechnik oder ein Fortbildungsabschluss in der Informatik',
      'Techniker in biotechnology or an advanced qualification in computing'
    ),
  ],
  chemistry: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker in der Chemietechnik', 'Techniker in chemical engineering'),
  ],
  energy: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Energietechnik',
      'Meister or Techniker in energy technology'
    ),
  ],
  wood: [
    ABITUR,
    FACH_TECHNIK,
    job('Meister in einem Holzberuf', 'Meister in a woodworking occupation'),
  ],
  wood_business: [
    ABITUR,
    FACH_TECHNIK,
    FACH_WIRTSCHAFT,
    job(
      'Meister in einem Holzberuf oder Fachwirt in der Holzwirtschaft',
      'Meister in a woodworking occupation or Fachwirt in the wood industry'
    ),
  ],
  textile_tech: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Textiltechnik',
      'Meister or Techniker in textile technology'
    ),
  ],
  textile_design: [
    ABITUR,
    FACH_GESTALTUNG,
    job(
      'Meister in einem Textil- oder Gestaltungsberuf',
      'Meister in a textile or design occupation'
    ),
  ],
  mining: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker in der Bergtechnik', 'Techniker in mining technology'),
  ],
  facility: [
    ABITUR,
    FACH_WIRTSCHAFT,
    FACH_TECHNIK,
    job(
      'Meister oder Fachwirt im Facility Management',
      'Meister or Fachwirt in facility management'
    ),
  ],
  tourism: [
    ABITUR,
    FACH_WIRTSCHAFT,
    job(
      'Fachwirt im Gastgewerbe oder Tourismus',
      'Fachwirt in hospitality or tourism'
    ),
  ],
  sports_business: [
    ABITUR,
    FACH_WIRTSCHAFT,
    job(
      'Sportfachwirt oder Fachwirt in einem kaufmännischen Beruf',
      'Sportfachwirt or Fachwirt in a commercial occupation'
    ),
  ],
  logistics_business: [
    ABITUR,
    FACH_WIRTSCHAFT,
    job(
      'Fachwirt für Güterverkehr und Logistik',
      'Fachwirt in freight transport and logistics'
    ),
  ],
  logistics_engineering: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Verkehrstechnik',
      'Meister or Techniker in transport engineering'
    ),
  ],
  nautical: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Techniker in der Schiffs- oder Meerestechnik',
      'Techniker in ship or marine engineering'
    ),
  ],
  household: [
    ABITUR,
    FACH_ERNÄHRUNG,
    job(
      'Hauswirtschaftsmeister oder Meister in einem Ernährungsberuf',
      'Hauswirtschaftsmeister or Meister in a nutrition occupation'
    ),
  ],
  media_tech: [
    ABITUR,
    FACH_TECHNIK,
    FACH_GESTALTUNG,
    job('Techniker in der Medientechnik', 'Techniker in media technology'),
  ],
  printing: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Drucktechnik',
      'Meister or Techniker in printing technology'
    ),
  ],
  aerospace: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Techniker in der Luft- und Raumfahrttechnik',
      'Techniker in aerospace engineering'
    ),
  ],
  plumbing: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Versorgungstechnik',
      'Meister or Techniker in building-services engineering'
    ),
  ],
  surveying: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker in der Vermessungstechnik', 'Techniker in surveying'),
  ],
  water: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker im Wasserbau', 'Techniker in hydraulic engineering'),
  ],
  shipbuilding: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker im Schiffbau', 'Techniker in shipbuilding'),
  ],
  glass: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Glas- oder Keramiktechnik',
      'Meister or Techniker in glass or ceramics technology'
    ),
  ],
  jewelry: [
    ABITUR,
    FACH_GESTALTUNG,
    job(
      'Meister im Gold- oder Schmuckhandwerk',
      'Meister in goldsmithing or jewellery'
    ),
  ],
  restoration: [
    ABITUR,
    FACH_GESTALTUNG,
    job(
      'Meister in einem Restaurierungs- oder Gestaltungsberuf',
      'Meister in a restoration or design occupation'
    ),
  ],
  mechatronics: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Mechatronik',
      'Meister or Techniker in mechatronics'
    ),
  ],
  materials: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Werkstofftechnik',
      'Meister or Techniker in materials technology'
    ),
  ],
  medical_tech: [
    ABITUR,
    FACH_TECHNIK,
    job('Techniker in der Medizintechnik', 'Techniker in medical engineering'),
  ],
  medical_it: [
    ABITUR,
    FACH_TECHNIK,
    FACH_GESUNDHEIT,
    job(
      'Techniker in der Medizintechnik oder ein Fortbildungsabschluss in der Informatik',
      'Techniker in medical engineering or an advanced qualification in computing'
    ),
  ],
  communications: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Informations- und Kommunikationstechnik',
      'Meister or Techniker in information and communications technology'
    ),
  ],
  landscape: [
    ABITUR,
    FACH_GESTALTUNG,
    FACH_AGRAR,
    job(
      'Meister oder Techniker im Garten- und Landschaftsbau',
      'Meister or Techniker in landscaping'
    ),
  ],
  technology: [ABITUR, FACH_TECHNIK, TECHNIK_JOB],
  handling: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Meister oder Techniker in der Fördertechnik',
      'Meister or Techniker in materials-handling technology'
    ),
  ],
  planning: [
    ABITUR,
    FACH_TECHNIK,
    job(
      'Techniker in der Stadt- oder Raumplanung',
      'Techniker in urban or regional planning'
    ),
  ],
};

/**
 * A whole domain, for an interdisciplinary master.
 * The apply script turns @engineering and the other keys into these phrases.
 */
const PRIOR_DEGREE_AREAS = {
  engineering: route(
    'prior_degree',
    'Bachelor in einem ingenieurwissenschaftlichen Fach',
    "Bachelor's degree in an engineering subject"
  ),
  natural_science: route(
    'prior_degree',
    'Bachelor in einem naturwissenschaftlichen Fach',
    "Bachelor's degree in a natural-science subject"
  ),
  humanities: route(
    'prior_degree',
    'Bachelor in einem geisteswissenschaftlichen Fach',
    "Bachelor's degree in a humanities subject"
  ),
  art_studies: route(
    'prior_degree',
    'Bachelor in einem kunstwissenschaftlichen Fach',
    "Bachelor's degree in an art-studies subject"
  ),
  social_science: route(
    'prior_degree',
    'Bachelor in einem sozial- oder verhaltenswissenschaftlichen Fach',
    "Bachelor's degree in a social or behavioral science subject"
  ),
};

module.exports = { PROFILES, PRIOR_DEGREE_AREAS };
