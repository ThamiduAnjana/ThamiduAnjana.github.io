import type { CSSProperties, ReactNode } from 'react';
import type { MockupVariant } from '../../../data/types';

/**
 * Original CSS illustrations used as project thumbnails.
 * These are NOT screenshots of the real products — they are labelled "Illustrative mockup".
 */

const Bar = ({ w = '60%', o = 0.14, h = 6, accent = false }: { w?: string; o?: number; h?: number; accent?: boolean }) => (
  <i
    className="block rounded-full"
    style={{ width: w, height: h, background: accent ? 'var(--a)' : `rgba(255,255,255,${o})` }}
  />
);

const Panel = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-lg border border-white/[0.07] bg-white/[0.035] p-2 ${className}`}>{children}</div>
);

function Pos() {
  return (
    <div className="grid h-full grid-cols-[1fr_38%] gap-2">
      <div className="grid grid-cols-3 content-start gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Panel key={i} className="flex flex-col gap-1.5">
            <span className="aspect-square rounded-md" style={{ background: `color-mix(in srgb, var(--a) ${18 + i * 7}%, transparent)` }} />
            <Bar w="80%" />
            <Bar w="40%" o={0.25} accent={i === 1} />
          </Panel>
        ))}
      </div>
      <Panel className="flex flex-col gap-2">
        <Bar w="50%" o={0.3} />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex justify-between gap-2">
            <Bar w="55%" />
            <Bar w="20%" o={0.25} />
          </div>
        ))}
        <div className="mt-auto space-y-1.5 border-t border-white/10 pt-2">
          <div className="flex justify-between"><Bar w="30%" o={0.3} /><Bar w="25%" accent /></div>
          <span className="block h-5 rounded-md" style={{ background: 'var(--a)' }} />
        </div>
      </Panel>
    </div>
  );
}

function Food() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex h-[34%] items-end rounded-lg p-2.5" style={{ background: 'linear-gradient(120deg, color-mix(in srgb, var(--a) 55%, transparent), transparent)' }}>
        <div className="w-1/2 space-y-1.5"><Bar w="90%" o={0.6} h={8} /><Bar w="60%" o={0.35} /></div>
      </div>
      <div className="flex gap-1.5">
        {['All', 'Rice', 'Pizza', 'Drinks'].map((c, i) => (
          <span key={c} className="rounded-full px-2 py-0.5 text-[7px] text-white/70" style={{ background: i === 0 ? 'var(--a)' : 'rgba(255,255,255,0.06)' }}>{c}</span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <Panel key={i} className="flex flex-col items-center gap-1.5">
            <span className="mt-1 aspect-square w-3/5 rounded-full border-4 border-white/10" style={{ background: `radial-gradient(circle at 40% 40%, color-mix(in srgb, var(--a) ${70 - i * 12}%, #fff 0%), color-mix(in srgb, var(--a) 30%, transparent))` }} />
            <Bar w="70%" />
            <div className="flex w-full items-center justify-between"><Bar w="35%" o={0.3} /><span className="grid size-3.5 place-items-center rounded-full text-[8px] leading-none" style={{ background: 'var(--a)' }}>+</span></div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function Property() {
  return (
    <div className="grid h-full grid-cols-2 gap-2">
      {[0, 1, 2, 3].map((i) => (
        <Panel key={i} className="flex flex-col gap-1.5">
          <div className="flex h-[52%] items-end justify-center gap-1 rounded-md bg-gradient-to-t from-white/[0.06] to-transparent px-2">
            {[60, 90, 45, 75].map((h, j) => (
              <span key={j} className="w-1/5 rounded-t-sm" style={{ height: `${h - i * 5}%`, background: j === 1 ? 'color-mix(in srgb, var(--a) 60%, transparent)' : 'rgba(255,255,255,0.12)' }} />
            ))}
          </div>
          <Bar w="75%" o={0.2} />
          <div className="flex items-center justify-between">
            <Bar w="40%" />
            <span className="rounded-full px-1.5 text-[6px]" style={{ background: 'color-mix(in srgb, var(--a) 25%, transparent)', color: 'var(--a)' }}>{i % 2 ? 'LEASED' : 'OPEN'}</span>
          </div>
        </Panel>
      ))}
    </div>
  );
}

function Hospital() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <Panel key={i} className="space-y-1.5"><Bar w="50%" /><Bar w="35%" h={9} o={0.4} accent={i === 0} /></Panel>
        ))}
      </div>
      <Panel className="h-[36%]">
        <svg viewBox="0 0 200 50" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
          <polyline fill="none" stroke="var(--a)" strokeWidth="2" points="0,30 40,30 50,30 58,8 66,46 74,26 84,30 120,30 130,30 138,12 146,42 154,28 164,30 200,30" />
        </svg>
      </Panel>
      <div className="flex-1 space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-md bg-white/[0.03] p-1.5">
            <span className="size-4 rounded-full bg-white/15" />
            <Bar w="35%" />
            <span className="ml-auto"><Bar w="28px" o={0.3} accent={i === 1} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Auth() {
  return (
    <div className="grid h-full place-items-center">
      <div className="flex w-[62%] flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3">
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="var(--a)" strokeWidth="1.8" aria-hidden>
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <Bar w="55%" o={0.3} />
        <span className="block h-4 w-full rounded-md border border-white/10 bg-ink/50" />
        <span className="block h-4 w-full rounded-md border border-white/10 bg-ink/50" />
        <span className="block h-4 w-full rounded-md" style={{ background: 'var(--a)' }} />
        <div className="flex w-full justify-center gap-1.5 pt-1">
          {[0, 1, 2].map((i) => <span key={i} className="size-3 rounded-full bg-white/15" />)}
        </div>
      </div>
    </div>
  );
}

function Workforce() {
  const cells = [3, 1, 4, 2, 4, 0, 0, 4, 3, 4, 4, 2, 0, 0, 2, 4, 4, 3, 4, 0, 0, 4, 4, 1, 4, 3, 0, 0, 4, 2, 4, 4, 4, 0, 0];
  return (
    <div className="grid h-full grid-cols-[1fr_34%] gap-2">
      <Panel>
        <div className="mb-2 flex justify-between"><Bar w="40%" o={0.3} /><Bar w="18%" accent /></div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((v, i) => (
            <span key={i} className="aspect-square rounded-[3px]" style={{ background: v ? `color-mix(in srgb, var(--a) ${v * 22}%, transparent)` : 'rgba(255,255,255,0.05)' }} />
          ))}
        </div>
      </Panel>
      <div className="flex flex-col gap-2">
        <Panel className="grid flex-1 place-items-center">
          <svg viewBox="0 0 36 36" className="size-14" aria-hidden>
            <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="var(--a)" strokeWidth="5" strokeDasharray="66 88" strokeLinecap="round" transform="rotate(-90 18 18)" />
          </svg>
        </Panel>
        <Panel className="space-y-1.5"><Bar w="70%" /><Bar w="45%" o={0.3} /></Panel>
      </div>
    </div>
  );
}

function Ecommerce() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2"><Bar w="30%" o={0.3} h={8} /><span className="ml-auto h-4 w-1/3 rounded-full bg-white/[0.06]" /></div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Panel key={i} className="flex flex-col gap-1">
            <div className="grid flex-1 place-items-center rounded-md bg-white/[0.04]">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke={i % 2 ? 'var(--a)' : 'rgba(255,255,255,0.4)'} strokeWidth="1.6" aria-hidden>
                <path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8a3 3 0 016 0" />
              </svg>
            </div>
            <Bar w="70%" />
          </Panel>
        ))}
      </div>
    </div>
  );
}

function Mobile() {
  return (
    <div className="flex h-full items-center justify-center gap-4">
      <div className="flex h-[96%] w-[34%] flex-col gap-1.5 rounded-[14px] border-2 border-white/15 bg-ink/70 p-1.5">
        <span className="mx-auto h-1 w-1/3 rounded-full bg-white/20" />
        <div className="h-[22%] rounded-md" style={{ background: 'linear-gradient(135deg, var(--a), transparent)' }} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1">
            <span className="size-3.5 rounded bg-white/15" />
            <Bar w="50%" />
          </div>
        ))}
        <span className="mt-auto block h-3.5 rounded-md" style={{ background: 'var(--a)' }} />
      </div>
      <div className="hidden w-[30%] space-y-2 sm:block">
        <Bar w="90%" o={0.25} h={8} />
        <Bar w="70%" />
        <Bar w="80%" />
        <Bar w="40%" accent />
      </div>
    </div>
  );
}

function Invoice() {
  return (
    <Panel className="flex h-full flex-col gap-1.5 p-3">
      <div className="mb-1 flex justify-between"><Bar w="30%" o={0.4} h={8} /><Bar w="18%" accent /></div>
      <div className="grid grid-cols-[1fr_15%_15%_18%] gap-2 border-b border-white/10 pb-1.5">
        {[0, 1, 2, 3].map((i) => <Bar key={i} w="70%" o={0.3} h={4} />)}
      </div>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} className="grid grid-cols-[1fr_15%_15%_18%] gap-2">
          <Bar w={`${70 - r * 8}%`} />
          <Bar w="50%" />
          <Bar w="60%" />
          <Bar w="80%" o={0.22} />
        </div>
      ))}
      <div className="mt-auto flex justify-end gap-2 border-t border-white/10 pt-2"><Bar w="15%" o={0.3} /><Bar w="18%" accent /></div>
    </Panel>
  );
}

const renderers: Record<MockupVariant, () => JSX.Element> = {
  pos: Pos,
  food: Food,
  property: Property,
  hospital: Hospital,
  auth: Auth,
  workforce: Workforce,
  ecommerce: Ecommerce,
  mobile: Mobile,
  invoice: Invoice,
};

export function ProjectMockup({ variant, accent, label = true }: { variant: MockupVariant; accent: string; label?: boolean }) {
  const Content = renderers[variant];
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0a0b11]"
      style={{ '--a': accent } as CSSProperties}
      role="img"
      aria-label="Illustrative interface mockup (not a real screenshot)"
    >
      <div className="absolute inset-0 opacity-60" style={{ background: `radial-gradient(circle at 80% 0%, color-mix(in srgb, ${accent} 30%, transparent), transparent 55%)` }} aria-hidden />
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div className="absolute inset-x-[7%] bottom-[8%] top-[17%] flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0e1018]/95 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-1 border-b border-white/[0.07] px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="ml-2 h-2 w-1/3 rounded-full bg-white/[0.06]" />
        </div>
        <div className="flex min-h-0 flex-1 gap-2 p-2">
          <div className="hidden w-[12%] flex-col gap-1.5 rounded-lg bg-white/[0.03] p-1.5 sm:flex">
            <span className="aspect-square rounded-md" style={{ background: accent }} />
            {[0, 1, 2, 3].map((i) => <span key={i} className="h-1.5 rounded-full bg-white/10" />)}
          </div>
          <div className="min-w-0 flex-1">
            <Content />
          </div>
        </div>
      </div>
      {label && (
        <span className="absolute bottom-2.5 right-3 rounded-full bg-ink/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 ring-1 ring-white/10">
          Illustrative mockup
        </span>
      )}
    </div>
  );
}
