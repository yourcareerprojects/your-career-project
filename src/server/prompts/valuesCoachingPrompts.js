const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const VALUE_COUNT = 4;
const MAX_MEANING_WORDS = 18;

const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Stolz und „Das bin ich“',
      instruction: `Frage nach einem konkreten Moment, in dem sich etwas innerlich richtig angefühlt hat — leiser Stolz, Aufgehen oder das Gefühl „das bin ich“.
Frage, was in dem Moment eigentlich auf dem Spiel stand.
Nicht nach Jobtiteln, Stärken, Wunschberufen oder einer Liste von Werten fragen.`,
      example: 'Wann hast du zuletzt etwas getan und dabei gedacht: Genau so will ich sein?',
    },
    2: {
      title: 'Reibung und Grenze',
      instruction: `Frage nach einem Moment, in dem der Nutzer innerlich zurückgewichen ist, sich leer, gereizt oder unstimmig gefühlt hat.
Frage, welche Grenze dabei übertreten wurde.
Nicht erneut nach einem stolzen Moment oder nach Tätigkeiten fragen, die Energie geben.`,
      example: 'Wann hast du zuletzt gemerkt: So will ich nicht arbeiten oder leben?',
    },
    3: {
      title: 'Was du schützen würdest',
      instruction: `Frage nach einem Tausch, den der Nutzer nicht eingehen würde — Zeit, Geld, Status oder Bequemlichkeit gegen etwas, das wichtiger ist.
Nicht einen einzelnen Vorfall aus den vorherigen Antworten noch einmal ausfragen.`,
      example: 'Worauf würdest du nicht verzichten, auch wenn es dich Zeit, Geld oder Ansehen kostet?',
    },
  },
  en: {
    1: {
      title: 'Pride and "this is me"',
      instruction: `Ask about a concrete moment that felt quietly right — pride, absorption, or a sense of "this is me".
Ask what was actually at stake in that moment.
Do not ask about job titles, strengths, dream jobs, or a list of values.`,
      example: 'When did you last do something and think: this is who I want to be?',
    },
    2: {
      title: 'Friction and a boundary',
      instruction: `Ask about a moment they pulled back, felt drained, irritated, or out of alignment.
Ask which line was being crossed.
Do not ask again about a proud moment or about activities that give them energy.`,
      example: 'When did you last notice: I do not want to work or live like this?',
    },
    3: {
      title: 'What you would protect',
      instruction: `Ask about a tradeoff they would refuse — time, money, status, or ease given up for something that matters more.
Do not re-interview one incident from the earlier answers.`,
      example: 'What would you refuse to give up, even if it cost you time, money, or status?',
    },
  },
};

function resolveValuesCoachingAudience(seniority = {}) {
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
- Keine Aufzählungen, keine Werteliste, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no menu of values, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Werteliste — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas über dich. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no menu of values — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about you. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('values', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person, eigene Werte zu erkennen: was sie innerlich bewegt, nicht welches Etikett gut klingt.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person notice their own values: what intrinsically moves them, not which label sounds good.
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
  const cvBlock = formatCoachingCvContextBlock('values', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten genau ${VALUE_COUNT} persönliche Werte ab.

Regeln:
- Leite die Werte ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte und keine Jobtitel.
- Formuliere ausschließlich auf Deutsch.
- Jeder Wert ist genau ein vollständiger Satz, der für sich allein steht. Höchstens ${MAX_MEANING_WORDS} Wörter.
- Kein Kurztitel davor. Kein Bindestrich und kein Gedankenstrich zwischen zwei Teilen.
- Kein Unternehmensposter (kein „Integrität“, „Exzellenz“, „Teamwork“, außer die Person hat genau das beschrieben).
- Keine Fähigkeiten, keine Berufsziele, keine Branchen.
- Jeder Wert muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"values":["Ich will die Aufgabe selbst wählen."]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive exactly ${VALUE_COUNT} personal values from the three answers.

Rules:
- Derive values only from the chat answers. Do not copy CV content or job titles.
- Write in English only.
- Each value is exactly one complete sentence that stands on its own. At most ${MAX_MEANING_WORDS} words.
- No short title in front of it. No hyphen or dash between two parts.
- Not a corporate poster (no "integrity", "excellence", or "teamwork" unless they clearly described that).
- No skills, no career goals, no industries.
- Each value must be distinct from the others.

Reply only as a JSON object:
{"values":["I want to choose the task myself."]}`;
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
  VALUE_COUNT,
  MAX_MEANING_WORDS,
  QUESTION_FOCUS,
  resolveValuesCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
