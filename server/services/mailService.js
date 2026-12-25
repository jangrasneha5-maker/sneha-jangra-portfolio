import nodemailer from 'nodemailer';

function getProvider() {
  const explicit = (process.env.MAIL_PROVIDER || '').trim().toLowerCase();
  if (explicit === 'resend' || explicit === 'smtp') return explicit;
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return 'smtp';
  return 'none';
}

export function isMailConfigured() {
  const to = (process.env.CONTACT_TO_EMAIL || '').trim();
  if (!to) return false;

  const provider = getProvider();
  if (provider === 'resend') {
    return Boolean((process.env.RESEND_API_KEY || '').trim());
  }
  if (provider === 'smtp') {
    return Boolean(
      (process.env.SMTP_HOST || '').trim() &&
        (process.env.SMTP_USER || '').trim() &&
        (process.env.SMTP_PASS || '').trim()
    );
  }
  return false;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactEmail({ name, email, subject, message }) {
  const to = process.env.CONTACT_TO_EMAIL.trim();
  const provider = getProvider();

  const textBody = [
    `New portfolio message from ${name} <${email}>`,
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #141824;">
      <h2 style="margin-bottom: 8px;">New portfolio message</h2>
      <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border: none; border-top: 1px solid #ddd; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;

  if (provider === 'resend') {
    const from = (process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>').trim();
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend API error (${res.status}): ${errText}`);
    }
    return { provider: 'resend' };
  }

  if (provider === 'smtp') {
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE !== 'false';
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST.trim(),
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER.trim(),
        pass: process.env.SMTP_PASS.trim(),
      },
    });

    await transporter.sendMail({
      from: (process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER).trim(),
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: textBody,
      html: htmlBody,
    });
    return { provider: 'smtp' };
  }

  const err = new Error('Mail service is not configured.');
  err.code = 'MAIL_NOT_CONFIGURED';
  throw err;
}
