const { degreeKey, orderedDegrees } = require('../../../scripts/lib/studyProgramSubjects');
const {
  linksForMaster,
  SAME_SUBJECT_MASTER_REASON,
  otherSubjectMasterReason,
} = require('../../../scripts/lib/studyProgramDegreeLinks');

describe('study program degree split', () => {
  test('builds a degree key from the subject key', () => {
    expect(degreeKey('stud.informatik', 'bachelor')).toBe('stud.informatik.bachelor');
    expect(orderedDegrees(['master', 'bachelor'])).toEqual(['bachelor', 'master']);
  });

  test('links a named bachelor into a master and leaves an area rule as text', () => {
    const bachelorKeys = new Map([
      ['Informatik', 'stud.informatik.bachelor'],
      ['Mathematik', 'stud.mathematik.bachelor'],
    ]);
    const links = linksForMaster({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      title: { de: 'Informatik', en: 'Computer science' },
      routes: [
        {
          type: 'prior_degree',
          label: { de: 'Bachelor in Informatik', en: "Bachelor's degree in computer science" },
        },
        {
          type: 'prior_degree',
          label: { de: 'Bachelor in Mathematik', en: "Bachelor's degree in mathematics" },
        },
        {
          type: 'prior_degree',
          label: {
            de: 'Bachelor in einem ingenieurwissenschaftlichen Fach',
            en: "Bachelor's degree in an engineering subject",
          },
        },
      ],
    }, bachelorKeys);

    expect(links).toEqual([
      expect.objectContaining({
        fromId: 'stud.informatik.bachelor',
        toId: 'stud.informatik.master',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
        reason: SAME_SUBJECT_MASTER_REASON,
      }),
      expect.objectContaining({
        fromId: 'stud.mathematik.bachelor',
        toId: 'stud.informatik.master',
        strength: 2,
        reason: otherSubjectMasterReason('Mathematik'),
      }),
    ]);
  });

  test('keeps a master-only subject as text when it has no bachelor document', () => {
    const links = linksForMaster({
      subjectKey: 'stud.staatsexamen-fach',
      key: 'stud.staatsexamen-fach.master',
      degreeLevel: 'master',
      title: { de: 'Staatsexamen Fach', en: 'State exam subject' },
      routes: [
        {
          type: 'prior_degree',
          label: { de: 'Bachelor in Staatsexamen Fach', en: 'Bachelor in the subject' },
        },
      ],
    }, new Map());

    expect(links).toEqual([]);
  });
});
