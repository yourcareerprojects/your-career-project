const { degreeKey, germanTitle } = require('./studyProgramSubjects');

const SAME_SUBJECT_MASTER_REASON = 'The bachelor in this subject is the usual route into the master.';

function otherSubjectMasterReason(priorTitle) {
  return `A bachelor in ${priorTitle} is a recognized route into this master.`;
}

function bachelorKeyByGermanTitle(documents) {
  const byTitle = new Map();
  for (const doc of documents) {
    if (doc.degreeLevel !== 'bachelor') continue;
    const title = germanTitle(doc);
    if (!title) continue;
    if (byTitle.has(title)) {
      throw new Error(`More than one bachelor is titled "${title}"`);
    }
    byTitle.set(title, doc.key);
  }
  return byTitle;
}

/**
 * Directed leads_to links from a named bachelor into a master.
 * "Bachelor in einem … Fach" stays on the master as text, because it is not one program.
 * A master-only subject keeps that route as text when its own bachelor document does not exist.
 */
function linksForMaster(master, bachelorKeys) {
  const title = germanTitle(master);
  const routes = Array.isArray(master.routes) ? master.routes : [];
  const links = [];

  for (const route of routes) {
    if (!route || route.type !== 'prior_degree') continue;
    const label = route.label && route.label.de;
    const match = typeof label === 'string' ? /^Bachelor in (.+)$/.exec(label.trim()) : null;
    if (!match) continue;

    const priorTitle = match[1];
    const fromKey = bachelorKeys.get(priorTitle);
    if (!fromKey) {
      if (priorTitle.startsWith('einem ') || priorTitle === title) continue;
      throw new Error(`No bachelor document for "${priorTitle}" required by ${title}`);
    }

    const sameSubject = priorTitle === title;
    links.push({
      fromType: 'studyProgram',
      fromId: fromKey,
      toType: 'studyProgram',
      toId: master.key || degreeKey(master.subjectKey, 'master'),
      relationType: 'leads_to',
      directed: true,
      source: 'manual',
      strength: sameSubject ? 3 : 2,
      reason: sameSubject ? SAME_SUBJECT_MASTER_REASON : otherSubjectMasterReason(priorTitle),
    });
  }

  return links;
}

function linksForMasters(documents) {
  const bachelorKeys = bachelorKeyByGermanTitle(documents);
  const links = [];
  for (const doc of documents) {
    if (doc.degreeLevel !== 'master') continue;
    links.push(...linksForMaster(doc, bachelorKeys));
  }
  return links;
}

function generatedMasterLinkFilter() {
  return {
    fromType: 'studyProgram',
    toType: 'studyProgram',
    relationType: 'leads_to',
    source: 'manual',
    $or: [
      { reason: SAME_SUBJECT_MASTER_REASON },
      { reason: /^A bachelor in .+ is a recognized route into this master\.$/ },
    ],
  };
}

module.exports = {
  SAME_SUBJECT_MASTER_REASON,
  otherSubjectMasterReason,
  bachelorKeyByGermanTitle,
  linksForMaster,
  linksForMasters,
  generatedMasterLinkFilter,
};
