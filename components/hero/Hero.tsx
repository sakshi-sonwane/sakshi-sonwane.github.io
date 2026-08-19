'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { animateCounter } from '@/lib/animations/anime';
import { initGsap } from '@/lib/animations/gsap';
import { prefersReducedMotion } from '@/lib/animations/reduced-motion';
import { heroStats, profile } from '@/lib/content/site';
import { useTheme } from '@/lib/theme/ThemeContext';

// WebGL is client-only and non-essential: the section reads fine without it, so
// it loads after the text rather than blocking it.
const HeroCanvas = dynamic(() => import('./HeroCanvas').then((mod) => mod.HeroCanvas), { ssr: false });

export function Hero() {
  const { meta } = useTheme();
  const rootRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Entrance timeline on load — GSAP for the text and buttons.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const { gsap } = initGsap();
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero__eyebrow', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6 })
        .fromTo(
          '.hero__title-line',
          { autoAlpha: 0, y: 40, rotateX: -28 },
          { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.95, stagger: 0.12 },
          '-=0.3',
        )
        .fromTo('.hero__sub', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.55')
        .fromTo(
          '.hero__ctas > *',
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 },
          '-=0.4',
        )
        .fromTo('.hero__meta', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '-=0.3')
        .fromTo('.hero__stats .stat', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.09 }, '-=0.25');
    }, root);

    return () => ctx.revert();
  }, []);

  // Anime.js drives the counters, once, when they first scroll into view.
  useEffect(() => {
    const container = statsRef.current;
    if (!container) return;

    const run = () => {
      container.querySelectorAll<HTMLElement>('[data-count]').forEach((el, index) => {
        const value = Number(el.dataset.count ?? '0');
        animateCounter(el, value, { delay: 900 + index * 140, suffix: el.dataset.suffix ?? '' });
      });
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="top" ref={rootRef} aria-labelledby="hero-title">
      <HeroCanvas />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__inner">
        <p className="eyebrow hero__eyebrow will-reveal">
          <Icon name="terminal" />
          {profile.role} &middot; {profile.location}
        </p>

        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line will-reveal glitch" data-text="I design the screen,">
            I design the screen,
          </span>{' '}
          <span className="hero__title-line will-reveal display-accent">then I build it.</span>
        </h1>

        <p className="hero__sub will-reveal">{profile.subline}</p>

        <div className="hero__ctas">
          <Button href="#work" variant="primary" icon="arrow-right" className="will-reveal">
            See the work
          </Button>
          <Button href="#contact" icon="paper-plane" className="will-reveal">
            Start a conversation
          </Button>
        </div>

        <p className="hero__meta will-reveal">
          <span className="dot" aria-hidden="true" />
          {profile.availability}
          <span aria-hidden="true">&middot;</span>
          <span>
            Viewing in <strong>{meta.label}</strong>
          </span>
        </p>

        <div className="hero__stats" ref={statsRef}>
          {heroStats.map((stat) => (
            <div className="stat will-reveal" key={stat.label}>
              <span className="stat__value" data-count={stat.value} data-suffix={stat.suffix}>
                0
              </span>
              <span className="stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
