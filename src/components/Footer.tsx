import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© 2026 {profile.name}</span>
        <div className="footer__links">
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
    </footer>
  );
}
