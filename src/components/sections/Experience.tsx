import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Check, ChevronDown, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { experiences } from '../../data/experience';
import type { Experience as ExperienceItem } from '../../data/types';
import { EASE } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const current = item.end === 'Present';
  const panelId = `exp-panel-${item.id}`;

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative grid gap-4 pl-10 md:grid-cols-[180px_1fr] md:gap-10 md:pl-0"
    >
      {/* Dot */}
      <span
        className="absolute left-[6px] top-2 z-10 md:left-[211px]"
        aria-hidden
      >
        <span className="relative flex size-[18px] items-center justify-center rounded-full border border-cyan/60 bg-ink">
          {current && <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan/40" />}
          <span className="size-2 rounded-full bg-cyan" />
        </span>
      </span>

      {/* Date column */}
      <div className="md:pt-1 md:text-right">
        <p className="font-mono text-sm text-white">{item.period}</p>
        <p className="label-mono mt-1">{item.type}</p>
      </div>

      {/* Card */}
      <article className={`card overflow-hidden md:ml-10 ${current ? 'gradient-border' : ''}`}>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.role}</h3>
              <p className="mt-1 flex items-center gap-2 text-muted">
                <Briefcase size={14} aria-hidden /> {item.company}
              </p>
            </div>
            {current && (
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
                Current
              </span>
            )}
          </div>

          <p className="mt-4 leading-relaxed text-muted">{item.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {item.tech.map((t) => (
              <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/80">
                {t}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-white/90 transition hover:border-cyan/50 hover:text-white"
          >
            {open ? 'Hide details' : 'Responsibilities & contributions'}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={16} />
            </motion.span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="grid gap-8 border-t border-line bg-white/[0.015] p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="label-mono mb-4">Responsibilities</p>
                  <ul className="space-y-2.5">
                    {item.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-sm leading-relaxed text-white/85">
                        <Check size={16} className="mt-0.5 shrink-0 text-cyan" aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label-mono mb-4">Key contributions</p>
                  <ul className="space-y-2.5">
                    {item.contributions.map((c) => (
                      <li key={c} className="flex gap-3 rounded-xl border border-line bg-ink/40 p-3 text-sm text-white/85">
                        <Sparkles size={16} className="mt-0.5 shrink-0 text-violet" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </motion.li>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="experience-heading"
          index="03"
          label="Experience"
          title={
            <>
              Where I've been <Accent>building.</Accent>
            </>
          }
          description="Professional experience across PHP/Laravel and .NET ecosystems, from internship to full-stack engineering."
        />

        <ol ref={ref} className="relative mt-16 space-y-12">
          {/* Track + scroll-linked fill */}
          <span className="absolute bottom-0 left-[15px] top-2 w-px bg-line md:left-[220px]" aria-hidden />
          <motion.span
            style={{ scaleY }}
            className="absolute bottom-0 left-[15px] top-2 w-px origin-top bg-gradient-to-b from-cyan via-violet to-electric md:left-[220px]"
            aria-hidden
          />
          {experiences.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
