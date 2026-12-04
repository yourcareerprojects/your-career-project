const fs = require('fs');
const path = require('path');
const { ORIENTATIONS } = require('../../constants/studyCredentials');
const {
  classifyApprenticeshipTitle,
  fieldContextForNodes,
  fosDirectEntry,
  normalizeApprenticeshipTitle,
} = require('../../constants/apprenticeshipFields');
const {
  attainableQualifications,
  orientationChoices,
  validateCredential,
} = require('../../constants/studyCredentials');

const FACHSCHULE = [
  'fachabitur',
  'techniker',
  'meister',
  'fachwirt',
  'staatlich_gepruefter_betriebswirt',
  'staatlich_anerkannter_erzieher',
];

function titlesFromCatalog() {
  const file = path.join(__dirname, '../../../scripts/data/apprenticeship-duration-entry.tsv');
  return fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split('\t')[0].trim())
    .filter(Boolean);
}

function contextFor(title) {
  return fieldContextForNodes([{
    entityType: 'apprenticeship',
    snapshot: { title: { de: `Ausbildung als ${title}`, en: '' } },
  }]);
}

describe('apprenticeship fields', () => {
  test('maps every current apprenticeship to a known field', () => {
    const missing = [];
    const seen = new Map();
    for (const title of titlesFromCatalog()) {
      const record = classifyApprenticeshipTitle(title);
      if (!record) {
        missing.push(title);
        continue;
      }
      const key = normalizeApprenticeshipTitle(title);
      if (seen.has(key)) missing.push(`${title} collides with ${seen.get(key)}`);
      seen.set(key, title);
      for (const id of [...record.orientations, ...record.adjacent, ...record.school]) {
        expect(ORIENTATIONS[id]).toBeTruthy();
      }
      expect(record.certificates.length).toBeGreaterThan(0);
      expect(record.school.length).toBeGreaterThan(0);
    }
    expect(missing).toEqual([]);
  });

  test('a medical apprenticeship does not open Techniker or Meister in Metall', () => {
    const context = contextFor('Medizinische*r Fachangestellte*r');
    const scoped = { ...context, formId: 'school.fachschule' };
    expect(context.schoolFields).toEqual(['gesundheit_soziales']);
    expect(attainableQualifications(FACHSCHULE, ['realschulabschluss'], '', scoped)).toEqual([
      'fachwirt',
      'staatlich_anerkannter_erzieher',
    ]);
    expect(orientationChoices('school.fachschule', 'fachwirt', scoped)).toEqual(['gesundheit_soziales']);
    expect(orientationChoices('school.berufsoberschule', 'fachgebundene_hochschulreife', scoped))
      .toEqual(['gesundheit_soziales']);
    expect(orientationChoices('school.fachoberschule', 'fachabitur', scoped)).toContain('technik');
    expect(validateCredential(
      'school.fachschule',
      { qualification: 'techniker', orientation: 'metall' },
      FACHSCHULE,
      scoped
    ).error).toMatch(/certificate/i);
  });

  test('a metal apprenticeship opens the metal Fachschule and Technik at the Berufsoberschule', () => {
    const context = contextFor('Metallbauer*in');
    const scoped = { ...context, formId: 'school.fachschule' };
    expect(attainableQualifications(FACHSCHULE, ['realschulabschluss'], '', scoped)).toEqual([
      'techniker',
      'meister',
      'staatlich_anerkannter_erzieher',
    ]);
    expect(orientationChoices('school.fachschule', 'techniker', scoped).sort()).toEqual([
      'fertigung',
      'maschinenbau',
      'metall',
    ]);
    expect(orientationChoices('school.berufsoberschule', 'fachgebundene_hochschulreife', scoped))
      .toEqual(['technik']);
    const held = {
      ...scoped,
      heldVocational: [{ qualification: 'techniker', orientation: 'metall' }],
    };
    expect(orientationChoices('school.fachschule', 'techniker', held).sort()).toEqual([
      'fertigung',
      'maschinenbau',
    ]);
  });

  test('a matching apprenticeship makes the Fachoberschule the short form', () => {
    const context = contextFor('Industriekaufmann/frau');
    expect(fosDirectEntry('wirtschaft', context)).toBe(true);
    expect(fosDirectEntry('technik', context)).toBe(false);
    expect(validateCredential(
      'school.fachoberschule',
      { qualification: 'fachabitur', orientation: 'wirtschaft' },
      ['fachabitur'],
      context
    ).credential).toEqual({
      qualification: 'fachabitur',
      orientation: 'wirtschaft',
      directEntry: true,
    });
    expect(validateCredential(
      'school.fachschule',
      { qualification: 'techniker', orientation: 'maschinenbau', includesFachabitur: true },
      FACHSCHULE,
      { ...contextFor('Industriemechaniker*in'), formId: 'school.fachschule' }
    ).credential).toEqual({
      qualification: 'techniker',
      orientation: 'maschinenbau',
      includesFachabitur: true,
    });
  });

  test('catalog spellings and specializations use the same field', () => {
    expect(classifyApprenticeshipTitle('Weintechnolog*in').orientations).toEqual(['wein']);
    expect(classifyApprenticeshipTitle('Verwaltungsfachangestellte*r').orientations)
      .toEqual(['wirtschaft_verwaltung']);
    expect(classifyApprenticeshipTitle('Industriekeramiker*in Verfahrenstechnik').orientations)
      .toEqual(['glas']);
    expect(classifyApprenticeshipTitle('Büchsenmacher*in').orientations).toEqual(['metall']);
  });

  test('an unmapped apprenticeship leaves every field available', () => {
    const context = fieldContextForNodes([{
      entityType: 'apprenticeship',
      snapshot: { title: { de: 'Ausbildung als Unbekannter Beruf', en: '' } },
    }]);
    expect(context.hasApprenticeship).toBe(true);
    expect(context.known).toBe(false);
    expect(orientationChoices('school.fachschule', 'techniker', context)).toContain('metall');
    expect(orientationChoices('school.berufsoberschule', 'fachgebundene_hochschulreife', context))
      .toContain('technik');
  });
});
