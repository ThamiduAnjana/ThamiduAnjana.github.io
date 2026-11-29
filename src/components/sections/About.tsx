import { motion, useReducedMotion } from 'framer-motion';
import { Blocks, Layers, Quote, Workflow } from 'lucide-react';
import { personal } from '../../data/personal';
import { Reveal } from '../animations/Reveal';
import { EASE, fadeUp, stagger } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';

const highlights = [
  { icon: Layers, title: 'Full-stack', text: 'Angular frontends, Laravel & .NET backends, relational databases.' },
  { icon: Workflow, title: 'Business-first', text: 'Real-world applications: POS, ordering, property and healthcare.' },
  { icon: Blocks, title: 'Built to last', text: 'Scalable architecture and code the next developer can maintain.' },
];

const facts = [
  { value: '2022', label: 'Building software professionally since' },
  { value: 'Full-stack', label: 'Angular · Laravel · MySQL in daily work' },
  { value: 'BSc', label: 'Management Information Systems, NSBM' },
];

function RotatingBadge() {
  const reduce = useReducedMotion();
  const text = 'SOFTWARE ENGINEER • FULL-STACK DEVELOPER • ';
  return (
    <div className="glass absolute -right-4 -top-6 grid size-28 place-items-center rounded-full sm:-right-8 sm:size-32" aria-hidden>
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-white/70 font-mono" fontSize="7.4" letterSpacing="1.6">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </motion.svg>
      <span className="font-serif text-2xl italic text-gradient">TA</span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Image column */}
        <Reveal className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:self-start">
          <div className="absolute -inset-3 -z-10 translate-x-4 translate-y-4 rounded-[2.25rem] border border-line" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-elevated">
            <motion.img
              src={personal.portrait.about}
              alt={`${personal.name} leaning against a tree, smiling`}
              width={854}
              height={1280}
              loading="lazy"
              decoding="async"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE }}
              className="aspect-[4/5] w-full object-cover object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
              <span>{personal.location}</span>
              <span className="text-cyan">UTC+05:30</span>
            </div>
          </div>
          <RotatingBadge />
        </Reveal>

        {/* Content column */}
        <div>
          <SectionHeading
            id="about-heading"
            index="01"
            label="About me"
            title={
              <>
                Turning business requirements into <Accent>reliable software.</Accent>
              </>
            }
          />

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg"
          >
            {personal.about.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className={i === personal.about.length - 1 ? 'text-white' : ''}>
                {p}
              </motion.p>
            ))}
          </motion.div>

          {/* Philosophy */}
          <Reveal className="gradient-border relative mt-10 rounded-3xl bg-elevated/70 p-6 sm:p-8">
            <Quote className="mb-4 text-violet" size={22} aria-hidden />
            <p className="font-serif text-2xl italic leading-snug text-white sm:text-[1.7rem]">{personal.philosophy}</p>
            <p className="label-mono mt-5">Development philosophy</p>
          </Reveal>

          {/* Highlights */}
          <motion.ul
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-6 grid gap-4 sm:grid-cols-3"
          >
            {highlights.map(({ icon: Icon, title, text }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="card p-5 transition-colors hover:border-line-strong"
              >
                <span className="mb-4 grid size-10 place-items-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/10 text-cyan">
                  <Icon size={18} aria-hidden />
                </span>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </motion.li>
            ))}
          </motion.ul>

          {/* Interests */}
          <Reveal className="mt-10">
            <p className="label-mono mb-4">Engineering interests</p>
            <ul className="flex flex-wrap gap-2">
              {personal.interests.map((t) => (
                <li key={t} className="rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Facts */}
          <motion.dl
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-12 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {facts.map((f) => (
              <motion.div key={f.label} variants={fadeUp} className="py-6 sm:px-6 sm:first:pl-0">
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{f.value}</dd>
                <dd className="mt-1 text-sm text-muted">{f.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
