'use client';

import { useEffect, useRef } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { staggerIn } from '@/lib/animations/anime';
import { revealChildren, useGsapContext } from '@/lib/animations/gsap';
import { prefersReducedMotion } from '@/lib/animations/reduced-motion';
import { proficiencyOrder, skillGroups, type Proficiency } from '@/lib/content/skills';

const LEVEL_CLASS: Record<Proficiency, string> = {
  'daily use': 'level level--daily',
  'project experience': 'level level--project',
  'learning actively': 'level level--learning',
};

const LEVEL_NOTE: Record<Proficiency, string> = {
  'daily use': 'In my hands most days.',
  'project experience': 'Used on shipped work, not every day.',
  'learning actively': 'Currently getting better at this.',
};

export function Skills() {
  const gsapRef = useGsapContext(({ root }) => {
    revealChildren(root.querySelectorAll('.section-header, .skill-column, .skills__legend'), {
      trigger: root,
      start: 'top 78%',
      stagger: 0.12,
    });
  });

  const listsRef = useRef<HTMLDivElement | null>(null);

  // Anime.js handles the tag stagger inside each column, fired once when the
  // column reaches the viewport.
  useEffect(() => {
    const container = listsRef.current;
    if (!container) return;

    const columns = Array.from(container.querySelectorAll<HTMLElement>('.skill-list'));

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      columns.forEach((column) => staggerIn(column.querySelectorAll('.skill-item')));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          staggerIn(entry.target.querySelectorAll('.skill-item'), { delayStep: 38, start: 120 });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    columns.forEach((column) => observer.observe(column));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section"
      id="skills"
      aria-labelledby="skills-title"
      ref={gsapRef as React.Ref<HTMLElement>}
    >
      <div className="shell">
        <SectionHeader
          id="skills-title"
          eyebrow="Skills"
          icon="swatchbook"
          title="What I use, and how often I actually use it"
          description="Labels instead of percentages. A number on a skill bar is a guess with a decimal point in it."
        />

        <div className="skills__grid" ref={listsRef}>
          {skillGroups.map((group) => (
            <div className="panel skill-column will-reveal" key={group.id}>
              <div className="skill-column__head">
                <span className="skill-column__icon" aria-hidden="true">
                  <Icon name={group.icon as IconName} />
                </span>
                <h3>{group.title}</h3>
              </div>

              <p className="skill-column__intro">{group.intro}</p>

              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li className="skill-item will-reveal" key={skill.name}>
                    <span className="skill-item__name">{skill.name}</span>
                    <span className={LEVEL_CLASS[skill.level]}>{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills__legend will-reveal">
          {proficiencyOrder.map((level) => (
            <span key={level}>
              <span className={LEVEL_CLASS[level]}>{level}</span>
              {LEVEL_NOTE[level]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
