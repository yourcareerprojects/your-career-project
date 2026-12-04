/**
 * Later state examinations for subjects whose Staatsexamen is more than one stage.
 * The existing staatsexamen document stays the first stage.
 * Teaching subjects stay one document: the second exam belongs to the teaching post,
 * and only the posts stored as their own subject are split.
 * Medicine, pharmacy, and dentistry have three named sections.
 * Veterinary training has a preliminary examination and then the veterinary examination.
 */

const { degreeKey } = require('./studyProgramSubjects');

const PAIR_TO_SECOND = 'The first state examination is the usual route into the second state examination.';
const SECTION_TO_SECOND = 'The first section of this state examination is the usual route into the second section.';
const SECTION_TO_THIRD = 'The second section of this state examination is the usual route into the third section.';
const VETERINARY_TO_EXAM = 'The veterinary preliminary examination is the usual route into the veterinary examination.';

const STAGE_REASONS = [
  PAIR_TO_SECOND,
  SECTION_TO_SECOND,
  SECTION_TO_THIRD,
  VETERINARY_TO_EXAM,
];

/** @type {Record<string, { kind: 'pair' | 'sections' | 'veterinary', semesters: number[] }>} */
const STAGES = {
  Rechtswissenschaft: { kind: 'pair', semesters: [9, 4] },
  Lebensmittelchemie: { kind: 'pair', semesters: [9, 2] },
  'Grundschul- / Primärstufenpädagogik': { kind: 'pair', semesters: [7, 3] },
  Sonderpädagogik: { kind: 'pair', semesters: [9, 3] },
  'Berufs- und Wirtschaftspädagogik': { kind: 'pair', semesters: [9, 3] },
  Wirtschaftspädagogik: { kind: 'pair', semesters: [9, 3] },
  'Tiermedizin / Veterinärmedizin': { kind: 'veterinary', semesters: [4, 7] },
  Medizin: { kind: 'sections', semesters: [4, 6, 3] },
  Pharmazie: { kind: 'sections', semesters: [4, 4, 2] },
  Zahnmedizin: { kind: 'sections', semesters: [4, 2, 4] },
};

const LEVELS_BY_COUNT = {
  2: ['staatsexamen', 'staatsexamen-2'],
  3: ['staatsexamen', 'staatsexamen-2', 'staatsexamen-3'],
};

function stageFor(name) {
  return STAGES[name] || null;
}

function stageLevels(name) {
  const stage = stageFor(name);
  if (!stage) return null;
  const levels = LEVELS_BY_COUNT[stage.semesters.length];
  if (!levels) throw new Error(`${name}: a Staatsexamen split must have 2 or 3 stages`);
  return levels;
}

function semestersFor(name, degreeLevel) {
  const stage = stageFor(name);
  const levels = stageLevels(name);
  if (!stage || !levels) return null;
  const index = levels.indexOf(degreeLevel);
  if (index < 0) return null;
  return stage.semesters[index];
}

function priorDegreeRoute(de, en) {
  return {
    type: 'prior_degree',
    label: { de, en },
  };
}

function priorRoutesForStage(name, degreeLevel, enTitle) {
  const stage = stageFor(name);
  const levels = stageLevels(name);
  if (!stage || !levels) return null;
  const index = levels.indexOf(degreeLevel);
  if (index <= 0) return null;
  if (!enTitle) throw new Error(`${name}: missing English title for the previous examination`);

  if (stage.kind === 'pair' && index === 1) {
    return [priorDegreeRoute(
      `Erstes Staatsexamen in ${name}`,
      `First state examination in ${enTitle}`
    )];
  }
  if (stage.kind === 'veterinary' && index === 1) {
    return [priorDegreeRoute(
      `Tierärztliche Vorprüfung in ${name}`,
      `Veterinary preliminary examination in ${enTitle}`
    )];
  }
  if (stage.kind === 'sections' && index === 1) {
    return [priorDegreeRoute(
      `Erster Abschnitt des Staatsexamens in ${name}`,
      `First section of the state examination in ${enTitle}`
    )];
  }
  if (stage.kind === 'sections' && index === 2) {
    return [priorDegreeRoute(
      `Zweiter Abschnitt des Staatsexamens in ${name}`,
      `Second section of the state examination in ${enTitle}`
    )];
  }
  throw new Error(`${name}: no route into ${degreeLevel}`);
}

function reasonFor(kind, index) {
  if (kind === 'pair' && index === 1) return PAIR_TO_SECOND;
  if (kind === 'veterinary' && index === 1) return VETERINARY_TO_EXAM;
  if (kind === 'sections' && index === 1) return SECTION_TO_SECOND;
  if (kind === 'sections' && index === 2) return SECTION_TO_THIRD;
  throw new Error(`No link reason for ${kind} stage ${index}`);
}

function linksForStage(name, subjectKey) {
  const stage = stageFor(name);
  const levels = stageLevels(name);
  if (!stage || !levels) return [];
  const links = [];
  for (let index = 1; index < levels.length; index += 1) {
    links.push({
      fromType: 'studyProgram',
      fromId: degreeKey(subjectKey, levels[index - 1]),
      toType: 'studyProgram',
      toId: degreeKey(subjectKey, levels[index]),
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: 3,
      reason: reasonFor(stage.kind, index),
    });
  }
  return links;
}

function laterStageDocument(source, name, enTitle, degreeLevel) {
  const semesters = semestersFor(name, degreeLevel);
  const routes = priorRoutesForStage(name, degreeLevel, enTitle);
  if (semesters == null || !routes) {
    throw new Error(`${name}: cannot build ${degreeLevel}`);
  }
  return {
    subjectKey: source.subjectKey,
    key: degreeKey(source.subjectKey, degreeLevel),
    degreeLevel,
    title: source.title,
    shortDescription: source.shortDescription || { en: [], de: [] },
    routes,
    checks: [],
    standardSemesters: semesters,
    iscoGroup: source.iscoGroup || null,
    domain: source.domain || null,
    relatedEscoIds: source.relatedEscoIds || [],
    externalId: source.externalId || source.subjectKey,
    source: source.source || null,
    sourceVersion: source.sourceVersion || null,
    status: source.status || 'active',
  };
}

function generatedStageLinkFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'studyProgram',
    relationType: 'leads_to',
    source: 'manual',
    reason: { $in: STAGE_REASONS },
  };
}

module.exports = {
  STAGES,
  STAGE_REASONS,
  PAIR_TO_SECOND,
  SECTION_TO_SECOND,
  SECTION_TO_THIRD,
  VETERINARY_TO_EXAM,
  stageFor,
  stageLevels,
  semestersFor,
  priorRoutesForStage,
  linksForStage,
  laterStageDocument,
  generatedStageLinkFilter,
};
