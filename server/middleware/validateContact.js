const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function validateContact(req, res, next) {
  const body = req.body ?? {};

  // Honeypot anti-spam trap: silently accept if filled so bots get no signal
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({
      message: 'Thanks for reaching out!',
    });
  }

  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 160);
  const subject = cleanText(body.subject, 160);
  const message = cleanText(body.message, 4000);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (subject.length < 3) {
    return res.status(400).json({ error: 'Please include a short subject line.' });
  }
  if (message.length < 15) {
    return res.status(400).json({ error: 'Please write a message of at least 15 characters.' });
  }

  // Strip CR/LF from header-adjacent fields to prevent header injection
  req.sanitizedContact = {
    name: name.replace(/[\r\n]/g, ' '),
    email: email.replace(/[\r\n]/g, ''),
    subject: subject.replace(/[\r\n]/g, ' '),
    message,
  };

  return next();
}
