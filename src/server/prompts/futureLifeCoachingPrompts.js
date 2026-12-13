const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const WISH_COUNT = 4;
const MAX_MEANING_WORDS = 18;

/**
 * An ordinary day ten years from now, and where work sits inside that life.
 * This is a lifestyle picture, not a career plan or a job target.
 */
const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Ein gewöhnlicher Tag',
      instruction: `Frage nach einem ganz normalen Wochentag in zehn Jahren.
Wo wacht die Person auf, wie fühlt sich der Morgen an, wer ist in der Nähe, und wann fühlt sich der Tag gut an?
Nicht nach Jobtiteln, Gehalt, Beförderung oder einer Karriereleiter fragen.`,
      example: 'Wenn du an einen ganz normalen Dienstag in zehn Jahren denkst — wie fängt der Tag an, und wer ist um dich?',
    },
    2: {
      title: 'Was in diesem Leben stimmen muss',
      instruction: `Frage, was in diesem Tag stimmen muss, damit er sich nach der Person anfühlt: Ort, Menschen, Tempo, Zeit, die wirklich ihr gehört, Sorge für andere, wie weit die Arbeit vom Leben entfernt ist.
Frage, worauf sie auch für eine beeindruckendere Stelle nicht verzichten würde.
Nicht noch einmal den Ablauf des Morgens abfragen.`,
      example: 'Was müsste in diesem Leben stimmen, damit es sich nach dir anfühlt — und worauf würdest du nicht verzichten?',
    },
    3: {
      title: 'Wo die Arbeit in diesem Tag sitzt',
      instruction: `Frage, wo die Arbeit in dem Tag sitzt, den die Person beschrieben hat: wie viel vom Tag sie einnimmt, was die Arbeit erlauben muss, und welche Arbeit dieses Leben kaputt machen würde.
Nicht nach einem Beruf, einer Branche oder einer Beförderung fragen.`,
      example: 'Wo sitzt die Arbeit in diesem Tag — und welche Arbeit würde dieses Leben kaputt machen?',
    },
  },
  en: {
    1: {
      title: 'An ordinary day',
      instruction: `Ask about an ordinary weekday ten years from now.
Where do they wake up, what does the morning feel like, who is nearby, and when does the day feel good?
Do not ask about job titles, salary, promotion, or a career ladder.`,
      example: 'If you picture an ordinary Tuesday ten years from now — how does the day start, and who is around you?',
    },
    2: {
      title: 'What has to be true in that life',
      instruction: `Ask what has to be true in that day for it to feel like theirs: place, people, pace, time that is truly theirs, care for others, how far work sits from the rest of life.
Ask what they would refuse to give up even for a more impressive job.
Do not walk through the morning routine again.`,
      example: 'What would have to be true in this life for it to feel like yours — and what would you refuse to give up?',
    },
    3: {
      title: 'Where work sits in that day',
      instruction: `Ask where work sits in the day they described: how much of the day it takes, what the work has to allow, and what kind of work would break that life.
Do not ask for a profession, an industry, or a promotion.`,
      example: 'Where does work sit in that day — and what kind of work would break that life?',
    },
  },
};

function resolveFutureLifeCoachingAudience(seniority = {}) {
  return resolveWorkEnjoyCoachingAudience(seniority);
}

function resolveQuestionFocus(lang, questionNumber) {
  const bucket = QUESTION_FOCUS[String(lang || 'de').toLowerCase().startsWith('en') ? 'en' : 'de'];
  const key = Math.min(Math.max(Number(questionNumber) || 1, 1), COACHING_QUESTION_COUNT);
  return bucket[key] || bucket[1];
}

function extractPriorCoveragePairs(messages = []) {
  const pairs = [];
  let pendingQuestion = null;
  for (const msg of messages) {
    if (!msg || typeof msg.content !== 'string') continue;
    const text = msg.content.trim();
    if (!text) continue;
    if (msg.role === 'assistant') {
      pendingQuestion = text;
    } else if (msg.role === 'user' && pendingQuestion) {
      pairs.push({ question: pendingQuestion, answer: text });
      pendingQuestion = null;
    }
  }
  return pairs;
}

function formatPriorCoverageBlock(messages, lang) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const pairs = extractPriorCoveragePairs(messages);
  if (pairs.length === 0) return '';
  return pairs.map((pair, idx) => {
    const n = idx + 1;
    if (isDe) {
      return `${n}. Frage: „${pair.question}“
   Antwort (bereits abgedeckt — nicht erneut ansprechen): „${pair.answer}“`;
    }
    return `${n}. Question: "${pair.question}"
   Answer (already covered — do not revisit): "${pair.answer}"`;
  }).join('\n');
}

function buildQuestionTurnUserMessage({ lang, questionNumber, messages }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const focus = resolveQuestionFocus(lang, questionNumber);
  const pairs = extractPriorCoveragePairs(messages);
  const lastPair = pairs.length > 0 ? pairs[pairs.length - 1] : null;
  const coverage = formatPriorCoverageBlock(messages, lang);

  if (questionNumber <= 1) {
    return isDe
      ? `Stelle jetzt Frage 1 zum Fokus „${focus.title}“.`
      : `Ask question 1 now for the focus "${focus.title}".`;
  }

  if (isDe) {
    return `Letzte Antwort des Nutzers (kurz positiv oder anerkennend — nicht ins Detail gehen):
„${lastPair?.answer || ''}“

Bereits abgedeckte Themenbereiche — nicht erneut als Fragestellung:
${coverage}

Formuliere jetzt Frage ${questionNumber} von ${COACHING_QUESTION_COUNT}:
1) ein kurzer, anerkennender Satz zur letzten Antwort (max. ein Satz, keine Rückfrage)
2) danach genau eine Frage zum Fokus „${focus.title}“
Das neue Thema muss sich deutlich vom vorherigen Bereich unterscheiden.`;
  }

  return `The user's latest answer (acknowledge it briefly — do not go into detail):
"${lastPair?.answer || ''}"

Topic areas already covered — do not ask about them again:
${coverage}

Write question ${questionNumber} of ${COACHING_QUESTION_COUNT} as:
1) one short, acknowledging sentence about their latest answer (max. one sentence, not a question)
2) then exactly one question for the focus "${focus.title}"
The new topic must differ clearly from the previous area.`;
}

function buildQuestionTaskRules({ lang, questionNumber, focus }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const example = focus.example;

  if (questionNumber <= 1) {
    if (isDe) {
      return `Deine Aufgabe jetzt:
- Stelle genau EINE kurze, konkrete Frage zu diesem Fokus.
- Antworte ausschließlich auf Deutsch.
- Halte die Frage einfach und verständlich.
- Keine Aufzählungen, keine Berufsliste, kein Karriereplan, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no menu of jobs, no career plan, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Berufsliste, kein Karriereplan — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas über das Leben, das du dir wünschst. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no menu of jobs, no career plan — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about the life you want. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('futureLife', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person, sich einen gewöhnlichen Tag in zehn Jahren vorzustellen: wie sie leben will, und wo die Arbeit in diesem Leben sitzt.
Das ist ein Bild vom Alltag, kein Karriereziel und kein Wunschberuf.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person picture an ordinary day ten years from now: how they want to live, and where work sits inside that life.
This is a picture of everyday life, not a career goal and not a dream job.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Focus for this question (${questionNumber} of ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
}

function buildSummarySystemPrompt({ audience, lang, seniority, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('futureLife', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten genau ${WISH_COUNT} Wünsche für einen gewöhnlichen Tag in zehn Jahren ab.

Regeln:
- Leite die Wünsche ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte, Jobtitel, Gehälter oder Karriereziele.
- Mindestens ein Wunsch beschreibt, wo die Arbeit in diesem Tag sitzt. Die anderen beschreiben das Leben um die Arbeit herum.
- Formuliere ausschließlich auf Deutsch.
- Jeder Wunsch ist genau ein vollständiger Satz, der für sich allein steht. Höchstens ${MAX_MEANING_WORDS} Wörter.
- Kein Kurztitel davor. Kein Bindestrich und kein Gedankenstrich zwischen zwei Teilen.
- Alltagsnah, kein Berufsname und kein Unternehmen.
- Keine Branchen, keine Beförderungen, keine Zahlen zu Gehalt oder Status.
- Jeder Wunsch muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"wishes":["Der Tag beginnt mit den Menschen, die dazugehören."]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive exactly ${WISH_COUNT} wishes for an ordinary day ten years from now.

Rules:
- Derive the wishes only from the chat answers. Do not copy CV content, job titles, salaries, or career goals.
- At least one wish describes where work sits in that day. The others describe the life around the work.
- Write in English only.
- Each wish is exactly one complete sentence that stands on its own. At most ${MAX_MEANING_WORDS} words.
- No short title in front of it. No hyphen or dash between two parts.
- Everyday wording, not a job title and not a company.
- No industries, no promotions, no salary or status figures.
- Each wish must be distinct from the others.

Reply only as a JSON object:
{"wishes":["The day starts with the people who belong in it."]}`;
}

function buildSummaryUserPrompt(messages, lang) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const lines = [];
  let q = 0;
  for (const msg of messages) {
    if (!msg || typeof msg.content !== 'string') continue;
    const text = msg.content.trim();
    if (!text) continue;
    if (msg.role === 'assistant') {
      q += 1;
      lines.push(isDe ? `Frage ${q}: ${text}` : `Question ${q}: ${text}`);
    } else if (msg.role === 'user') {
      lines.push(isDe ? `Antwort ${q}: ${text}` : `Answer ${q}: ${text}`);
    }
  }
  return lines.join('\n');
}

module.exports = {
  COACHING_QUESTION_COUNT,
  WISH_COUNT,
  MAX_MEANING_WORDS,
  QUESTION_FOCUS,
  resolveFutureLifeCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
