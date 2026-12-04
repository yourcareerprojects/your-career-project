/**
 * Abschlüsse a school form can award. A form can award more than one.
 * Shared by the SchoolForm model and the profile education selector.
 *
 * none: kein Abschluss
 * hauptschulabschluss: Hauptschulabschluss
 * realschulabschluss: Realschulabschluss
 * schulischer_berufsabschluss: Schulischer Berufsabschluss
 * anerkannter_ausbildungsberuf: Anerkannter Ausbildungsberuf
 * fachabitur: Fachabitur
 * fachgebundene_hochschulreife: fachgebundene Hochschulreife
 * abitur: Abitur
 * techniker: Techniker
 * meister: Meister
 * fachwirt: Fachwirt
 * staatlich_gepruefter_betriebswirt: Staatlich geprüfte*r Betriebswirt*in
 * staatlich_anerkannter_erzieher: Staatlich anerkannte*r Erzieher*in
 */
const SCHOOL_FORM_QUALIFICATIONS = [
  'none',
  'hauptschulabschluss',
  'realschulabschluss',
  'schulischer_berufsabschluss',
  'anerkannter_ausbildungsberuf',
  'fachabitur',
  'fachgebundene_hochschulreife',
  'abitur',
  'techniker',
  'meister',
  'fachwirt',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
];

module.exports = {
  SCHOOL_FORM_QUALIFICATIONS,
};
