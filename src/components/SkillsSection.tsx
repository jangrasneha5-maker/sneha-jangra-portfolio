import { currentlyExploring, skillGroups, type SkillLevel } from '../data/skills';
import { Reveal } from './Reveal';

function levelClass(level: SkillLevel) {
  if (level === 'Comfortable') return 'status-pill status-pill--sage';
  if (level === 'Working knowledge') return 'status-pill status-pill--slate';
  return 'status-pill status-pill--clay';
}

export function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="skills-head">
          <p className="section-label">Skills</p>
          <h2 className="section-heading">
            Tools &amp; <em>technologies</em>.
          </h2>
          <p className="section-sub">
            Based on coursework and repositories on GitHub, grouped by where I actually use them.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 60} className="skill-group">
              <div className="skill-group__head">
                <h3 className="skill-group__title">{group.title}</h3>
                <p className="skill-group__desc">{group.description}</p>
              </div>

              <ul className="skill-group__rows">
                {group.items.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <div>
                      <p className="skill-item__name">{skill.name}</p>
                      <p className="skill-item__note">{skill.note}</p>
                    </div>
                    <span className={levelClass(skill.level)}>{skill.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="exploring-line">
          <span className="exploring-line__label">Currently exploring</span>
          <span>{currentlyExploring.join(' · ')}</span>
        </Reveal>
      </div>
    </section>
  );
}
