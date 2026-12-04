/**
 * Reviewed links from a first Staatsexamen to a bachelor.
 * Strength 2: faculties commonly credit the exam and shorten that bachelor.
 * Strength 1: only part of the bachelor is covered.
 * The next section of the same examination stays the strength-3 link.
 * Teaching first exams stay on the master of the same subject.
 */

const LINKS = [
  row('stud.zahnmedizin.staatsexamen', 'stud.biomedizin.bachelor', 2,
    'Anatomy, physiology, and biochemistry credit toward this bachelor. Molecular medicine is not in the catalog; this program covers cell and molecular biology as well.'),
  row('stud.zahnmedizin.staatsexamen', 'stud.biologie.bachelor', 2,
    'Biology, chemistry, and physics credit. Ecology, evolution, and field biology remain new.'),
  row('stud.zahnmedizin.staatsexamen', 'stud.biochemie.bachelor', 2,
    'Biochemistry is one of the credited preclinical courses. Chemistry and biology credit with it.'),
  row('stud.zahnmedizin.staatsexamen', 'stud.gesundheitstechnik.bachelor', 1,
    'This is the catalog\'s medical-engineering bachelor. Physics can be credited; measurement, imaging, and engineering remain new.'),
  row('stud.zahnmedizin.staatsexamen', 'stud.gesundheitswissenschaften-management.bachelor', 1,
    'Health economics is not in the catalog. This is the closest bachelor. Science courses can be credited; management and the health system remain new.'),

  row('stud.medizin.staatsexamen', 'stud.biomedizin.bachelor', 2,
    'The medical first section credits the same science courses as dentistry. Molecular medicine is not in the catalog.'),
  row('stud.medizin.staatsexamen', 'stud.biologie.bachelor', 2,
    'Biology, chemistry, and physics credit. Ecology, evolution, and field biology remain new.'),
  row('stud.medizin.staatsexamen', 'stud.biochemie.bachelor', 2,
    'Biochemistry, chemistry, and biology from the first section credit toward this bachelor.'),
  row('stud.medizin.staatsexamen', 'stud.gesundheitstechnik.bachelor', 1,
    'This is the catalog\'s medical-engineering bachelor. Physics can be credited; the engineering part remains new.'),
  row('stud.medizin.staatsexamen', 'stud.gesundheitswissenschaften-management.bachelor', 1,
    'Health economics is not in the catalog. This is the closest bachelor. Management and the health system remain new.'),

  row('stud.pharmazie.staatsexamen', 'stud.chemie.bachelor', 2,
    'The first section is largely chemistry. Inorganic, organic, and analytical chemistry credit toward this bachelor.'),
  row('stud.pharmazie.staatsexamen', 'stud.biochemie.bachelor', 2,
    'Chemistry and the biological courses of the first section credit toward this bachelor.'),
  row('stud.pharmazie.staatsexamen', 'stud.biologie.bachelor', 2,
    'Biology and chemistry credit. Ecology, evolution, and field biology remain new.'),
  row('stud.pharmazie.staatsexamen', 'stud.biomedizin.bachelor', 1,
    'Chemistry and biology credit. Anatomy and disease mechanisms are thinner than after the medical first section.'),

  row('stud.tiermedizin-veterinaermedizin.staatsexamen', 'stud.biologie.bachelor', 2,
    'The preliminary examination credits zoology, botany, chemistry, and physics toward this bachelor.'),
  row('stud.tiermedizin-veterinaermedizin.staatsexamen', 'stud.agrarbiologie.bachelor', 2,
    'Animal and plant biology credit. The agricultural part of this bachelor is only partly covered.'),
  row('stud.tiermedizin-veterinaermedizin.staatsexamen', 'stud.biochemie.bachelor', 2,
    'Chemistry and physiology from the preliminary examination credit toward this bachelor.'),
  row('stud.tiermedizin-veterinaermedizin.staatsexamen', 'stud.agrarwissenschaft-landwirtschaft.bachelor', 1,
    'Animal biology can be credited. Farm management and crop production remain new.'),

  row('stud.rechtswissenschaft.staatsexamen', 'stud.wirtschaftsrecht.bachelor', 2,
    'Company law, contract law, and labor law credit toward this bachelor. The business part remains new. There is no separate applied-law or LL.B. document in the catalog.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.wirtschaftswissenschaften.bachelor', 2,
    'This is the combined business-and-economics bachelor. Law foundations can be credited. Accounting, markets, and economic policy remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.betriebswirtschaftslehre.bachelor', 2,
    'Business faculties credit law foundations and electives. Accounting, finance, marketing, and management remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.volkswirtschaftslehre.bachelor', 2,
    'The first exam is background for economic policy. Microeconomics, macroeconomics, and statistics remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.politikwissenschaft-politologie.bachelor', 2,
    'Public law and legal method are background. Political systems, theory, and empirical methods remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.verwaltungswissenschaft-wesen.bachelor', 2,
    'Administrative law and legal method credit toward this bachelor. Budget, personnel, and the politics of administration remain partly new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.innere-verwaltung.bachelor', 2,
    'Administrative law credits toward this practice-oriented public-administration bachelor. Authority procedure and service delivery remain partly new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.sozialwissenschaften.bachelor', 2,
    'Law is background for institutions and social order. Sociology, empirical social research, and economics remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.kommunikationswissenschaft-publizistik.bachelor', 2,
    'There is no separate journalism bachelor. This program covers journalism and public communication. Media systems and empirical methods remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.finanz-zoll-und-steuerverwaltung.bachelor', 1,
    'Tax law from the first exam can be credited. Tax assessment, collection, and customs procedure remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor', 1,
    'Labor law and social-security law can be credited. Counseling and labor-market administration remain new.'),
  row('stud.rechtswissenschaft.staatsexamen', 'stud.medienwissenschaft.bachelor', 1,
    'The press and media are part of this bachelor. It is cultural and historical media study, so newsroom practice remains new.'),

  row('stud.lebensmittelchemie.staatsexamen', 'stud.chemie.bachelor', 2,
    'The first exam is a full chemistry qualification in food. Analytical, organic, and inorganic chemistry credit toward this bachelor. A chemistry master usually asks for a chemistry bachelor.'),
  row('stud.lebensmittelchemie.staatsexamen', 'stud.biochemie.bachelor', 2,
    'Food chemistry credits biochemistry of food, along with chemistry and biology. General metabolism and protein chemistry remain partly new.'),
  row('stud.lebensmittelchemie.staatsexamen', 'stud.lebensmitteltechnologie.bachelor', 1,
    'Food-chemistry foundations credit. Process engineering, microbiology, and preservation remain new.'),
  row('stud.lebensmittelchemie.staatsexamen', 'stud.ernaehrungswissenschaft.bachelor', 1,
    'Nutrient biochemistry can be credited. Nutritional physiology, diet assessment, and public-health nutrition remain new.'),

  row('stud.evangelische-theologie-religionslehre.staatsexamen', 'stud.diakoniewissenschaft.bachelor', 2,
    'Theological and ethical coursework credits. Organization of diaconal institutions and social-service practice remain new.'),
  row('stud.evangelische-theologie-religionslehre.staatsexamen', 'stud.religionswissenschaft.bachelor', 2,
    'Study of religious texts and institutions credits. Comparative and empirical study of religions remains new.'),
  row('stud.katholische-theologie.staatsexamen', 'stud.caritaswissenschaft.bachelor', 2,
    'Theological and ethical coursework credits. Church welfare practice and the organization of assistance remain new.'),
  row('stud.katholische-theologie.staatsexamen', 'stud.religionswissenschaft.bachelor', 2,
    'Study of religious texts and institutions credits. Comparative and empirical study of religions remains new.'),
  row('stud.islamische-studien-islamische-theologie.staatsexamen', 'stud.islamwissenschaft.bachelor', 2,
    'Theological and legal study of Islam credits. Historical and cultural study of Muslim societies remains partly new.'),
  row('stud.islamische-studien-islamische-theologie.staatsexamen', 'stud.religionswissenschaft.bachelor', 2,
    'Study of religious texts and institutions credits. Comparative and empirical study of religions remains new.'),
];

function row(fromId, toId, strength, reason) {
  return {
    fromType: 'studyProgram',
    fromId,
    toType: 'studyProgram',
    toId,
    relationType: 'leads_to',
    directed: true,
    source: 'manual',
    strength,
    reason,
  };
}

function staatsexamenBachelorLinks() {
  const seen = new Set();
  return LINKS.map((link) => {
    const key = `${link.fromId}|${link.toId}|${link.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate Staatsexamen bachelor link: ${key}`);
    seen.add(key);
    if (!link.fromId.endsWith('.staatsexamen')) {
      throw new Error(`${key}: fromId must be a first Staatsexamen`);
    }
    if (!link.toId.endsWith('.bachelor')) {
      throw new Error(`${key}: toId must be a bachelor`);
    }
    if (link.reason.length > 500) throw new Error(`${key}: reason is longer than 500 characters`);
    if (![1, 2].includes(link.strength)) {
      throw new Error(`${key}: strength must be 1 or 2`);
    }
    return link;
  });
}

function generatedStaatsexamenBachelorFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'studyProgram',
    relationType: 'leads_to',
    directed: true,
    source: 'manual',
    fromId: /\.staatsexamen$/,
    toId: /\.bachelor$/,
    reason: { $in: [...new Set(LINKS.map((link) => link.reason))] },
  };
}

module.exports = {
  staatsexamenBachelorLinks,
  generatedStaatsexamenBachelorFilter,
};
