import { personal } from '../../data/personal';

/** "TA" monogram + wordmark. */
export function Logo({ showName = true }: { showName?: boolean }) {
  return (
    <span className="group flex items-center gap-3">
      <span className="gradient-border relative grid size-10 place-items-center rounded-xl bg-elevated font-mono text-sm font-bold tracking-tight transition-transform duration-500 group-hover:rotate-[-6deg]">
        <span className="text-white">T</span>
        <span className="absolute translate-x-[7px] text-gradient">A</span>
        <span className="sr-only">{personal.initials}</span>
      </span>
      {showName && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="text-sm font-semibold tracking-tight">{personal.name}</span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Software Engineer</span>
        </span>
      )}
    </span>
  );
}
