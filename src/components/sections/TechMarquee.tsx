import { marqueeTech } from '../../data/skills';
import { TechIcon } from '../common/TechIcon';

/** Infinite scrolling strip of technologies (CSS animation, paused on hover). */
export function TechMarquee() {
  const items = [...marqueeTech, ...marqueeTech];
  return (
    <div className="relative border-y border-line bg-surface/60 py-6" aria-label="Technologies I work with">
      <div className="mask-fade-x group flex overflow-hidden">
        <ul className="flex w-max shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              aria-hidden={i >= marqueeTech.length}
              className="flex items-center gap-3 whitespace-nowrap text-muted transition hover:text-white"
            >
              <TechIcon name={t.icon} size={22} />
              <span className="font-mono text-sm uppercase tracking-[0.16em]">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
