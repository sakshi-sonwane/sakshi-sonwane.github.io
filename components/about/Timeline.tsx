'use client';

import { Icon } from '@/components/ui/Icon';
import { revealChildren, useGsapContext } from '@/lib/animations/gsap';
import { timeline } from '@/lib/content/about';

export function Timeline() {
  const rootRef = useGsapContext(({ gsap, root }) => {
    // The rail fills as the section passes, so the path reads as a path.
    gsap.fromTo(
      root.querySelector('.timeline__progress'),
      { height: 0 },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          end: 'bottom 62%',
          scrub: 0.4,
        },
      },
    );

    revealChildren(root.querySelectorAll('.timeline__item'), {
      trigger: root,
      start: 'top 80%',
      stagger: 0.1,
      y: 22,
    });
  });

  return (
    <div className="timeline" ref={rootRef as React.Ref<HTMLDivElement>}>
      <span className="timeline__rail" aria-hidden="true" />
      <span className="timeline__progress" aria-hidden="true" />
      <ol>
        {timeline.map((entry) => (
          <li className="timeline__item will-reveal" data-kind={entry.kind} key={`${entry.period}-${entry.title}`}>
            <span className="timeline__marker" aria-hidden="true" />
            <p className="timeline__period">{entry.period}</p>
            <h3 className="timeline__title">{entry.title}</h3>
            <p className="timeline__org">
              <Icon name={entry.kind === 'work' ? 'briefcase' : 'graduation-cap'} /> {entry.org}
            </p>
            <p className="timeline__note">{entry.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
