import { profile } from '../data/profile';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { education } = profile;

  return (
    <section id="about" className="section section--paper">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <p className="section-label">About</p>
            <div className="about-copy">
              {profile.about.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="about-facts">
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="about-fact__label">{fact.label}</p>
                  <p className="about-fact__value">{fact.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="edu-col">
            <p className="section-label">Education</p>
            <h2 className="edu-col__uni">{education.university}</h2>
            <p className="edu-col__degree">{education.degree}</p>
            <p className="edu-col__meta">
              {education.span} · {education.status}
            </p>
            <div className="edu-col__cgpa">
              <strong>{education.cgpa}</strong>
              <span>/ 10 CGPA</span>
            </div>
            <p className="edu-col__note">{education.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
