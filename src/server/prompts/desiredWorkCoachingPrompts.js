const {
  AUDIENCE_HINTS,
  formatSeniorityContext,
  resolveWorkEnjoyCoachingAudience,
} = require('./workEnjoyCoachingPrompts');

const COACHING_QUESTION_COUNT = 3;
const MIN_BULLETS = 3;
const MAX_BULLETS = 5;
const MAX_LINE_WORDS = 6;

const QUESTION_FOCUS = {
  de: {
    1: {
      title: 'Tätigkeiten und Ergebnis',
      instruction: `Frage, womit die Person die Stunden tatsächlich verbringen würde und was diese Arbeit hervorbringt oder verändert.
Nicht nach einem Jobtitel, einer Branche oder einem Karriereziel fragen.`,
      example: 'Wenn ein guter Dienstag vor allem aus einer Art Arbeit bestünde — was würdest du mit den Händen oder dem Kopf tun, und was wäre anders, wenn du aufhörst?',
    },
    2: {
      title: 'Worum es geht',
      instruction: `Frage, worum diese Arbeit geht: welche Menschen, Materialien, Probleme oder Themen.
Nicht noch einmal nach den Tätigkeiten selbst fragen.`,
      example: 'Für wen oder was ist diese Arbeit — eine Person, ein Material, ein Problem, ein Ort?',
    },
    3: {
      title: 'Wie ein guter Tag abläuft',
      instruction: `Frage nach den Bedingungen, unter denen diese Arbeit gut läuft: Tempo, wer dabei ist, praktisch oder gedanklich, wie schnell eine Rückmeldung kommt.
Nicht nach einem bloßen Ortsetikett wie „Büro“ oder „remote“ fragen.`,
      example: 'Wenn diese Arbeit gut läuft — wie ist der Tag aufgebaut, wer ist bei dir, und wie schnell siehst du das Ergebnis?',
    },
  },
  en: {
    1: {
      title: 'Activities and the result',
      instruction: `Ask what they would actually spend the hours doing, and what that work produces or changes.
Do not ask for a job title, an industry, or a career goal.`,
      example: 'If a good Tuesday was mostly one kind of work, what would you be doing with your hands or your head, and what would be different when you stopped?',
    },
    2: {
      title: 'What the work is about',
      instruction: `Ask who or what that work is about — the people, materials, problems, or subject.
Do not ask again about the activities themselves.`,
      example: 'Who or what is that work for — a person, a material, a problem, a place?',
    },
    3: {
      title: 'How a good day is arranged',
      instruction: `Ask about the conditions when that work goes well: pace, who is around, hands-on or conceptual, how fast feedback comes.
Do not ask for a workplace label like "office" or "remote" on its own.`,
      example: 'When that work is going well, how is the day arranged — who is with you, and how fast do you see the result?',
    },
  },
};

function resolveDesiredWorkCoachingAudience(seniority = {}) {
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
- Keine Aufzählungen, keine Jobtitel, keine Begrüßung — nur die eine Frage.

Beispiel für den Stil (nicht wörtlich kopieren): „${example}“`;
    }
    return `Your task now:
- Ask exactly ONE short, concrete question about this focus area.
- Respond only in English.
- Keep the question simple and clear.
- No lists, no job titles, no greeting — only the single question.

Example for the tone (do not copy verbatim): "${example}"`;
  }

  if (isDe) {
    return `Deine Aufgabe jetzt:
- Reagiere zuerst mit genau EINEM kurzen, anerkennenden Satz auf die letzte Antwort (keine Rückfrage, keine Wiederholung von Details).
- Stelle danach genau EINE kurze, konkrete Frage zum neuen Fokus — das Thema muss sich deutlich vom vorherigen Bereich unterscheiden.
- Antworte ausschließlich auf Deutsch.
- Keine Aufzählungen, keine Jobtitel — höchstens ein Anerkennungssatz plus eine Frage.
- Keine Vertiefungsfrage zum vorherigen Thema.

Beispiel für den Stil (nicht wörtlich kopieren): „Das sagt schon etwas über die Arbeit. ${example}“`;
  }

  return `Your task now:
- First, write exactly ONE short, acknowledging sentence about their latest answer (not a question, do not repeat details).
- Then ask exactly ONE short, concrete question about the new focus — the topic must differ clearly from the previous area.
- Respond only in English.
- No lists, no job titles — at most one acknowledging sentence plus one question.
- No drill-down on the previous topic.

Example for the tone (do not copy verbatim): "That says something about the work. ${example}"`;
}

function buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext }) {
  const isDe = String(lang || 'de').toLowerCase().startsWith('de');
  const hints = AUDIENCE_HINTS[isDe ? 'de' : 'en'][audience];
  const context = formatSeniorityContext(seniority, lang);
  const focus = resolveQuestionFocus(lang, questionNumber);
  const { formatCoachingCvContextBlock } = require('../services/profile/coachingCvContext');
  const cvBlock = formatCoachingCvContextBlock('desiredWork', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach. Du hilfst der Person, die Arbeit zu beschreiben, die sie den Großteil ihrer Tage machen will: Tätigkeiten und Ergebnis, worum es geht, und wie ein guter Tag abläuft.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Fokus dieser Frage (${questionNumber} von ${COACHING_QUESTION_COUNT}): ${focus.title}
${focus.instruction}

${buildQuestionTaskRules({ lang, questionNumber, focus })}`;
  }

  return `You are a thoughtful coach. You help the person describe the work they want to spend their days doing: the activities and the result, what the work is about, and how a good day is arranged.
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
  const cvBlock = formatCoachingCvContextBlock('desiredWork', cvContext, lang);

  if (isDe) {
    return `Du bist ein einfühlsamer Coach.
${hints}

Kontext zum Nutzer:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Leite aus den drei Antworten ${MIN_BULLETS} bis ${MAX_BULLETS} kurze Stichpunkte ab. Höchstens ${MAX_BULLETS}. Nie weniger als ${MIN_BULLETS}, wenn die Antworten das hergeben.

Regeln:
- Leite die Stichpunkte ausschließlich aus den Chat-Antworten ab. Kopiere keine CV-Inhalte und keine Jobtitel.
- Formuliere ausschließlich auf Deutsch.
- Jeder Stichpunkt ist eine kurze Phrase, keine vollständigen Sätze.
- Kein „Ich“, kein Punkt am Ende, kein Nebensatz.
- Höchstens ${MAX_LINE_WORDS} Wörter.
- Verteile die Punkte auf Tätigkeit, worum die Arbeit geht, und wie ein guter Tag abläuft.
- Kein reiner Jobtitel, kein „Impact“, keine „Leidenschaft“, kein „Wachstum“.
- Jeder Stichpunkt muss sich von den anderen unterscheiden.

Antworte ausschließlich als JSON-Objekt:
{"lines":["Einen Fahrschüler anleiten","Strecke allein üben","Neue Fahrer und ihre Straßen","Zu zweit im Auto","Rückmeldung auf der Fahrt"]}`;
  }

  return `You are a thoughtful coach.
${hints}

User context:
${context}
${cvBlock ? `\n${cvBlock}\n` : ''}
Derive ${MIN_BULLETS} to ${MAX_BULLETS} short bullet points from the three answers. At most ${MAX_BULLETS}. Never fewer than ${MIN_BULLETS} when the answers support them.

Rules:
- Derive the bullets only from the chat answers. Do not copy CV content or job titles.
- Write in English only.
- Each bullet is a short phrase, not a full sentence.
- No leading "I", no period at the end, no subordinate clause.
- At most ${MAX_LINE_WORDS} words.
- Spread the points across the activity, what the work is about, and how a good day is arranged.
- No job title on its own, no "impact", no "passion", no "growth".
- Each bullet must be distinct from the others.

Reply only as a JSON object:
{"lines":["Coaching one learner","Practising the route together","New drivers and their roads","Two people in the car","Feedback on the same drive"]}`;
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
  MIN_BULLETS,
  MAX_BULLETS,
  MAX_LINE_WORDS,
  QUESTION_FOCUS,
  resolveDesiredWorkCoachingAudience,
  resolveQuestionFocus,
  buildQuestionTurnUserMessage,
  buildQuestionSystemPrompt,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
};
