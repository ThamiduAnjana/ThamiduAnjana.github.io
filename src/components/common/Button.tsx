import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import type { ReactNode, MouseEvent } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
}

const styles: Record<Variant, string> = {
  primary:
    'text-white bg-[linear-gradient(110deg,#4f7cff,#7c5cf6_55%,#4f7cff)] bg-[length:200%_100%] hover:bg-[position:100%_0] shadow-[0_8px_30px_-8px_rgba(79,124,255,0.65)]',
  secondary: 'glass text-white hover:border-line-strong hover:bg-white/[0.07]',
  ghost: 'text-muted hover:text-white',
};

/** Link-styled button with a subtle magnetic hover on pointer devices. */
export function Button({ href, children, variant = 'primary', icon, external, download, className = '', ariaLabel }: ButtonProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-[background-position,background-color,border-color,color] duration-500 ${styles[variant]} ${className}`}
    >
      {icon && <span className="transition-transform duration-300 group-hover:-translate-y-0.5">{icon}</span>}
      <span>{children}</span>
    </motion.a>
  );
}
