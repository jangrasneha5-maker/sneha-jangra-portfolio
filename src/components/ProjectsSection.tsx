import { useState } from 'react';
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectPoster } from './ProjectPoster';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const categories: ProjectCategory[] = ['All', 'Full-Stack', 'Python'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const visible =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section section--paper">
      <div className="container">
        <div className="projects-head">
          <Reveal>
            <p className="section-label">Selected Work</p>
            <h2 className="section-heading">
              Featured <em>projects</em>.
            </h2>
            <p className="section-sub">
              My top four repositories across full-stack web development and Python utilities.
            </p>
          </Reveal>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-tab ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visible.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 2) * 70} className="project-card">
              <button
                type="button"
                className="project-card__cover-btn"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                <ProjectPoster
                  variant={project.poster}
                  title={project.title}
                  index={project.index}
                />
              </button>

              <div className="project-card__meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3 className="project-card__title">
                <button type="button" onClick={() => onSelectProject(project)}>
                  {project.title}
                </button>
              </h3>

              <p className="project-card__desc">{project.shortDescription}</p>

              <p className="project-card__stack">
                {project.technologies.slice(0, 4).join(' · ')}
              </p>

              <div className="project-card__links">
                <button
                  type="button"
                  className="text-link"
                  onClick={() => onSelectProject(project)}
                >
                  Details →
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  GitHub
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{ color: 'var(--slate)' }}
                  >
                    Live demo ↗
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <p className="projects-more">
          Earlier console exercises in C, Java, and Python (such as Banking Simulator, Slot Machine,
          and Number Guessing Game) are available on{' '}
          <a
            href={`${profile.social.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
