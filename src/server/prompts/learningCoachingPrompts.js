const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const APPROACH_COUNT = 4;
const MAX_MEANING_WORDS = 18;

/**
 * How someone likes to approach new learning.
 * This is a personal approach, not a fixed learning-style type.
 */
const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Wie du einsteigst',
      instruction: `Frage nach einem konkreten Mal, als die Person etwas Neues lernen musste — beruflich oder privat.
Frage, wie sie reingekommen ist: erst das große Bild, oder gleich ausprobieren? Was war der erste Schritt, der wirklich geholfen hat?
Frage nicht, welcher Lerntyp die Person ist. Keine Methodenliste, keine Kurse, Noten, Fächer oder Jobtitel.`,
      example: 'Wann hast du zuletzt etwas Neues gelernt — und wie bist du reingekommen?',
    },
    2: {
      title: 'Was es festhält',
      instruction: `Frage, was um die Person herum stimmen muss, damit etwas hängen bleibt: allein oder mit jemandem, in kurzen Stücken oder am Stück, über ein Beispiel oder ein Prinzip, mit Rückmeldung oder erst nach dem eigenen Versuch.
Frage auch, was sie aus dem Lernen wirft.
Nicht erneut nach dem Einstieg fragen und keine Liste von Lernmethoden vorlegen.`,
      example: 'Was muss um dich herum stimmen, damit etwas wirklich hängen bleibt — und was bringt dich raus?',
    },
    3: {
      title: 'Woran du merkst, dass es sitzt',
      instruction: `Frage, woran die Person merkt, dass sie etwas kann: anwenden, jemandem erklären, wiederholen, aufschreiben oder an einer echten Aufgabe.
Frage, was bis dahin gefehlt hat.
Nicht einen einzelnen Vorfall aus den vorherigen Antworten noch einmal ausfragen.`,
      example: 'Woran merkst du, dass du etwas wirklich kannst?',
    },
  },
  en: {
    1: {
      title: 'How you start',
      instruction: `Ask about a concrete time they had to learn something new — at work or outside it.
Ask how they got in: the big picture first, or trying it immediately? What was the first step that actually helped?
Do not ask which learning type they are. No menu of methods, no courses, grades, subjects, or job titles.`,
      example: 'When did you last learn something new — and how did you get into it?',
    },
    2: {
      title: 'What makes it stick',
      instruction: `Ask what has to be true around them for something to stick: alone or with someone, in short bursts or one long block, through an example or a principle, with feedback or only after they have tried it themselves.
Also ask what knocks them out of learning.
Do not ask again about how they start, and do not offer a list of learning methods.`,
      example: 'What has to be true around you for something to really stick — and what pulls you out of it?',
    },
    3: {
      title: 'How you know it has landed',
      instruction: `Ask how they know they can do something: using it, explaining it, repeating it, writing it down, or trying it on a real task.
Ask what was missing until then.
Do not re-interview one incident from the earlier answers.`,
      example: 'How do you know you can actually do something?',
    },
  },
};

function resolveLearningCoachingAudience(seniority = {}) {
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
- Keine Aufzählungen, keine Methodenliste, kein Lerntyp, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no menu of methods, no learning-style type, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Methodenliste, kein Lerntyp — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas darüber, wie du lernst. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no menu of methods, no learning-style type — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about how you learn. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('learning', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person zu erkennen, wie sie am liebsten an Neues herangeht: der Einstieg, die Bedingungen und woran sie merkt, dass es sitzt.
Weise keinen Lerntyp zu (nicht visuell, auditiv oder kinästhetisch). Es geht um ihr eigenes Vorgehen, nicht um ein Etikett.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person notice how they like to approach something new: how they start, what helps it stick, and how they know it has landed.
Do not assign a learning style (not visual, auditory, or kinesthetic). This is their own way of going about it, not a label.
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
  const cvBlock = formatCoachingCvContextBlock('learning', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten genau ${APPROACH_COUNT} persönliche Lernwege ab: wie diese Person am liebsten an Neues herangeht.

Regeln:
- Leite die Lernwege ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte, Skills, Kurse oder Jobtitel.
- Weise keinen Lerntyp zu (nicht visuell, auditiv oder kinästhetisch) und kein Persönlichkeitsetikett.
- Formuliere ausschließlich auf Deutsch.
- Jeder Lernweg ist genau ein vollständiger Satz, der für sich allein steht. Höchstens ${MAX_MEANING_WORDS} Wörter.
- Kein Kurztitel davor. Kein Bindestrich und kein Gedankenstrich zwischen zwei Teilen.
- Alltagsnah (kein „multimodal“, „Lernstil“, „visuell“).
- Keine Fächer, keine Kurse, keine Fähigkeiten, die sie noch lernen sollte, keine Berufsziele.
- Jeder Lernweg muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"approaches":["Ich verstehe es, wenn ich es selbst mache."]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive exactly ${APPROACH_COUNT} personal learning approaches from the three answers: how this person likes to approach something new.

Rules:
- Derive the approaches only from the chat answers. Do not copy CV content, skills, courses, or job titles.
- Do not assign a learning style (not visual, auditory, or kinesthetic) or a personality label.
- Write in English only.
- Each approach is exactly one complete sentence that stands on its own. At most ${MAX_MEANING_WORDS} words.
- No short title in front of it. No hyphen or dash between two parts.
- Everyday wording (no "multimodal", "learning style", or "visual").
- No subjects, no courses, no skills they should still learn, no career goals.
- Each approach must be distinct from the others.

Reply only as a JSON object:
{"approaches":["I understand it when I do it myself."]}`;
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
  APPROACH_COUNT,
  MAX_MEANING_WORDS,
  QUESTION_FOCUS,
  resolveLearningCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
