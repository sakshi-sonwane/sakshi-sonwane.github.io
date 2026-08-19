import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import '@fortawesome/fontawesome-svg-core/styles.css';
import '@/styles/globals.css';
import { Navigation } from '@/components/navigation/Navigation';
import { AppProviders } from '@/components/providers/AppProviders';
import { Footer } from '@/components/ui/Footer';
import { PageTransition } from '@/components/ui/PageTransition';
import { profile } from '@/lib/content/site';
import { DEFAULT_THEME, THEMES, THEME_BOOTSTRAP_SCRIPT } from '@/lib/theme/themes';

// One font per theme personality, all served locally by next/font.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sakshisonwane.vercel.app';
const DESCRIPTION =
  'Sakshi Sonwane designs interfaces in Figma and builds them with React, Express and MongoDB. Selected design and MERN work, from Indore.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: DESCRIPTION,
  applicationName: `${profile.name} portfolio`,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    'UI/UX designer',
    'MERN stack developer',
    'React developer',
    'Figma',
    'Indore',
    'portfolio',
    'front-end developer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: `${profile.name} — ${profile.role}`,
    description: DESCRIPTION,
    siteName: `${profile.name} portfolio`,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.role}`,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: THEMES[DEFAULT_THEME].themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      // Rendered with the default theme so the tokens resolve even with
      // JavaScript off; the bootstrap script below swaps in the stored theme
      // before the first paint.
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${cormorant.variable}`}
    >
      <body>
        {/* Applies the stored theme before the first paint, so there is no flash
            of the default token set on reload. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />

        <AppProviders>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Navigation />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
