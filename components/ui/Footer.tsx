import { Icon } from '@/components/ui/Icon';
import { profile, socials } from '@/lib/content/site';

const STACK = ['Next.js', 'TypeScript', 'Three.js', 'WebGL', 'GSAP', 'Framer Motion', 'Anime.js'];

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div>
          <p>
            {profile.name} — {profile.role}
          </p>
          <p className="footer__built">
            {STACK.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>

        <div className="footer__inner" style={{ gap: '1.25rem' }}>
          <ul className="socials" style={{ marginTop: 0 }}>
            {socials.slice(0, 3).map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="icon-btn"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${profile.shortName} on ${social.label}`}
                >
                  <Icon name={social.icon as 'github'} />
                </a>
              </li>
            ))}
          </ul>

          <a href="#top" className="to-top">
            Back to top
            <Icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
