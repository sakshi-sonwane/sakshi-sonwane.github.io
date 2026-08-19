'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { revealChildren, useGsapContext } from '@/lib/animations/gsap';
import { aboutParagraphs, philosophyParagraphs } from '@/lib/content/about';
import { profile } from '@/lib/content/site';
import { Timeline } from './Timeline';

/**
 * Point this at a real file (drop it in /public/images and set the path) and the
 * frame renders it through next/image. Left null, the theme-styled placeholder
 * shows instead — no broken request, no layout shift either way.
 */
const PORTRAIT_SRC: string | null = null;

export function About() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const showPlaceholder = !PORTRAIT_SRC || portraitFailed;

  const rootRef = useGsapContext(({ root }) => {
    revealChildren(root.querySelectorAll('.section-header, .about__portrait, .about__copy > *'), {
      trigger: root,
      start: 'top 76%',
      stagger: 0.09,
    });

    revealChildren(root.querySelectorAll('.about__philosophy'), {
      trigger: root.querySelector('.about__philosophy') as Element,
      start: 'top 85%',
      y: 34,
    });
  });

  return (
    <section
      className="section"
      id="about"
      aria-labelledby="about-title"
      ref={rootRef as React.Ref<HTMLElement>}
    >
      <div className="shell">
        <SectionHeader
          id="about-title"
          eyebrow="About"
          icon="pen-ruler"
          title="I came to code through design, and it changed both"
        />

        <div className="about__grid">
          <div className="about__portrait will-reveal">
            <div className="portrait-frame">
              {showPlaceholder ? (
                <div className="portrait-frame__placeholder">
                  <span className="portrait-frame__initials" aria-hidden="true">
                    {profile.initials}
                  </span>
                  <span className="portrait-frame__note">Portrait placeholder</span>
                  <span className="portrait-frame__note">/public/images/portrait.jpg</span>
                </div>
              ) : (
                <Image
                  src={PORTRAIT_SRC as string}
                  alt={`${profile.name}, ${profile.role}`}
                  fill
                  sizes="(min-width: 960px) 30vw, 90vw"
                  style={{ objectFit: 'cover' }}
                  onError={() => setPortraitFailed(true)}
                  priority={false}
                />
              )}
            </div>

            <ul className="about__facts">
              <li className="about__fact">
                <Icon name="location-dot" className="about__fact-icon" />
                <span>{profile.location}</span>
              </li>
              <li className="about__fact">
                <Icon name="graduation-cap" className="about__fact-icon" />
                <span>MCA at DAVV, Indore — finishing July 2026</span>
              </li>
              <li className="about__fact">
                <Icon name="briefcase" className="about__fact-icon" />
                <span>MERN Stack Intern at NovaEdge Digital Labs</span>
              </li>
              <li className="about__fact">
                <Icon name="envelope" className="about__fact-icon" />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            </ul>
          </div>

          <div className="about__copy">
            {aboutParagraphs.map((paragraph) => (
              <p className="will-reveal" key={paragraph.slice(0, 28)}>
                {paragraph}
              </p>
            ))}

            <Timeline />
          </div>
        </div>

        <aside className="panel about__philosophy will-reveal" aria-labelledby="philosophy-title">
          <h3 id="philosophy-title">
            <Icon name="diagram-project" /> Why I keep doing both
          </h3>
          {philosophyParagraphs.map((paragraph, index) => (
            <p className={index > 0 ? 'muted' : undefined} key={paragraph.slice(0, 28)}>
              {paragraph}
            </p>
          ))}
        </aside>
      </div>
    </section>
  );
}
