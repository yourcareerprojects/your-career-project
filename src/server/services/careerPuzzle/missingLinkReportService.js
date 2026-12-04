const nodemailer = require('nodemailer');
const logger = require('../../utils/logger');
const { normalizePuzzleCategory } = require('../../../constants/puzzleCategories');

const TITLE_MIN = 2;
const TITLE_MAX = 200;
const NOTE_MAX = 500;
const QUERY_MAX = 200;
const PATH_ID_MAX = 64;
const ENTITY_ID_MAX = 300;
const DAY_MS = 24 * 60 * 60 * 1000;
const ENTITY_TYPES = new Set(['role', 'studyProgram', 'apprenticeship', 'schoolform']);
const REASONS = new Set(['no_route', 'not_offered', 'not_found']);
const OBJECT_ID = /^[a-fA-F0-9]{24}$/;

/** @type {Map<string, number[]>} */
const sendsByUser = new Map();

function limits() {
  const daily = Number(process.env.MISSING_LINK_REPORT_DAILY_LIMIT || 10);
  const cooldownMs = Number(process.env.MISSING_LINK_REPORT_COOLDOWN_MS || 30000);
  return {
    daily: Number.isFinite(daily) && daily > 0 ? Math.floor(daily) : 10,
    cooldownMs: Number.isFinite(cooldownMs) && cooldownMs >= 0 ? cooldownMs : 30000,
  };
}

function resetMissingLinkReportRateLimitForTests() {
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

function optionalTitle(raw, code) {
  const title = oneLine(raw, TITLE_MAX + 1);
  if (title.length < TITLE_MIN || title.length > TITLE_MAX) {
    return {
      ok: false,
      status: 400,
      code,
      error: `Name must be ${TITLE_MIN}–${TITLE_MAX} characters`,
    };
  }
  return { ok: true, value: title };
}

function optionalPieceId(raw) {
  if (raw == null || String(raw).trim() === '') return { ok: true, value: null };
  const id = String(raw).trim();
  if (!OBJECT_ID.test(id)) return { ok: true, value: null };
  return { ok: true, value: id };
}

function optionalEntity(rawType, rawId) {
  const type = oneLine(rawType, 40);
  const id = oneLine(rawId, ENTITY_ID_MAX + 1);
  if (!type && !id) return { ok: true, value: { entityType: null, entityId: null } };
  if (!ENTITY_TYPES.has(type) || id.length < 1 || id.length > ENTITY_ID_MAX) {
    return { ok: false, status: 400, code: 'INVALID_ENTITY', error: 'Catalog item is invalid' };
  }
  return { ok: true, value: { entityType: type, entityId: id } };
}

function optionalCategory(raw) {
  if (raw == null || String(raw).trim() === '') return { ok: true, value: null };
  const category = normalizePuzzleCategory(raw);
  if (!category) {
    return { ok: false, status: 400, code: 'INVALID_CATEGORY', error: 'Category is invalid' };
  }
  return { ok: true, value: category };
}

/**
 * @param {object} body
 */
function parseReport(body) {
  const source = body && typeof body === 'object' ? body : {};
  const fromTitle = optionalTitle(source.fromTitle, 'INVALID_FROM');
  if (!fromTitle.ok) return fromTitle;
  const toTitle = optionalTitle(source.toTitle, 'INVALID_TO');
  if (!toTitle.ok) return toTitle;

  const fromPieceId = optionalPieceId(source.fromPieceId);
  if (!fromPieceId.ok) return fromPieceId;
  const toPieceId = optionalPieceId(source.toPieceId);
  if (!toPieceId.ok) return toPieceId;
  const fromEntity = optionalEntity(source.fromEntityType, source.fromEntityId);
  if (!fromEntity.ok) return fromEntity;
  const toEntity = optionalEntity(source.toEntityType, source.toEntityId);
  if (!toEntity.ok) return toEntity;

  const samePiece = fromPieceId.value && fromPieceId.value === toPieceId.value;
  const sameEntity = fromEntity.value.entityType
    && fromEntity.value.entityType === toEntity.value.entityType
    && fromEntity.value.entityId === toEntity.value.entityId;
  if (samePiece || sameEntity) {
    return { ok: false, status: 400, code: 'SELF_LINK', error: 'A step cannot link to itself' };
  }

  const fromCategory = optionalCategory(source.fromCategory);
  if (!fromCategory.ok) return fromCategory;
  const toCategory = optionalCategory(source.toCategory);
  if (!toCategory.ok) return toCategory;

  const reason = oneLine(source.reason, 40);
  if (!REASONS.has(reason)) {
    return { ok: false, status: 400, code: 'INVALID_REASON', error: 'Reason is invalid' };
  }

  const noteRaw = String(source.note ?? '').replace(/[\u0000]/g, '').trim();
  if (noteRaw.length > NOTE_MAX) {
    return { ok: false, status: 400, code: 'INVALID_NOTE', error: `Note must be at most ${NOTE_MAX} characters` };
  }

  const pathId = oneLine(source.pathId, PATH_ID_MAX + 1);
  if (pathId.length > PATH_ID_MAX) {
    return { ok: false, status: 400, code: 'INVALID_PATH', error: 'Path id is invalid' };
  }

  return {
    ok: true,
    value: {
      fromTitle: fromTitle.value,
      toTitle: toTitle.value,
      fromPieceId: fromPieceId.value,
      toPieceId: toPieceId.value,
      fromEntityType: fromEntity.value.entityType,
      fromEntityId: fromEntity.value.entityId,
      toEntityType: toEntity.value.entityType,
      toEntityId: toEntity.value.entityId,
      fromCategory: fromCategory.value,
      toCategory: toCategory.value,
      reason,
      note: noteRaw,
      query: oneLine(source.query, QUERY_MAX),
      pathId,
      language: source.language === 'de' ? 'de' : 'en',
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
    return { ok: false, status: 429, code: 'DAILY_LIMIT', error: 'Daily missing-link report limit reached' };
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

function field(label, value) {
  return `${label}: ${value || 'none'}`;
}

function buildMessage({ report, replyTo }) {
  const to = String(
    process.env.MISSING_LINK_REPORT_TO
    || process.env.MISSING_ROLE_REPORT_TO
    || process.env.EMAIL_FROM
    || ''
  ).trim();
  const from = String(process.env.EMAIL_FROM || '').trim();
  const clientUrl = String(process.env.CLIENT_URL || '').replace(/\/$/, '');
  const pagePath = '/puzzle-path';
  const page = clientUrl ? `${clientUrl}${pagePath}` : pagePath;

  const lines = [
    'Missing link report',
    '',
    field('From', report.fromTitle),
    field('From category', report.fromCategory),
    field('From type', report.fromEntityType),
    field('From catalog id', report.fromEntityId),
    field('From piece', report.fromPieceId),
    field('To', report.toTitle),
    field('To category', report.toCategory),
    field('To type', report.toEntityType),
    field('To catalog id', report.toEntityId),
    field('To piece', report.toPieceId),
    '',
    field('Why', report.note),
    field('Reason', report.reason),
    field('Search', report.query),
    field('Path', report.pathId),
    field('Language', report.language),
    field('Account', replyTo),
    field('Page', page),
  ];
  const text = lines.join('\n');
  const html = lines.map((line) => (line === '' ? '<br>' : `<p>${escapeHtml(line)}</p>`)).join('');

  return {
    from,
    to,
    replyTo,
    subject: `Missing link: ${report.fromTitle} → ${report.toTitle}`,
    text,
    html,
  };
}

/**
 * Validate, rate-limit, and email a missing-link report.
 * Does not create a puzzle edge.
 *
 * @param {{ userId: string, replyTo: string, language?: string, body: object }} input
 */
async function submitMissingLinkReport({ userId, replyTo, language, body }) {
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
    logger.info('missing_link_report_sent', { userId: String(userId) });
    return { ok: true };
  } catch (err) {
    releaseSend(String(userId));
    logger.error('missing_link_report_failed', err instanceof Error ? err : { message: String(err) });
    return {
      ok: false,
      status: 502,
      code: 'SEND_FAILED',
      error: 'Failed to send missing link report',
    };
  }
}

module.exports = {
  submitMissingLinkReport,
  resetMissingLinkReportRateLimitForTests,
};
