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
  APPROACH_COUNT,
  MAX_MEANING_WORDS,
  resolveLearningCoachingAudience,
  buildQuestionSystemPrompt,
  buildQuestionTurnUserMessage,
  buildSummarySystemPrompt,
  buildSummaryUserPrompt,
} = require('../../prompts/learningCoachingPrompts');
const {
  formatLearningLine,
  normalizeLearningReflectionLines,
} = require('../../../constants/learningReflection');

function clipWords(text, maxWords) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(' ');
}

function formatCoachingApproachLine(name, meaning) {
  const sentence = String(meaning || '').trim() ? meaning : name;
  return formatLearningLine(clipWords(sentence, MAX_MEANING_WORDS));
}

function parseLearningApproachesFromText(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];

  const tryJson = (candidate) => {
    try {
      const parsed = JSON.parse(candidate);
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.approaches)
          ? parsed.approaches
          : [];
      return list.map((item) => {
        if (typeof item === 'string') return formatCoachingApproachLine(item, '');
        if (!item || typeof item !== 'object') return '';
        return formatCoachingApproachLine(item.name || item.approach, item.meaning || item.description);
      }).filter(Boolean);
    } catch {
      return [];
    }
  };

  let approaches = tryJson(raw);
  if (approaches.length === 0) {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) approaches = tryJson(match[0]);
  }
  if (approaches.length === 0) {
    approaches = raw
      .split(/\n+/)
      .map((line) => line.replace(/^[\s\-*•\d.)]+/, '').trim())
      .filter(Boolean);
  }
  return normalizeLearningReflectionLines(approaches);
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

async function generateLearningSummary({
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
  const approaches = parseLearningApproachesFromText(text).slice(0, APPROACH_COUNT);
  if (approaches.length < 3) {
    throw new Error('LLM returned too few learning approaches');
  }
  return approaches;
}

/**
 * PuzzleYOU learning chat. Does not write identity answers or embeddings.
 * @param {{ seniority?: object, messages?: { role: string, content: string }[], lang?: string, cvContext?: object, llm?: Function }} input
 */
async function advanceLearningCoaching(input = {}) {
  const seniority = input.seniority && typeof input.seniority === 'object' ? input.seniority : {};
  const lang = normalizeCoachingLang(input.lang);
  const llm = typeof input.llm === 'function' ? input.llm : callOpenAI;
  const messages = normalizeMessages(input.messages);
  const cvContext = normalizeCoachingCvContext(input.cvContext);
  const audience = resolveLearningCoachingAudience(seniority);
  const userCount = countUserMessages(messages);
  const assistantCount = countAssistantMessages(messages);

  if (userCount > COACHING_QUESTION_COUNT) {
    throw new Error('Too many user messages');
  }

  if (userCount === COACHING_QUESTION_COUNT) {
    const approaches = await generateLearningSummary({
      audience,
      lang,
      seniority,
      messages,
      cvContext,
      llm,
    });
    const summaryIntro = lang === 'de'
      ? 'Aus deinen Antworten scheint dir Lernen so am besten zu liegen:'
      : 'From your answers, this is how learning seems to work best for you:';
    return {
      audience,
      phase: 'summary',
      complete: true,
      message: { role: 'assistant', content: summaryIntro },
      approaches,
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
  APPROACH_COUNT,
  parseLearningApproachesFromText,
  advanceLearningCoaching,
};
