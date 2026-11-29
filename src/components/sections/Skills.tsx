import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { skillGroups } from '../../data/skills';
import { spotlightHandler } from '../../hooks/useSpotlight';
import { EASE, fadeUp, stagger } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';
import { TechIcon, techColor } from '../common/TechIcon';

/** Bento layout: each group gets a different footprint so the grid never feels repetitive. */
const layout: Record<string, { span: string; cols: string }> = {
  frontend: { span: 'lg:col-span-7', cols: 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4' },
  backend: { span: 'lg:col-span-5', cols: 'grid-cols-2 sm:grid-cols-3' },
  database: { span: 'lg:col-span-4', cols: 'grid-cols-2 lg:grid-cols-1' },
  tools: { span: 'lg:col-span-8', cols: 'grid-cols-2 sm:grid-cols-4' },
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 sm:py-32">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="container-x">
        <SectionHeading
          id="skills-heading"
          index="02"
          label="Technical skills"
          title={
            <>
              The stack I use to <Accent>ship.</Accent>
            </>
          }
          description="Technologies I use day to day to design, build and maintain business applications, grouped by where they sit in the stack."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {skillGroups.map((group, gi) => {
            const l = layout[group.id] ?? { span: 'lg:col-span-6', cols: 'grid-cols-2 sm:grid-cols-3' };
            return (
              <motion.article
                key={group.id}
                onMouseMove={spotlightHandler}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: EASE, delay: gi * 0.08 }}
                className={`card group/panel relative overflow-hidden p-6 sm:p-8 ${l.span}`}
                aria-labelledby={`skills-${group.id}`}
              >
                <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100" aria-hidden />
                <header className="relative mb-7 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-cyan">0{gi + 1}</span>
                    <h3 id={`skills-${group.id}`} className="mt-2 text-2xl font-semibold tracking-tight">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">{group.caption}</p>
                  </div>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                    {group.skills.length} tools
                  </span>
                </header>

                <motion.ul
                  variants={stagger(0.05, 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className={`relative grid gap-3 ${l.cols}`}
                >
                  {group.skills.map((s) => (
                    <motion.li
                      key={s.name}
                      variants={fadeUp}
                      whileHover={{ y: -4 }}
                      style={{ '--c': techColor(s.icon) } as CSSProperties}
                      className="group/skill flex items-center gap-3 rounded-2xl border border-line bg-white/[0.025] p-3 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[color-mix(in_srgb,var(--c)_55%,transparent)] hover:bg-[color-mix(in_srgb,var(--c)_8%,transparent)] hover:shadow-[0_10px_30px_-12px_var(--c)]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink/70 ring-1 ring-white/5 transition-transform duration-300 group-hover/skill:scale-110 group-hover/skill:-rotate-6">
                        <TechIcon name={s.icon} size={20} />
                      </span>
                      <span className="text-sm font-medium leading-tight">{s.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
