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
  VALUE_COUNT,
  MAX_MEANING_WORDS,
  resolveValuesCoachingAudience,
  buildQuestionSystemPrompt,
  buildQuestionTurnUserMessage,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
} = require('../../prompts/valuesCoachingPrompts');
const {
  formatValueLine,
  normalizeValuesReflectionLines,
} = require('../../../constants/valuesReflection');

function clipWords(text, maxWords) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(' ');
}

function formatCoachingValueLine(name, meaning) {
  const sentence = String(meaning || '').trim() ? meaning : name;
  return formatValueLine(clipWords(sentence, MAX_MEANING_WORDS));
}

function parseValuesFromText(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];

  const tryJson = (candidate) => {
    try {
      const parsed = JSON.parse(candidate);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.values)
          ? parsed.values
          : [];
      return list.map((item) => {
        if (typeof item === 'string') return formatCoachingValueLine(item, '');
        if (!item || typeof item !== 'object') return '';
        return formatCoachingValueLine(item.name || item.value, item.meaning || item.description);
      }).filter(Boolean);
    } catch {
      return [];
    }
  };

  let values = tryJson(raw);
  if (values.length === 0) {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) values = tryJson(match[0]);
  }
  if (values.length === 0) {
    values = raw
      .split(/\n+/)
      .map((line) => line.replace(/^[\s\-*•\d.)]+/, '').trim())
      .filter(Boolean);
  }
  return normalizeValuesReflectionLines(values);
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

async function generateValuesSummary({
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
  const values = parseValuesFromText(text).slice(0, VALUE_COUNT);
  if (values.length < 3) {
    throw new Error('LLM returned too few values');
  }
  return values;
}

/**
 * PuzzleYOU values chat. Does not write identity answers or embeddings.
 * @param {{ seniority?: object, messages?: { role: string, content: string }[], lang?: string, cvContext?: object, llm?: Function }} input
 */
async function advanceValuesCoaching(input = {}) {
  const seniority = input.seniority && typeof input.seniority === 'object' ? input.seniority : {};
  const lang = normalizeCoachingLang(input.lang);
  const llm = typeof input.llm === 'function' ? input.llm : callOpenAI;
  const messages = normalizeMessages(input.messages);
  const cvContext = normalizeCoachingCvContext(input.cvContext);
  const audience = resolveValuesCoachingAudience(seniority);
  const userCount = countUserMessages(messages);
  const assistantCount = countAssistantMessages(messages);

  if (userCount > COACHING_QUESTION_COUNT) {
    throw new Error('Too many user messages');
  }

  if (userCount === COACHING_QUESTION_COUNT) {
    const values = await generateValuesSummary({
      audience,
      lang,
      seniority,
      messages,
      cvContext,
      llm,
    });
    const summaryIntro = lang === 'de'
      ? 'Aus deinen Antworten scheinen dich diese Werte zu bewegen:'
      : 'From your answers, these values seem to move you:';
    return {
      audience,
      phase: 'summary',
      complete: true,
      message: { role: 'assistant', content: summaryIntro },
      values,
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
  VALUE_COUNT,
  parseValuesFromText,
  advanceValuesCoaching,
};
