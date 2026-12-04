/**
 * Fachrichtung of each dual-training occupation, used to narrow
 * Berufsoberschule and Fachschule after that apprenticeship.
 *
 * `orientations` are the fine fields of the Fachschule.
 * `adjacent` are the few neighbouring fields that still count as einschlägig.
 * `certificates` are the Fachschule titles this occupation opens.
 * `school`, when set, is the Berufsoberschule field. Otherwise it is the
 * parent of each orientation, or the orientation itself when it has none.
 *
 * An occupation missing from this list leaves the picker unfiltered.
 */

const TECHNIKER = 'techniker';
const MEISTER = 'meister';
const FACHWIRT = 'fachwirt';
const BETRIEBSWIRT = 'staatlich_gepruefter_betriebswirt';

const CRAFT = [TECHNIKER, MEISTER];
const COMMERCIAL = [FACHWIRT, BETRIEBSWIRT];

const GROUPS = [
  {
    orientations: ['metall'],
    adjacent: ['fertigung', 'maschinenbau'],
    certificates: CRAFT,
    titles: [
      'Behälter- und Apparatebauer*in',
      'Fachkraft für Metalltechnik',
      'Feinpolierer*in',
      'Gießereimechaniker*in',
      'Metall- und Glockengießer*in',
      'Büchsenmacher*in',
      'Metallbauer*in',
      'Metallbildner*in',
      'Metallblasinstrumentenmacher*in',
      'Thermometermacher*in',
      'Uhrmacher*in',
      'Verfahrenstechnolog*in Metall',
    ],
  },
  {
    orientations: ['fertigung'],
    adjacent: ['metall', 'maschinenbau'],
    certificates: CRAFT,
    titles: [
      'Fertigungsmechaniker*in',
      'Präzisionswerkzeugmechaniker*in',
      'Stanz- und Umformmechaniker*in',
      'Werkzeugmechaniker*in',
      'Zerspanungsmechaniker*in',
    ],
  },
  {
    orientations: ['fertigung'],
    adjacent: ['metall', 'maschinenbau'],
    certificates: [TECHNIKER],
    titles: [
      'Maschinen- und Anlagenführer*in',
      'Produktionstechnolog*in',
    ],
  },
  {
    orientations: ['maschinenbau'],
    adjacent: ['metall', 'fertigung', 'mechatronik'],
    certificates: CRAFT,
    titles: [
      'Anlagenmechaniker*in',
      'Feinwerkmechaniker*in',
      'Industriemechaniker*in',
      'Konstruktionsmechaniker*in',
      'Technische*r Modellbauer*in',
    ],
  },
  {
    orientations: ['maschinenbau'],
    adjacent: ['fertigung'],
    certificates: [TECHNIKER],
    titles: ['Technische*r Produktdesigner*in'],
  },
  {
    orientations: ['mechatronik'],
    adjacent: ['elektrotechnik', 'maschinenbau'],
    certificates: [TECHNIKER],
    titles: ['Mechatroniker*in'],
  },
  {
    orientations: ['mechatronik'],
    adjacent: ['elektrotechnik'],
    certificates: CRAFT,
    titles: ['Automatenfachmann/frau'],
  },
  {
    orientations: ['elektrotechnik'],
    adjacent: ['mechatronik', 'ikt'],
    certificates: CRAFT,
    titles: [
      'Elektroanlagenmonteur*in',
      'Elektroniker*in',
      'Elektroniker*in für Automatisierungstechnik',
      'Elektroniker*in für Betriebstechnik',
      'Elektroniker*in für Gebäude- und Infrastruktursysteme',
      'Elektroniker*in für Gebäudesystemintegration',
      'Elektroniker*in für Geräte und Systeme',
      'Elektroniker*in für Informations- und Systemtechnik',
      'Elektroniker*in für Maschinen und Antriebstechnik nach dem Berufsbildungsgesetz',
      'Elektroniker*in für Maschinen und Antriebstechnik nach der Handwerksordnung',
      'Industrieelektriker*in',
      'Mikrotechnolog*in',
      'Informationselektroniker*in',
      'IT-System-Elektroniker*in',
    ],
  },
  {
    orientations: ['informatik'],
    adjacent: ['ikt', 'elektrotechnik'],
    certificates: [TECHNIKER],
    titles: [
      'Fachinformatiker*in',
      'Mathematisch-technische Softwareentwickler*in',
    ],
  },
  {
    orientations: ['fahrzeugtechnik'],
    adjacent: ['mechatronik'],
    certificates: CRAFT,
    titles: [
      'Fahrradmonteur*in',
      'Fahrzeuglackierer*in',
      'Karosserie- und Fahrzeugbaumechaniker*in',
      'Kraftfahrzeugmechatroniker*in',
      'Land- und Baumaschinenmechatroniker*in',
      'Mechaniker*in für Reifen- und Vulkanisationstechnik',
      'Zweiradmechatroniker*in',
    ],
  },
  {
    orientations: ['fahrzeugtechnik'],
    adjacent: ['textil'],
    certificates: CRAFT,
    titles: ['Fahrzeuginterieur-Mechaniker*in'],
  },
  {
    orientations: ['luftfahrt'],
    adjacent: ['fahrzeugtechnik'],
    certificates: CRAFT,
    titles: [
      'Fluggerätmechaniker*in',
      'Leichtflugzeugbauer*in',
    ],
  },
  {
    orientations: ['luftfahrt'],
    adjacent: ['elektrotechnik'],
    certificates: CRAFT,
    titles: ['Fluggerätelektroniker*in'],
  },
  {
    orientations: ['versorgung'],
    adjacent: ['mechatronik', 'elektrotechnik'],
    certificates: CRAFT,
    titles: [
      'Anlagenmechaniker*in für Sanitär-, Heizungs- und Klimatechnik',
      'Klempner*in',
      'Mechatroniker*in für Kältetechnik',
      'Ofen- und Luftheizungsbauer*in',
    ],
  },
  {
    orientations: ['versorgung'],
    adjacent: ['bau', 'elektrotechnik'],
    certificates: [TECHNIKER],
    titles: ['Technische*r Systemplaner*in'],
  },
  {
    orientations: ['bau'],
    adjacent: ['versorgung'],
    certificates: CRAFT,
    titles: [
      'Asphaltbauer*in',
      'Ausbaufacharbeiter*in',
      'Baugeräteführer*in',
      'Bauwerksabdichter*in',
      'Bauwerksmechaniker*in für Abbruch und Betontrenntechnik',
      'Beton- und Stahlbetonbauer*in',
      'Betonfertigteilbauer*in',
      'Bodenleger*in',
      'Brunnenbauer*in',
      'Dachdecker*in',
      'Estrichleger*in',
      'Fassadenmonteur*in',
      'Feuerungs- und Schornsteinbauer*in',
      'Fliesen-, Platten- und Mosaikleger*in',
      'Gerüstbauer*in',
      'Gleisbauer*in',
      'Hochbaufacharbeiter*in',
      'Holz- und Bautenschützer*in',
      'Industrie-Isolierer*in',
      'Isolierfacharbeiter*in',
      'Kanalbauer*in für Infrastrukturtechnik',
      'Leitungsbauer*in für Infrastrukturtechnik',
      'Maler*in und Lackierer*in',
      'Maurer*in',
      'Naturwerksteinmechaniker*in',
      'Parkettleger*in',
      'Rollladen- und Sonnenschutzmechatroniker*in',
      'Schornsteinfeger*in',
      'Spezialtiefbauer*in',
      'Steinmetz und Steinbildhauer*in',
      'Straßenbauer*in',
      'Stuckateur*in',
      'Tiefbaufacharbeiter*in',
      'Trockenbaumonteur*in',
      'Wärme-, Kälte- und Schallschutzisolierer*in',
      'Werksteinhersteller*in',
      'Zimmerer*in',
    ],
  },
  {
    orientations: ['bau'],
    adjacent: ['versorgung'],
    certificates: [TECHNIKER],
    titles: [
      'Baustoffprüfer*in',
      'Bautechnische*r Konstrukteur*in',
      'Fachkraft für Holz- und Bautenschutzarbeiten',
    ],
  },
  {
    orientations: ['holz'],
    adjacent: ['bau'],
    certificates: CRAFT,
    titles: [
      'Böttcher*in',
      'Drechsler*in',
      'Holzbearbeitungsmechaniker*in',
      'Holzmechaniker*in',
      'Holzspielzeugmacher*in',
      'Tischler*in',
    ],
  },
  {
    orientations: ['holz'],
    adjacent: ['gestaltung'],
    certificates: [MEISTER],
    titles: [
      'Bogenmacher*in',
      'Geigenbauer*in',
      'Handzuginstrumentenmacher*in',
      'Holzblasinstrumentenmacher*in',
      'Klavier- und Cembalobauer*in',
      'Orgelbauer*in',
      'Zupfinstrumentenmacher*in',
    ],
  },
  {
    orientations: ['schiffbau'],
    adjacent: ['holz'],
    certificates: CRAFT,
    titles: ['Bootsbauer*in'],
  },
  {
    orientations: ['nautik'],
    certificates: [TECHNIKER],
    titles: [
      'Binnenschiffer*in',
      'Binnenschifffahrtskapitän*in',
      'Hafenschiffer*in',
    ],
  },
  {
    orientations: ['logistik'],
    certificates: [FACHWIRT],
    titles: [
      'Berufskraftfahrer*in',
      'Fachkraft für Möbel-, Küchen- und Umzugsservice',
      'Fachkraft im Fahrbetrieb',
      'Servicefahrer*in',
    ],
  },
  {
    orientations: ['logistik'],
    certificates: COMMERCIAL,
    titles: [
      'Fachkraft für Hafenlogistik',
      'Fachkraft für Kurier-, Express- und Postdienstleistungen',
      'Fachkraft für Lagerlogistik',
      'Fachlagerist*in',
      'Kaufmann/frau für Kurier-, Express- und Postdienstleistungen',
      'Kaufmann/frau für Spedition und Logistikdienstleistung',
    ],
  },
  {
    orientations: ['verkehr'],
    certificates: [TECHNIKER],
    titles: [
      'Eisenbahner*in in der Zugverkehrssteuerung',
      'Lokführer*in',
    ],
  },
  {
    orientations: ['verkehr'],
    adjacent: ['bau'],
    certificates: [TECHNIKER],
    titles: [
      'Fachkraft für Straßen- und Verkehrstechnik',
      'Straßenwärter*in',
    ],
  },
  {
    orientations: ['vermessung'],
    adjacent: ['bau'],
    certificates: [TECHNIKER],
    titles: [
      'Geomatiker*in',
      'Vermessungstechniker*in',
    ],
  },
  {
    orientations: ['wirtschaft'],
    certificates: COMMERCIAL,
    titles: [
      'Automobilkaufmann/frau',
      'Bankkaufmann/frau',
      'Bestattungsfachkraft',
      'Buchhändler*in',
      'Drogist*in',
      'Fachkraft für Markt- und Sozialforschung',
      'Fotomedienfachmann/frau',
      'Immobilienkaufmann/frau',
      'Industriekaufmann/frau',
      'Investmentfondskaufmann/frau',
      'Kaufmann/frau für audiovisuelle Medien',
      'Kaufmann/frau für Büromanagement',
      'Kaufmann/frau für Dialogmarketing',
      'Kaufmann/frau für Digitalisierungsmanagement',
      'Kaufmann/frau für Groß- und Außenhandelsmanagement',
      'Kaufmann/frau für IT-System-Management',
      'Kaufmann/frau für Marketingkommunikation',
      'Kaufmann/frau für Mobilität und Verkehrsservice',
      'Kaufmann/frau für Versicherungen und Finanzanlagen',
      'Kaufmann/frau im E-Commerce',
      'Kaufmann/frau im Einzelhandel',
      'Luftverkehrskaufmann/frau',
      'Medienkaufmann/frau Digital und Print',
      'Musikfachhändler*in',
      'Personaldienstleistungskaufmann/frau',
      'Schifffahrtskaufmann/frau',
      'Servicefachkraft für Dialogmarketing',
      'Servicekaufmann/frau im Luftverkehr',
      'Kaufmann/frau im Eisenbahn- und Straßenverkehr',
      'Verkäufer*in',
    ],
  },
  {
    orientations: ['wirtschaft'],
    certificates: [FACHWIRT],
    titles: [
      'Fachkraft für Schutz und Sicherheit',
      'Tankwart*in',
      'Servicekraft für Schutz und Sicherheit',
    ],
  },
  {
    orientations: ['wirtschaft_verwaltung'],
    certificates: COMMERCIAL,
    titles: [
      'Fachkraft für Arbeitsmarktdienstleistungen',
      'Fachkraft für Medien- und Informationsdienste',
      'Justizfachangestellter*in',
      'Notarfachangestellter*in',
      'Patentanwaltsfachangestellter*in',
      'Rechtsanwalts- und Notarfachangestellte*r',
      'Rechtsanwaltsfachangestellte*r',
      'Sozialversicherungsfachangestellte*r',
      'Steuerfachangestellte*r',
      'Verwaltungsfachangestellter*in',
    ],
  },
  {
    orientations: ['tourismus'],
    certificates: COMMERCIAL,
    titles: [
      'Hotelfachmann/frau',
      'Kaufmann/frau für Hotelmanagement',
      'Kaufmann/frau für Tourismus und Freizeit',
      'Tourismuskaufmann/frau',
      'Veranstaltungskaufmann/frau',
    ],
  },
  {
    orientations: ['sport'],
    certificates: COMMERCIAL,
    titles: ['Sport- und Fitnesskaufmann/frau'],
  },
  {
    orientations: ['sport'],
    certificates: [FACHWIRT],
    titles: [
      'Fachkraft für Bäderbetriebe',
      'Sportfachmann/frau',
    ],
  },
  {
    orientations: ['gestaltung'],
    certificates: [MEISTER],
    titles: [
      'Friseur*in',
      'Kosmetiker*in',
    ],
  },
  {
    orientations: ['ernaehrung'],
    certificates: [MEISTER],
    titles: [
      'Bäcker*in',
      'Fachverkäufer*in im Lebensmittelhandwerk',
      'Fleischer*in',
      'Hauswirtschafter*in',
      'Konditor*in',
    ],
  },
  {
    orientations: ['ernaehrung'],
    certificates: [MEISTER],
    titles: [
      'Fachkraft für Gastronomie',
      'Fachkraft für Restaurants und Veranstaltungsgastronomie',
      'Fachkraft für Systemgastronomie',
      'Fachkraft Küche',
      'Koch*in',
    ],
  },
  {
    orientations: ['ernaehrung'],
    adjacent: ['getraenke'],
    certificates: [TECHNIKER],
    titles: [
      'Fachkraft für Lebensmitteltechnik',
      'Milchtechnolog*in',
      'Milchwirtschaftliche*r Laborant*in',
      'Süßwarentechnologe*in',
      'Verfahrenstechnolog*in Mühlen- und Getreidewirtschaft',
    ],
  },
  {
    orientations: ['getraenke'],
    adjacent: ['ernaehrung'],
    certificates: CRAFT,
    titles: [
      'Brauer und Mälzer*in',
      'Brenner*in',
      'Destillateur*in',
      'Fachkraft für Fruchtsafttechnik',
    ],
  },
  {
    orientations: ['agrar'],
    certificates: CRAFT,
    titles: [
      'Fachkraft Agrarservice',
      'Fischwirt*in',
      'Landwirt*in',
      'Pferdewirt*in',
      'Tierwirt*in',
    ],
  },
  {
    orientations: ['forst'],
    certificates: CRAFT,
    titles: [
      'Forstwirt*in',
      'Revierjäger*in',
    ],
  },
  {
    orientations: ['wein'],
    certificates: CRAFT,
    titles: [
      'Weintechnologe*in',
      'Winzer*in',
    ],
  },
  {
    orientations: ['gartenbau'],
    certificates: CRAFT,
    titles: [
      'Garten- und Landschaftsbauer*in',
      'Gärtner*in',
    ],
  },
  {
    orientations: ['gartenbau'],
    certificates: [MEISTER],
    titles: ['Florist*in'],
  },
  {
    orientations: ['biotechnik'],
    certificates: [TECHNIKER],
    titles: [
      'Biologielaborant*in',
      'Pflanzentechnologe*in',
    ],
  },
  {
    orientations: ['chemie'],
    certificates: [TECHNIKER],
    titles: [
      'Chemielaborant*in',
      'Chemielaborjungwerker*in',
      'Chemikant*in',
      'Lacklaborant*in',
      'Pharmakant*in',
      'Produktionsfachkraft Chemie',
    ],
  },
  {
    orientations: ['technik'],
    certificates: [TECHNIKER],
    titles: [
      'Physiklaborant*in',
      'Werkfeuerwehrmann/frau',
    ],
  },
  {
    orientations: ['werkstoff'],
    adjacent: ['chemie'],
    certificates: [TECHNIKER],
    titles: [
      'Aufbereitungsmechaniker*in',
      'Kunststoff- und Kautschuktechnologe*in',
      'Oberflächenbeschichter*in',
      'Verfahrensmechaniker*in für Beschichtungstechnik',
      'Verfahrensmechaniker*in in der Steine- und Erdenindustrie',
      'Werkstoffprüfer*in',
    ],
  },
  {
    orientations: ['umwelt'],
    adjacent: ['wasser'],
    certificates: [TECHNIKER],
    titles: [
      'Fachkraft für Wasserwirtschaft',
      'Umwelttechnolog*in für Abwasserbewirtschaftung',
      'Umwelttechnolog*in für Kreislauf- und Abfallwirtschaft',
      'Umwelttechnolog*in für Rohrleitungsnetze und Industrieanlagen',
      'Umwelttechnolog*in für Wasserversorgung',
    ],
  },
  {
    orientations: ['umwelt'],
    certificates: [MEISTER],
    titles: ['Schädlingsbekämpfer*in'],
  },
  {
    orientations: ['wasser'],
    adjacent: ['umwelt', 'bau'],
    certificates: CRAFT,
    titles: ['Wasserbauer*in'],
  },
  {
    orientations: ['bergbau'],
    certificates: [TECHNIKER],
    titles: [
      'Berg- und Maschinenmann/frau',
      'Bergbautechnologe*in',
    ],
  },
  {
    orientations: ['glas'],
    certificates: CRAFT,
    titles: [
      'Flachglastechnologe*in',
      'Glas- und Porzellanmaler*in',
      'Glasapparatebauer*in',
      'Glasbläser*in',
      'Glaser*in',
      'Leuchtröhrenglasbläser*in',
      'Glasmacher*in',
      'Glasveredler*in',
      'Keramiker*in',
    ],
  },
  {
    orientations: ['glas'],
    certificates: [TECHNIKER],
    titles: [
      'Figurenkeramformer*in',
      'Industriekeramiker*in',
      'Manufakturporzellanmaler*in',
      'Prüftechnolog*in Keramik',
      'Verfahrensmechaniker*in Glastechnik',
    ],
  },
  {
    orientations: ['augenoptik'],
    certificates: CRAFT,
    titles: [
      'Feinoptiker*in',
      'Optiker*in',
    ],
  },
  {
    orientations: ['augenoptik'],
    certificates: [TECHNIKER],
    titles: ['Verfahrensmechaniker*in für Brillenoptik'],
  },
  {
    orientations: ['medizintechnik'],
    adjacent: ['metall'],
    certificates: CRAFT,
    titles: ['Chirurgiemechaniker*in'],
  },
  {
    orientations: ['medizintechnik'],
    certificates: CRAFT,
    titles: [
      'Hörakustiker*in',
      'Orthopädieschuhmacher*in',
      'Orthopädietechnik-Mechaniker*in',
      'Zahntechniker*in',
    ],
  },
  {
    orientations: ['gesundheit_soziales'],
    certificates: [FACHWIRT],
    titles: [
      'Medizinische*r Fachangestellte*r',
      'Tiermedizinische* Fachangestellte*r',
      'Zahnmedizinischer Fachangestellter*in',
    ],
  },
  {
    orientations: ['gesundheit_soziales'],
    certificates: COMMERCIAL,
    titles: [
      'Kaufmann/frau im Gesundheitswesen',
      'Pharmazeutisch-kaufmännische*r Angestellte*r',
    ],
  },
  {
    orientations: ['gestaltung'],
    certificates: [MEISTER],
    titles: [
      'Bühnenmaler*in und -plastiker*in',
      'Bürsten- und Pinselmacher*in',
      'Flechtwerkgestalter*in',
      'Biologiemodellmacher*in',
      'Fotograf*in',
      'Holzbildhauer*in',
      'Kerzenhersteller*in und Wachsbildner*in',
      'Maskenbildner*in',
      'Modist*in',
      'Schilder- und Lichtreklamehersteller*in',
      'Spielzeughersteller*in',
    ],
  },
  {
    orientations: ['schmuck'],
    certificates: [MEISTER],
    titles: [
      'Edelsteinfasser*in',
      'Edelsteinschleifer*in',
      'Gold- und Silberschmied*in',
      'Graveur*in',
      'Vergolder*in',
      'Werkgehilf*in Schmuckwarenindustrie, Taschen- und Armbanduhren',
    ],
  },
  {
    orientations: ['medien'],
    school: ['gestaltung'],
    certificates: [TECHNIKER],
    titles: [
      'Gestalter*in für visuelles Marketing',
      'Immersive Media Designer*in',
      'Mediengestalter*in Bild und Ton',
      'Mediengestalter*in Digital und Print',
      'Produktgestalter*in-Textil',
    ],
  },
  {
    orientations: ['medien'],
    adjacent: ['elektrotechnik'],
    certificates: CRAFT,
    titles: ['Fachkraft für Veranstaltungstechnik'],
  },
  {
    orientations: ['druck'],
    adjacent: ['medien'],
    certificates: CRAFT,
    titles: [
      'Buchbinder*in',
      'Medientechnolog*in Druck',
      'Medientechnolog*in Druckverarbeitung',
      'Medientechnolog*in Siebdruck',
    ],
  },
  {
    orientations: ['druck'],
    adjacent: ['medien'],
    certificates: [TECHNIKER],
    titles: [
      'Packmitteltechnologe*in',
      'Papiertechnologe*in',
    ],
  },
  {
    orientations: ['textil'],
    certificates: [MEISTER],
    titles: [
      'Änderungsschneider*in',
      'Kürschner*in',
      'Pelzveredler*in',
      'Fachkraft für Lederverarbeitung',
      'Maßschneider*in',
      'Maßschuhmacher*in',
      'Polster- und Dekorationsnäher*in',
      'Polsterer*in',
      'Sattler*in',
      'Schuhfertiger*in',
      'Segelmacher*in',
      'Seiler*in',
      'Technische*r Konfektionär*in',
      'Textil- und Modenäher*in',
      'Textil- und Modeschneider*in',
      'Textilgestalter*in im Handwerk',
      'Textilreiniger*in',
    ],
  },
  {
    orientations: ['textil'],
    certificates: [TECHNIKER],
    titles: [
      'Fachkraft für Lederherstellung und Gerbereitechnik',
      'Produktionsmechaniker*in-Textil',
      'Produktprüfer*in-Textil',
      'Produktveredler*in-Textil',
      'Textillaborant*in',
    ],
  },
  {
    orientations: ['gestaltung'],
    adjacent: ['textil', 'holz'],
    certificates: [MEISTER],
    titles: ['Raumausstatter*in'],
  },
  {
    orientations: ['facility'],
    certificates: [MEISTER],
    titles: ['Gebäudereiniger*in'],
  },
  {
    orientations: ['agrar'],
    certificates: [MEISTER],
    titles: ['Tierpfleger*in'],
  },
];

function normalizeApprenticeshipTitle(value) {
  let text = String(value || '').toLowerCase().trim();
  text = text.replace(/^ausbildung\s+(?:als|zum|zur)\s+/, '');
  text = text.replace(/^apprenticeship\s+as\s+/, '');
  text = text.replace(/\*innen|\*in|\*r|\*e/g, '');
  text = text.replace(/\/-?frau|\/-?mann/g, '');
  text = text.replace(/[^a-z0-9äöüß]+/g, ' ');
  return text.trim().replace(/\s+/g, ' ');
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

function orientationParent(id) {
  const { ORIENTATIONS } = require('./studyCredentials');
  return ORIENTATIONS[id]?.parent || null;
}

function schoolFieldsOf(record) {
  if (record.school?.length) return [...record.school];
  return unique((record.orientations || []).map((id) => orientationParent(id) || id));
}

function freezeRecord(group) {
  return Object.freeze({
    orientations: Object.freeze([...group.orientations]),
    adjacent: Object.freeze([...(group.adjacent || [])]),
    certificates: Object.freeze([...group.certificates]),
    school: Object.freeze(group.school?.length ? [...group.school] : []),
  });
}

function withSchool(record) {
  if (record.school.length) return record;
  return Object.freeze({
    ...record,
    school: Object.freeze(schoolFieldsOf(record)),
  });
}

const BY_TITLE = new Map();
for (const group of GROUPS) {
  const record = freezeRecord(group);
  for (const title of group.titles) {
    const key = normalizeApprenticeshipTitle(title);
    if (BY_TITLE.has(key)) {
      throw new Error(`Apprenticeship field "${title}" is listed twice`);
    }
    BY_TITLE.set(key, record);
  }
}

/**
 * @param {string} title German or English catalog title, with or without the Ausbildung prefix
 * @returns {{ orientations: string[], adjacent: string[], certificates: string[], school: string[] }|null}
 */
function titleVariants(key) {
  const words = key.split(' ');
  const last = words[words.length - 1];
  const withLast = (next) => [...words.slice(0, -1), next].join(' ');
  const variants = [key];
  if (last.endsWith('e')) {
    variants.push(withLast(`${last}r`));
    variants.push(withLast(last.slice(0, -1)));
  } else {
    variants.push(withLast(`${last}e`));
  }
  return variants;
}

function recordForKey(key) {
  for (const variant of titleVariants(key)) {
    const record = BY_TITLE.get(variant);
    if (record) return record;
  }
  let best = null;
  let bestLength = 0;
  for (const [indexed, record] of BY_TITLE) {
    if (!key.startsWith(`${indexed} `) || indexed.length <= bestLength) continue;
    best = record;
    bestLength = indexed.length;
  }
  return best;
}

function classifyApprenticeshipTitle(title) {
  const key = normalizeApprenticeshipTitle(title);
  if (!key) return null;
  const record = recordForKey(key);
  return record ? withSchool(record) : null;
}

function recordFromStored(doc) {
  const orientations = Array.isArray(doc?.orientations) ? doc.orientations.filter(Boolean) : [];
  if (!orientations.length) return null;
  const adjacent = Array.isArray(doc?.adjacentOrientations) ? doc.adjacentOrientations.filter(Boolean) : [];
  const certificates = Array.isArray(doc?.fachschuleQualifications)
    ? doc.fachschuleQualifications.filter(Boolean)
    : [];
  return withSchool(freezeRecord({
    orientations,
    adjacent,
    certificates,
    school: doc.schoolOrientations,
  }));
}

/**
 * Field record for one apprenticeship document or a path snapshot.
 * Stored fields win. Otherwise the title is classified.
 * @param {{ title?: { de?: string, en?: string }|string, orientations?: string[], adjacentOrientations?: string[], fachschuleQualifications?: string[], schoolOrientations?: string[] }} source
 */
function recordForApprenticeship(source) {
  const stored = recordFromStored(source);
  if (stored) return stored;
  const title = source?.title;
  const labeled = typeof title === 'string'
    ? title
    : (title?.de || title?.en || '');
  return classifyApprenticeshipTitle(labeled);
}

function nodeTitle(node) {
  const snapshotTitle = node?.snapshot?.title;
  if (typeof snapshotTitle === 'string' && snapshotTitle.trim()) return snapshotTitle;
  if (snapshotTitle?.de || snapshotTitle?.en) return snapshotTitle;
  const pieceTitle = node?.piece?.title;
  if (typeof pieceTitle === 'string' && pieceTitle.trim()) return pieceTitle;
  return pieceTitle || '';
}

/**
 * Path context for the certificate dialog.
 * `known` is false when an apprenticeship is present but none of them is mapped,
 * and the picker then keeps every field.
 * @param {object[]} nodes Spine nodes that precede the school being planned
 * @returns {{
 *   hasApprenticeship: boolean,
 *   known: boolean,
 *   schoolFields: string[],
 *   certificates: string[],
 *   orientationsByCertificate: Record<string, string[]>,
 *   heldVocational: { qualification: string, orientation: string|null }[],
 * }}
 */
/**
 * Nodes that already sit before the school step being planned.
 * An edit uses the steps before that instance. A gap insert uses the steps
 * through the step the gap hangs from. Adding at the tip uses the whole spine.
 * @param {object[]} nodes
 * @param {{ instanceId?: string, gapAfterInstanceId?: string }} [position]
 */
function nodesBeforeStep(nodes, position = {}) {
  const list = nodes || [];
  const instanceId = String(position.instanceId || '');
  if (instanceId) {
    const index = list.findIndex((node) => node.instanceId === instanceId);
    return index < 0 ? [] : list.slice(0, index);
  }
  const gapAfterInstanceId = String(position.gapAfterInstanceId || '');
  if (gapAfterInstanceId) {
    const index = list.findIndex((node) => node.instanceId === gapAfterInstanceId);
    return index < 0 ? list : list.slice(0, index + 1);
  }
  return list;
}

function fieldContextForNodes(nodes) {
  const records = [];
  const heldVocational = [];
  let hasApprenticeship = false;
  for (const node of nodes || []) {
    const entityType = node?.entityType || '';
    if (entityType === 'apprenticeship' || node?.pieceKey === 'edu.ausbildung') {
      hasApprenticeship = true;
    }
    if (entityType === 'apprenticeship') {
      const record = recordForApprenticeship({
        title: nodeTitle(node),
        orientations: node?.orientations,
        adjacentOrientations: node?.adjacentOrientations,
        fachschuleQualifications: node?.fachschuleQualifications,
        schoolOrientations: node?.schoolOrientations,
      });
      if (record) records.push(record);
      continue;
    }
    const credential = node?.snapshot?.credential;
    const qualification = String(credential?.qualification || '').trim();
    if (!qualification) continue;
    heldVocational.push({
      qualification,
      orientation: credential?.orientation ? String(credential.orientation) : null,
    });
  }
  return fieldContextFromRecords(records, { hasApprenticeship, heldVocational });
}

function fieldContextFromRecords(records, { hasApprenticeship = false, heldVocational = [] } = {}) {
  const schoolFields = [];
  const certificates = [];
  const orientationsByCertificate = {};
  for (const record of records || []) {
    for (const field of record.school || []) {
      if (!schoolFields.includes(field)) schoolFields.push(field);
    }
    for (const certificate of record.certificates || []) {
      if (!certificates.includes(certificate)) certificates.push(certificate);
      if (certificate === BETRIEBSWIRT) continue;
      const fields = unique([...(record.orientations || []), ...(record.adjacent || [])]);
      const existing = orientationsByCertificate[certificate] || [];
      orientationsByCertificate[certificate] = unique([...existing, ...fields]);
    }
  }
  return {
    hasApprenticeship: Boolean(hasApprenticeship),
    known: records.length > 0,
    schoolFields,
    certificates,
    orientationsByCertificate,
    heldVocational: heldVocational || [],
  };
}

/**
 * True when a finished apprenticeship in this field lets the person skip
 * the Fachoberschule internship year.
 * @param {string} orientation
 * @param {{ known?: boolean, schoolFields?: string[] }} [fieldContext]
 */
function fosDirectEntry(orientation, fieldContext) {
  if (!fieldContext?.known || !orientation) return false;
  return (fieldContext.schoolFields || []).includes(orientation);
}

const BOS_FORM_ID = 'school.berufsoberschule';
const FACHSCHULE_FORM_ID = 'school.fachschule';

module.exports = {
  BOS_FORM_ID,
  FACHSCHULE_FORM_ID,
  normalizeApprenticeshipTitle,
  classifyApprenticeshipTitle,
  recordForApprenticeship,
  nodesBeforeStep,
  fieldContextForNodes,
  fieldContextFromRecords,
  fosDirectEntry,
};
