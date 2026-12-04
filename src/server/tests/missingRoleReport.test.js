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
const CareerPath = require('../models/CareerPath');
const { resetMissingRoleReportRateLimitForTests } = require('../services/occupations/missingRoleReportService');

const ENV_KEYS = [
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'EMAIL_FROM',
  'MISSING_ROLE_REPORT_TO',
  'MISSING_ROLE_REPORT_COOLDOWN_MS',
  'MISSING_ROLE_REPORT_DAILY_LIMIT',
  'CLIENT_URL',
];

const sendMail = jest.fn();

function sendMailMock() {
  return sendMail;
}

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

describe('POST /api/occupations/missing-role-report', () => {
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
    resetMissingRoleReportRateLimitForTests();
    process.env.SMTP_HOST = 'smtp.test.local';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'mailer@test.local';
    process.env.SMTP_PASS = 'test-pass';
    process.env.EMAIL_FROM = 'info@test.local';
    process.env.MISSING_ROLE_REPORT_TO = 'team@test.local';
    process.env.CLIENT_URL = 'http://localhost:3001';
    process.env.MISSING_ROLE_REPORT_COOLDOWN_MS = '30000';
    process.env.MISSING_ROLE_REPORT_DAILY_LIMIT = '10';
    sendMail.mockReset();
    sendMail.mockResolvedValue({ messageId: 'test-message-id' });
    nodemailer.createTransport.mockReset();
    nodemailer.createTransport.mockReturnValue({ sendMail });
  });

  test('rejects a request without a session', async () => {
    const res = await request(app)
      .post('/api/occupations/missing-role-report')
      .send({ title: 'Prompt engineer' });

    expect(res.status).toBe(401);
    expect(sendMailMock()).not.toHaveBeenCalled();
  });

  test('rejects an unverified account', async () => {
    const user = await createUser({ email: 'unverified@example.com', verified: false });
    const res = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${tokenFor(user)}`)
      .send({ title: 'Prompt engineer' });

    expect(res.status).toBe(403);
    expect(sendMailMock()).not.toHaveBeenCalled();
  });

  test('rejects a role name that is too short and an unknown domain', async () => {
    const user = await createUser({ email: 'reporter@example.com', verified: true });
    const token = tokenFor(user);

    const short = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'A' });
    expect(short.status).toBe(400);
    expect(short.body.code).toBe('INVALID_TITLE');

    const domain = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Prompt engineer', domain: 'Not a real industry' });
    expect(domain.status).toBe(400);
    expect(domain.body.code).toBe('INVALID_DOMAIN');
    expect(sendMailMock()).not.toHaveBeenCalled();
  });

  test('emails the team inbox and does not create a role', async () => {
    const before = await CareerPath.countDocuments();
    const user = await createUser({ email: 'reporter@example.com', verified: true });

    const res = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${tokenFor(user)}`)
      .send({
        title: 'Prompt engineer\nBcc: evil@example.com',
        domain: 'Artificial Intelligence',
        note: 'Seen on job posts. <script>',
        query: 'Prompt engineer',
        domainFilter: 'Artificial Intelligence',
        resultCount: 0,
        lang: 'de',
      });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true });
    expect(await CareerPath.countDocuments()).toBe(before);
    expect(sendMailMock()).toHaveBeenCalledTimes(1);

    const message = sendMailMock().mock.calls[0][0];
    expect(message.to).toBe('team@test.local');
    expect(message.from).toBe('info@test.local');
    expect(message.replyTo).toBe('reporter@example.com');
    expect(message.subject).toBe('Missing role: Prompt engineer Bcc: evil@example.com');
    expect(message.subject).not.toMatch(/[\r\n]/);
    expect(message.text).toContain('Role name: Prompt engineer Bcc: evil@example.com');
    expect(message.text).toContain('Domain: Artificial Intelligence');
    expect(message.text).toContain('Note: Seen on job posts. <script>');
    expect(message.text).toContain('Results: 0');
    expect(message.text).toContain('Language: de');
    expect(message.text).toContain('Account: reporter@example.com');
    expect(message.text).toContain('http://localhost:3001/explore-roles?q=Prompt+engineer');
    expect(message.html).toContain('&lt;script&gt;');
    expect(message.html).not.toContain('<script>');
  });

  test('waits out the cooldown and still allows a retry after a mail failure', async () => {
    const user = await createUser({ email: 'reporter@example.com', verified: true });
    const token = tokenFor(user);
    const payload = { title: 'Prompt engineer', resultCount: 3, query: 'engineer' };

    sendMailMock().mockRejectedValueOnce(new Error('smtp down'));
    const failed = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send(payload);
    expect(failed.status).toBe(502);
    expect(failed.body.code).toBe('SEND_FAILED');

    const retried = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send(payload);
    expect(retried.status).toBe(200);

    const cooled = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send(payload);
    expect(cooled.status).toBe(429);
    expect(cooled.body.code).toBe('COOLDOWN');
    expect(sendMailMock()).toHaveBeenCalledTimes(2);
  });

  test('stops after the daily limit', async () => {
    process.env.MISSING_ROLE_REPORT_COOLDOWN_MS = '0';
    process.env.MISSING_ROLE_REPORT_DAILY_LIMIT = '2';
    const user = await createUser({ email: 'reporter@example.com', verified: true });
    const token = tokenFor(user);

    for (let i = 0; i < 2; i += 1) {
      const res = await request(app)
        .post('/api/occupations/missing-role-report')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: `Role ${i} title` });
      expect(res.status).toBe(200);
    }

    const limited = await request(app)
      .post('/api/occupations/missing-role-report')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'One more role' });
    expect(limited.status).toBe(429);
    expect(limited.body.code).toBe('DAILY_LIMIT');
  });
});
