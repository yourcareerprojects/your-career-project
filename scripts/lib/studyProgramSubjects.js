const { STUDY_PROGRAM_DEGREE_LEVELS } = require('../../src/server/models/StudyProgram');

function germanTitle(doc) {
  return typeof doc.title?.de === 'string' ? doc.title.de.trim() : '';
}

function degreeKey(subjectKey, degreeLevel) {
  return `${subjectKey}.${degreeLevel}`;
}

function orderedDegrees(levels) {
  const present = new Set(levels);
  return STUDY_PROGRAM_DEGREE_LEVELS.filter((level) => present.has(level));
}

/**
 * Documents that share a German title are the degrees of one subject.
 * Two subject keys with the same title are a data error.
 */
function groupByGermanTitle(documents) {
  const byTitle = new Map();
  for (const doc of documents) {
    if (!doc.subjectKey || typeof doc.degreeLevel !== 'string') {
      throw new Error(
        `Study program ${doc.key || '(missing key)'} still stores several degrees on one document. Run scripts/splitStudyProgramsByDegree.js first.`
      );
    }
    const title = germanTitle(doc);
    if (!title) continue;
    const group = byTitle.get(title);
    if (!group) {
      byTitle.set(title, [doc]);
      continue;
    }
    if (group[0].subjectKey !== doc.subjectKey) {
      throw new Error(
        `German title "${title}" is used by ${group[0].subjectKey} and ${doc.subjectKey}`
      );
    }
    group.push(doc);
  }
  return byTitle;
}

function matchStudyProgramSubjects(documents, rows) {
  const byTitle = groupByGermanTitle(documents);
  const missingInDb = [];
  const matched = [];
  for (const row of rows) {
    const docs = byTitle.get(row.name);
    if (!docs) {
      missingInDb.push(row.name);
      continue;
    }
    matched.push({ row, docs });
    byTitle.delete(row.name);
  }
  return {
    missingInDb,
    matched,
    notInFile: [...byTitle.keys()],
  };
}

module.exports = {
  germanTitle,
  degreeKey,
  orderedDegrees,
  groupByGermanTitle,
  matchStudyProgramSubjects,
};
