import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, FileDown, MapPin, Send } from 'lucide-react';
import { useRef } from 'react';
import { personal } from '../../data/personal';
import { ParticleField } from '../animations/ParticleField';
import { EASE } from '../animations/variants';
import { Button } from '../common/Button';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';
import { TechIcon, type IconKey } from '../common/TechIcon';

const statusTone = {
  active: 'bg-emerald-400',
  available: 'bg-cyan',
  busy: 'bg-amber-400',
} as const;

const orbitChips: { icon: IconKey; label: string; pos: string; delay: number }[] = [
  { icon: 'angular', label: 'Angular', pos: 'left-[-6%] top-[14%]', delay: 0 },
  { icon: 'laravel', label: 'Laravel', pos: 'right-[-7%] top-[8%]', delay: 0.6 },
  { icon: 'dotnet', label: '.NET', pos: 'right-[-9%] top-[52%]', delay: 1.2 },
  { icon: 'mysql', label: 'MySQL', pos: 'left-[-8%] top-[58%]', delay: 1.8 },
];

export function Hero({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  const state = ready ? 'show' : 'hidden';
  const headlineWords = personal.headline.split(' ');
  const lastWord = headlineWords.pop() ?? '';

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 lg:pt-24"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <ParticleField className="absolute inset-0" />
        <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-electric/20 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 size-[460px] rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy */}
        <motion.div style={{ y: textY }} initial="hidden" animate={state} variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
          {personal.status.enabled && (
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { ease: EASE, duration: 0.6 } } }}
              className="glass mb-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-4 text-xs text-muted"
            >
              <span className="relative flex size-2.5">
                <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${statusTone[personal.status.tone]}`} />
                <span className={`relative inline-flex size-2.5 rounded-full ${statusTone[personal.status.tone]}`} />
              </span>
              {personal.status.label}
            </motion.div>
          )}

          <motion.p
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
            className="font-mono text-sm text-cyan"
          >
            <span className="text-dim">~/portfolio $</span> whoami
          </motion.p>

          {/* Animated name */}
          <p className="mt-2 font-serif text-4xl italic leading-tight sm:text-5xl" aria-label={personal.name}>
            {personal.name.split('').map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span
                  className="inline-block text-gradient"
                  variants={{
                    hidden: { y: '110%' },
                    show: { y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.035 } },
                  }}
                >
                  {ch === ' ' ? ' ' : ch}
                </motion.span>
              </span>
            ))}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl xl:text-[5.2rem]"
          >
            {headlineWords.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: '105%' },
                    show: { y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.45 + i * 0.07 } },
                  }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block font-serif font-normal italic text-gradient"
                variants={{
                  hidden: { y: '105%' },
                  show: { y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.45 + headlineWords.length * 0.07 } },
                }}
              >
                {lastWord}
              </motion.span>
            </span>
          </h1>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.9 } } }}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-sm"
          >
            <span className="text-white">{personal.title}</span>
            <span className="size-1.5 rotate-45 bg-gradient-to-br from-electric to-cyan" aria-hidden />
            <span className="text-white">{personal.subtitle}</span>
          </motion.div>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 1 } } }}
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 1.1 } } }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="#contact" icon={<Send size={16} />}>
              Contact Me
            </Button>
            {personal.cvUrl ? (
              <Button href={personal.cvUrl} variant="secondary" download icon={<FileDown size={16} />}>
                Download CV
              </Button>
            ) : (
              <Button
                href={`mailto:${personal.email}?subject=${encodeURIComponent('CV request')}`}
                variant="secondary"
                icon={<FileDown size={16} />}
              >
                Request CV
              </Button>
            )}
            <Button href={personal.socials.github} variant="secondary" external ariaLabel="GitHub profile" className="!px-3.5">
              <GithubIcon />
            </Button>
            <Button href={personal.socials.linkedin} variant="secondary" external ariaLabel="LinkedIn profile" className="!px-3.5">
              <LinkedinIcon />
            </Button>
          </motion.div>
        </motion.div>

        {/* Portrait composition */}
        <motion.div style={{ y: portraitY }} className="relative mx-auto w-full max-w-[400px] lg:max-w-[440px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -20 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
            className="absolute -inset-[9%] -z-10"
            aria-hidden
          >
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/15" />
            <div className="absolute inset-[8%] rounded-full border border-white/[0.06]" />
            <div className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_16px_4px_rgba(34,211,238,0.6)]" />
          </motion.div>

          <motion.figure
            initial={{ clipPath: 'inset(100% 0 0 0 round 2.5rem)', opacity: 0 }}
            animate={ready ? { clipPath: 'inset(0% 0 0 0 round 2.5rem)', opacity: 1 } : {}}
            transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
            className="gradient-border relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-elevated"
          >
            <motion.img
              src={personal.portrait.hero}
              alt={personal.portrait.alt}
              width={854}
              height={1280}
              {...{ fetchpriority: 'high' }}
              initial={{ scale: 1.2 }}
              animate={ready ? { scale: 1 } : {}}
              transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
              className="h-full w-full object-cover object-[50%_12%] [filter:saturate(0.9)_contrast(1.05)]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" aria-hidden />
            <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(79,124,255,0.18),transparent_45%,rgba(139,92,246,0.2))] mix-blend-overlay" aria-hidden />
            <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{personal.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin size={12} /> {personal.location}
                </p>
              </div>
              <span className="glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
                Since 2022
              </span>
            </figcaption>
          </motion.figure>

          {/* Floating tech chips */}
          {orbitChips.map((chip) => (
            <motion.div
              key={chip.icon}
              className={`absolute ${chip.pos} hidden sm:block`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: EASE, delay: 1 + chip.delay * 0.25 }}
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5 + chip.delay, repeat: Infinity, ease: 'easeInOut' }}
                className="glass flex items-center gap-2 rounded-2xl px-3 py-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]"
              >
                <TechIcon name={chip.icon} size={18} />
                <span className="text-xs font-medium">{chip.label}</span>
              </motion.div>
            </motion.div>
          ))}

          {/* Code card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
            className="glass absolute -bottom-10 -left-4 w-[78%] rounded-2xl p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] sm:-left-12 sm:w-[72%]"
            aria-hidden
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[10px] text-dim">engineer.ts</span>
            </div>
            <pre className="overflow-hidden font-mono text-[11px] leading-relaxed sm:text-xs">
              <span className="text-violet">const</span> <span className="text-cyan">engineer</span> = {'{'}
              {'\n'}  stack: [<span className="text-amber-300">'Angular'</span>, <span className="text-amber-300">'Laravel'</span>, <span className="text-amber-300">'.NET'</span>],
              {'\n'}  builds: <span className="text-amber-300">'business apps'</span>,
              {'\n'}  ships: <span className="text-emerald-300">true</span>,
              {'\n'}{'}'};
            </pre>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-dim transition hover:text-white md:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/20">
          <motion.span
            className="mt-2 size-1.5 rounded-full bg-cyan"
            animate={reduce ? undefined : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ArrowDown size={12} className="sr-only" />
      </motion.a>
    </section>
  );
}
