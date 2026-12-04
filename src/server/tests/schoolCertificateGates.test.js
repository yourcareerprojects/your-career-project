const {
  certificateGateLinks,
  certificateGateReason,
  generatedCertificateGateFilter,
} = require('../../../scripts/lib/schoolCertificateGates');

describe('school certificate gates', () => {
  const schools = [
    { key: 'school.hauptschule', qualifications: ['hauptschulabschluss'] },
    { key: 'school.realschule', qualifications: ['realschulabschluss'] },
    { key: 'school.gymnasium', qualifications: ['realschulabschluss', 'fachabitur', 'abitur'] },
    { key: 'school.berufsschule', qualifications: ['anerkannter_ausbildungsberuf'] },
  ];
  const apprenticeships = [
    { key: 'appr.baker', entryLevel: ['hauptschule', 'realschule'] },
    { key: 'appr.lab', entryLevel: ['abitur'] },
    { key: 'appr.open', entryLevel: ['none'] },
  ];
  const studyPrograms = [
    {
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      routes: [{ type: 'abitur' }, { type: 'fachabitur' }],
    },
    {
      key: 'stud.medizin.staatsexamen',
      degreeLevel: 'staatsexamen',
      routes: [{ type: 'abitur' }],
    },
    {
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      routes: [{ type: 'prior_degree' }],
    },
    {
      key: 'stud.social.bachelor',
      degreeLevel: 'bachelor',
      routes: [{ type: 'abitur' }, { type: 'vocational' }],
    },
  ];

  test('names the certificates that open one destination', () => {
    expect(certificateGateReason(['realschulabschluss'], 'apprenticeship')).toBe(
      'A Realschulabschluss from this school meets the entrance requirement for this apprenticeship.'
    );
    expect(certificateGateReason(['fachgebundene_hochschulreife', 'abitur'], 'study program')).toBe(
      'A fachgebundene Hochschulreife or an Abitur from this school meets the entrance requirement for this study program.'
    );
  });

  test('links each awarding school to the apprenticeships and first degrees that accept the certificate', () => {
    const links = certificateGateLinks(schools, apprenticeships, studyPrograms);
    const pairs = links.map((link) => `${link.fromId} → ${link.toId}`);

    expect(pairs).toEqual([
      'school.hauptschule → appr.baker',
      'school.realschule → appr.baker',
      'school.gymnasium → appr.baker',
      'school.gymnasium → appr.lab',
      'school.gymnasium → stud.informatik.bachelor',
      'school.gymnasium → stud.medizin.staatsexamen',
      'school.gymnasium → stud.social.bachelor',
    ]);
    expect(links.every((link) => link.relationType === 'leads_to' && link.directed === true && link.strength === 1 && link.source === 'manual')).toBe(true);
    expect(links.find((link) => link.toId === 'stud.informatik.bachelor').reason).toBe(
      'A Fachabitur or an Abitur from this school meets the entrance requirement for this study program.'
    );
    expect(links.some((link) => link.toId === 'stud.informatik.master' || link.toId === 'appr.open' || link.fromId === 'school.berufsschule')).toBe(false);
  });

  test('rebuild filter matches only generated certificate gates', () => {
    const filter = generatedCertificateGateFilter();
    expect(filter.fromType).toBe('schoolform');
    expect(filter.relationType).toBe('leads_to');
    expect(filter.strength).toBe(1);
    expect(filter.reason.$regex).toContain('meets the entrance requirement for this');
  });
});
