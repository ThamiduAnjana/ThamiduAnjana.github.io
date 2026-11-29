import { motion } from 'framer-motion';
import { ExternalLink, Lock, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { categoryLabels } from '../../../data/projects';
import type { Project } from '../../../data/types';
import { EASE } from '../../animations/variants';
import { GithubIcon } from '../../common/SocialIcons';
import { ProjectMockup } from './ProjectMockup';

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        // simple focus trap
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" aria-label="Close project details" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-md" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
      >
        <div className="relative aspect-[16/8] w-full">
          <ProjectMockup variant={project.mockup} accent={project.accent} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="glass absolute right-4 top-4 grid size-11 place-items-center rounded-full text-white transition hover:rotate-90"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider" style={{ color: project.accent, background: `color-mix(in srgb, ${project.accent} 14%, transparent)` }}>
              {categoryLabels[project.category]}
            </span>
            <span className="text-sm text-muted">{project.context}</span>
          </div>
          <h3 id="project-modal-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">{project.description}</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="label-mono mb-3">What I worked on</p>
              <ul className="space-y-2.5">
                {project.details.map((d) => (
                  <li key={d} className="flex gap-3 text-sm leading-relaxed text-white/85">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: project.accent }} aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div>
                <p className="label-mono mb-3">My role</p>
                <p className="text-sm text-white/85">{project.role}</p>
              </div>
              <div>
                <p className="label-mono mb-3">Tech</p>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px]">{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition hover:bg-cyan">
                <GithubIcon size={16} /> View on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm">
                <ExternalLink size={16} /> Live site
              </a>
            )}
            {project.sourceNote && (
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <Lock size={14} aria-hidden /> {project.sourceNote}
              </span>
            )}
          </div>
          <p className="mt-4 font-mono text-[11px] text-dim">Thumbnail is an original illustration, not a product screenshot.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
