import { profile } from '../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div>
            <p className="hero__meta">
              {profile.location} · B.Tech CSE · Class of 2029
            </p>

            <h1 className="hero__title">
              Hi, I&apos;m <em>Sneha</em>
              <br />
              Jangra.
            </h1>

            <p className="hero__intro">{profile.intro}</p>

            <div className="hero__ctas">
              <a href="#projects" className="btn btn--slate">
                See projects
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get in touch
              </a>
              <button type="button" className="text-link" onClick={onOpenResume}>
                Resume
              </button>
            </div>

            <div className="hero__socials" aria-label="Links">
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode
              </a>
            </div>
          </div>

          <div className="hero__photo-wrap">
            <div className="hero__photo-backdrop" aria-hidden="true" />
            <img
              src={profile.photoUrl}
              alt={profile.photoAlt}
              className="hero__photo"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
