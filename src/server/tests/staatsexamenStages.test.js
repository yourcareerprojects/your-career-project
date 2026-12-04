const fs = require('fs');
const path = require('path');
const StudyProgram = require('../models/StudyProgram');
const {
  STAGES,
  PAIR_TO_SECOND,
  SECTION_TO_SECOND,
  SECTION_TO_THIRD,
  VETERINARY_TO_EXAM,
  stageLevels,
  priorRoutesForStage,
  linksForStage,
  laterStageDocument,
} = require('../../../scripts/lib/staatsexamenStages');

const DATA = path.join(__dirname, '../../../scripts/data');

function readTable(fileName) {
  const lines = fs.readFileSync(path.join(DATA, fileName), 'utf8').split(/\r?\n/).filter((line) => line.trim());
  return {
    header: lines[0].split('\t'),
    rows: lines.slice(1).map((line) => line.split('\t')),
  };
}

describe('Staatsexamen stages', () => {
  test('keeps a teaching subject as one examination', () => {
    expect(stageLevels('Kunstpädagogik')).toBeNull();
    expect(priorRoutesForStage('Kunstpädagogik', 'staatsexamen-2', 'Art Education')).toBeNull();
  });

  test('links the first law examination to the second', () => {
    expect(stageLevels('Rechtswissenschaft')).toEqual(['staatsexamen', 'staatsexamen-2']);
    expect(priorRoutesForStage('Rechtswissenschaft', 'staatsexamen-2', 'Law')).toEqual([{
      type: 'prior_degree',
      label: {
        de: 'Erstes Staatsexamen in Rechtswissenschaft',
        en: 'First state examination in Law',
      },
    }]);
    expect(linksForStage('Rechtswissenschaft', 'stud.rechtswissenschaft')).toEqual([
      expect.objectContaining({
        fromId: 'stud.rechtswissenschaft.staatsexamen',
        toId: 'stud.rechtswissenschaft.staatsexamen-2',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
        reason: PAIR_TO_SECOND,
      }),
    ]);
  });

  test('links the three sections of medicine', () => {
    expect(stageLevels('Medizin')).toEqual(['staatsexamen', 'staatsexamen-2', 'staatsexamen-3']);
    const links = linksForStage('Medizin', 'stud.medizin');
    expect(links.map((link) => link.reason)).toEqual([SECTION_TO_SECOND, SECTION_TO_THIRD]);
    expect(links.map((link) => `${link.fromId} → ${link.toId}`)).toEqual([
      'stud.medizin.staatsexamen → stud.medizin.staatsexamen-2',
      'stud.medizin.staatsexamen-2 → stud.medizin.staatsexamen-3',
    ]);
  });

  test('links the veterinary preliminary examination to the veterinary examination', () => {
    expect(linksForStage('Tiermedizin / Veterinärmedizin', 'stud.tiermedizin-veterinaermedizin')[0].reason)
      .toBe(VETERINARY_TO_EXAM);
  });

  test('accepts a later examination only through the previous one', () => {
    const doc = laterStageDocument({
      subjectKey: 'stud.medizin',
      title: { de: 'Medizin', en: 'Medicine' },
      shortDescription: { en: [], de: [] },
      domain: 'Healthcare',
      status: 'active',
    }, 'Medizin', 'Medicine', 'staatsexamen-2');
    expect(new StudyProgram(doc).validateSync()).toBeUndefined();

    doc.routes = [{ type: 'abitur', label: { de: 'Abitur', en: 'Abitur' } }];
    expect(new StudyProgram(doc).validateSync()).toBeDefined();
  });

  test('matches the degree and semester files', () => {
    const degrees = readTable('study-program-degree-levels.tsv');
    const semesters = readTable('study-program-standard-semesters.tsv');
    expect(semesters.header).toEqual([
      'name', 'bachelor', 'master', 'staatsexamen', 'staatsexamen-2', 'staatsexamen-3', 'diplom', 'note',
    ]);

    const semesterByName = new Map(semesters.rows.map((row) => [row[0], row]));
    const stageColumns = ['staatsexamen', 'staatsexamen-2', 'staatsexamen-3'];
    for (const [name, stage] of Object.entries(STAGES)) {
      const listed = degrees.rows.find((row) => row[0] === name)[1].split(',');
      const levels = stageLevels(name);
      let cursor = -1;
      for (const level of levels) {
        const index = listed.indexOf(level);
        expect(index).toBeGreaterThan(cursor);
        cursor = index;
      }
      const row = semesterByName.get(name);
      stageColumns.forEach((level, index) => {
        const expected = levels.includes(level) ? String(stage.semesters[levels.indexOf(level)]) : '';
        expect(row[3 + index] || '').toBe(expected);
      });
    }

    for (const row of degrees.rows) {
      if (STAGES[row[0]]) continue;
      const listed = row[1].split(',');
      expect(listed).not.toContain('staatsexamen-2');
      expect(listed).not.toContain('staatsexamen-3');
    }
  });
});
