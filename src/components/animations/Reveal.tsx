import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp } from './variants';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article';
  amount?: number;
}

/** Fades/slides content in once when it scrolls into view. */
export function Reveal({ children, className, variants = fadeUp, delay = 0, as = 'div', amount = 0.2 }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}
