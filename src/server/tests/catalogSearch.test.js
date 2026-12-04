const request = require('supertest');
const app = require('../app');
const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const {
  puzzleCategoryForProfileCatalog,
} = require('../services/careerPuzzle/catalogItemService');

describe('profile catalog categories', () => {
  test('maps each catalog kind onto a puzzle category', () => {
    expect(puzzleCategoryForProfileCatalog('role', {})).toBe('occupation');
    expect(puzzleCategoryForProfileCatalog('apprenticeship', {})).toBe('apprenticeship');
    expect(puzzleCategoryForProfileCatalog('studyProgram', {})).toBe('university');
    expect(puzzleCategoryForProfileCatalog('schoolform', { category: 'allgemeinbildend' })).toBe('school');
    expect(puzzleCategoryForProfileCatalog('schoolform', { category: 'beruflich' })).toBe('further_education');
  });
});

describe('catalog search and lookup', () => {
  beforeEach(async () => {
    await SchoolForm.create([
      {
        key: 'school.gymnasium',
        title: { en: 'Gymnasium', de: 'Gymnasium' },
        synonyms: ['grammar school'],
        category: 'allgemeinbildend',
        durationMonths: 108,
        usualCourse: { en: 'Nine years', de: 'Neun Jahre' },
        specialities: {
          en: ['Shorter at some schools.'],
          de: ['Kürzer an manchen Schulen.'],
        },
        entryLevel: ['none'],
        qualifications: ['abitur'],
        shortDescription: {
          en: ['Prepares for university.', 'Covers academic subjects.', 'Ends with the Abitur.'],
          de: ['Bereitet auf ein Studium vor.', 'Umfasst akademische Fächer.', 'Endet mit dem Abitur.'],
        },
      },
      {
        key: 'school.meister',
        title: { en: 'Master craft school', de: 'Meisterschule' },
        category: 'beruflich',
        shortDescription: {
          en: ['Trains master craftspeople.', 'Covers the trade.', 'Ends with the examination.'],
          de: ['Bildet Meisterinnen und Meister aus.', 'Umfasst das Handwerk.', 'Endet mit der Prüfung.'],
        },
      },
      {
        key: 'school.old',
        title: { en: 'Closed school', de: 'Geschlossene Schule' },
        category: 'allgemeinbildend',
        status: 'deprecated',
      },
    ]);
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Ausbildung in der Bäckerei' },
      durationMonths: 36,
      entryLevel: ['realschule'],
      domain: 'Healthcare',
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      standardSemesters: 6,
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
      checks: ['numerus_clausus'],
      domain: 'Healthcare',
      shortDescription: {
        en: ['Studies software.', 'Writes programs.', 'Builds systems.'],
        de: ['Behandelt Software.', 'Schreibt Programme.', 'Baut Systeme.'],
      },
    });
    await CareerPath.create({
      escoId: 'esco-baker',
      title: { en: 'Baker', de: 'Bäcker' },
      description: { en: 'Bakes bread.', de: 'Backt Brot.' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
  });

  test('finds a school form by synonym and hides deprecated forms', async () => {
    const res = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'schoolform', q: 'grammar', lang: 'en', limit: 10 });

    expect(res.status).toBe(200);
    expect(res.body.results).toEqual([
      expect.objectContaining({
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
        title: 'Gymnasium',
        puzzleCategory: 'school',
        matchedBy: 'synonym',
        matchedValue: 'grammar school',
      }),
    ]);
  });

  test('returns the puzzle category for a vocational school form', async () => {
    const res = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'schoolform', q: 'Meisterschule', lang: 'de' });

    expect(res.status).toBe(200);
    expect(res.body.results[0]).toEqual(expect.objectContaining({
      entityId: 'school.meister',
      title: 'Meisterschule',
      puzzleCategory: 'further_education',
    }));
  });

  test('searches apprenticeships and study programs by title', async () => {
    const apprenticeship = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'apprenticeship', q: 'Bäcker', lang: 'de' });
    expect(apprenticeship.status).toBe(200);
    expect(apprenticeship.body.results[0]).toEqual(expect.objectContaining({
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
      title: 'Bäcker',
      puzzleCategory: 'apprenticeship',
    }));

    const program = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'studyProgram', q: 'Informatik', lang: 'de' });
    expect(program.status).toBe(200);
    expect(program.body.results[0]).toEqual(expect.objectContaining({
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      title: 'Informatik',
      degreeLevel: 'bachelor',
      puzzleCategory: 'university',
    }));
  });

  test('looks up a catalog item with the text stored on a profile step', async () => {
    const res = await request(app)
      .get('/api/catalog/lookup')
      .query({ entityType: 'studyProgram', entityId: 'stud.informatik.bachelor', lang: 'en' });

    expect(res.status).toBe(200);
    expect(res.body.item).toEqual(expect.objectContaining({
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      puzzleCategory: 'university',
      degreeLevel: 'bachelor',
      displayTitle: 'Computer science',
      displayDescription: 'Studies software. Writes programs. Builds systems.',
      title: { en: 'Computer science', de: 'Informatik' },
    }));
  });

  test('looks up a role and rejects an unknown item', async () => {
    const found = await request(app)
      .get('/api/catalog/lookup')
      .query({ entityType: 'role', entityId: 'esco-baker', lang: 'en' });
    expect(found.status).toBe(200);
    expect(found.body.item.puzzleCategory).toBe('occupation');
    expect(found.body.item.displayTitle).toBe('Baker');
    expect(found.body.item.displayDescription).toBe('Bakes bread.');

    const missing = await request(app)
      .get('/api/catalog/lookup')
      .query({ entityType: 'apprenticeship', entityId: 'appr.missing' });
    expect(missing.status).toBe(404);
  });

  test('returns the database fields for a catalog item', async () => {
    const school = await request(app)
      .get('/api/catalog/detail')
      .query({ entityType: 'schoolform', entityId: 'school.gymnasium', lang: 'en' });
    expect(school.status).toBe(200);
    expect(school.body.item).toEqual({
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
      puzzleCategory: 'school',
      title: 'Gymnasium',
      highlights: [
        'Prepares for university.',
        'Covers academic subjects.',
        'Ends with the Abitur.',
      ],
      schoolCategory: 'allgemeinbildend',
      durationMonths: 108,
      usualCourse: 'Nine years',
      specialities: ['Shorter at some schools.'],
      entryLevels: ['none'],
      entryRequirement: null,
      qualifications: ['abitur'],
    });

    const program = await request(app)
      .get('/api/catalog/detail')
      .query({ entityType: 'studyProgram', entityId: 'stud.informatik.bachelor', lang: 'de' });
    expect(program.status).toBe(200);
    expect(program.body.item).toEqual(expect.objectContaining({
      entityType: 'studyProgram',
      title: 'Informatik',
      degreeLevel: 'bachelor',
      standardSemesters: 6,
      routes: ['Abitur'],
      checks: ['numerus_clausus'],
      domain: 'Healthcare',
      highlights: ['Behandelt Software.', 'Schreibt Programme.', 'Baut Systeme.'],
    }));

    const apprenticeship = await request(app)
      .get('/api/catalog/detail')
      .query({ entityType: 'apprenticeship', entityId: 'appr.baker', lang: 'en' });
    expect(apprenticeship.status).toBe(200);
    expect(apprenticeship.body.item).toEqual(expect.objectContaining({
      description: 'Bakery training',
      durationMonths: 36,
      entryLevels: ['realschule'],
      domain: 'Healthcare',
    }));

    const missing = await request(app)
      .get('/api/catalog/detail')
      .query({ entityType: 'schoolform', entityId: 'school.old' });
    expect(missing.status).toBe(404);
  });

  test('does not match a school name inside a longer word', async () => {
    await SchoolForm.create([
      {
        key: 'school.realschule',
        title: { en: 'Intermediate secondary school', de: 'Realschule' },
        synonyms: ['Realschule plus (Rheinland-Pfalz)', 'Erweiterte Realschule (Saarland)'],
        category: 'allgemeinbildend',
      },
      {
        key: 'school.abendrealschule',
        title: { en: 'Evening intermediate secondary school', de: 'Abendrealschule' },
        category: 'zweiter_bildungsweg',
      },
      {
        key: 'school.hauptschule',
        title: { en: 'Lower secondary school', de: 'Hauptschule' },
        synonyms: ['Werkrealschule (Baden-Württemberg)'],
        category: 'allgemeinbildend',
      },
    ]);

    const res = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'schoolform', q: 'Realschule', lang: 'de' });

    expect(res.status).toBe(200);
    expect(res.body.results.map((item) => item.entityId)).toEqual(['school.realschule']);
  });

  test('rejects a role search on this route', async () => {
    const res = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'role', q: 'baker' });
    expect(res.status).toBe(400);
  });
});
