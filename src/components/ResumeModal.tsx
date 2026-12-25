import { useEffect } from 'react';
import { X } from 'lucide-react';
import { profile } from '../data/profile';
import { experiences } from '../data/experience';
import { activities } from '../data/activities';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const workshops = activities.filter((a) => a.tag.startsWith('Workshop'));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2
              id="resume-modal-title"
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 600 }}
            >
              {profile.name} — Resume
            </h2>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-subtle)' }}>
              {profile.location} · {profile.email}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close resume dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div>
                <p className="modal-section-label">Education</p>
                <p style={{ fontWeight: 600 }}>{profile.education.university}</p>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                  {profile.education.degree} · {profile.education.span} · CGPA {profile.education.cgpa}/10
                </p>
              </div>

              <div>
                <p className="modal-section-label">Experience &amp; Campus</p>
                <ul className="modal-list">
                  {experiences.map((exp) => (
                    <li key={exp.id}>
                      <strong>{exp.role}</strong>, {exp.organization} ({exp.period})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div>
                <p className="modal-section-label">Training &amp; Workshops</p>
                <ul className="modal-list">
                  {workshops.map((w) => (
                    <li key={w.id}>
                      {w.title} ({w.tag.replace('Workshop · ', '')})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="modal-section-label">Languages</p>
                <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)' }}>
                  {profile.languagesSpoken}
                </p>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            {profile.resume.hasResumePdf ? (
              <>
                <a
                  href={profile.resume.pdfPath}
                  download={profile.resume.fileName}
                  className="btn btn--slate btn--sm"
                >
                  Download PDF
                </a>
                <a
                  href={profile.resume.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sage btn--sm"
                >
                  Open PDF ↗
                </a>
              </>
            ) : (
              <>
                <a
                  href={`mailto:${profile.email}?subject=Resume%20Request%20-%20Sneha%20Jangra`}
                  className="btn btn--slate btn--sm"
                >
                  Request PDF via email
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                >
                  LinkedIn ↗
                </a>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--ink-subtle)',
                    alignSelf: 'center',
                  }}
                >
                  Drop PDF at public/resume/{profile.resume.fileName} to enable direct download
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
