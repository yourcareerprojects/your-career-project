/**
 * Certificate and Fachrichtung a path step can record, and the same pair
 * on a study-program route.
 *
 * A school form lists every certificate it can award. The path step stores
 * the one this person left with. A route matches that pair, not the whole form.
 * A missing certificate on an older step keeps the previous broad matching.
 */

const { SCHOOL_FORM_QUALIFICATIONS } = require('./schoolFormQualifications');
const { mapHighestDegreeToPieceKey } = require('./puzzleSeedMappings');
const {
  BOS_FORM_ID,
  FACHSCHULE_FORM_ID,
  fosDirectEntry,
} = require('./apprenticeshipFields');

/** Fine vocational fields sit under a school Fachrichtung. */
const ORIENTATIONS = {
  technik: { de: 'Technik', en: 'Engineering and technology', parent: null },
  wirtschaft: { de: 'Wirtschaft', en: 'Business and administration', parent: null },
  wirtschaft_verwaltung: {
    de: 'Wirtschaft und Verwaltung',
    en: 'Business and public administration',
    parent: 'wirtschaft',
  },
  gestaltung: { de: 'Gestaltung', en: 'Design', parent: null },
  agrar: { de: 'Agrarwirtschaft', en: 'Agriculture', parent: null },
  agrar_bio: {
    de: 'Agrarwirtschaft, Bio- und Umwelttechnologie',
    en: 'Agriculture, biotechnology, and environmental technology',
    parent: null,
  },
  ernaehrung: {
    de: 'Ernährung und Hauswirtschaft',
    en: 'Nutrition and home economics',
    parent: null,
  },
  gesundheit_soziales: {
    de: 'Gesundheit und Soziales',
    en: 'Health and social care',
    parent: null,
  },
  // Kept for the Erzieher certificate. It is not a selectable school Fachrichtung.
  paedagogik: { de: 'Pädagogik', en: 'Education and pedagogy', parent: null },
  elektrotechnik: { de: 'Elektrotechnik', en: 'Electrical engineering', parent: 'technik' },
  maschinenbau: { de: 'Maschinenbau', en: 'Mechanical engineering', parent: 'technik' },
  fahrzeugtechnik: { de: 'Fahrzeugtechnik', en: 'Automotive engineering', parent: 'technik' },
  fertigung: {
    de: 'Fertigungs- und Produktionstechnik',
    en: 'Manufacturing',
    parent: 'technik',
  },
  chemie: {
    de: 'Verfahrens- und Chemietechnik',
    en: 'Process and chemical engineering',
    parent: 'technik',
  },
  metall: { de: 'Metall', en: 'Metalworking', parent: 'technik' },
  bau: { de: 'Bauwesen', en: 'Construction', parent: 'technik' },
  augenoptik: { de: 'Augenoptik', en: 'Ophthalmic optics', parent: 'technik' },
  umwelt: { de: 'Umwelttechnik', en: 'Environmental technology', parent: 'technik' },
  energie: { de: 'Energietechnik', en: 'Energy technology', parent: 'technik' },
  holz: { de: 'Holz', en: 'Woodworking', parent: 'technik' },
  textil: { de: 'Textil', en: 'Textiles', parent: 'technik' },
  bergbau: { de: 'Bergtechnik', en: 'Mining technology', parent: 'technik' },
  medien: { de: 'Medientechnik', en: 'Media technology', parent: 'technik' },
  druck: { de: 'Drucktechnik', en: 'Printing technology', parent: 'technik' },
  luftfahrt: {
    de: 'Luft- und Raumfahrttechnik',
    en: 'Aerospace engineering',
    parent: 'technik',
  },
  versorgung: {
    de: 'Versorgungstechnik',
    en: 'Building-services engineering',
    parent: 'technik',
  },
  vermessung: { de: 'Vermessungstechnik', en: 'Surveying', parent: 'technik' },
  wasser: { de: 'Wasserbau', en: 'Hydraulic engineering', parent: 'technik' },
  schiffbau: { de: 'Schiffbau', en: 'Shipbuilding', parent: 'technik' },
  glas: { de: 'Glas- und Keramiktechnik', en: 'Glass and ceramics', parent: 'technik' },
  mechatronik: { de: 'Mechatronik', en: 'Mechatronics', parent: 'technik' },
  werkstoff: { de: 'Werkstofftechnik', en: 'Materials technology', parent: 'technik' },
  medizintechnik: { de: 'Medizintechnik', en: 'Medical engineering', parent: 'technik' },
  ikt: {
    de: 'Informations- und Kommunikationstechnik',
    en: 'Information and communications technology',
    parent: 'technik',
  },
  foerdertechnik: {
    de: 'Fördertechnik',
    en: 'Materials-handling technology',
    parent: 'technik',
  },
  informatik: { de: 'Informatik', en: 'Computing', parent: 'technik' },
  verkehr: { de: 'Verkehrstechnik', en: 'Transport engineering', parent: 'technik' },
  nautik: {
    de: 'Schiffs- und Meerestechnik',
    en: 'Ship and marine engineering',
    parent: 'technik',
  },
  planung: { de: 'Stadt- und Raumplanung', en: 'Urban and regional planning', parent: 'technik' },
  gartenbau: { de: 'Gartenbau', en: 'Horticulture and landscaping', parent: 'agrar' },
  forst: { de: 'Forstwirtschaft', en: 'Forestry', parent: 'agrar' },
  wein: { de: 'Weinbau', en: 'Viticulture', parent: 'agrar' },
  biotechnik: { de: 'Biotechnik', en: 'Biotechnology', parent: 'agrar_bio' },
  getraenke: { de: 'Getränketechnologie', en: 'Beverage technology', parent: 'ernaehrung' },
  facility: { de: 'Facility Management', en: 'Facility management', parent: 'wirtschaft' },
  tourismus: { de: 'Gastgewerbe und Tourismus', en: 'Hospitality and tourism', parent: 'wirtschaft' },
  sport: { de: 'Sport', en: 'Sport', parent: 'wirtschaft' },
  logistik: {
    de: 'Güterverkehr und Logistik',
    en: 'Freight transport and logistics',
    parent: 'wirtschaft',
  },
  schmuck: { de: 'Gold- und Schmuckhandwerk', en: 'Goldsmithing and jewellery', parent: 'gestaltung' },
  restaurierung: { de: 'Restaurierung', en: 'Restoration', parent: 'gestaltung' },
};

const SCHOOL_ORIENTATIONS = [
  'technik',
  'wirtschaft',
  'wirtschaft_verwaltung',
  'gestaltung',
  'agrar',
  'agrar_bio',
  'ernaehrung',
  'gesundheit_soziales',
];

const VOCATIONAL_ORIENTATIONS = [
  ...SCHOOL_ORIENTATIONS,
  ...Object.keys(ORIENTATIONS).filter((id) => ORIENTATIONS[id].parent),
];

/** Forms whose leaving certificate names a Fachrichtung. */
const ORIENTATION_CHOICES_BY_FORM = {
  'school.fachoberschule': SCHOOL_ORIENTATIONS,
  'school.berufsoberschule': SCHOOL_ORIENTATIONS,
  'school.berufliches-gymnasium-bzw-fachgymnasium': SCHOOL_ORIENTATIONS,
  'school.berufsfachschule': SCHOOL_ORIENTATIONS,
  'school.fachschule': VOCATIONAL_ORIENTATIONS,
};

/** Certificates that ask for a Fachrichtung on the forms above. */
const FIELD_QUALIFICATIONS = new Set([
  'fachabitur',
  'fachgebundene_hochschulreife',
  'techniker',
  'meister',
  'fachwirt',
]);

/**
 * Fachwirt is a real leaving certificate of the Fachschule.
 * It is merged in until the school-form record itself lists it.
 */
const EXTRA_QUALIFICATIONS_BY_FORM = {
  'school.fachschule': ['fachwirt'],
};

const FIRST_DEGREE_LEVELS = new Set(['bachelor', 'staatsexamen', 'diplom']);

/** Longest school Fachrichtung first, so the bio line is not read as Agrarwirtschaft. */
const FACHABITUR_AREAS = [
  ['Agrarwirtschaft, Bio- und Umwelttechnologie', 'agrar_bio'],
  ['Wirtschaft und Verwaltung', 'wirtschaft_verwaltung'],
  ['Ernährung und Hauswirtschaft', 'ernaehrung'],
  ['Gesundheit und Soziales', 'gesundheit_soziales'],
  ['Agrarwirtschaft', 'agrar'],
  ['Wirtschaft', 'wirtschaft'],
  ['Technik', 'technik'],
  ['Gestaltung', 'gestaltung'],
];

/** Specific trades before the broad "technical occupation" line. */
const VOCATIONAL_FIELD_PATTERNS = [
  [/elektrotechnik/i, 'elektrotechnik'],
  [/maschinenbau/i, 'maschinenbau'],
  [/fahrzeugtechnik/i, 'fahrzeugtechnik'],
  [/fertigungs-|produktionstechnik/i, 'fertigung'],
  [/verfahrens-|chemietechnik/i, 'chemie'],
  [/metallberuf/i, 'metall'],
  [/bauwesen/i, 'bau'],
  [/garten- und landschaftsbau|gartenbau|gärtnermeister/i, 'gartenbau'],
  [/forstwirtschaft/i, 'forst'],
  [/weinbau/i, 'wein'],
  [/lebensmittelberuf/i, 'ernaehrung'],
  [/getränketechnologie|braumeister/i, 'getraenke'],
  [/gesundheits- und sozialwesen/i, 'gesundheit_soziales'],
  [/augenoptik/i, 'augenoptik'],
  [/umwelttechnik/i, 'umwelt'],
  [/biotechnik/i, 'biotechnik'],
  [/energietechnik/i, 'energie'],
  [/holzwirtschaft|holzberuf/i, 'holz'],
  [/textiltechnik/i, 'textil'],
  [/textil- oder gestaltungsberuf/i, 'gestaltung'],
  [/bergtechnik/i, 'bergbau'],
  [/facility management/i, 'facility'],
  [/gastgewerbe|tourismus/i, 'tourismus'],
  [/sportfachwirt/i, 'sport'],
  [/güterverkehr|logistik/i, 'logistik'],
  [/verkehrstechnik/i, 'verkehr'],
  [/schiffs-|meerestechnik/i, 'nautik'],
  [/hauswirtschaft/i, 'ernaehrung'],
  [/medientechnik/i, 'medien'],
  [/drucktechnik/i, 'druck'],
  [/luft- und raumfahrt/i, 'luftfahrt'],
  [/versorgungstechnik/i, 'versorgung'],
  [/vermessungstechnik/i, 'vermessung'],
  [/wasserbau/i, 'wasser'],
  [/schiffbau/i, 'schiffbau'],
  [/glas- oder keramik/i, 'glas'],
  [/gold- oder schmuck/i, 'schmuck'],
  [/restaurierungs-/i, 'restaurierung'],
  [/mechatronik/i, 'mechatronik'],
  [/werkstofftechnik/i, 'werkstoff'],
  [/medizintechnik/i, 'medizintechnik'],
  [/informations- und kommunikationstechnik/i, 'ikt'],
  [/fördertechnik/i, 'foerdertechnik'],
  [/stadt- oder raumplanung/i, 'planung'],
  [/informatik/i, 'informatik'],
  [/technischen beruf/i, 'technik'],
  [/kaufmännischen beruf/i, 'wirtschaft'],
  [/öffentlichen verwaltung/i, 'wirtschaft_verwaltung'],
  [/gestaltungsberuf/i, 'gestaltung'],
  [/agrarberuf/i, 'agrar'],
];

const TITLE_PATTERNS = [
  [/fachwirt/i, 'fachwirt'],
  [/betriebswirt/i, 'staatlich_gepruefter_betriebswirt'],
  [/erzieher/i, 'staatlich_anerkannter_erzieher'],
  [/techniker/i, 'techniker'],
  [/meister/i, 'meister'],
];

/** Lowest to highest general school-leaving certificate. */
const SCHOOL_CERTIFICATE_RANK = {
  hauptschulabschluss: 1,
  realschulabschluss: 2,
  fachabitur: 3,
  fachgebundene_hochschulreife: 4,
  abitur: 5,
};

/**
 * Profile seed piece → qualifications, when the profile degree does not name one.
 * edu.ausbildung is an apprenticeship, handled beside this map.
 */
const SEED_QUALIFICATIONS = {
  'edu.hauptschulabschluss': ['hauptschulabschluss'],
  'edu.realschulabschluss': ['realschulabschluss'],
  'edu.fachabitur': ['fachabitur'],
  'edu.abitur': ['abitur', 'fachgebundene_hochschulreife'],
  'edu.associate': ['schulischer_berufsabschluss'],
  'edu.professional': [
    'techniker',
    'meister',
    'fachwirt',
    'staatlich_gepruefter_betriebswirt',
    'staatlich_anerkannter_erzieher',
  ],
};

/** A profile degree that names one certificate, rather than the whole seed list. */
const NAMED_PROFILE_QUALIFICATIONS = new Set([
  ...Object.keys(SCHOOL_CERTIFICATE_RANK),
  'schulischer_berufsabschluss',
  'techniker',
  'meister',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
]);

const ENTRY_LEVELS_BY_QUALIFICATION = {
  hauptschulabschluss: ['none', 'hauptschule'],
  realschulabschluss: ['none', 'hauptschule', 'realschule'],
  schulischer_berufsabschluss: ['none', 'hauptschule', 'realschule'],
  anerkannter_ausbildungsberuf: ['none', 'hauptschule', 'realschule'],
  fachabitur: ['none', 'hauptschule', 'realschule', 'fachabitur'],
  fachgebundene_hochschulreife: ['none', 'hauptschule', 'realschule', 'fachabitur', 'abitur'],
  abitur: ['none', 'hauptschule', 'realschule', 'fachabitur', 'abitur'],
};

const VOCATIONAL_ENTRY_LEVELS = ['none', 'hauptschule', 'realschule', 'fachabitur'];

function orientationLabel(id, lang) {
  const item = ORIENTATIONS[id];
  if (!item) return '';
  return lang === 'de' ? item.de : item.en;
}

function offeredQualifications(formId, stored) {
  const list = Array.isArray(stored) ? stored.filter(Boolean) : [];
  const extras = EXTRA_QUALIFICATIONS_BY_FORM[formId] || [];
  const seen = new Set(list);
  const merged = [...list];
  for (const extra of extras) {
    if (!SCHOOL_FORM_QUALIFICATIONS.includes(extra) || seen.has(extra)) continue;
    seen.add(extra);
    merged.push(extra);
  }
  return merged;
}

function orientationChoices(formId, qualification, fieldContext) {
  if (!FIELD_QUALIFICATIONS.has(qualification)) return [];
  const full = [...(ORIENTATION_CHOICES_BY_FORM[formId] || [])];
  if (!fieldContext?.known) return full;
  if (formId === BOS_FORM_ID) {
    const allowed = new Set(fieldContext.schoolFields || []);
    return full.filter((id) => allowed.has(id));
  }
  if (formId === FACHSCHULE_FORM_ID) {
    const allowed = new Set(fieldContext.orientationsByCertificate?.[qualification] || []);
    const heldRows = (fieldContext.heldVocational || []).filter((item) => item.qualification === qualification);
    if (heldRows.some((item) => !item.orientation)) return [];
    const held = new Set(heldRows.map((item) => item.orientation).filter(Boolean));
    return full.filter((id) => allowed.has(id) && !held.has(id));
  }
  return full;
}

function implicitOrientation(qualification) {
  if (qualification === 'staatlich_gepruefter_betriebswirt') return 'wirtschaft';
  if (qualification === 'staatlich_anerkannter_erzieher') return 'paedagogik';
  return null;
}

/**
 * True when the person has to name the leaving certificate or its Fachrichtung.
 * One certificate with no Fachrichtung is stored on its own.
 * @param {string} formId
 * @param {string[]|undefined} storedQualifications
 */
function credentialPromptNeeded(formId, storedQualifications) {
  const allowed = offeredQualifications(formId, storedQualifications);
  if (allowed.length > 1) return true;
  if (allowed.length === 1 && orientationChoices(formId, allowed[0]).length > 0) return true;
  return false;
}

/**
 * Certificates a profile seed contributes. A named profile degree wins over the
 * broader list stored for its piece, so Fachwirt does not also hold every
 * Fachschule title.
 * @param {string} pieceKey
 * @param {string} [profileDegree]
 * @returns {string[]}
 */
function seedQualifications(pieceKey, profileDegree) {
  const key = String(pieceKey || '');
  const degree = String(profileDegree || '').trim();
  const degreeMatchesSeed = Boolean(degree) && mapHighestDegreeToPieceKey(degree) === key;
  if (degreeMatchesSeed && NAMED_PROFILE_QUALIFICATIONS.has(degree)) return [degree];
  if (degreeMatchesSeed && degree === 'high_school') return ['abitur'];
  if (
    degreeMatchesSeed
    && (degree === 'ausbildung' || degree === 'anerkannter_ausbildungsberuf')
  ) {
    return ['anerkannter_ausbildungsberuf'];
  }
  if (key === 'edu.ausbildung') return ['anerkannter_ausbildungsberuf'];
  return [...(SEED_QUALIFICATIONS[key] || [])];
}

/**
 * Qualifications already achieved on these spine nodes, in order.
 * A named school certificate counts on its own. A school step without one
 * counts every certificate that form can award.
 * @param {object[]} nodes
 * @param {string} [profileDegree]
 * @param {(formId: string) => string[]} [qualificationsForForm]
 * @returns {string[]}
 */
function heldQualificationsFromNodes(nodes, profileDegree, qualificationsForForm) {
  const seen = new Set();
  const held = [];
  const add = (qualification) => {
    const value = String(qualification || '').trim();
    if (!value || seen.has(value)) return;
    seen.add(value);
    held.push(value);
  };
  for (const node of nodes || []) {
    const entityType = node?.entityType || '';
    const entityId = node?.entityId || '';
    if (entityType === 'apprenticeship') {
      add('anerkannter_ausbildungsberuf');
      continue;
    }
    if (entityType === 'schoolform' && entityId) {
      const named = String(node?.snapshot?.credential?.qualification || '').trim();
      if (named) {
        add(named);
        if (node?.snapshot?.credential?.includesFachabitur) add('fachabitur');
        continue;
      }
      const offered = typeof qualificationsForForm === 'function'
        ? qualificationsForForm(entityId)
        : (node?.qualifications || []);
      for (const qualification of offered || []) add(qualification);
      continue;
    }
    if (entityType) continue;
    for (const qualification of seedQualifications(node?.pieceKey, profileDegree)) {
      add(qualification);
    }
  }
  return held;
}

/**
 * Certificates this planned school can still add.
 * A general school certificate must be higher than the highest one already held.
 * A Schulischer Berufsabschluss, an anerkannter Ausbildungsberuf, and a Fachschule
 * title stay until that same qualification is already held.
 * Kein Abschluss stays only while the path holds nothing yet.
 * `keep` remains available so a planned step can be saved unchanged.
 * @param {string[]} offered
 * @param {string[]} held
 * @param {string} [keep]
 * @param {{ known?: boolean, formId?: string, certificates?: string[], orientationsByCertificate?: object, heldVocational?: object[], schoolFields?: string[] }} [fieldContext]
 * @returns {string[]}
 */
function attainableQualifications(offered, held, keep, fieldContext) {
  const list = Array.isArray(offered) ? offered.filter(Boolean) : [];
  const heldSet = new Set((held || []).map((qualification) => String(qualification || '').trim()).filter(Boolean));
  const scoped = fieldContext?.known && fieldContext.formId === FACHSCHULE_FORM_ID
    ? { ...fieldContext, formId: FACHSCHULE_FORM_ID }
    : null;
  let highest = 0;
  for (const qualification of heldSet) {
    const rank = SCHOOL_CERTIFICATE_RANK[qualification] || 0;
    if (rank > highest) highest = rank;
  }
  const attainable = [];
  for (const qualification of list) {
    if (qualification === 'none') {
      if (heldSet.size === 0) attainable.push(qualification);
      continue;
    }
    if (scoped && qualification === 'fachabitur') continue;
    if (scoped && qualification !== 'staatlich_anerkannter_erzieher') {
      const vocationalTitle = qualification === 'techniker'
        || qualification === 'meister'
        || qualification === 'fachwirt'
        || qualification === 'staatlich_gepruefter_betriebswirt';
      if (vocationalTitle && !(scoped.certificates || []).includes(qualification)) continue;
    }
    const rank = SCHOOL_CERTIFICATE_RANK[qualification];
    if (rank) {
      if (rank > highest) attainable.push(qualification);
      continue;
    }
    if (scoped && FIELD_QUALIFICATIONS.has(qualification)) {
      const choices = orientationChoices(FACHSCHULE_FORM_ID, qualification, scoped);
      if (choices.length) attainable.push(qualification);
      continue;
    }
    if (!heldSet.has(qualification)) attainable.push(qualification);
  }
  const kept = String(keep || '').trim();
  if (kept && list.includes(kept) && !attainable.includes(kept)) attainable.push(kept);
  return attainable;
}

/**
 * Stored shape for a path step. Null when this school records no certificate.
 * @param {string} formId
 * @param {unknown} raw
 * @param {string[]|undefined} storedQualifications
 * @param {object} [fieldContext]
 * @returns {{ credential: { qualification: string, orientation: string|null, includesFachabitur?: boolean, directEntry?: boolean }|null, error: string|null }}
 */
function validateCredential(formId, raw, storedQualifications, fieldContext) {
  const allowed = offeredQualifications(formId, storedQualifications);
  let qualification = String(raw?.qualification || '').trim();
  if (
    !qualification
    && allowed.length === 1
    && orientationChoices(formId, allowed[0]).length === 0
  ) {
    qualification = allowed[0];
  }
  if (!allowed.length) {
    if (qualification) {
      return { credential: null, error: 'This school does not record a leaving certificate' };
    }
    return { credential: null, error: null };
  }
  if (!allowed.includes(qualification)) {
    return { credential: null, error: 'Choose the leaving certificate for this school' };
  }
  const scoped = fieldContext?.known ? { ...fieldContext, formId } : null;
  if (scoped && formId === FACHSCHULE_FORM_ID) {
    const vocationalTitle = qualification === 'techniker'
      || qualification === 'meister'
      || qualification === 'fachwirt'
      || qualification === 'staatlich_gepruefter_betriebswirt';
    if (qualification === 'fachabitur' || (vocationalTitle && !(scoped.certificates || []).includes(qualification))) {
      return { credential: null, error: 'Choose a certificate this step can still add' };
    }
  }
  const implicit = implicitOrientation(qualification);
  const choices = orientationChoices(formId, qualification, scoped);
  let orientation = String(raw?.orientation || '').trim() || null;
  if (implicit) orientation = implicit;
  if (choices.length) {
    if (!orientation || !choices.includes(orientation)) {
      return { credential: null, error: 'Choose the Fachrichtung for this certificate' };
    }
  } else if (!implicit) {
    orientation = null;
  }
  const credential = { qualification, orientation };
  const addonTitle = qualification === 'techniker' || qualification === 'staatlich_gepruefter_betriebswirt';
  if (formId === FACHSCHULE_FORM_ID && addonTitle && raw?.includesFachabitur) {
    credential.includesFachabitur = true;
  }
  if (fosDirectEntry(orientation, formId === 'school.fachoberschule' ? fieldContext : null)) {
    credential.directEntry = true;
  }
  return { credential, error: null };
}

/**
 * Credential used for matching. A general Fachabitur has no Fachrichtung
 * and covers every field of that certificate.
 * @param {string} formId
 * @param {unknown} raw
 * @returns {{ qualification: string, orientation: string|null, orientationGeneral: boolean, formId: string }|null}
 */
function describeCredential(formId, raw) {
  const qualification = String(raw?.qualification || '').trim();
  if (!qualification) return null;
  const implicit = implicitOrientation(qualification);
  const required = orientationChoices(formId, qualification).length > 0;
  const orientation = String(raw?.orientation || '').trim() || implicit || null;
  return {
    qualification,
    orientation,
    orientationGeneral: !required && !orientation,
    formId: String(formId || ''),
  };
}

function unique(values) {
  const seen = new Set();
  const out = [];
  for (const value of values) {
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}

function parseFachabiturOrientations(label) {
  const text = String(label || '');
  const area = FACHABITUR_AREAS.find(([name]) => text.includes(name));
  return area ? [area[1]] : [];
}

function parseVocationalQualifications(label) {
  const text = String(label || '');
  return unique(TITLE_PATTERNS.filter(([pattern]) => pattern.test(text)).map(([, id]) => id));
}

function parseVocationalOrientations(label) {
  const text = String(label || '');
  return unique(
    VOCATIONAL_FIELD_PATTERNS.filter(([pattern]) => pattern.test(text)).map(([, id]) => id)
  );
}

/**
 * Route type plus the certificate and fields it names.
 * Stored fields win. Older routes are read from the German sentence.
 * @param {{ type?: string, label?: { de?: string }, qualifications?: string[], orientations?: string[] }} route
 */
function structureRoute(route) {
  const type = String(route?.type || '');
  const storedQualifications = Array.isArray(route?.qualifications)
    ? route.qualifications.filter(Boolean)
    : [];
  const storedOrientations = Array.isArray(route?.orientations)
    ? route.orientations.filter(Boolean)
    : [];
  if (storedQualifications.length || storedOrientations.length) {
    return {
      type,
      qualifications: storedQualifications,
      orientations: storedOrientations,
    };
  }
  const label = route?.label?.de || route?.label?.en || '';
  if (type === 'abitur') {
    return { type, qualifications: ['abitur'], orientations: [] };
  }
  if (type === 'fachabitur') {
    return { type, qualifications: ['fachabitur'], orientations: parseFachabiturOrientations(label) };
  }
  if (type === 'vocational') {
    return {
      type,
      qualifications: parseVocationalQualifications(label),
      orientations: parseVocationalOrientations(label),
    };
  }
  if (type === 'prior_degree') {
    return { type, qualifications: ['prior_degree'], orientations: [] };
  }
  return { type, qualifications: [], orientations: [] };
}

function qualificationsOpenedBy(qualification) {
  if (qualification === 'abitur') {
    return ['abitur', 'fachabitur', 'fachgebundene_hochschulreife'];
  }
  if (qualification === 'fachgebundene_hochschulreife') {
    return ['fachabitur', 'fachgebundene_hochschulreife'];
  }
  if (qualification === 'fachabitur') return ['fachabitur'];
  return [qualification];
}

function isAncestor(ancestor, id) {
  let current = ORIENTATIONS[id]?.parent || null;
  const seen = new Set();
  while (current && !seen.has(current)) {
    if (current === ancestor) return true;
    seen.add(current);
    current = ORIENTATIONS[current]?.parent || null;
  }
  return false;
}

function sameBranch(left, right) {
  if (!left || !right) return false;
  return left === right || isAncestor(left, right) || isAncestor(right, left);
}

/**
 * Empty required fields mean the route is not limited to a field.
 * A general certificate (no Fachrichtung) covers every field.
 * A missing Fachrichtung on a field-specific certificate covers none.
 */
function orientationCovers(credential, required) {
  if (!required || required.length === 0) return true;
  if (credential?.orientationGeneral) return true;
  if (!credential?.orientation) return false;
  return required.some((orientation) => sameBranch(credential.orientation, orientation));
}

function credentialMatchesRoute(credential, route) {
  if (!credential?.qualification) return false;
  const structured = structureRoute(route);
  if (structured.type === 'prior_degree') return false;
  const opened = new Set(qualificationsOpenedBy(credential.qualification));
  if (!structured.qualifications.some((qualification) => opened.has(qualification))) return false;
  if (credential.qualification === 'abitur') return true;
  return orientationCovers(credential, structured.orientations);
}

function matchingRoute(program, credentials) {
  const routes = Array.isArray(program?.routes) ? program.routes : [];
  for (const credential of credentials || []) {
    for (const route of routes) {
      if (credentialMatchesRoute(credential, route)) return route;
    }
  }
  return null;
}

/**
 * One credential per certificate, and one per Fachrichtung when the certificate names one.
 * A field filter with no remaining Fachrichtung drops that certificate.
 * @param {string} formId
 * @param {string[]} qualifications
 * @param {object} [fieldContext]
 * @returns {object[]}
 */
function credentialsForQualifications(formId, qualifications, fieldContext) {
  const scoped = fieldContext?.known ? { ...fieldContext, formId } : null;
  const credentials = [];
  for (const qualification of qualifications || []) {
    const unrestricted = orientationChoices(formId, qualification);
    const choices = orientationChoices(formId, qualification, scoped);
    if (unrestricted.length && !choices.length) continue;
    if (!choices.length) {
      const described = describeCredential(formId, { qualification });
      if (described) credentials.push(described);
      continue;
    }
    for (const orientation of choices) {
      const described = describeCredential(formId, { qualification, orientation });
      if (described) credentials.push(described);
    }
  }
  return credentials;
}

/**
 * True when one of these certificates can still open this first degree.
 * Later degrees stay on their own links.
 * @param {string} formId
 * @param {string[]} qualifications
 * @param {{ degreeLevel?: string, routes?: object[] }|null|undefined} program
 * @param {object} [fieldContext]
 * @returns {boolean}
 */
function qualificationsOpenProgram(formId, qualifications, program, fieldContext) {
  if (!program || !FIRST_DEGREE_LEVELS.has(program.degreeLevel)) return false;
  return Boolean(matchingRoute(
    program,
    credentialsForQualifications(formId, qualifications, fieldContext)
  ));
}

function entryLevelsSatisfiedBy(credentials) {
  const levels = new Set();
  for (const credential of credentials || []) {
    const known = ENTRY_LEVELS_BY_QUALIFICATION[credential.qualification] || VOCATIONAL_ENTRY_LEVELS;
    known.forEach((level) => levels.add(level));
  }
  return levels;
}

/** A named school certificate can start an apprenticeship at every level it covers. */
function credentialOpensApprenticeship(credentials) {
  return entryLevelsSatisfiedBy(credentials).size > 0;
}

/**
 * Further education does not list an apprenticeship by default.
 * A Fachabitur, and every other certificate that covers an entry level, adds it.
 * After further education it is the first step forward, as it is after school.
 * @param {string[]} categories
 * @param {string} stageCategory
 * @param {object[]} credentials
 * @returns {string[]}
 */
function categoriesWithApprenticeship(categories, stageCategory, credentials) {
  const next = [...(categories || [])];
  if (!credentialOpensApprenticeship(credentials) || next.includes('apprenticeship')) return next;
  if (stageCategory === 'further_education') {
    next.splice(1, 0, 'apprenticeship');
    return next;
  }
  const universityAt = next.indexOf('university');
  if (universityAt === -1) next.push('apprenticeship');
  else next.splice(universityAt, 0, 'apprenticeship');
  return next;
}

/**
 * A first degree must match the held certificate. Later degrees stay on their own links.
 * Apprenticeships and later school forms must accept a level this certificate satisfies.
 * @param {string} entityType
 * @param {object|null|undefined} doc
 * @param {object[]} credentials
 */
function catalogDocMatchesCredentials(entityType, doc, credentials) {
  if (!credentials?.length) return true;
  if (!doc) return false;
  if (entityType === 'studyProgram') {
    if (!FIRST_DEGREE_LEVELS.has(doc.degreeLevel)) return true;
    return Boolean(matchingRoute(doc, credentials));
  }
  if (entityType === 'apprenticeship' || entityType === 'schoolform') {
    const levels = Array.isArray(doc.entryLevel) ? doc.entryLevel : [];
    if (!levels.length) return true;
    const satisfied = entryLevelsSatisfiedBy(credentials);
    return levels.some((level) => satisfied.has(level));
  }
  return true;
}

module.exports = {
  ORIENTATIONS,
  SCHOOL_ORIENTATIONS,
  SCHOOL_CERTIFICATE_RANK,
  FIRST_DEGREE_LEVELS,
  orientationLabel,
  offeredQualifications,
  orientationChoices,
  implicitOrientation,
  credentialPromptNeeded,
  seedQualifications,
  heldQualificationsFromNodes,
  attainableQualifications,
  validateCredential,
  describeCredential,
  structureRoute,
  credentialMatchesRoute,
  matchingRoute,
  credentialsForQualifications,
  qualificationsOpenProgram,
  entryLevelsSatisfiedBy,
  credentialOpensApprenticeship,
  categoriesWithApprenticeship,
  catalogDocMatchesCredentials,
};
