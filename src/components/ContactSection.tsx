import { useState, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenResume: () => void;
}

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialFields: FormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(fields.email.trim())) errors.email = 'Please enter a valid email.';
  if (fields.subject.trim().length < 3) errors.subject = 'Please add a subject.';
  if (fields.message.trim().length < 15) errors.message = 'Write a slightly longer message (15+ chars).';
  return errors;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [fields, setFields] = useState<FormFields>(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim();
  const apiBase = (import.meta.env.VITE_CONTACT_API_URL as string | undefined)?.trim() ?? '';
  const contactUrl = formspreeEndpoint || `${apiBase.replace(/\/$/, '')}/api/contact`;

  const handleChange = (key: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(fields);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setFeedback({ type: 'error', message: 'Please check the fields above.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(contactUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      });

      const contentType = response.headers.get('content-type') ?? '';
      const payload = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok) {
        setFeedback({
          type: 'error',
          message: payload?.error || 'Could not send right now.',
        });
        return;
      }

      setFields(initialFields);
      setErrors({});
      setFeedback({
        type: 'success',
        message: payload?.message || 'Sent — thanks for reaching out!',
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Could not reach the mail server. You can email me directly instead:',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section--slate">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <p className="section-label section-label--light">Contact</p>
            <h2 className="section-heading">
              Say <em>hi</em>.
            </h2>
            <p>
              Open to internship conversations, student projects, collaborations, and campus events.
              Drop a note here or reach out directly.
            </p>

            <div className="contact-plain-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode ↗
              </a>
              <button type="button" onClick={onOpenResume}>
                Resume
              </button>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave empty</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={fields.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={fields.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What's this about?"
                  value={fields.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <span className="field-error">{errors.subject}</span>}
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Your note..."
                  value={fields.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              {feedback && (
                <div
                  className={`form-feedback form-feedback--${feedback.type}`}
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                >
                  {feedback.message}{' '}
                  {feedback.type === 'error' && (
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  )}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn--light" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
