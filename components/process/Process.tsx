'use client';

import { Icon, type IconName } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { revealChildren, useGsapContext } from '@/lib/animations/gsap';
import { processSteps } from '@/lib/content/process';

export function Process() {
  const rootRef = useGsapContext(({ gsap, root }) => {
    revealChildren(root.querySelectorAll('.section-header'), { trigger: root, start: 'top 78%' });

    const track = root.querySelector('.process__track');
    if (!track) return;

    // The connector draws itself as you scroll, linking one step to the next.
    gsap.fromTo(
      root.querySelector('.process__connector path'),
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: track, start: 'top 70%', end: 'bottom 65%', scrub: 0.4 },
      },
    );

    // Each step enters on its own trigger rather than as one stagger, so the
    // rhythm follows the reader instead of the section.
    root.querySelectorAll<HTMLElement>('.process-step').forEach((step) => {
      gsap
        .timeline({ scrollTrigger: { trigger: step, start: 'top 82%', once: true } })
        .fromTo(step, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.7 })
        .fromTo(
          step.querySelector('.process-step__num'),
          { scale: 0.72, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2)' },
          '-=0.45',
        )
        .fromTo(
          step.querySelectorAll('.process-step__lane'),
          { autoAlpha: 0, x: 14 },
          { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.08 },
          '-=0.25',
        );
    });
  });

  return (
    <section
      className="section"
      id="process"
      aria-labelledby="process-title"
      ref={rootRef as React.Ref<HTMLElement>}
    >
      <div className="shell">
        <SectionHeader
          id="process-title"
          eyebrow="Process"
          icon="diagram-project"
          title="Six steps, whether I am drawing it or building it"
          description="The order does not change much between a design job and a build job. What changes is which artefact comes out of each step."
        />

        <div className="process__wrap">
          <svg className="process__connector" aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none">
            <path
              d="M1 0 V100"
              fill="none"
              stroke="var(--accent-strong)"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>

          <ol className="process__track">
            {processSteps.map((step) => (
              <li className="panel process-step will-reveal" key={step.index}>
                <span className="process-step__num" aria-hidden="true">
                  {String(step.index).padStart(2, '0')}
                </span>

                <div className="process-step__body">
                  <h3 className="process-step__title">
                    <Icon name={step.icon as IconName} />
                    <span>
                      <span className="sr-only">Step {step.index}: </span>
                      {step.title}
                    </span>
                  </h3>

                  <p className="process-step__desc">{step.description}</p>

                  <div className="process-step__split">
                    <p className="process-step__lane">
                      <strong>Design output</strong>
                      {step.design}
                    </p>
                    <p className="process-step__lane">
                      <strong>Build output</strong>
                      {step.build}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
