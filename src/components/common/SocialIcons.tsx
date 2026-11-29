import { siGithub } from 'simple-icons';

interface IconProps {
  size?: number;
  className?: string;
}

export function GithubIcon({ size = 18, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
      <path d={siGithub.path} />
    </svg>
  );
}

/** Simple "in" mark — LinkedIn's logo is not distributed by Simple Icons. */
export function LinkedinIcon({ size = 18, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 5.98v6.47h-4v-5.73c0-1.37-.03-3.13-1.9-3.13-1.92 0-2.2 1.48-2.2 3.02v5.84h-4.3v-11Z" />
    </svg>
  );
}
