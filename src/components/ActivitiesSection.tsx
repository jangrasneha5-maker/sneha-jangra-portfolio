import { activities } from '../data/activities';
import { Reveal } from './Reveal';

export function ActivitiesSection() {
  return (
    <section id="activities" className="section section--warm">
      <div className="container">
        <Reveal>
          <p className="section-label">Training &amp; Activities</p>
          <h2 className="section-heading">
            Workshops &amp; <em>beyond</em>.
          </h2>
        </Reveal>

        <div className="activities-grid">
          {activities.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60} className="activity-item">
              <span className="status-pill status-pill--slate" style={{ width: 'fit-content' }}>
                {item.tag}
              </span>
              <h3 className="activity-item__title">{item.title}</h3>
              <p className="activity-item__desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
