import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, BookMarked, Star, Users, CalendarDays } from 'lucide-react';
import { useRef, useState } from 'react';
import { githubSnapshot, githubUsername } from '../../data/github';
import { personal } from '../../data/personal';
import { useGithubData } from '../../hooks/useGithubData';
import { EASE, fadeUp, stagger } from '../animations/variants';
import { Accent, SectionHeading } from '../common/SectionHeading';
import { GithubIcon } from '../common/SocialIcons';

const langColors: Record<string, string> = {
  HTML: '#e34f26',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Java: '#f0a33a',
  'C#': '#8a5cd6',
  PHP: '#8f93d0',
  CSS: '#2f7fe0',
  SCSS: '#cf649a',
  Python: '#3776ab',
  C: '#a8b9cc',
  Hack: '#878787',
};

export function GithubActivity() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '200px' });
  const data = useGithubData(inView);
  const [chartOk, setChartOk] = useState(true);
  const totalLang = data.languages.reduce((s, l) => s + l.count, 0) || 1;

  const stats = [
    { icon: BookMarked, value: data.publicRepos, label: 'Public repositories' },
    { icon: Users, value: data.followers, label: 'Followers' },
    { icon: CalendarDays, value: data.memberSince, label: 'On GitHub since' },
  ];

  return (
    <section id="github" ref={ref} aria-labelledby="github-heading" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="github-heading"
            index="06"
            label="GitHub activity"
            title={
              <>
                Code in the <Accent>open.</Accent>
              </>
            }
            description="Personal experiments, academic projects and open-source contributions, pulled from my public GitHub profile."
          />
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-3 self-start rounded-full border border-line bg-white/[0.03] py-2 pl-2 pr-5 transition hover:border-white/25 lg:self-auto"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white text-ink">
              <GithubIcon size={18} />
            </span>
            <span className="text-sm">@{githubUsername}</span>
            <ArrowUpRight size={16} className="text-muted transition group-hover:rotate-45 group-hover:text-white" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Stats */}
          <motion.ul
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-5 sm:grid-cols-3 lg:col-span-3"
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <motion.li key={label} variants={fadeUp} className="card flex items-center gap-5 p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-electric/25 to-violet/10 text-cyan">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <p className="text-3xl font-semibold tracking-tight">{value}</p>
                  <p className="text-sm text-muted">{label}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Contribution chart + languages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="card min-w-0 p-6 sm:p-8 lg:col-span-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">Contribution activity</h3>
              <span className="font-mono text-[11px] text-dim">
                {data.source === 'live' ? 'Live from the GitHub API' : `Snapshot · ${githubSnapshot.asOf}`}
              </span>
            </div>
            <div className="mt-6 overflow-x-auto">
              {chartOk ? (
                <img
                  src={`https://ghchart.rshah.org/7c5cf6/${githubUsername}`}
                  alt={`GitHub contribution chart for ${githubUsername} over the last year`}
                  loading="lazy"
                  width={720}
                  height={112}
                  onError={() => setChartOk(false)}
                  className="min-w-[640px] w-full opacity-90 [filter:invert(1)_hue-rotate(180deg)_brightness(1.05)]"
                />
              ) : (
                <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan underline-offset-4 hover:underline">
                  The contribution chart couldn't load. View contributions on GitHub →
                </a>
              )}
            </div>
            <p className="mt-3 font-mono text-[10px] text-dim">Chart rendered by ghchart.rshah.org from public GitHub data.</p>

            <div className="mt-8">
              <p className="label-mono mb-3">Languages across public repositories</p>
              <div className="flex h-2.5 overflow-hidden rounded-full bg-white/5" aria-hidden>
                {data.languages.map((l) => (
                  <motion.span
                    key={l.name}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(l.count / totalLang) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: EASE }}
                    style={{ background: langColors[l.name] ?? '#64748b' }}
                  />
                ))}
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                {data.languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full" style={{ background: langColors[l.name] ?? '#64748b' }} aria-hidden />
                    {l.name} <span className="font-mono text-xs text-dim">{l.count} repos</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Repos */}
          <motion.ul
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3"
          >
            {data.repos.map((r) => (
              <motion.li key={r.name} variants={fadeUp}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full flex-col p-6 transition-colors duration-300 hover:border-line-strong hover:bg-elevated"
                >
                  <div className="flex items-start justify-between gap-3">
                    <BookMarked size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden />
                    <ArrowUpRight size={16} className="text-dim transition group-hover:rotate-45 group-hover:text-white" aria-hidden />
                  </div>
                  <h3 className="mt-4 break-words font-mono text-sm font-medium text-white">{r.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{r.description}</p>
                  <div className="mt-auto flex items-center gap-4 pt-5 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full" style={{ background: langColors[r.language] ?? '#64748b' }} aria-hidden />
                      {r.language}
                    </span>
                    <span className="flex items-center gap-1" aria-label={`${r.stars} stars`}>
                      <Star size={13} aria-hidden /> {r.stars}
                    </span>
                  </div>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
