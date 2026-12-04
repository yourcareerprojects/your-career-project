const {
  TEACHER_SUBJECTS,
  TEACHING_TO_EDUCATION,
  staatsexamenMasterLinks,
} = require('../../../scripts/lib/staatsexamenMasterLinks');

describe('Staatsexamen master links', () => {
  const links = staatsexamenMasterLinks();

  test('keeps the reviewed set', () => {
    expect(links).toHaveLength(51);
    expect(links.every((link) => (
      link.fromType === 'studyProgram'
      && link.toType === 'studyProgram'
      && link.source === 'manual'
    ))).toBe(true);

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 1: 21, 2: 12, 3: 18 });
  });

  test('stores same-subject alternatives with the master key first', () => {
    const alternatives = links.filter((link) => link.relationType === 'alternative');
    expect(alternatives).toHaveLength(22);
    expect(alternatives.every((link) => (
      link.directed === false
      && link.fromId.endsWith('.master')
      && link.toId.endsWith('.staatsexamen')
      && link.fromId.replace(/\.master$/, '') === link.toId.replace(/\.staatsexamen$/, '')
    ))).toBe(true);
  });

  test('links every teaching first exam to education science at strength 1', () => {
    const education = links.filter((link) => link.toId === 'stud.erziehungswissenschaften-paedagogik.master');
    expect(education.map((link) => link.fromId).sort()).toEqual(
      TEACHER_SUBJECTS.map((subject) => `stud.${subject}.staatsexamen`).sort()
    );
    expect(education.every((link) => (
      link.relationType === 'leads_to'
      && link.directed === true
      && link.strength === 1
      && link.reason === TEACHING_TO_EDUCATION
    ))).toBe(true);
  });

  test('includes the three broader routes that were held and then approved', () => {
    const pairs = links
      .filter((link) => link.strength === 1 && link.toId !== 'stud.erziehungswissenschaften-paedagogik.master')
      .map((link) => `${link.fromId} -> ${link.toId}`);
    expect(pairs).toEqual([
      'stud.rechtswissenschaft.staatsexamen -> stud.verwaltungswissenschaft-wesen.master',
      'stud.lebensmittelchemie.staatsexamen -> stud.chemie.master',
      'stud.lebensmittelchemie.staatsexamen -> stud.lebensmitteltechnologie.master',
    ]);
  });

  test('leaves the unfinished professional examinations without a master', () => {
    const ids = new Set(links.flatMap((link) => [link.fromId, link.toId]));
    for (const id of [
      'stud.medizin.staatsexamen',
      'stud.pharmazie.staatsexamen',
      'stud.zahnmedizin.staatsexamen',
      'stud.tiermedizin-veterinaermedizin.staatsexamen',
    ]) {
      expect(ids.has(id)).toBe(false);
    }
  });
});
