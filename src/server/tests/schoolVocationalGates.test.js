const {
  titlesInPhrase,
  vocationalGatePlan,
  vocationalGateReason,
  withVocationalReason,
  withoutVocationalReason,
} = require('../../../scripts/lib/schoolVocationalGates');

const AWARDED = new Set([
  'fachabitur',
  'techniker',
  'meister',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
]);

describe('Fachschule vocational gates', () => {
  test('matches Meister, Techniker, Betriebswirt, and Erzieher, including compound titles', () => {
    expect(titlesInPhrase('Augenoptikermeister', AWARDED)).toEqual(['meister']);
    expect(titlesInPhrase('Meister oder Techniker in der Elektrotechnik', AWARDED)).toEqual([
      'meister',
      'techniker',
    ]);
    expect(titlesInPhrase('Fachwirt oder Betriebswirt in einem kaufmännischen Beruf', AWARDED)).toEqual([
      'staatlich_gepruefter_betriebswirt',
    ]);
    expect(titlesInPhrase('staatlich anerkannter Erzieher', AWARDED)).toEqual([
      'staatlich_anerkannter_erzieher',
    ]);
  });

  test('leaves a Fachwirt unlinked until the school awards it, and ignores a generic further qualification', () => {
    expect(titlesInPhrase('Fachwirt im Gesundheits- und Sozialwesen', AWARDED)).toEqual([]);
    expect(titlesInPhrase('Fachwirt im Gesundheits- und Sozialwesen', new Set(['fachwirt']))).toEqual([
      'fachwirt',
    ]);
    expect(titlesInPhrase('ein anerkannter Fortbildungsabschluss in der Informatik', AWARDED)).toEqual([]);
    expect(titlesInPhrase('Meister im Bauwesen', new Set(['techniker']))).toEqual([]);
  });

  test('links one first degree and keeps the route text in the reason', () => {
    const plan = vocationalGatePlan(
      {
        key: 'school.fachschule',
        qualifications: [...AWARDED],
      },
      [
        {
          key: 'stud.elektrotechnik.bachelor',
          degreeLevel: 'bachelor',
          routes: [
            { type: 'abitur', label: { de: 'Abitur' } },
            { type: 'vocational', label: { de: 'Meister oder Techniker in der Elektrotechnik' } },
            { type: 'vocational', label: { de: 'Fachwirt im Gesundheits- und Sozialwesen' } },
          ],
        },
        {
          key: 'stud.verwaltung.bachelor',
          degreeLevel: 'bachelor',
          routes: [
            { type: 'vocational', label: { de: 'Verwaltungsfachwirt oder Fachwirt in der öffentlichen Verwaltung' } },
          ],
        },
        {
          key: 'stud.informatik.master',
          degreeLevel: 'master',
          routes: [
            { type: 'vocational', label: { de: 'Techniker in der Informatik' } },
          ],
        },
      ]
    );

    expect(plan.links.map((link) => link.toId)).toEqual(['stud.elektrotechnik.bachelor']);
    expect(plan.links[0]).toMatchObject({
      fromId: 'school.fachschule',
      toType: 'studyProgram',
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: 1,
    });
    expect(plan.links[0].reason).toBe(
      'The Fachschule awards a Meister or a Techniker, which is enough to enter this study program. Route: Meister oder Techniker in der Elektrotechnik.'
    );
    expect(vocationalGateReason(['meister'], ['Augenoptikermeister'])).toContain('a Meister');
  });

  test('keeps an existing certificate sentence when the vocational sentence is added or removed', () => {
    const certificate = 'A Fachabitur from this school meets the entrance requirement for this study program.';
    const vocational = vocationalGateReason(['techniker'], ['Techniker in der Umwelttechnik']);
    const merged = withVocationalReason(certificate, vocational);

    expect(merged.startsWith(certificate)).toBe(true);
    expect(merged).toContain('The Fachschule awards a Techniker');
    expect(withVocationalReason(merged, vocational)).toBe(merged);
    expect(withoutVocationalReason(merged)).toBe(certificate);
    expect(withoutVocationalReason(vocational)).toBe('');
  });
});
