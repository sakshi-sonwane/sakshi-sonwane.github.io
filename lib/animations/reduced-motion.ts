'use client';

/**
 * Single source of truth for "should this animate at all". Everything in
 * /lib/animations and every component that starts a timeline checks this so the
 * site honours prefers-reduced-motion instead of just dimming it.
 */

const QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

export function onReducedMotionChange(handler: (reduced: boolean) => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia(QUERY);
  const listener = (event: MediaQueryListEvent) => handler(event.matches);
  mq.addEventListener('change', listener);
  return () => mq.removeEventListener('change', listener);
}
