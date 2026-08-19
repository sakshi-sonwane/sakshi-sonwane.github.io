'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Icon } from '@/components/ui/Icon';
import { useGsapContext, revealChildren } from '@/lib/animations/gsap';
import { cardMotion, staggerParent } from '@/lib/animations/variants';
import { categories, projects, type ProjectCategory } from '@/lib/content/projects';
import { ProjectCard } from './ProjectCard';

type Filter = ProjectCategory | 'all';

export function Work() {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: projects.length };
    projects.forEach((project) => {
      base[project.category] = (base[project.category] ?? 0) + 1;
    });
    return base;
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const rootRef = useGsapContext(({ root }) => {
    revealChildren(root.querySelectorAll('.section-header, .work__controls'), {
      trigger: root,
      start: 'top 78%',
      stagger: 0.12,
    });
  });

  return (
    <section
      className="section"
      id="work"
      aria-labelledby="work-title"
      ref={rootRef as React.Ref<HTMLElement>}
    >
      <div className="shell">
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          icon="layer-group"
          title="Nine projects, three kinds of thinking"
          description="Design files, shipped code, and the experiments that feed both. Hover or focus a card to see what changed."
        />

        <div className="work__controls will-reveal" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              type="button"
              className="filter-chip"
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id as Filter)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Icon name={category.icon as 'code'} />
              {category.label}
              <span className="filter-chip__count">{counts[category.id] ?? 0}</span>
            </motion.button>
          ))}
        </div>

        {/* layout + AnimatePresence: cards slide to their new position when the
            filter changes instead of snapping. */}
        <motion.ul
          className="work__grid"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                className="work__item"
                variants={cardMotion}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ layout: { type: 'spring', stiffness: 340, damping: 32 } }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="work__empty" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
        </p>
      </div>
    </section>
  );
}
