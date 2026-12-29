const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const pool = require('../config/database');
const { forgotPassword, resetPassword } = require('../controllers/authController');

const originalQuery = pool.query;
const originalTransport = nodemailer.createTransport;
const originalEnv = { ...process.env };
let savedToken;
let sentMail;
let passwordHash;

process.env.SMTP_HOST = 'smtp.example.test';
process.env.SMTP_FROM = 'test@example.test';
process.env.FRONTEND_URL = 'https://example.test';
nodemailer.createTransport = () => ({
  sendMail: async (mail) => { sentMail = mail; },
});
pool.query = async (sql, params) => {
  if (sql.startsWith('SELECT id, email')) {
    return { rows: params[0] === 'user@example.test' ? [{ id: 1, email: params[0] }] : [] };
  }
  if (sql.startsWith('INSERT INTO password_reset_tokens')) {
    savedToken = params[1];
    return { rows: [] };
  }
  if (sql.includes('DELETE FROM password_reset_tokens')) {
    if (params[0] !== savedToken) return { rows: [] };
    savedToken = undefined;
    passwordHash = params[1];
    return { rows: [{ id: 1 }] };
  }
  throw new Error(`Unexpected query: ${sql}`);
};

after(async () => {
  pool.query = originalQuery;
  nodemailer.createTransport = originalTransport;
  process.env = originalEnv;
  await pool.end();
});

function response() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

test('reset links are emailed, stored as hashes and accepted only once', async () => {
  const known = response();
  await forgotPassword({ body: { email: 'user@example.test' } }, known);
  assert.equal(known.statusCode, 200);
  const token = new URL(sentMail.text.match(/https:\/\/\S+/)[0]).searchParams.get('token');
  assert.equal(savedToken, crypto.createHash('sha256').update(token).digest('hex'));
  assert.notEqual(savedToken, token);

  const unknown = response();
  await forgotPassword({ body: { email: 'unknown@example.test' } }, unknown);
  assert.deepEqual(unknown.body, known.body);

  const success = response();
  await resetPassword({ body: { token, password: 'new-password' } }, success);
  assert.equal(success.statusCode, 200);
  assert.equal(await bcrypt.compare('new-password', passwordHash), true);

  const reused = response();
  await resetPassword({ body: { token, password: 'new-password' } }, reused);
  assert.equal(reused.statusCode, 400);
});

test('reset rejects malformed tokens and invalid passwords', async () => {
  const invalid = response();
  await resetPassword({ body: { token: 'bad-token', password: 'new-password' } }, invalid);
  assert.equal(invalid.statusCode, 400);

  const short = response();
  await resetPassword({ body: { token: 'a'.repeat(64), password: 'short' } }, short);
  assert.equal(short.statusCode, 400);
});
