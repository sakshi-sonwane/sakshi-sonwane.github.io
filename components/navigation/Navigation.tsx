'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { ThemeSwitcher } from '@/components/theme-switcher/ThemeSwitcher';
import { EASE_OUT, menuItem, menuPanel } from '@/lib/animations/variants';
import { navLinks, profile } from '@/lib/content/site';

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  // Storing the route the menu was opened on means navigating away closes it
  // without an effect reaching back in to reset state.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [observedSection, setObservedSection] = useState<string>('');
  const activeSection = isHome ? observedSection : '';

  const closeMenu = () => setOpenedAt(null);

  // Section links live on the home page, so from a project route they need to
  // navigate home first.
  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setObservedSection(`#${visible.target.id}`);
      },
      // Band across the middle of the viewport: whichever section owns it wins.
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenedAt(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className={scrolled ? 'nav nav--scrolled' : 'nav'}>
      <nav className="nav-shell" aria-label="Primary">
        <Link href="/" className="nav-brand" aria-label={`${profile.name}, home`}>
          <span className="nav-brand__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="nav-brand__text">
            {profile.name}
            <span className="nav-brand__role">UI/UX &amp; MERN</span>
          </span>
        </Link>

        <ul className="nav-links">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={hrefFor(link.href)}
                  className="nav-link"
                  aria-current={isActive ? 'true' : undefined}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="nav-link__underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <ThemeSwitcher />
          <motion.button
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenedAt(open ? null : pathname)}
            whileTap={{ scale: 0.94 }}
          >
            {open ? (
              <Icon name="xmark" />
            ) : (
              <span className="nav-toggle__bars" aria-hidden="true">
                <motion.span initial={{ width: 18 }} animate={{ width: 18 }} />
                <motion.span initial={{ width: 12 }} animate={{ width: 12 }} />
                <motion.span initial={{ width: 16 }} animate={{ width: 16 }} />
              </span>
            )}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            variants={menuPanel}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <motion.ul
              className="mobile-menu__links"
              initial="closed"
              animate="open"
              variants={{ open: { transition: { staggerChildren: 0.05, delayChildren: 0.06 } } }}
            >
              {navLinks.map((link, index) => (
                <motion.li key={link.href} variants={menuItem} transition={{ duration: 0.3, ease: EASE_OUT }}>
                  <a
                    href={hrefFor(link.href)}
                    className="mobile-menu__link"
                    onClick={closeMenu}
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
