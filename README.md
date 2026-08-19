# Sakshi Sonwane — Portfolio

A portfolio for someone who does two jobs: UI/UX design and MERN development. Built on the Next.js App
Router, with four complete visual themes that a visitor can switch between at any time.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run typecheck  # tsc --noEmit
npm run lint
```

Node 20.9 or newer (Next 16 requirement).

## The four themes

Themes are token sets, not stylesheets-per-page. Every component reads CSS custom properties, so a theme
change never touches component code.

| Theme | Look | Files |
| --- | --- | --- |
| `cybercore` | Dark terminal surfaces, neon accents, scanline overlay, cut corners, quantised particles | `styles/themes/cybercore.css` |
| `aero` | Sky and water gradients, glossy translucent panels, rounded shapes | `styles/themes/aero.css` |
| `wabi` | Generated paper grain, clay and moss tones, asymmetric offsets, ink rules | `styles/themes/wabi.css` |
| `glass` | Frosted panels, layered translucency, refraction highlights, deep blurred field | `styles/themes/glass.css` |

How it fits together:

- `lib/theme/themes.ts` — theme ids, labels, swatches, and the inline bootstrap script that applies the
  stored theme before first paint (no flash on reload).
- `lib/theme/ThemeContext.tsx` — React Context holding the active theme, `localStorage` persistence, and
  the GSAP clip-path wipe that covers the viewport while the tokens swap.
- `lib/theme/palette.ts` — the same themes expressed as shader uniforms (colours, drift speed, sprite
  mode), because WebGL cannot read `var(--token)`.
- `styles/globals.css` — the token contract every theme file must implement.

Adding a fifth theme means: add an id to `THEME_IDS`, add its metadata and scene palette, write one CSS
file implementing the token contract, and import it in `styles/globals.css`. No component changes.

## Where the libraries are actually used

- **Three.js + WebGL** — `lib/three/heroScene.ts` is a GLSL particle field behind the hero; each theme
  changes its colours, motion mode and sprite shape through uniforms. `lib/three/auroraField.ts` is a
  single full-bleed quad with a fragment shader behind the contact section. Two 3D surfaces, no more.
  Both pause when scrolled out of view or when the tab is hidden, and render one static frame under
  reduced motion.
- **GSAP + ScrollTrigger** — hero entrance timeline (`components/hero/Hero.tsx`), section reveals
  (`lib/animations/gsap.ts`), the scrubbed timeline rail in About, the drawn connector and per-step
  timelines in Process, and the theme wipe.
- **Framer Motion** — page transitions (`components/ui/PageTransition.tsx`), the work grid's filter
  layout animation, nav underline (`layoutId`), mobile menu, theme switcher menu, form feedback, and
  every button/card hover.
- **Anime.js** — hero stat counters and the staggered skill-tag reveal (`lib/animations/anime.ts`).
- **Font Awesome** — all iconography, through `components/ui/Icon.tsx`. Content files store string keys
  so they stay serialisable; that module is the only place icon definitions are imported. Decorative
  icons get `aria-hidden="true"` automatically, and only get a label when passed one. No emojis anywhere.

## Content

All copy lives in `lib/content/` so the components stay layout-only:

- `site.ts` — name, role, contact details, nav links, socials, hero stats
- `projects.ts` — nine projects with category, summary, hover outcome, tools, and long-form detail used by
  `/work/[slug]`
- `about.ts` — the About paragraphs, the design/development philosophy, and the career timeline
- `skills.ts` — three skill groups with proficiency labels (`daily use`, `project experience`,
  `learning actively` — no invented percentages)
- `process.ts` — the six process steps, contact intro, and the project-type options in the form

Adding a project: append to `projects` in `lib/content/projects.ts`. The filter counts, the grid, the
static `/work/<slug>` page, its metadata, the prev/next links and the sitemap all pick it up.

## Routes

- `/` — prerendered single page: hero, work, about, skills, process, contact
- `/work/[slug]` — one static page per project (`generateStaticParams` + per-project metadata)
- `/api/contact` — POST endpoint for the form
- `sitemap.xml`, `robots.txt` — generated from the project list

## Contact form

The form validates on the client and again in the route handler, and is rate limited to five posts per
minute per IP. Delivery is opt-in:

```bash
# .env.local
RESEND_API_KEY=re_...              # enables email delivery
CONTACT_FROM=portfolio@yourdomain  # must be a verified Resend sender
CONTACT_TO=sakshisonwane1947@gmail.com  # defaults to the address in lib/content/site.ts
NEXT_PUBLIC_SITE_URL=https://your-domain
```

Without `RESEND_API_KEY` and `CONTACT_FROM` the endpoint still validates and logs the message
server-side, and the response says plainly that it was recorded but not emailed — it does not pretend to
have sent anything.

## Accessibility notes

- Semantic landmarks throughout: `header`/`nav`, `main`, `section`, `article`, `footer`, plus a skip link.
- Every interactive element has a visible focus ring in each theme (`--ring`), and the project cards
  reveal their outcome on `:focus-within` as well as hover.
- The theme switcher is a `radiogroup` with arrow-key navigation, Escape to close, and an announced
  active option.
- Contrast: `--text` and `--text-muted` on `--bg`, and `--on-accent` on `--accent-strong`, clear WCAG AA
  in all four themes. The measured ratios are noted in each theme file.
- `prefers-reduced-motion` is honoured everywhere: Framer Motion through `MotionConfig reducedMotion="user"`,
  GSAP and Anime.js through guards in `lib/animations/`, the WebGL scenes by rendering a single frame and
  skipping the render loop, and CSS transitions through a media query in `styles/base.css`.
- Layouts are checked at 375px, 768px and 1440px.

## Portrait

`components/about/About.tsx` has a `PORTRAIT_SRC` constant, `null` by default, which renders a
theme-styled placeholder frame. Point it at a file in `/public/images` to show a real photo through
`next/image`.
