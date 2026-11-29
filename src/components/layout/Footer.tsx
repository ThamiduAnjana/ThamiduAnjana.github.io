import { ArrowUp } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { personal } from '../../data/personal';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';
import { Logo } from '../common/Logo';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-surface/50">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {personal.title} &amp; {personal.subtitle}. Building practical, maintainable software for real businesses.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label-mono mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm text-muted transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-mono mb-4">Elsewhere</p>
            <div className="flex gap-2">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass grid size-11 place-items-center rounded-full text-muted transition hover:text-white"
              >
                <GithubIcon />
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass grid size-11 place-items-center rounded-full text-muted transition hover:text-white"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-dim">
            © {year} {personal.name}. Designed &amp; built with React, Tailwind &amp; Framer Motion.
          </p>
          <a
            href="#home"
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition hover:text-white"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-line transition group-hover:-translate-y-1 group-hover:border-cyan/60">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
