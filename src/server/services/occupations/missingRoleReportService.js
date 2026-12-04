const nodemailer = require('nodemailer');
const logger = require('../../utils/logger');
const { resolveCanonicalIndustry } = require('../../../constants/industries');

const TITLE_MIN = 2;
const TITLE_MAX = 120;
const NOTE_MAX = 500;
const QUERY_MAX = 200;
const RESULT_COUNT_MAX = 100000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** @type {Map<string, number[]>} */
const sendsByUser = new Map();

function limits() {
  const daily = Number(process.env.MISSING_ROLE_REPORT_DAILY_LIMIT || 10);
  const cooldownMs = Number(process.env.MISSING_ROLE_REPORT_COOLDOWN_MS || 30000);
  return {
    daily: Number.isFinite(daily) && daily > 0 ? Math.floor(daily) : 10,
    cooldownMs: Number.isFinite(cooldownMs) && cooldownMs >= 0 ? cooldownMs : 30000,
  };
}

function resetMissingRoleReportRateLimitForTests() {
  sendsByUser.clear();
}

function oneLine(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * @param {unknown} raw
 * @returns {{ ok: true, value: string|null } | { ok: false, status: number, code: string, error: string }}
 */
function optionalDomain(raw) {
  if (raw == null || String(raw).trim() === '') return { ok: true, value: null };
  const canonical = resolveCanonicalIndustry(raw);
  if (!canonical) {
    return { ok: false, status: 400, code: 'INVALID_DOMAIN', error: 'Domain is not a known industry' };
  }
  return { ok: true, value: canonical };
}

/**
 * @param {object} body
 */
function parseReport(body) {
  const source = body && typeof body === 'object' ? body : {};
  const title = oneLine(source.title, TITLE_MAX + 1);
  if (title.length < TITLE_MIN || title.length > TITLE_MAX) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_TITLE',
      error: `Role name must be ${TITLE_MIN}–${TITLE_MAX} characters`,
    };
  }

  const noteRaw = String(source.note ?? '').replace(/[\u0000]/g, '').trim();
  if (noteRaw.length > NOTE_MAX) {
    return { ok: false, status: 400, code: 'INVALID_NOTE', error: `Note must be at most ${NOTE_MAX} characters` };
  }

  const domain = optionalDomain(source.domain);
  if (!domain.ok) return domain;
  const domainFilter = optionalDomain(source.domainFilter);
  if (!domainFilter.ok) return domainFilter;

  let resultCount = null;
  if (source.resultCount != null && source.resultCount !== '') {
    const parsed = Number(source.resultCount);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > RESULT_COUNT_MAX) {
      return { ok: false, status: 400, code: 'INVALID_RESULT_COUNT', error: 'Result count is invalid' };
    }
    resultCount = parsed;
  }

  const language = source.language === 'de' ? 'de' : 'en';
  const query = oneLine(source.query, QUERY_MAX);

  return {
    ok: true,
    value: {
      title,
      note: noteRaw,
      domain: domain.value,
      domainFilter: domainFilter.value,
      query,
      resultCount,
      language,
    },
  };
}

function reserveSend(userId) {
  const now = Date.now();
  const { daily, cooldownMs } = limits();
  const stamps = (sendsByUser.get(userId) || []).filter((stamp) => now - stamp < DAY_MS);
  const last = stamps.length ? stamps[stamps.length - 1] : null;
  if (cooldownMs > 0 && last != null && now - last < cooldownMs) {
    return { ok: false, status: 429, code: 'COOLDOWN', error: 'Please wait before sending another report' };
  }
  if (stamps.length >= daily) {
    return { ok: false, status: 429, code: 'DAILY_LIMIT', error: 'Daily missing-role report limit reached' };
  }
  stamps.push(now);
  sendsByUser.set(userId, stamps);
  return { ok: true };
}

function releaseSend(userId) {
  const stamps = sendsByUser.get(userId);
  if (!stamps || stamps.length === 0) return;
  stamps.pop();
  if (stamps.length === 0) sendsByUser.delete(userId);
  else sendsByUser.set(userId, stamps);
}

function mailTransportConfig() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = parseInt(process.env.SMTP_PORT, 10) || 587;
    return {
      host: process.env.SMTP_HOST,
      port,
      secure: String(process.env.SMTP_PORT) === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    };
  }
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return {
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    };
  }
  return null;
}

function buildMessage({ report, replyTo }) {
  const to = String(process.env.MISSING_ROLE_REPORT_TO || process.env.EMAIL_FROM || '').trim();
  const from = String(process.env.EMAIL_FROM || '').trim();
  const clientUrl = String(process.env.CLIENT_URL || '').replace(/\/$/, '');
  const params = new URLSearchParams();
  if (report.query) params.set('q', report.query);
  if (report.domainFilter) params.set('domain', report.domainFilter);
  const pagePath = `/explore-roles${params.toString() ? `?${params.toString()}` : ''}`;
  const page = clientUrl ? `${clientUrl}${pagePath}` : pagePath;

  const lines = [
    'Missing role report',
    '',
    `Role name: ${report.title}`,
    `Domain: ${report.domain || 'none'}`,
    `Note: ${report.note || 'none'}`,
    '',
    `Search: ${report.query || 'none'}`,
    `Domain filter: ${report.domainFilter || 'none'}`,
    `Results: ${report.resultCount == null ? 'unknown' : report.resultCount}`,
    `Language: ${report.language}`,
    `Account: ${replyTo}`,
    `Page: ${page}`,
  ];
  const text = lines.join('\n');
  const html = lines.map((line) => (line === '' ? '<br>' : `<p>${escapeHtml(line)}</p>`)).join('');

  return {
    from,
    to,
    replyTo,
    subject: `Missing role: ${report.title}`,
    text,
    html,
  };
}

/**
 * Validate, rate-limit, and email a missing-role report.
 * Does not create a CareerPath.
 *
 * @param {{ userId: string, replyTo: string, language?: string, body: object }} input
 */
async function submitMissingRoleReport({ userId, replyTo, language, body }) {
  const parsed = parseReport({ ...body, language });
  if (!parsed.ok) return parsed;

  const reservation = reserveSend(String(userId));
  if (!reservation.ok) return reservation;

  const message = buildMessage({ report: parsed.value, replyTo });
  const transportConfig = mailTransportConfig();
  if (!transportConfig || !message.from || !message.to) {
    releaseSend(String(userId));
    return {
      ok: false,
      status: 503,
      code: 'EMAIL_NOT_CONFIGURED',
      error: 'Email is not configured',
    };
  }

  try {
    const transporter = nodemailer.createTransport(transportConfig);
    await transporter.sendMail(message);
    logger.info('missing_role_report_sent', { userId: String(userId) });
    return { ok: true };
  } catch (err) {
    releaseSend(String(userId));
    logger.error('missing_role_report_failed', err instanceof Error ? err : { message: String(err) });
    return {
      ok: false,
      status: 502,
      code: 'SEND_FAILED',
      error: 'Failed to send missing role report',
    };
  }
}

module.exports = {
  submitMissingRoleReport,
  resetMissingRoleReportRateLimitForTests,
};
