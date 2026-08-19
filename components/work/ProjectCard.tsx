'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { categoryLabel, type Project } from '@/lib/content/projects';

const CATEGORY_ICON: Record<Project['category'], 'pen-ruler' | 'code' | 'flask'> = {
  design: 'pen-ruler',
  development: 'code',
  creative: 'flask',
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      className="card project-card"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
    >
      <p className="project-card__head">
        <span>
          <Icon name={CATEGORY_ICON[project.category]} /> {categoryLabel(project.category)}
        </span>
        <span>{project.year}</span>
      </p>

      <h3 className="project-card__title">
        {/* The whole title links through to the detail route, which is a real
            page rather than a modal, so it can be shared and indexed. */}
        <Link href={`/work/${project.slug}`}>{project.title}</Link>
      </h3>

      <p className="project-card__summary">{project.summary}</p>

      <ul className="tag-row project-card__tools" aria-label="Tools and technologies">
        {project.tools.slice(0, 4).map((tool) => (
          <li className="tag" key={tool}>
            {tool}
          </li>
        ))}
        {project.tools.length > 4 ? <li className="tag">+{project.tools.length - 4}</li> : null}
      </ul>

      {/* Revealed on hover, tap and keyboard focus — see .project-card__reveal. */}
      <div className="project-card__reveal">
        <div>
          <p className="project-card__outcome">
            <span className="project-card__outcome-label">What changed</span>
            {project.outcome}
          </p>
        </div>
      </div>

      <Link href={`/work/${project.slug}`} className="project-card__link">
        Read the detail
        <Icon name="arrow-right" />
      </Link>
    </motion.article>
  );
}
