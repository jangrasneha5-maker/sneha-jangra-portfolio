import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';

describe('Contact API', () => {
  let server;
  let baseUrl;

  before(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.CONTACT_TO_EMAIL;
    const app = createApp();
    server = app.listen(0);
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(() => {
    server.close();
  });

  it('GET /api/health returns ok and honest mailConfigured flag', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.mailConfigured, false);
  });

  it('POST /api/contact rejects invalid payload with 400', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'bad', subject: 'Hi', message: 'short' }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(body.error);
  });

  it('POST /api/contact silently handles honeypot spam field', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Buy stuff',
        message: 'Spam message that is definitely long enough.',
        website: 'http://spam.example.com',
      }),
    });
    assert.equal(res.status, 200);
  });

  it('POST /api/contact returns 503 when mail credentials are not configured', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Sneha Test',
        email: 'recruiter@example.com',
        subject: 'Internship Opportunity',
        message: 'Hi Sneha, we would love to talk about an internship role.',
      }),
    });
    assert.equal(res.status, 503);
    const body = await res.json();
    assert.match(body.error, /not configured/i);
  });

  it('Unknown route returns 404 JSON', async () => {
    const res = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(res.status, 404);
  });
});
