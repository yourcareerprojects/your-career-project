const { callOpenAI } = require('../ai/callOpenAI');
const { normalizeCoachingCvContext } = require('./coachingCvContext');
const {
  normalizeCoachingLang,
  normalizeMessages,
  countUserMessages,
  countAssistantMessages,
  formatCoachingTurnMessage,
} = require('./workEnjoyCoachingService');
const {
  COACHING_QUESTION_COUNT,
  MIN_BULLETS,
  resolveDesiredWorkCoachingAudience,
  buildQuestionSystemPrompt,
  buildQuestionTurnUserMessage,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
} = require('../../prompts/desiredWorkCoachingPrompts');
const {
  DESIRED_WORK_MAX_LINES,
  normalizeDesiredWorkReflectionLines,
} = require('../../../constants/desiredWorkReflection');

function parseDesiredWorkFromText(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];

  const tryJson = (candidate) => {
    try {
      const parsed = JSON.parse(candidate);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.lines)
          ? parsed.lines
          : [];
      return list.map((item) => {
        if (typeof item === 'string') return item;
        if (!item || typeof item !== 'object') return '';
        return item.line || item.text || item.sentence || '';
      }).filter(Boolean);
    } catch {
      return [];
    }
  };

  let lines = tryJson(raw);
  if (lines.length === 0) {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) lines = tryJson(match[0]);
  }
  if (lines.length === 0) {
    lines = raw
      .split(/\n+/)
      .map((line) => line.replace(/^[\s\-*•\d.)]+/, '').trim())
      .filter(Boolean);
  }
  return normalizeDesiredWorkReflectionLines(lines);
}

async function generateCoachingQuestion({
  audience,
  lang,
  seniority,
  messages,
  questionNumber,
  cvContext,
  llm = callOpenAI,
}) {
  const system = buildQuestionSystemPrompt({ audience, lang, seniority, questionNumber, cvContext });
  const { text } = await llm({
    model: process.env.OPENAI_MODEL,
    temperature: 0.45,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: buildQuestionTurnUserMessage({ lang, questionNumber, messages }) },
    ],
  });
  return formatCoachingTurnMessage(text, { allowPreamble: questionNumber > 1 });
}

async function generateDesiredWorkSummary({
  audience,
  lang,
  seniority,
  messages,
  cvContext,
  llm = callOpenAI,
}) {
  const { text } = await llm({
    model: process.env.OPENAI_MODEL,
    temperature: 0.25,
    messages: [
      { role: 'system', content: buildSummarySystemPrompt({ audience, lang, seniority, cvContext }) },
      { role: 'user', content: buildSummaryUserPrompt(messages, lang) },
    ],
  });
  const lines = parseDesiredWorkFromText(text).slice(0, DESIRED_WORK_MAX_LINES);
  if (lines.length < MIN_BULLETS) {
    throw new Error('LLM returned too few lines');
  }
  return lines;
}

/**
 * Desired-work chat. Does not persist. Saving the confirmed phrases rebuilds the identity embedding text.
 * @param {{ seniority?: object, messages?: { role: string, content: string }[], lang?: string, cvContext?: object, llm?: Function }} input
 */
async function advanceDesiredWorkCoaching(input = {}) {
  const seniority = input.seniority && typeof input.seniority === 'object' ? input.seniority : {};
  const lang = normalizeCoachingLang(input.lang);
  const llm = typeof input.llm === 'function' ? input.llm : callOpenAI;
  const messages = normalizeMessages(input.messages);
  const cvContext = normalizeCoachingCvContext(input.cvContext);
  const audience = resolveDesiredWorkCoachingAudience(seniority);
  const userCount = countUserMessages(messages);
  const assistantCount = countAssistantMessages(messages);

  if (userCount > COACHING_QUESTION_COUNT) {
    throw new Error('Too many user messages');
  }

  if (userCount === COACHING_QUESTION_COUNT) {
    const lines = await generateDesiredWorkSummary({
      audience,
      lang,
      seniority,
      messages,
      cvContext,
      llm,
    });
    const summaryIntro = lang === 'de'
      ? 'Aus deinen Antworten klingt die Arbeit, die du den Großteil deiner Tage machen willst, so:'
      : 'From your answers, this is the work you want to spend your days doing:';
    return {
      audience,
      phase: 'summary',
      complete: true,
      message: { role: 'assistant', content: summaryIntro },
      lines,
    };
  }

  const expectedQuestionNumber = userCount + 1;
  if (assistantCount > userCount) {
    throw new Error('Answer the current question before requesting another');
  }

  const question = await generateCoachingQuestion({
    audience,
    lang,
    seniority,
    messages,
    questionNumber: expectedQuestionNumber,
    cvContext,
    llm,
  });

  if (!question) {
    throw new Error('Empty coaching question from LLM');
  }

  return {
    audience,
    phase: 'question',
    complete: false,
    questionIndex: expectedQuestionNumber,
    message: { role: 'assistant', content: question },
  };
}

module.exports = {
  COACHING_QUESTION_COUNT,
  MIN_BULLETS,
  DESIRED_WORK_MAX_LINES,
  parseDesiredWorkFromText,
  advanceDesiredWorkCoaching,
};
