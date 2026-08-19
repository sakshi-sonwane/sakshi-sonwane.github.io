'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './reduced-motion';

let registered = false;

/** Registers plugins exactly once, on the client only. */
export function initGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export { gsap, ScrollTrigger };

/**
 * Wraps a GSAP setup function in a context scoped to `ref`, so every tween and
 * ScrollTrigger created inside is reverted on unmount. Skips entirely when the
 * visitor asked for reduced motion — the markup is already in its final state,
 * so nothing needs to be "reset" for them.
 */
export function useGsapContext(
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; root: HTMLElement }) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (prefersReducedMotion()) return;

    initGsap();
    const ctx = gsap.context(() => setup({ gsap, ScrollTrigger, root }), root);
    // Layout settles after fonts and the canvas mount; one refresh avoids
    // triggers measuring stale positions.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/**
 * Standard section entrance: children rise and fade in a stagger.
 *
 * Uses fromTo rather than from because reveal targets carry `.will-reveal`
 * (opacity: 0 in CSS) — a `from` tween would read that as the end state and
 * animate nothing.
 */
export function revealChildren(
  targets: gsap.TweenTarget,
  options: { trigger: Element; y?: number; stagger?: number; start?: string; delay?: number },
) {
  const { trigger, y = 28, stagger = 0.08, start = 'top 82%', delay = 0 } = options;
  return gsap.fromTo(
    targets,
    { y, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: 0.75,
      delay,
      stagger,
      overwrite: 'auto',
      scrollTrigger: { trigger, start, once: true },
    },
  );
}
