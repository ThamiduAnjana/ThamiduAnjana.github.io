import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education } from '../../data/education';
import { spotlightHandler } from '../../hooks/useSpotlight';
import { EASE } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="education-heading"
            index="05"
            label="Education"
            title={
              <>
                Foundations in <Accent>tech & business.</Accent>
              </>
            }
            description="A technical diploma followed by a degree in information systems — engineering skills grounded in how organisations actually work."
          />
        </div>

        <ol className="relative space-y-6 border-l border-line pl-8 sm:pl-12">
          {education.map((e, i) => (
            <motion.li
              key={e.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[calc(2rem+21px)] top-6 grid size-10 place-items-center rounded-full border border-line bg-elevated text-cyan sm:-left-[calc(3rem+21px)]" aria-hidden>
                <GraduationCap size={18} />
              </span>
              <article onMouseMove={spotlightHandler} className="card group relative overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-8">
                <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <div className="relative">
                  <p className="font-mono text-sm text-cyan">{e.period}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{e.qualification}</h3>
                  <p className="mt-1 text-white/80">{e.institution}</p>
                  <p className="mt-4 leading-relaxed text-muted">{e.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-white/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="pointer-events-none absolute -bottom-6 right-4 font-serif text-[7rem] italic leading-none text-white/[0.03]" aria-hidden>
                  {e.period.slice(-4)}
                </span>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
