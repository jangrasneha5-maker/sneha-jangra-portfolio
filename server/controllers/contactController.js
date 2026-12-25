import { isMailConfigured, sendContactEmail } from '../services/mailService.js';

export async function handleContactSubmission(req, res, next) {
  try {
    if (!isMailConfigured()) {
      return res.status(503).json({
        error:
          'Email delivery is not configured on the server yet. Add your Resend or SMTP credentials in server/.env (see DEPLOYMENT.md), or reach out via email directly.',
      });
    }

    await sendContactEmail(req.sanitizedContact);

    return res.status(200).json({
      message: 'Thanks for reaching out! Your message has been sent.',
    });
  } catch (err) {
    return next(err);
  }
}
