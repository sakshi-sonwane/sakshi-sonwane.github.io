'use client';

import { animate, stagger, svg, type AnimationParams } from 'animejs';
import { prefersReducedMotion } from './reduced-motion';

/**
 * Anime.js is used for the three things it is still the nicest tool for: SVG
 * path drawing, number counters, and staggered tag reveals. Each helper bails
 * out to the finished state when reduced motion is requested.
 */

export { animate, stagger, svg };

/** Counts an element's text from 0 to `value`. */
export function animateCounter(
  el: HTMLElement,
  value: number,
  options: { duration?: number; delay?: number; suffix?: string } = {},
) {
  const { duration = 1400, delay = 0, suffix = '' } = options;

  if (prefersReducedMotion()) {
    el.textContent = `${value}${suffix}`;
    return null;
  }

  const state = { current: 0 };
  return animate(state, {
    current: value,
    duration,
    delay,
    ease: 'out(3)',
    onUpdate: () => {
      el.textContent = `${Math.round(state.current)}${suffix}`;
    },
    onComplete: () => {
      el.textContent = `${value}${suffix}`;
    },
  });
}

/** Staggered rise-and-fade for a list of tags or rows. */
export function staggerIn(
  targets: Element[] | NodeListOf<Element> | string,
  options: { delayStep?: number; from?: number; duration?: number; start?: number } = {},
) {
  const { delayStep = 34, from = 14, duration = 620, start = 0 } = options;

  if (prefersReducedMotion()) {
    const list = typeof targets === 'string' ? document.querySelectorAll(targets) : targets;
    Array.from(list as ArrayLike<Element>).forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return null;
  }

  return animate(targets, {
    opacity: [0, 1],
    translateY: [from, 0],
    duration,
    delay: stagger(delayStep, { start }),
    ease: 'out(3)',
  } as AnimationParams);
}

/** Draws an SVG stroke on, used for the process connector line. */
export function drawPaths(selector: string, options: { duration?: number; delayStep?: number } = {}) {
  const { duration = 1200, delayStep = 90 } = options;
  const drawables = svg.createDrawable(selector);

  if (prefersReducedMotion()) {
    document.querySelectorAll(selector).forEach((path) => {
      path.setAttribute('stroke-dasharray', 'none');
      path.setAttribute('stroke-dashoffset', '0');
    });
    return null;
  }

  return animate(drawables, {
    draw: ['0 0', '0 1'],
    duration,
    delay: stagger(delayStep),
    ease: 'inOut(2)',
  } as AnimationParams);
}
