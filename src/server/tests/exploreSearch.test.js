const request = require('supertest');
const app = require('../app');
const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');

describe('explore search', () => {
  beforeEach(async () => {
    await SchoolForm.create([
      {
        key: 'school.realschule',
        title: { en: 'Realschule', de: 'Realschule' },
        category: 'allgemeinbildend',
        synonyms: ['mittlere Reife'],
      },
      {
        key: 'school.abendrealschule',
        title: { en: 'Abendrealschule', de: 'Abendrealschule' },
        category: 'zweiter_bildungsweg',
      },
      {
        key: 'school.evening',
        title: { en: 'Evening school', de: 'Abendschule' },
        category: 'zweiter_bildungsweg',
        synonyms: ['Werkrealschule'],
      },
      {
        key: 'school.gymnasium',
        title: { en: 'Gymnasium', de: 'Gymnasium' },
        category: 'allgemeinbildend',
      },
      {
        key: 'school.closed',
        title: { en: 'Closed Realschule', de: 'Geschlossene Realschule' },
        status: 'deprecated',
      },
    ]);
    await Apprenticeship.create([
      {
        key: 'appr.nurse',
        title: { en: 'Nurse', de: 'Pflegefachkraft' },
        shortDescription: { en: 'Nursing training', de: 'Ausbildung in der Pflege' },
        domain: 'Healthcare',
        synonyms: ['Krankenpflege'],
      },
      {
        key: 'appr.abend',
        title: { en: 'Abendrealschüler', de: 'Abendrealschüler' },
        shortDescription: { en: 'Evening-school pathway', de: 'Weg über die Abendrealschule' },
        domain: 'Healthcare',
      },
      {
        key: 'appr.software',
        title: { en: 'Software developer', de: 'Fachinformatiker' },
        shortDescription: { en: 'Software training', de: 'Ausbildung in der Softwareentwicklung' },
        domain: 'Software',
      },
    ]);
    await StudyProgram.create([
      {
        subjectKey: 'stud.nursing',
        key: 'stud.nursing.bachelor',
        degreeLevel: 'bachelor',
        title: { en: 'Nursing', de: 'Pflege' },
        domain: 'Healthcare',
      },
      {
        subjectKey: 'stud.software',
        key: 'stud.software.bachelor',
        degreeLevel: 'bachelor',
        title: { en: 'Software engineering', de: 'Softwaretechnik' },
        domain: 'Software',
        synonyms: ['Informatik'],
      },
      {
        subjectKey: 'stud.software',
        key: 'stud.software.master',
        degreeLevel: 'master',
        title: { en: 'Software engineering', de: 'Softwaretechnik' },
        domain: 'Software',
        routes: [{ type: 'prior_degree', label: { en: 'Bachelor', de: 'Bachelor' } }],
      },
    ]);
    await CareerPath.create([
      {
        escoId: 'esco-nurse',
        title: { en: 'Nurse', de: 'Pflegefachkraft' },
        domain: 'Healthcare',
        altTitles: ['Registered nurse'],
        altTitlesDe: ['Gesundheits- und Krankenpfleger'],
      },
      {
        escoId: 'esco-developer',
        title: { en: 'Software developer', de: 'Softwareentwickler' },
        domain: 'Software',
        altTitles: ['Application developer'],
      },
      {
        escoId: 'esco-hidden-nurse',
        title: { en: 'Hidden nurse', de: 'Versteckte Pflege' },
        domain: 'Healthcare',
        simulationExcluded: true,
      },
    ]);
  });

  test('returns nothing until there is a query or a domain', async () => {
    const res = await request(app).get('/api/explore/search').query({ q: 'r', lang: 'en' });
    expect(res.status).toBe(200);
    expect(res.body.results).toEqual([]);
  });

  test('rejects an unknown type and an unknown domain', async () => {
    const type = await request(app).get('/api/explore/search').query({ q: 'real', type: 'course' });
    expect(type.status).toBe(400);

    const domain = await request(app).get('/api/explore/search').query({ q: 'real', domain: 'Not a domain' });
    expect(domain.status).toBe(400);
  });

  test('matches school-form titles and synonyms by substring', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ q: 'real', type: 'schoolform', lang: 'en' });

    expect(res.status).toBe(200);
    expect(res.body.results.map((item) => item.entityId)).toEqual([
      'school.realschule',
      'school.abendrealschule',
      'school.evening',
    ]);
    expect(res.body.results[0]).toEqual(expect.objectContaining({
      entityType: 'schoolform',
      title: 'Realschule',
      schoolCategory: 'allgemeinbildend',
      degreeLevel: null,
      matchedBy: 'title',
    }));
    expect(res.body.results[2]).toEqual(expect.objectContaining({
      entityId: 'school.evening',
      matchedBy: 'synonym',
      matchedValue: 'Werkrealschule',
      synonymsPreview: ['Werkrealschule'],
    }));
  });

  test('keeps the catalog search on a word boundary', async () => {
    const res = await request(app)
      .get('/api/catalog/search')
      .query({ entityType: 'schoolform', q: 'real', lang: 'en', limit: 10 });

    expect(res.status).toBe(200);
    expect(res.body.results.map((item) => item.entityId)).toEqual(['school.realschule']);
  });

  test('matches apprenticeship titles inside a word and by synonym', async () => {
    const insideWord = await request(app)
      .get('/api/explore/search')
      .query({ q: 'real', type: 'apprenticeship', lang: 'en' });

    expect(insideWord.status).toBe(200);
    expect(insideWord.body.results).toEqual([
      expect.objectContaining({
        entityType: 'apprenticeship',
        entityId: 'appr.abend',
        matchedBy: 'title',
        matchedValue: 'Abendrealschüler',
      }),
    ]);

    const synonym = await request(app)
      .get('/api/explore/search')
      .query({ q: 'kranken', type: 'apprenticeship', lang: 'de' });

    expect(synonym.status).toBe(200);
    expect(synonym.body.results).toEqual([
      expect.objectContaining({
        entityType: 'apprenticeship',
        entityId: 'appr.nurse',
        title: 'Pflegefachkraft',
        matchedBy: 'synonym',
        matchedValue: 'Krankenpflege',
        synonymsPreview: ['Krankenpflege'],
      }),
    ]);
  });

  test('matches study-program titles inside a word and by synonym', async () => {
    const insideWord = await request(app)
      .get('/api/explore/search')
      .query({ q: 'ware', type: 'studyProgram', lang: 'en' });

    expect(insideWord.status).toBe(200);
    expect(insideWord.body.results.map((item) => item.entityId)).toEqual([
      'stud.software.bachelor',
      'stud.software.master',
    ]);
    expect(insideWord.body.results.every((item) => item.matchedBy === 'title')).toBe(true);

    const synonym = await request(app)
      .get('/api/explore/search')
      .query({ q: 'format', type: 'studyProgram', lang: 'de' });

    expect(synonym.status).toBe(200);
    expect(synonym.body.results).toEqual([
      expect.objectContaining({
        entityType: 'studyProgram',
        entityId: 'stud.software.bachelor',
        title: 'Softwaretechnik',
        matchedBy: 'synonym',
        matchedValue: 'Informatik',
        synonymsPreview: ['Informatik'],
      }),
    ]);
  });

  test('lists a domain without dropping school forms', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ domain: 'Healthcare', lang: 'en' });

    expect(res.status).toBe(200);
    const ids = res.body.results.map((item) => item.entityId);
    expect(ids).toEqual(expect.arrayContaining([
      'esco-nurse',
      'appr.nurse',
      'appr.abend',
      'stud.nursing.bachelor',
      'school.realschule',
      'school.abendrealschule',
      'school.evening',
      'school.gymnasium',
    ]));
    expect(ids).not.toContain('esco-developer');
    expect(ids).not.toContain('esco-hidden-nurse');
    expect(ids).not.toContain('appr.software');
    expect(ids).not.toContain('stud.software.bachelor');
    expect(ids).not.toContain('school.closed');
  });

  test('keeps matching school forms when a domain filters the other catalogs', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ q: 'ch', domain: 'Software', lang: 'en' });

    expect(res.status).toBe(200);
    expect(res.body.results.map((item) => item.entityId).sort()).toEqual([
      'appr.software',
      'school.abendrealschule',
      'school.evening',
      'school.realschule',
      'stud.software.bachelor',
      'stud.software.master',
    ]);
  });

  test('returns every school form for a domain-only school-form search', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ type: 'schoolform', domain: 'Software', lang: 'de' });

    expect(res.status).toBe(200);
    expect(res.body.results.map((item) => item.entityId).sort()).toEqual([
      'school.abendrealschule',
      'school.evening',
      'school.gymnasium',
      'school.realschule',
    ]);
    expect(res.body.results.every((item) => item.entityType === 'schoolform')).toBe(true);
  });

  test('filters apprenticeships and study programs by domain', async () => {
    const apprenticeships = await request(app)
      .get('/api/explore/search')
      .query({ type: 'apprenticeship', domain: 'Healthcare', lang: 'de' });
    expect(apprenticeships.status).toBe(200);
    expect(apprenticeships.body.results.map((item) => item.entityId).sort()).toEqual([
      'appr.abend',
      'appr.nurse',
    ]);
    expect(apprenticeships.body.results.find((item) => item.entityId === 'appr.nurse').title).toBe('Pflegefachkraft');

    const programs = await request(app)
      .get('/api/explore/search')
      .query({ type: 'studyProgram', domain: 'Software', lang: 'en' });
    expect(programs.status).toBe(200);
    expect(programs.body.results).toEqual([
      expect.objectContaining({
        entityType: 'studyProgram',
        entityId: 'stud.software.bachelor',
        degreeLevel: 'bachelor',
        domain: 'Software',
      }),
      expect.objectContaining({
        entityType: 'studyProgram',
        entityId: 'stud.software.master',
        degreeLevel: 'master',
        domain: 'Software',
      }),
    ]);
  });

  test('searches roles with alternative titles and leaves other catalogs out', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ q: 'Registered', type: 'role', lang: 'en' });

    expect(res.status).toBe(200);
    expect(res.body.results).toEqual([
      expect.objectContaining({
        entityType: 'role',
        entityId: 'esco-nurse',
        title: 'Nurse',
        domain: 'Healthcare',
        matchedBy: 'altTitles',
        matchedValue: 'Registered nurse',
        synonymsPreview: ['Registered nurse'],
        degreeLevel: null,
        schoolCategory: null,
      }),
    ]);
  });

  test('merges a text query and still applies the result limit', async () => {
    const res = await request(app)
      .get('/api/explore/search')
      .query({ q: 'soft', lang: 'en', limit: 2 });

    expect(res.status).toBe(200);
    expect(res.body.results).toHaveLength(2);
    expect(res.body.results.every((item) => item.entityType !== 'schoolform')).toBe(true);
    expect(res.body.results.map((item) => item.entityId)).toEqual([
      'appr.software',
      'esco-developer',
    ]);
  });
});
