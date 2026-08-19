import { About } from '@/components/about/About';
import { Contact } from '@/components/contact/Contact';
import { Hero } from '@/components/hero/Hero';
import { Process } from '@/components/process/Process';
import { Skills } from '@/components/skills/Skills';
import { Work } from '@/components/work/Work';
import { profile, socials } from '@/lib/content/site';

// Nothing here is request-dependent, so the page is prerendered at build time.
export const dynamic = 'force-static';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'MP', addressCountry: 'IN' },
  sameAs: socials.filter((social) => social.href.startsWith('http')).map((social) => social.href),
  knowsAbout: ['UI/UX design', 'Figma', 'React', 'Node.js', 'Express', 'MongoDB', 'Design systems'],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <Work />
      <About />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
