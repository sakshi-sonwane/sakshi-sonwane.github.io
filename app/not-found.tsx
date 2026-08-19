import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="section project-page">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1 className="project-page__title">That page is not here</h1>
        <p className="project-page__summary">
          Either the link is old or I moved something. The work is all on the home page, and the contact form
          still reaches me.
        </p>
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <Button href="/" variant="primary" icon="arrow-right">
            Back to the start
          </Button>
          <Button href="/#work" icon="layer-group" iconPosition="left">
            Go to the work
          </Button>
        </div>
        <p className="muted" style={{ marginTop: '2rem' }}>
          Or <Link href="/#contact">tell me which link sent you here</Link>.
        </p>
      </div>
    </section>
  );
}
