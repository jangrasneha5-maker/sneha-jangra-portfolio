import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectPoster } from './ProjectPoster';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2
            id="project-modal-title"
            style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600 }}
          >
            {project.title}
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-poster-wrap">
            <ProjectPoster variant={project.poster} title={project.title} index={project.index} />
          </div>

          <div className="modal-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <p className="modal-section-label">Purpose</p>
                <p style={{ color: 'var(--ink-muted)', lineHeight: 1.66 }}>{project.purpose}</p>
              </div>

              <div>
                <p className="modal-section-label">Key features</p>
                <ul className="modal-list">
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <p className="modal-section-label">Stack</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className="pill-subtle">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.howToRun && (
                <div>
                  <p className="modal-section-label">Run locally</p>
                  <pre className="modal-code-box">
                    <code>{project.howToRun}</code>
                  </pre>
                </div>
              )}

              {project.extraRepos && project.extraRepos.length > 0 && (
                <div>
                  <p className="modal-section-label">Earlier iterations</p>
                  <ul className="modal-list">
                    {project.extraRepos.map((repo) => (
                      <li key={repo.url}>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: 'var(--slate)', textDecoration: 'underline' }}
                        >
                          {repo.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--slate btn--sm"
            >
              GitHub Repo ↗
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sage btn--sm"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
