const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const INSIGHT_COUNT = 4;
const MAX_MEANING_WORDS = 18;

/**
 * Who someone looks up to, why, and what that admiration says about them.
 * The saved result is about the user, not a list of famous names.
 */
const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Eine Person, die geblieben ist',
      instruction: `Frage nach einer konkreten Person, zu der der Nutzer aufschaut — bekannt oder aus dem eigenen Leben.
Frage nach einem Moment, in dem er oder sie gedacht hat: So etwas will ich auch können oder sein.
Nicht nach einer Liste von Prominenten, einem Jobtitel oder einer Karriere zum Kopieren fragen.`,
      example: 'An wen denkst du, wenn du an jemanden denkst, zu dem du aufschaust — und wann hast du das zuletzt gemerkt?',
    },
    2: {
      title: 'Jemand, der anders ist',
      instruction: `Frage nach einer anderen Person, deren Leben anders aussieht als das der ersten.
Frage, was der Nutzer dort bewundert, das er oder sie noch nicht gesagt hat: eine Art zu handeln, eine Entscheidung, der Umgang mit Menschen oder mit Schwierigkeiten.
Nicht Ruhm, Geld, Status oder den Beruf bewundern lassen. Nicht zur ersten Person zurückkehren.`,
      example: 'Wer ist noch ein Vorbild für dich, vielleicht ganz anders — und was bewunderst du dort?',
    },
    3: {
      title: 'Was das über dich sagt',
      instruction: `Frage, was diese Bewunderung über den Nutzer selbst sagt.
Welche Seite erkennt er oder sie schon an sich, und welche will er oder sie wachsen lassen?
Nicht fragen, ob die Person deren Beruf oder Leben übernehmen will.`,
      example: 'Was sagt diese Bewunderung über dich — was davon erkennst du schon an dir, und was willst du wachsen lassen?',
    },
  },
  en: {
    1: {
      title: 'A person who stayed with you',
      instruction: `Ask about one concrete person they look up to — someone known, or someone from their own life.
Ask for a moment when they thought: I want to be able to do or be something of that.
Do not ask for a list of celebrities, a job title, or a career to copy.`,
      example: 'Who comes to mind when you think of someone you look up to — and when did you last notice that?',
    },
    2: {
      title: 'Someone who is different',
      instruction: `Ask about a different person, whose life looks unlike the first.
Ask what they admire there that they have not already said: a way of acting, a choice, how that person treats people or handles difficulty.
Do not let the answer become fame, money, status, or the job. Do not return to the first person.`,
      example: 'Who else is a role model for you, maybe a very different one — and what do you admire there?',
    },
    3: {
      title: 'What this says about you',
      instruction: `Ask what this admiration says about the user.
Which part do they already recognize in themselves, and which part do they want to grow?
Do not ask whether they want that person's job or life.`,
      example: 'What does this admiration say about you — what do you already see in yourself, and what do you want to grow?',
    },
  },
};

function resolveRoleModelCoachingAudience(seniority = {}) {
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
- Keine Aufzählungen, keine Prominentenliste, kein Karriereplan, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no menu of celebrities, no career plan, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Prominentenliste, kein Karriereplan — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas über dich. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no menu of celebrities, no career plan — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about you. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('roleModels', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person zu verstehen, zu wem sie aufschaut, warum, und was das über sie selbst sagt.
Das Ergebnis ist ein Spiegel, keine Liste berühmter Namen und kein Wunschberuf.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person see who they look up to, why, and what that says about them.
The result is a mirror, not a list of famous names and not a dream job.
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
  const cvBlock = formatCoachingCvContextBlock('roleModels', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten genau ${INSIGHT_COUNT} Erkenntnisse ab: was die Bewunderung über diese Person selbst sagt.

Regeln:
- Leite die Erkenntnisse ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte, Jobtitel oder Karriereziele.
- Jede Erkenntnis beschreibt eine Eigenschaft oder eine Art zu sein, kein Personenname, kein Prominenter und kein Beruf.
- Mindestens eine Erkenntnis ist etwas, das die Person schon an sich erkennt. Mindestens eine ist etwas, das sie wachsen lassen will.
- Formuliere ausschließlich auf Deutsch.
- Jede Erkenntnis ist genau ein vollständiger Satz, der für sich allein steht. Höchstens ${MAX_MEANING_WORDS} Wörter.
- Kein Kurztitel davor. Kein Bindestrich und kein Gedankenstrich zwischen zwei Teilen.
- Keine Biografien, keine Ruhmeslisten, keine Branchen.
- Jede Erkenntnis muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"insights":["Ich bleibe gern klar, wenn es spannend wird."]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive exactly ${INSIGHT_COUNT} insights from the three answers: what the admiration says about this person.

Rules:
- Derive the insights only from the chat answers. Do not copy CV content, job titles, or career goals.
- Each insight describes a quality or a way of being, not a person's name, a celebrity, or a job.
- At least one insight is something they already recognize in themselves. At least one is something they want to grow.
- Write in English only.
- Each insight is exactly one complete sentence that stands on its own. At most ${MAX_MEANING_WORDS} words.
- No short title in front of it. No hyphen or dash between two parts.
- No biographies, no fame lists, no industries.
- Each insight must be distinct from the others.

Reply only as a JSON object:
{"insights":["I like to stay clear when things get tense."]}`;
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
  INSIGHT_COUNT,
  MAX_MEANING_WORDS,
  QUESTION_FOCUS,
  resolveRoleModelCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
