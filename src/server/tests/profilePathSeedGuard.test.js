const {
  isUntouchedNarrativeSeed,
  retainPuzzlePathsAfterOnboardingDiscard,
  catalogQueriesFromCvText,
  catalogLabelFit,
  bestCatalogBucketHit,
  collectCvPathSignals,
  cvSectionLines,
  educationEntriesFromPlainText,
  educationEntityTypesForDegree,
  jobTitlesFromPlainText,
  buildExtractedProfileNodes,
} = require('../services/careerPuzzle/puzzleSeedService');

describe('profile path CV seed guard', () => {
  it('replaces only an automatic education and experience seed', () => {
    expect(isUntouchedNarrativeSeed({
      profileStepsUserEdited: false,
      nodes: [
        { locked: true, pieceKey: 'edu.bachelors' },
        { locked: true, pieceKey: 'exp.mid' },
      ],
    })).toBe(true);
  });

  it('removes the onboarding profile path and keeps a saved favorite path', () => {
    const kept = retainPuzzlePathsAfterOnboardingDiscard({
      activePathId: 'draft',
      paths: [
        { pathId: 'draft', isFavorite: false, editSourcePathId: null },
        { pathId: 'saved', isFavorite: true, editSourcePathId: null },
      ],
    });
    expect(kept.paths.map((path) => path.pathId)).toEqual(['saved']);
    expect(kept.activePathId).toBe('saved');
  });

  it('keeps a favorite path active when that path is already the active one', () => {
    const kept = retainPuzzlePathsAfterOnboardingDiscard({
      activePathId: 'saved',
      paths: [
        { pathId: 'draft', isFavorite: false },
        { pathId: 'saved', isFavorite: true },
      ],
    });
    expect(kept.activePathId).toBe('saved');
    expect(kept.paths).toHaveLength(1);
  });

  it('drops a puzzle that only contains the onboarding draft', () => {
    expect(retainPuzzlePathsAfterOnboardingDiscard({
      activePathId: 'draft',
      paths: [{ pathId: 'draft', isFavorite: false, editSourcePathId: null }],
    })).toBeNull();
  });

  it('leaves a path alone after the user edits a step', () => {
    expect(isUntouchedNarrativeSeed({
      profileStepsUserEdited: true,
      nodes: [
        { locked: true, pieceKey: 'edu.bachelors' },
        { locked: true, pieceKey: 'exp.mid' },
      ],
    })).toBe(false);
  });

  it('turns a CV job title into catalog search phrases', () => {
    expect(catalogQueriesFromCvText('Senior Softwareentwickler (m/w/d) bei ACME GmbH'))
      .toEqual(['Senior Softwareentwickler', 'Softwareentwickler']);
  });

  it('keeps a field of study as its own catalog query', () => {
    expect(catalogQueriesFromCvText('Wirtschaftsinformatik')).toEqual(['Wirtschaftsinformatik']);
  });

  it('keeps a CV job title and drops seniority slugs', () => {
    const signals = collectCvPathSignals(
      { seniority: { highestDegree: 'masters', mostSeniorWorkExperience: 'mid_level' } },
      {
        semanticInterpretation: {
          seniority: {
            highestDegree: { value: 'masters', evidence: ['M.Sc. Wirtschaftsinformatik'] },
            mostSeniorRole: { value: 'Senior Produktmanager', evidence: ['mid_level'] },
          },
        },
      }
    );
    expect(signals.education.map((row) => row.degree)).toEqual(['M.Sc. Wirtschaftsinformatik']);
    expect(signals.workExperience.map((job) => job.title)).toEqual(['Senior Produktmanager']);
  });

  it('reads degrees and jobs from CV text that has no line breaks', () => {
    const text = [
      'Work Experience CEO Office | Strategic Program Manager05/2023 - 03/2026 Example Group',
      'Project Manager05/2024 - 10/2025 Example City',
      'Education Master of Arts | Finance2020 - 2022 Example School',
      'Bachelor of Science | Physics2014 - 2018 Example University',
    ].join(' ');
    expect(educationEntriesFromPlainText(text).map((row) => ({
      field: row.field,
      degreeLevel: row.degreeLevel,
    }))).toEqual([
      { field: 'Physics', degreeLevel: 'bachelor' },
      { field: 'Finance', degreeLevel: 'master' },
    ]);
    expect(jobTitlesFromPlainText(text).map((job) => job.title)).toEqual([
      'Strategic Program Manager',
      'Project Manager',
    ]);
  });

  it('accepts a catalog title that differs only by spelling or a gender suffix', () => {
    expect(catalogLabelFit('Physik', 'Physics')).not.toBeNull();
    expect(catalogLabelFit('Programmmanager*in', 'Program Manager')).not.toBeNull();
    expect(catalogLabelFit('NGO-Programmmanager*in', 'Program Manager')).toBeNull();
    expect(catalogLabelFit('IT project manager', 'Project Manager')).toBeNull();
    expect(catalogLabelFit('product manager', 'Project Manager')).toBeNull();
    expect(catalogLabelFit('Finanz-, Zoll- und Steuerverwaltung', 'Finance')).toBeNull();
  });

  it('reads job and education lines from a German CV', () => {
    const text = [
      'Ausbildung',
      '2014 - 2017 Bachelor Wirtschaftsinformatik',
      'Berufserfahrung',
      'Seit 2020 Senior Produktmanager bei Nordlicht GmbH',
      '2017 - 2020 Werkstudent Beratung',
      'Kenntnisse',
      'SQL',
    ].join('\n');
    expect(cvSectionLines(text, 'education')).toEqual(['2014 - 2017 Bachelor Wirtschaftsinformatik']);
    expect(cvSectionLines(text, 'experience')).toEqual([
      'Seit 2020 Senior Produktmanager bei Nordlicht GmbH',
      '2017 - 2020 Werkstudent Beratung',
    ]);
  });

  it('searches higher education in study programs before apprenticeships', () => {
    expect(educationEntityTypesForDegree('bachelors')).toEqual(['studyProgram', 'apprenticeship']);
    expect(educationEntityTypesForDegree('ausbildung')[0]).toBe('apprenticeship');
    expect(educationEntityTypesForDegree('abitur')[0]).toBe('schoolform');
  });

  it('finds a close catalog title in the in-memory buckets and keeps the degree', () => {
    const buckets = new Map([
      ['6:phys', [{
        entityId: 'stud.physik.bachelor',
        compact: 'physik',
        labelLength: 6,
        degreeLevel: 'bachelor',
      }]],
      ['7:phys', [{
        entityId: 'stud.physik.master',
        compact: 'physiks',
        labelLength: 7,
        degreeLevel: 'master',
      }]],
    ]);
    const bachelor = bestCatalogBucketHit(buckets, 'physics', (entry) => entry.degreeLevel === 'bachelor');
    expect(bachelor.entry.entityId).toBe('stud.physik.bachelor');
    expect(bestCatalogBucketHit(buckets, 'finance')).toBeNull();
  });

  it('leaves the path empty when seniority is the only signal', async () => {
    const nodes = await buildExtractedProfileNodes({
      seniority: { highestDegree: 'masters', mostSeniorWorkExperience: 'mid_level' },
      education: [],
      workExperience: [],
      skillDomains: [],
    });
    expect(nodes).toEqual([]);
  });

  it('leaves a path alone once a catalog step or an unlocked node is present', () => {
    expect(isUntouchedNarrativeSeed({
      nodes: [
        { locked: true, pieceKey: 'edu.bachelors' },
        { locked: true, pieceKey: 'profile.custom' },
      ],
    })).toBe(false);
    expect(isUntouchedNarrativeSeed({
      nodes: [
        { locked: true, pieceKey: 'edu.bachelors' },
        { locked: false, pieceKey: 'exp.mid' },
      ],
    })).toBe(false);
  });
});
