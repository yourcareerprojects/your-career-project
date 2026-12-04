jest.mock('nodemailer', () => ({
  createTransport: jest.fn(),
  createTestAccount: jest.fn(),
  getTestMessageUrl: jest.fn(),
}));

const request = require('supertest');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const app = require('../app');
const User = require('../models/User');
const PuzzleEdge = require('../models/PuzzleEdge');
const { resetMissingLinkReportRateLimitForTests } = require('../services/careerPuzzle/missingLinkReportService');

const ENV_KEYS = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'EMAIL_FROM',
  'MISSING_ROLE_REPORT_TO',
  'MISSING_LINK_REPORT_TO',
  'MISSING_LINK_REPORT_COOLDOWN_MS',
  'MISSING_LINK_REPORT_DAILY_LIMIT',
  'CLIENT_URL',
];

const sendMail = jest.fn();
const FROM_ID = '507f1f77bcf86cd799439011';
const TO_ID = '507f1f77bcf86cd799439012';

function tokenFor(user) {
  return jwt.sign(
    { userId: user._id.toString(), tokenVersion: user.tokenVersion || 0 },
    process.env.JWT_SECRET
  );
}

async function createUser({ email, verified }) {
  return User.create({
    email,
    password: 'Test123!@#',
    emailVerified: verified,
    accountStatus: { isVerified: verified, isActive: true },
  });
}

function reportBody(overrides = {}) {
  return {
    fromTitle: 'B.Sc. Informatik',
    fromCategory: 'university',
    fromPieceId: FROM_ID,
    fromEntityType: 'studyProgram',
    fromEntityId: 'program.cs',
    toTitle: 'Software developer',
    toCategory: 'occupation',
    toPieceId: TO_ID,
    toEntityType: 'role',
    toEntityId: 'esco.software',
    note: 'This degree qualifies you for this role. <script>',
    query: 'software',
    pathId: 'path-1',
    reason: 'no_route',
    lang: 'en',
    ...overrides,
  };
}

describe('POST /api/career-puzzle/missing-link-report', () => {
  const previousEnv = {};

  beforeAll(() => {
    for (const key of ENV_KEYS) previousEnv[key] = process.env[key];
  });

  afterAll(() => {
    for (const key of ENV_KEYS) {
      if (previousEnv[key] === undefined) delete process.env[key];
      else process.env[key] = previousEnv[key];
    }
  });

  beforeEach(() => {
    resetMissingLinkReportRateLimitForTests();
    process.env.SMTP_HOST = 'smtp.test.local';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'mailer@test.local';
    process.env.SMTP_PASS = 'test-pass';
    process.env.EMAIL_FROM = 'info@test.local';
    process.env.MISSING_ROLE_REPORT_TO = 'team@test.local';
    delete process.env.MISSING_LINK_REPORT_TO;
    process.env.CLIENT_URL = 'http://localhost:3001';
    process.env.MISSING_LINK_REPORT_COOLDOWN_MS = '30000';
    process.env.MISSING_LINK_REPORT_DAILY_LIMIT = '10';
    sendMail.mockReset();
    sendMail.mockResolvedValue({ messageId: 'test-message-id' });
    nodemailer.createTransport.mockReset();
    nodemailer.createTransport.mockReturnValue({ sendMail });
  });

  test('rejects a request without a session', async () => {
    const res = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .send(reportBody());

    expect(res.status).toBe(401);
    expect(sendMail).not.toHaveBeenCalled();
  });

  test('rejects an unverified account', async () => {
    const user = await createUser({ email: 'unverified-link@example.com', verified: false });
    const res = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${tokenFor(user)}`)
      .send(reportBody());

    expect(res.status).toBe(403);
    expect(sendMail).not.toHaveBeenCalled();
  });

  test('rejects a short target, a self-link, and an unknown reason', async () => {
    const user = await createUser({ email: 'link-reporter@example.com', verified: true });
    const token = tokenFor(user);

    const short = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody({ toTitle: 'A' }));
    expect(short.status).toBe(400);
    expect(short.body.code).toBe('INVALID_TO');

    const self = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody({ toPieceId: FROM_ID }));
    expect(self.status).toBe(400);
    expect(self.body.code).toBe('SELF_LINK');

    const reason = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody({ reason: 'already_on_path' }));
    expect(reason.status).toBe(400);
    expect(reason.body.code).toBe('INVALID_REASON');
    expect(sendMail).not.toHaveBeenCalled();
  });

  test('emails the team inbox and does not create a link', async () => {
    const before = await PuzzleEdge.countDocuments();
    const user = await createUser({ email: 'link-reporter@example.com', verified: true });

    const res = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${tokenFor(user)}`)
      .send(reportBody({
        fromTitle: 'B.Sc. Informatik\nBcc: evil@example.com',
      }));

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true });
    expect(await PuzzleEdge.countDocuments()).toBe(before);
    expect(sendMail).toHaveBeenCalledTimes(1);

    const message = sendMail.mock.calls[0][0];
    expect(message.to).toBe('team@test.local');
    expect(message.from).toBe('info@test.local');
    expect(message.replyTo).toBe('link-reporter@example.com');
    expect(message.subject).toBe('Missing link: B.Sc. Informatik Bcc: evil@example.com → Software developer');
    expect(message.subject).not.toMatch(/[\r\n]/);
    expect(message.text).toContain('From: B.Sc. Informatik Bcc: evil@example.com');
    expect(message.text).toContain('From category: university');
    expect(message.text).toContain('From type: studyProgram');
    expect(message.text).toContain('From catalog id: program.cs');
    expect(message.text).toContain(`From piece: ${FROM_ID}`);
    expect(message.text).toContain('To: Software developer');
    expect(message.text).toContain('To type: role');
    expect(message.text).toContain('To catalog id: esco.software');
    expect(message.text).toContain('Why: This degree qualifies you for this role. <script>');
    expect(message.text).toContain('Reason: no_route');
    expect(message.text).toContain('Search: software');
    expect(message.text).toContain('Path: path-1');
    expect(message.text).toContain('Language: en');
    expect(message.text).toContain('Account: link-reporter@example.com');
    expect(message.text).toContain('http://localhost:3001/puzzle-path');
    expect(message.html).toContain('&lt;script&gt;');
    expect(message.html).not.toContain('<script>');
  });

  test('waits out the cooldown and still allows a retry after a mail failure', async () => {
    const user = await createUser({ email: 'link-reporter@example.com', verified: true });
    const token = tokenFor(user);

    sendMail.mockRejectedValueOnce(new Error('smtp down'));
    const failed = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody());
    expect(failed.status).toBe(502);
    expect(failed.body.code).toBe('SEND_FAILED');

    const retried = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody({ reason: 'not_found', toPieceId: null, toEntityType: null, toEntityId: null }));
    expect(retried.status).toBe(200);

    const cooled = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody());
    expect(cooled.status).toBe(429);
    expect(cooled.body.code).toBe('COOLDOWN');
    expect(sendMail).toHaveBeenCalledTimes(2);
  });

  test('stops after the daily limit', async () => {
    process.env.MISSING_LINK_REPORT_COOLDOWN_MS = '0';
    process.env.MISSING_LINK_REPORT_DAILY_LIMIT = '2';
    const user = await createUser({ email: 'link-reporter@example.com', verified: true });
    const token = tokenFor(user);

    for (let i = 0; i < 2; i += 1) {
      const res = await request(app)
        .post('/api/career-puzzle/missing-link-report')
        .set('Authorization', `Bearer ${token}`)
        .send(reportBody({ toTitle: `Role ${i} title`, reason: 'not_offered', toPieceId: null }));
      expect(res.status).toBe(200);
    }

    const limited = await request(app)
      .post('/api/career-puzzle/missing-link-report')
      .set('Authorization', `Bearer ${token}`)
      .send(reportBody({ toTitle: 'One more role' }));
    expect(limited.status).toBe(429);
    expect(limited.body.code).toBe('DAILY_LIMIT');
  });
});
