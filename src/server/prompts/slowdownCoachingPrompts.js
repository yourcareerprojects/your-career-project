const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const BRAKE_COUNT = 4;
const MAX_MEANING_WORDS = 18;

/**
 * What slows someone down, what takes their motivation away,
 * and what that means they need. Not a diagnosis and not a weakness list.
 */
const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Ein Moment, in dem du stehen geblieben bist',
      instruction: `Frage nach einem konkreten Mal, als der Nutzer hängen geblieben ist, etwas aufgeschoben oder den Antrieb verloren hat.
Frage, was in dem Moment eigentlich los war und wie es sich angefühlt hat.
Nicht nach einer Schwächenliste, einer Diagnose oder einem ungeliebten Jobtitel fragen.`,
      example: 'Wann bist du zuletzt an etwas hängen geblieben — und was war in dem Moment eigentlich los?',
    },
    2: {
      title: 'Was dir den Antrieb nimmt',
      instruction: `Frage, was sich wiederholt: die Bedingung, die den Antrieb nimmt. Zum Beispiel zu viel Kontrolle, kein erkennbarer Sinn, keine Rückmeldung, zu viele offene Enden oder der Start ohne Bild.
Biete keine Liste an. Gehe nicht noch einmal denselben Vorfall im Detail durch.`,
      example: 'Was nimmt dir den Antrieb, wenn es wieder passiert — nicht die Aufgabe selbst, sondern das Drumherum?',
    },
    3: {
      title: 'Was das für dich bedeutet',
      instruction: `Frage, was die Person braucht, damit sie wieder in Gang kommt, und wozu sie nicht mehr Ja sagen sollte.
Die Frage gilt der Person selbst, nicht einem Schuldigen und nicht einem Beruf.`,
      example: 'Was brauchst du, damit du wieder in Gang kommst — und wozu solltest du nicht mehr Ja sagen?',
    },
  },
  en: {
    1: {
      title: 'A moment you stalled',
      instruction: `Ask about a concrete time they got stuck, put something off, or lost the will to continue.
Ask what was actually going on, and what it felt like.
Do not ask for a list of weaknesses, a diagnosis, or a job title they dislike.`,
      example: 'When did you last get stuck on something — and what was actually going on?',
    },
    2: {
      title: 'What takes your drive away',
      instruction: `Ask what repeats: the condition that drains their motivation. For example too much checking, no visible purpose, no response, too many open ends, or starting without a picture.
Do not offer a list. Do not walk through the same incident in detail again.`,
      example: 'What takes your drive away when it happens again — not the task itself, but what is around it?',
    },
    3: {
      title: 'What this means for you',
      instruction: `Ask what they need in order to get moving again, and what they should stop saying yes to.
The question is about them, not about blaming a person and not about a job.`,
      example: 'What do you need in order to get moving again — and what should you stop saying yes to?',
    },
  },
};

function resolveSlowdownCoachingAudience(seniority = {}) {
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
- Keine Aufzählungen, keine Diagnose, keine Schwächenliste, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no diagnosis, no menu of weaknesses, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Diagnose, keine Schwächenliste — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas darüber, was dich bremst. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no diagnosis, no menu of weaknesses — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about what slows you down. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('slowdown', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person zu erkennen, was sie bremst, was ihr den Antrieb nimmt, und was das für sie bedeutet.
Das ist Reibung und verlorener Antrieb, keine Diagnose und keine Schwächenliste.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person notice what slows them down, what takes their motivation away, and what that means for them.
This is friction and lost drive, not a diagnosis and not a list of weaknesses.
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
  const cvBlock = formatCoachingCvContextBlock('slowdown', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten genau ${BRAKE_COUNT} Bremsen ab: was diese Person ausbremst, und was das für sie bedeutet.

Regeln:
- Leite die Bremsen ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte, Jobtitel oder Schwächen aus dem Profil.
- Keine Diagnose (nicht „Burnout“, „Depression“, „ADHS“, „Angststörung“) und kein Beruf.
- Jede Bremse ist genau ein vollständiger Satz, der für sich allein steht. Höchstens ${MAX_MEANING_WORDS} Wörter.
- Kein Kurztitel davor. Kein Bindestrich und kein Gedankenstrich zwischen zwei Teilen.
- Der Satz sagt, was das für diese Person heißt: was sie braucht oder wozu sie nicht mehr Ja sagen sollte.
- Mindestens eine Bremse sagt, was sie braucht, um wieder in Gang zu kommen.
- Formuliere ausschließlich auf Deutsch.
- Keine Schuldzuweisung, kein „du bist faul“.
- Jede Bremse muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"brakes":["Ohne ein Wozu bleibe ich stehen."]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive exactly ${BRAKE_COUNT} brakes from the three answers: what slows this person down, and what that means for them.

Rules:
- Derive the brakes only from the chat answers. Do not copy CV content, job titles, or weaknesses from the profile.
- Not a diagnosis (not "burnout", "depression", "ADHD", or "anxiety disorder") and not a job.
- Each brake is exactly one complete sentence that stands on its own. At most ${MAX_MEANING_WORDS} words.
- No short title in front of it. No hyphen or dash between two parts.
- The sentence says what this means for this person: what they need, or what they should stop saying yes to.
- At least one brake says what the person needs in order to get moving again.
- Write in English only.
- No blame, and do not call them lazy.
- Each brake must be distinct from the others.

Reply only as a JSON object:
{"brakes":["Without a why, I stay stuck."]}`;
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
  BRAKE_COUNT,
  MAX_MEANING_WORDS,
  QUESTION_FOCUS,
  resolveSlowdownCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
