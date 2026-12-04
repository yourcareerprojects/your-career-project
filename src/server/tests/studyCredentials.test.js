const Link = require('../models/Link');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');
const Apprenticeship = require('../models/Apprenticeship');
const { generateLinkSteps } = require('../services/careerPuzzle/puzzleLinkWalk');
const {
  catalogDocMatchesCredentials,
  categoriesWithApprenticeship,
  attainableQualifications,
  credentialMatchesRoute,
  credentialPromptNeeded,
  describeCredential,
  orientationChoices,
  structureRoute,
  validateCredential,
} = require('../../constants/studyCredentials');

describe('study credentials', () => {
  test('reads a Fachabitur field and a vocational title from the route sentence', () => {
    expect(structureRoute({
      type: 'fachabitur',
      label: { de: 'Fachabitur in Technik', en: 'Fachabitur in engineering and technology' },
    })).toEqual({
      type: 'fachabitur',
      qualifications: ['fachabitur'],
      orientations: ['technik'],
    });

    expect(structureRoute({
      type: 'vocational',
      label: {
        de: 'Meister oder Techniker in der Elektrotechnik',
        en: 'Meister or Techniker in electrical engineering',
      },
    })).toMatchObject({
      qualifications: ['techniker', 'meister'],
      orientations: ['elektrotechnik'],
    });

    expect(structureRoute({
      type: 'vocational',
      label: {
        de: 'Fachwirt im Gesundheits- und Sozialwesen',
        en: 'Fachwirt in health and social services',
      },
    })).toMatchObject({
      qualifications: ['fachwirt'],
      orientations: ['gesundheit_soziales'],
    });
  });

  test('keeps stored qualifications when the sentence is already structured', () => {
    expect(structureRoute({
      type: 'fachabitur',
      label: { de: 'Fachabitur in Technik', en: 'Fachabitur in Technik' },
      qualifications: ['fachabitur'],
      orientations: ['paedagogik'],
    }).orientations).toEqual(['paedagogik']);
  });

  test('matches a certificate only to the routes it opens', () => {
    const abitur = { type: 'abitur', label: { de: 'Abitur', en: 'Abitur' } };
    const technik = {
      type: 'fachabitur',
      label: { de: 'Fachabitur in Technik', en: 'Fachabitur in Technik' },
    };
    const social = {
      type: 'fachabitur',
      label: { de: 'Fachabitur in Gesundheit und Soziales', en: 'Fachabitur in health' },
    };
    const electrical = {
      type: 'vocational',
      label: { de: 'Techniker in der Elektrotechnik', en: 'Techniker in electrical engineering' },
    };
    const commercial = {
      type: 'vocational',
      label: { de: 'Fachwirt in einem kaufmännischen Beruf', en: 'Fachwirt in a commercial occupation' },
    };

    const generalAbitur = describeCredential('school.gymnasium', { qualification: 'abitur' });
    const schoolFachabitur = describeCredential('school.gymnasium', { qualification: 'fachabitur' });
    const fosTechnik = describeCredential('school.fachoberschule', {
      qualification: 'fachabitur',
      orientation: 'technik',
    });
    const techniker = describeCredential('school.fachschule', {
      qualification: 'techniker',
      orientation: 'elektrotechnik',
    });
    const realschule = describeCredential('school.gymnasium', { qualification: 'realschulabschluss' });

    expect(credentialMatchesRoute(generalAbitur, abitur)).toBe(true);
    expect(credentialMatchesRoute(generalAbitur, technik)).toBe(true);
    expect(credentialMatchesRoute(schoolFachabitur, technik)).toBe(true);
    expect(credentialMatchesRoute(schoolFachabitur, social)).toBe(true);
    expect(credentialMatchesRoute(schoolFachabitur, abitur)).toBe(false);
    expect(credentialMatchesRoute(fosTechnik, technik)).toBe(true);
    expect(credentialMatchesRoute(fosTechnik, social)).toBe(false);
    expect(credentialMatchesRoute(fosTechnik, abitur)).toBe(false);
    expect(credentialMatchesRoute(techniker, electrical)).toBe(true);
    expect(credentialMatchesRoute(techniker, commercial)).toBe(false);
    expect(credentialMatchesRoute(techniker, technik)).toBe(false);
    expect(credentialMatchesRoute(realschule, abitur)).toBe(false);
    expect(credentialMatchesRoute(realschule, technik)).toBe(false);
  });

  test('a broad technical certificate covers a narrower trade, and a sibling trade does not', () => {
    const mechanical = {
      type: 'vocational',
      label: { de: 'Techniker im Maschinenbau', en: 'Techniker in mechanical engineering' },
    };
    const broad = describeCredential('school.fachschule', {
      qualification: 'techniker',
      orientation: 'technik',
    });
    const electrical = describeCredential('school.fachschule', {
      qualification: 'techniker',
      orientation: 'elektrotechnik',
    });
    expect(credentialMatchesRoute(broad, mechanical)).toBe(true);
    expect(credentialMatchesRoute(electrical, mechanical)).toBe(false);
  });

  test('requires a Fachrichtung only where the school form offers one', () => {
    expect(validateCredential('school.fachoberschule', {}, ['fachabitur']).error).toMatch(/certificate/i);
    expect(validateCredential('school.fachoberschule', { qualification: 'fachabitur' }, ['fachabitur']).error)
      .toMatch(/Fachrichtung/);
    expect(validateCredential(
      'school.fachoberschule',
      { qualification: 'fachabitur', orientation: 'technik' },
      ['fachabitur']
    ).credential).toEqual({ qualification: 'fachabitur', orientation: 'technik' });
    expect(validateCredential('school.realschule', {}, ['realschulabschluss']).credential).toEqual({
      qualification: 'realschulabschluss',
      orientation: null,
    });
    expect(credentialPromptNeeded('school.realschule', ['realschulabschluss'])).toBe(false);
    expect(credentialPromptNeeded('school.gymnasium', ['realschulabschluss', 'fachabitur', 'abitur'])).toBe(true);
    expect(credentialPromptNeeded('school.fachoberschule', ['fachabitur'])).toBe(true);
    expect(orientationChoices('school.berufliches-gymnasium-bzw-fachgymnasium', 'fachabitur'))
      .toEqual([
        'technik',
        'wirtschaft',
        'wirtschaft_verwaltung',
        'gestaltung',
        'agrar',
        'agrar_bio',
        'ernaehrung',
        'gesundheit_soziales',
      ]);
    expect(credentialPromptNeeded('school.hauptschule', [])).toBe(false);
    expect(attainableQualifications(
      ['hauptschulabschluss', 'realschulabschluss', 'schulischer_berufsabschluss', 'fachabitur'],
      ['hauptschulabschluss']
    )).toEqual(['realschulabschluss', 'schulischer_berufsabschluss', 'fachabitur']);
    expect(attainableQualifications(
      ['realschulabschluss', 'fachabitur', 'abitur'],
      ['realschulabschluss']
    )).toEqual(['fachabitur', 'abitur']);
    expect(attainableQualifications(
      ['fachabitur', 'techniker', 'meister'],
      ['abitur', 'techniker']
    )).toEqual(['meister']);
    expect(attainableQualifications(
      ['none', 'hauptschulabschluss'],
      ['hauptschulabschluss']
    )).toEqual([]);
    expect(attainableQualifications(
      ['hauptschulabschluss'],
      ['realschulabschluss'],
      'hauptschulabschluss'
    )).toEqual(['hauptschulabschluss']);
    expect(validateCredential(
      'school.fachschule',
      { qualification: 'staatlich_anerkannter_erzieher' },
      ['staatlich_anerkannter_erzieher']
    ).credential).toEqual({
      qualification: 'staatlich_anerkannter_erzieher',
      orientation: 'paedagogik',
    });
  });

  test('a named Realschulabschluss does not open a bachelor, and a technical Fachabitur does not open a social one', () => {
    const bachelor = {
      degreeLevel: 'bachelor',
      routes: [
        { type: 'abitur', label: { de: 'Abitur', en: 'Abitur' } },
        { type: 'fachabitur', label: { de: 'Fachabitur in Gesundheit und Soziales', en: 'Health' } },
      ],
    };
    const realschule = [describeCredential('school.gymnasium', { qualification: 'realschulabschluss' })];
    const technik = [describeCredential('school.fachoberschule', {
      qualification: 'fachabitur',
      orientation: 'technik',
    })];
    const abitur = [describeCredential('school.gymnasium', { qualification: 'abitur' })];

    expect(catalogDocMatchesCredentials('studyProgram', bachelor, realschule)).toBe(false);
    expect(catalogDocMatchesCredentials('studyProgram', bachelor, technik)).toBe(false);
    expect(catalogDocMatchesCredentials('studyProgram', bachelor, abitur)).toBe(true);
    expect(catalogDocMatchesCredentials('apprenticeship', { entryLevel: ['abitur'] }, realschule)).toBe(false);
    expect(catalogDocMatchesCredentials('apprenticeship', { entryLevel: ['realschule'] }, realschule)).toBe(true);
    expect(catalogDocMatchesCredentials('schoolform', { entryLevel: ['realschule'] }, realschule)).toBe(true);
    expect(catalogDocMatchesCredentials('schoolform', { entryLevel: ['abitur'] }, realschule)).toBe(false);
  });

  test('a named certificate narrows the next study programs', async () => {
    await SchoolForm.create({
      key: 'school.fachoberschule',
      title: { en: 'Specialized upper secondary school', de: 'Fachoberschule' },
      category: 'beruflich',
      qualifications: ['fachabitur'],
      status: 'active',
    });
    await StudyProgram.create({
      subjectKey: 'stud.maschinenbau',
      key: 'stud.maschinenbau.bachelor',
      title: { en: 'Mechanical engineering', de: 'Maschinenbau' },
      degreeLevel: 'bachelor',
      routes: [
        { type: 'abitur', label: { de: 'Abitur', en: 'Abitur' } },
        { type: 'fachabitur', label: { de: 'Fachabitur in Technik', en: 'Fachabitur in Technik' } },
      ],
      status: 'active',
    });
    await StudyProgram.create({
      subjectKey: 'stud.sozialwesen',
      key: 'stud.sozialwesen.bachelor',
      title: { en: 'Social work', de: 'Soziale Arbeit' },
      degreeLevel: 'bachelor',
      routes: [
        { type: 'abitur', label: { de: 'Abitur', en: 'Abitur' } },
        {
          type: 'fachabitur',
          label: { de: 'Fachabitur in Gesundheit und Soziales', en: 'Fachabitur in health and social care' },
        },
      ],
      status: 'active',
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.fachoberschule',
      toType: 'studyProgram',
      toId: 'stud.maschinenbau.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
      reason: 'A Fachabitur from this school meets the entrance requirement for this study program.',
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.fachoberschule',
      toType: 'studyProgram',
      toId: 'stud.sozialwesen.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
      reason: 'A Fachabitur from this school meets the entrance requirement for this study program.',
    });

    const steps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.fachoberschule' }],
      allowedCategories: ['university'],
      stageCategory: 'school',
      credentials: [describeCredential('school.fachoberschule', {
        qualification: 'fachabitur',
        orientation: 'technik',
      })],
    });
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).toContain('stud.maschinenbau.bachelor');
    expect(ids).not.toContain('stud.sozialwesen.bachelor');
    expect(steps[0].edge.metadata.credentialMatch.de).toBe('Fachabitur in Technik');
  });

  test('a Fachabitur from a Fachoberschule also opens apprenticeships', async () => {
    const credentials = [describeCredential('school.fachoberschule', {
      qualification: 'fachabitur',
      orientation: 'technik',
    })];
    expect(categoriesWithApprenticeship(
      ['further_education', 'occupation', 'university'],
      'further_education',
      credentials
    )).toEqual(['further_education', 'apprenticeship', 'occupation', 'university']);

    await Apprenticeship.create({
      key: 'appr.baecker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
      entryLevel: ['hauptschule'],
      status: 'active',
    });
    await Apprenticeship.create({
      key: 'appr.labor',
      title: { en: 'Laboratory assistant', de: 'Laborant' },
      shortDescription: { en: 'Laboratory training', de: 'Labor' },
      entryLevel: ['abitur'],
      status: 'active',
    });

    const steps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.fachoberschule' }],
      allowedCategories: ['further_education', 'apprenticeship', 'university'],
      stageCategory: 'further_education',
      credentials,
    });
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).toContain('appr.baecker');
    expect(ids).not.toContain('appr.labor');
  });
});
