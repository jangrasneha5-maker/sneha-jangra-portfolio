import { experiences } from '../data/experience';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <p className="section-label">Experience &amp; Leadership</p>
          <h2 className="section-heading">
            Internships &amp; <em>campus</em> roles.
          </h2>
        </Reveal>

        <Reveal delay={60} className="exp-list">
          {experiences.map((item) => (
            <article key={item.id} className="exp-row">
              <div className="exp-row__aside">
                <span className="exp-row__period">{item.period}</span>
                <span className={`status-pill status-pill--${item.tone}`}>{item.status}</span>
              </div>

              <div>
                <h3 className="exp-row__role">
                  {item.role} <span className="exp-row__org">— {item.organization}</span>
                </h3>
                <p className="exp-row__context">{item.context}</p>
                {item.highlights.length > 0 ? (
                  <ul className="modal-list" style={{ marginTop: '0.55rem' }}>
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="exp-row__note">{item.summary}</p>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
