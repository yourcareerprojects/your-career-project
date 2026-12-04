const { staatsexamenBachelorLinks } = require('../../../scripts/lib/staatsexamenBachelorLinks');

describe('Staatsexamen bachelor links', () => {
  const links = staatsexamenBachelorLinks();

  test('keeps the reviewed set of directed credit-transfer links', () => {
    expect(links).toHaveLength(40);
    expect(links.every((link) => (
      link.fromType === 'studyProgram'
      && link.toType === 'studyProgram'
      && link.relationType === 'leads_to'
      && link.directed === true
      && link.source === 'manual'
      && link.fromId.endsWith('.staatsexamen')
      && link.toId.endsWith('.bachelor')
    ))).toBe(true);

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 1: 11, 2: 29 });
  });

  test('credits the first law exam toward the twelve reviewed bachelors', () => {
    const law = links
      .filter((link) => link.fromId === 'stud.rechtswissenschaft.staatsexamen')
      .map((link) => link.toId)
      .sort();
    expect(law).toEqual([
      'stud.arbeits-und-sozialverwaltung-berufsberatung.bachelor',
      'stud.betriebswirtschaftslehre.bachelor',
      'stud.finanz-zoll-und-steuerverwaltung.bachelor',
      'stud.innere-verwaltung.bachelor',
      'stud.kommunikationswissenschaft-publizistik.bachelor',
      'stud.medienwissenschaft.bachelor',
      'stud.politikwissenschaft-politologie.bachelor',
      'stud.sozialwissenschaften.bachelor',
      'stud.verwaltungswissenschaft-wesen.bachelor',
      'stud.volkswirtschaftslehre.bachelor',
      'stud.wirtschaftsrecht.bachelor',
      'stud.wirtschaftswissenschaften.bachelor',
    ]);
  });

  test('leaves teaching first exams without a bachelor', () => {
    const fromIds = new Set(links.map((link) => link.fromId));
    expect(fromIds.has('stud.schulpaedagogik.staatsexamen')).toBe(false);
    expect(fromIds.has('stud.sportpaedagogik-sportpsychologie.staatsexamen')).toBe(false);
    expect([...fromIds].sort()).toEqual([
      'stud.evangelische-theologie-religionslehre.staatsexamen',
      'stud.islamische-studien-islamische-theologie.staatsexamen',
      'stud.katholische-theologie.staatsexamen',
      'stud.lebensmittelchemie.staatsexamen',
      'stud.medizin.staatsexamen',
      'stud.pharmazie.staatsexamen',
      'stud.rechtswissenschaft.staatsexamen',
      'stud.tiermedizin-veterinaermedizin.staatsexamen',
      'stud.zahnmedizin.staatsexamen',
    ]);
  });
});
