import type { PosterVariant } from '../data/projects';

interface ProjectPosterProps {
  variant: PosterVariant;
  title: string;
  index?: string;
}

// Soft, calming color-block covers with shapes strictly in the upper-right for clean text contrast.
export function ProjectPoster({ variant, title, index = '' }: ProjectPosterProps) {
  return (
    <div className={`project-cover project-cover--${variant}`} aria-hidden="true">
      {variant === 'hashnode' && (
        <span
          className="project-cover__shape"
          style={{
            right: '-10%',
            top: '-24%',
            width: '44%',
            aspectRatio: '1',
            borderRadius: '50%',
            backgroundColor: 'var(--sage-soft)',
            opacity: 0.92,
          }}
        />
      )}
      {variant === 'musician' && (
        <span
          className="project-cover__shape"
          style={{
            right: '-8%',
            top: '-24%',
            width: '42%',
            aspectRatio: '1',
            borderRadius: '50%',
            backgroundColor: 'var(--slate)',
            opacity: 0.9,
          }}
        />
      )}
      {variant === 'notifier' && (
        <span
          className="project-cover__shape"
          style={{
            right: '8%',
            top: '14%',
            width: '24%',
            aspectRatio: '1',
            borderRadius: '50%',
            backgroundColor: 'var(--clay-soft)',
            border: '1px solid rgba(35, 38, 46, 0.08)',
          }}
        />
      )}
      {variant === 'timer' && (
        <span
          className="project-cover__shape"
          style={{
            right: '7%',
            top: '10%',
            width: '26%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '14px solid var(--slate)',
            opacity: 0.85,
          }}
        />
      )}

      <span className="project-cover__num">{index}</span>
      <span className="project-cover__label">{title}</span>
    </div>
  );
}
