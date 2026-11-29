import type { MouseEvent } from 'react';

/** onMouseMove handler that exposes the cursor position as --mx / --my CSS variables. */
export function spotlightHandler(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}
