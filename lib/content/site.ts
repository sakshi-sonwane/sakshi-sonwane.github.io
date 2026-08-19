/**
 * Every piece of copy on the site lives in /lib/content so the sections stay
 * layout-only. Icons are stored as string keys (see components/ui/Icon.tsx) to
 * keep this module importable from both server and client components.
 */

export const SITE_URL = (() => {
  const envUrl =
    (process.env.NEXT_PUBLIC_SITE_URL && process.env.NEXT_PUBLIC_SITE_URL.trim()) ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()) ||
    (process.env.VERCEL_URL && process.env.VERCEL_URL.trim()) ||
    'https://sakshisonwane.me';

  if (envUrl.startsWith('http://') || envUrl.startsWith('https://')) {
    return envUrl;
  }
  return `https://${envUrl}`;
})();

export const profile = {
  name: 'Sakshi Sonwane',
  shortName: 'Sakshi',
  initials: 'SS',
  role: 'UI/UX Designer & MERN Stack Developer',
  location: 'Indore, Madhya Pradesh, India',
  email: 'sakshisonwane1947@gmail.com',
  phone: '+91 93025 01737',
  availability: 'Open to design, front-end and MERN work',
  headline: 'I design the screen, then I build it.',
  subline:
    "I'm a UI/UX designer and MERN developer in Indore. Mornings are usually Figma, afternoons are React and Express, which means the handoff is a conversation I have with myself.",
} as const;

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
] as const;

export const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/sakshi-sonwane',
    icon: 'github',
    handle: 'sakshi-sonwane',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sakshi-sonwane-ab45a82bb',
    icon: 'linkedin',
    handle: 'sakshi-sonwane',
  },
  {
    label: 'Behance',
    href: 'https://www.behance.net/sakshisonwane',
    icon: 'behance',
    handle: 'sakshisonwane',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: 'envelope',
    handle: profile.email,
  },
] as const;

export const heroStats = [
  { value: 9, suffix: '', label: 'shipped projects, design and build' },
  { value: 4, suffix: '', label: 'studios and teams worked with' },
  { value: 2, suffix: '', label: 'sides of the handoff I sit on' },
] as const;
