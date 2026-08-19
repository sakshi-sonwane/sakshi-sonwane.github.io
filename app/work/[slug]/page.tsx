import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { categoryLabel, getProject, projects } from '@/lib/content/projects';

type PageProps = { params: Promise<{ slug: string }> };

/** Every project is known at build time, so each detail page is static. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found' };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: 'article',
      url: `/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.slug === project.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="section project-page">
      <div className="shell">
        <Link href="/#work" className="back-link">
          <Icon name="arrow-left" />
          All work
        </Link>

        <p className="eyebrow" style={{ marginTop: '1.5rem' }}>
          <Icon name="layer-group" />
          {categoryLabel(project.category)}
        </p>

        <h1 className="project-page__title">{project.title}</h1>
        <p className="project-page__summary">{project.summary}</p>

        <dl className="meta-grid">
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.tools.join(', ')}</dd>
          </div>
        </dl>

        <div className="project-body">
          <section>
            <h2>Where it started</h2>
            <p>{project.context}</p>
          </section>

          <section>
            <h2>What I did</h2>
            <ul>
              {project.contribution.map((item) => (
                <li key={item.slice(0, 24)}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>What changed</h2>
            <p>{project.result}</p>
          </section>

          {project.link ? (
            <div>
              <Button href={project.link.href} variant="primary" icon="external-link">
                {project.link.label}
              </Button>
            </div>
          ) : null}
        </div>

        <nav className="project-nav" aria-label="Other projects">
          {previous ? (
            <Button href={`/work/${previous.slug}`} icon="arrow-left" iconPosition="left" size="sm">
              {previous.title}
            </Button>
          ) : (
            <span />
          )}
          {next ? (
            <Button href={`/work/${next.slug}`} icon="arrow-right" size="sm">
              {next.title}
            </Button>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
