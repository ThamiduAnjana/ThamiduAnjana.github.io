import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { forwardRef, useMemo, useState } from 'react';
import { categoryLabels, projects } from '../../../data/projects';
import type { Project, ProjectCategory } from '../../../data/types';
import { EASE } from '../../animations/variants';
import { Accent, SectionHeading } from '../../common/SectionHeading';
import { GithubIcon } from '../../common/SocialIcons';
import { ProjectModal } from './ProjectModal';
import { ProjectMockup } from './ProjectMockup';

type Filter = 'all' | 'professional' | 'internship' | 'personal-academic';

const filters: { id: Filter; label: string; match: (c: ProjectCategory) => boolean }[] = [
  { id: 'all', label: 'All work', match: () => true },
  { id: 'professional', label: 'Professional', match: (c) => c === 'professional' },
  { id: 'internship', label: 'Internship', match: (c) => c === 'internship' },
  { id: 'personal-academic', label: 'Personal & Academic', match: (c) => c === 'personal' || c === 'academic' },
];

type CardProps = { project: Project; featured: boolean; onOpen: () => void };

const ProjectCard = forwardRef<HTMLElement, CardProps>(function ProjectCard({ project, featured, onOpen }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`group card flex flex-col overflow-hidden transition-colors duration-500 hover:border-line-strong ${
        featured ? 'md:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        className={`relative block overflow-hidden text-left ${featured ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10]'}`}
        aria-label={`Open details for ${project.title}`}
      >
        <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          <ProjectMockup variant={project.mockup} accent={project.accent} />
        </div>
        <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: project.accent }}>
          {categoryLabels[project.category]}
        </span>
      </button>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:p-10' : ''}`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">{project.context}</p>
        <h3 className={`mt-2 font-semibold tracking-tight ${featured ? 'text-3xl lg:text-4xl' : 'text-xl'}`}>{project.title}</h3>
        <p className={`mt-3 leading-relaxed text-muted ${featured ? 'text-base lg:text-lg' : 'text-sm'}`}>{project.description}</p>

        {featured && (
          <ul className="mt-6 hidden space-y-2.5 border-t border-line pt-6 lg:block">
            {project.details.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-white/80">
                <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: project.accent }} aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-white/80">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-7">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm transition hover:border-white/30 hover:bg-white/5"
          >
            View project
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
          </button>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="grid size-11 place-items-center rounded-full border border-line text-muted transition hover:border-white/30 hover:text-white"
            >
              <GithubIcon size={17} />
            </a>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-dim" title={project.sourceNote}>
              <Lock size={12} aria-hidden /> Private source
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
});

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const f = filters.find((x) => x.id === filter)!;
    return projects.filter((p) => f.match(p.category));
  }, [filter]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 sm:py-32">
      <div className="absolute left-1/2 top-40 -z-10 size-[600px] -translate-x-1/2 rounded-full bg-violet/10 blur-[140px]" aria-hidden />
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-heading"
            index="04"
            label="Featured projects"
            title={
              <>
                Selected work, <Accent>shipped & shared.</Accent>
              </>
            }
            description="Professional products I've contributed to, plus personal and academic projects from my GitHub. Company source code is private, so thumbnails are original illustrations."
          />

          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-full border border-line bg-white/[0.03] p-1 lg:shrink-0">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative min-h-10 rounded-full px-4 text-sm transition-colors ${filter === f.id ? 'text-white' : 'text-muted hover:text-white'}`}
              >
                {filter === f.id && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} featured={i === 0 && !!p.featured} onOpen={() => setSelected(p)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
