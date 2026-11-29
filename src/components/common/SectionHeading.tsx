import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from '../animations/variants';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({ index, label, title, description, align = 'left', id }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <motion.div
        initial={{ opacity: 0, x: centered ? 0 : -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        <span className="font-mono text-xs text-cyan">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-cyan to-transparent" aria-hidden />
        <span className="label-mono">{label}</span>
      </motion.div>
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.05 }}
        className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
          className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

/** Italic serif accent used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic text-gradient pr-1">{children}</span>;
}
