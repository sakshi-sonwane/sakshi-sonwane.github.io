'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { revealChildren, useGsapContext } from '@/lib/animations/gsap';
import { contactIntro } from '@/lib/content/process';
import { profile, socials } from '@/lib/content/site';
import { ContactForm } from './ContactForm';

const ContactCanvas = dynamic(() => import('./ContactCanvas').then((mod) => mod.ContactCanvas), {
  ssr: false,
});

export function Contact() {
  const rootRef = useGsapContext(({ root }) => {
    revealChildren(root.querySelectorAll('.section-header, .contact__intro > *, .form-panel'), {
      trigger: root,
      start: 'top 76%',
      stagger: 0.09,
    });
  });

  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
      ref={rootRef as React.Ref<HTMLElement>}
    >
      <ContactCanvas />

      <div className="shell contact__inner">
        <SectionHeader
          id="contact-title"
          eyebrow="Contact"
          icon="paper-plane"
          title="Tell me what is not working yet"
        />

        <div className="contact__grid">
          <div className="contact__intro">
            <p className="will-reveal">{contactIntro}</p>

            <div className="contact__direct will-reveal">
              <a href={`mailto:${profile.email}`}>
                <Icon name="envelope" />
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
                <Icon name="mobile-screen" />
                {profile.phone}
              </a>
              <span className="muted">
                <Icon name="location-dot" /> {profile.location}
              </span>
            </div>

            <ul className="socials will-reveal">
              {socials.map((social) => (
                <li key={social.label}>
                  <motion.a
                    href={social.href}
                    className="social-link"
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Icon name={social.icon as IconName} />
                    {social.label}
                    <span className="sr-only"> — {social.handle}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel form-panel will-reveal">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
