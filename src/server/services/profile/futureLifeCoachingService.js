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
  WISH_COUNT,
  MAX_MEANING_WORDS,
  resolveFutureLifeCoachingAudience,
  buildQuestionSystemPrompt,
  buildQuestionTurnUserMessage,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
} = require('../../prompts/futureLifeCoachingPrompts');
const {
  formatFutureLifeLine,
  normalizeFutureLifeReflectionLines,
} = require('../../../constants/futureLifeReflection');

function clipWords(text, maxWords) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(' ');
}

function formatCoachingWishLine(name, meaning) {
  const sentence = String(meaning || '').trim() ? meaning : name;
  return formatFutureLifeLine(clipWords(sentence, MAX_MEANING_WORDS));
}

function parseFutureLifeWishesFromText(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];

  const tryJson = (candidate) => {
    try {
      const parsed = JSON.parse(candidate);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.wishes)
          ? parsed.wishes
          : [];
      return list.map((item) => {
        if (typeof item === 'string') return formatCoachingWishLine(item, '');
        if (!item || typeof item !== 'object') return '';
        return formatCoachingWishLine(item.name || item.wish, item.meaning || item.description);
      }).filter(Boolean);
    } catch {
      return [];
    }
  };

  let wishes = tryJson(raw);
  if (wishes.length === 0) {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) wishes = tryJson(match[0]);
  }
  if (wishes.length === 0) {
    wishes = raw
      .split(/\n+/)
      .map((line) => line.replace(/^[\s\-*•\d.)]+/, '').trim())
      .filter(Boolean);
  }
  return normalizeFutureLifeReflectionLines(wishes);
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

async function generateFutureLifeSummary({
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
  const wishes = parseFutureLifeWishesFromText(text).slice(0, WISH_COUNT);
  if (wishes.length < 3) {
    throw new Error('LLM returned too few future-life wishes');
  }
  return wishes;
}

/**
 * PuzzleYOU future-life chat. Does not write identity answers or embeddings.
 * @param {{ seniority?: object, messages?: { role: string, content: string }[], lang?: string, cvContext?: object, llm?: Function }} input
 */
async function advanceFutureLifeCoaching(input = {}) {
  const seniority = input.seniority && typeof input.seniority === 'object' ? input.seniority : {};
  const lang = normalizeCoachingLang(input.lang);
  const llm = typeof input.llm === 'function' ? input.llm : callOpenAI;
  const messages = normalizeMessages(input.messages);
  const cvContext = normalizeCoachingCvContext(input.cvContext);
  const audience = resolveFutureLifeCoachingAudience(seniority);
  const userCount = countUserMessages(messages);
  const assistantCount = countAssistantMessages(messages);

  if (userCount > COACHING_QUESTION_COUNT) {
    throw new Error('Too many user messages');
  }

  if (userCount === COACHING_QUESTION_COUNT) {
    const wishes = await generateFutureLifeSummary({
      audience,
      lang,
      seniority,
      messages,
      cvContext,
      llm,
    });
    const summaryIntro = lang === 'de'
      ? 'Aus deinen Antworten scheint dir ein Tag in zehn Jahren so auszusehen:'
      : 'From your answers, this is what a day ten years from now seems to look like:';
    return {
      audience,
      phase: 'summary',
      complete: true,
      message: { role: 'assistant', content: summaryIntro },
      wishes,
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
  WISH_COUNT,
  parseFutureLifeWishesFromText,
  advanceFutureLifeCoaching,
};
