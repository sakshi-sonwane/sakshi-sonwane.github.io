export type ProjectCategory = 'design' | 'development' | 'creative';

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** One line, shown on the card face. */
  summary: string;
  /** Revealed on hover/focus — what actually changed. */
  outcome: string;
  tools: string[];
  year: string;
  role: string;
  /** Long-form sections for the project detail route. */
  context: string;
  contribution: string[];
  result: string;
  link?: { label: string; href: string };
};

export const categories: { id: ProjectCategory | 'all'; label: string; icon: string }[] = [
  { id: 'all', label: 'Everything', icon: 'layer-group' },
  { id: 'design', label: 'UI/UX Design', icon: 'pen-ruler' },
  { id: 'development', label: 'Full Stack Development', icon: 'code' },
  { id: 'creative', label: 'Creative & Experimental', icon: 'flask' },
];

export const projects: Project[] = [
  {
    slug: 'legal-tech-client-portal',
    title: 'Legal-Tech Client Portal',
    category: 'design',
    summary: 'End-to-end UI/UX for a platform where people find a lawyer and lawyers handle intake.',
    outcome:
      'Took intake from nine screens to five, and wrote the handoff doc the developers built from directly.',
    tools: ['Figma', 'Information architecture', 'Design system', 'Handoff documentation'],
    year: '2026',
    role: 'UI/UX Designer, NovaEdge Digital Labs',
    context:
      'Legal information is dense and the first version put most of it on one screen. People arriving with a problem had to read a page of categories before they could describe what happened to them.',
    contribution: [
      'Rebuilt the information architecture around the question people actually arrive with, then categorised navigation underneath that instead of on top of it.',
      'Designed the two-sided flow: intake for clients, case queue for lawyers, with the same component set on both sides.',
      'Wrote the developer handoff — spacing scale, grid, component states, and what each empty and error state should say.',
    ],
    result:
      'Intake went from nine screens to five. The handoff doc meant the build started without a round of "what happens if this list is empty" questions.',
  },
  {
    slug: 'redsa-real-estate',
    title: 'REDSA — Real Estate Website',
    category: 'design',
    summary: 'A property search and viewing concept built around what renters complained about.',
    outcome:
      'Six interviews with people who had recently rented in Indore; three of their complaints became the shortlist, saved-search and agent-contact flows.',
    tools: ['Figma', 'User interviews', 'High-fidelity mockups'],
    year: '2025',
    role: 'Self-directed concept project',
    context:
      'Property sites in India bury the two things people care about — what it costs to live there and whether the listing is real. I wanted to see what the site looks like if you start from those two questions.',
    contribution: [
      'Interviewed six people who had signed a rental agreement in the previous year and logged where each of them gave up on a listing site.',
      'Designed a search that leads with monthly cost and distance rather than photo count.',
      'Built high-fidelity mockups with the visual weight of a finance product, because people are making a money decision here, not browsing.',
    ],
    result:
      'The shortlist, saved search and direct agent contact all came out of interview notes rather than a competitor teardown. It is the project I still point at when someone asks why I talk to users before opening Figma.',
    link: { label: 'Case study on Behance', href: 'https://www.behance.net/sakshisonwane' },
  },
  {
    slug: 'jucify-juice-app',
    title: 'JUCIFY — Juice Ordering App',
    category: 'design',
    summary: 'A mobile ordering app where building a custom juice takes three taps, not a form.',
    outcome:
      'Split one long customisation screen into three tap-sized choices, with constraints set so the layout holds from 320px up.',
    tools: ['Figma', 'Auto layout', 'Constraints', 'Mobile UI'],
    year: '2025',
    role: 'Self-directed concept project',
    context:
      'The interesting part of a juice app is customisation, and it is also the part that turns into a scrolling form with eleven dropdowns.',
    contribution: [
      'Broke customisation into base, add-ins and size — one decision per screen, each with buttons big enough to hit while walking.',
      'Used auto layout and constraints so every screen adapts across phone sizes instead of being redrawn per breakpoint.',
      'Kept the running total pinned to the bottom so the price never surprises anyone at checkout.',
    ],
    result:
      'Ordering is three taps and a confirm. The prototype was testable on a phone, which is where every review of it happened.',
    link: { label: 'Case study on Behance', href: 'https://www.behance.net/sakshisonwane' },
  },
  {
    slug: 'fashion-fusion-ecommerce',
    title: 'Fashion Fusion — E-commerce UI',
    category: 'design',
    summary: 'A clothing store interface with a checkout short enough that people finish it.',
    outcome:
      'Checkout went from six steps to three, and one token set held more than forty screens together.',
    tools: ['Figma', 'Design system', 'Wireframing', 'Prototyping'],
    year: '2024',
    role: 'Self-directed concept project',
    context:
      'I mapped the journey from product discovery to payment and counted the places a person could reasonably close the tab. Most of them were in checkout.',
    contribution: [
      'Wireframed the full path first, then designed only the screens that survived the count.',
      'Built a palette, type scale and component set so category, product, cart and account pages did not drift apart.',
      'Merged address and delivery into one step and moved payment last, where people expect it.',
    ],
    result:
      'Three steps to buy something, and a design system that made adding a new page a twenty-minute job instead of a redesign.',
    link: { label: 'Case study on Behance', href: 'https://www.behance.net/sakshisonwane' },
  },
  {
    slug: 'novaedge-mern-components',
    title: 'React Component Layer, MERN Platform',
    category: 'development',
    summary:
      'Responsive React components wired to REST APIs, plus the Express routes and Mongo schemas behind them.',
    outcome:
      'Components survived three rounds of API changes without a rewrite, because the data shape lives in one place instead of in every component.',
    tools: ['React.js', 'Hooks', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Postman'],
    year: '2026',
    role: 'MERN Stack Intern, NovaEdge Digital Labs',
    context:
      'I joined the build of a platform I had designed a month earlier, which turned the usual handoff argument into a short conversation with myself.',
    contribution: [
      'Built the component layer in React with hooks and local state, styled with Tailwind against the tokens from the design file.',
      'Wrote CRUD routes in Express with Mongoose schemas, and tested each one in Postman and Thunder Client before wiring the UI.',
      'Handled loading, empty and error states as part of the component rather than as an afterthought.',
      'Worked in Git and GitHub with the team through review, debugging and deployment on Vercel and Render.',
    ],
    result:
      'The API changed shape three times during the sprint. Because responses were normalised in one module, each change was an edit in one file, not a hunt through the tree.',
  },
  {
    slug: 'jobify-job-portal',
    title: 'JOBIFY — Job Portal Landing',
    category: 'development',
    summary: 'A responsive job-search landing page built from a design concept, in semantic HTML.',
    outcome:
      'Mobile-first from the first line — the layout holds at 375px with no override hacks, and the markup reads well enough to hand to someone else.',
    tools: ['HTML5', 'Tailwind CSS', 'Responsive layout'],
    year: '2025',
    role: 'Front-end build',
    context:
      'I wanted to take one of my own design concepts all the way to working markup and see which of my decisions were annoying to build.',
    contribution: [
      'Translated the concept into semantic HTML with real landmarks, not a stack of divs.',
      'Used Tailwind utilities for a mobile-first layout so the desktop version is the additive case, not the default.',
      'Kept class order and section structure consistent so another developer can find things.',
    ],
    result:
      'It holds together from 375px to 1440px. Two of my original spacing choices turned out to be awkward in code, and I changed how I space things in Figma because of it.',
    link: { label: 'Code on GitHub', href: 'https://github.com/sakshi-sonwane' },
  },
  {
    slug: 'netflix-home-clone',
    title: 'Netflix Home Page — Layout Rebuild',
    category: 'development',
    summary: 'A close rebuild of the Netflix home page to get Grid and Flexbox properly into my hands.',
    outcome:
      'Row carousels, hero overlay and card hover states rebuilt from scratch; the gap between looks-right and measures-right is where the learning was.',
    tools: ['HTML5', 'CSS3', 'CSS Grid', 'Flexbox'],
    year: '2024',
    role: 'Practice build',
    context:
      'Reading about Grid is not the same as owing someone a layout that matches a reference at every width.',
    contribution: [
      'Rebuilt the section-based page structure with Grid, and the horizontal card rows with Flexbox.',
      'Matched image placement, overlay gradients and card scale-on-hover against the original.',
      'Checked every breakpoint against the reference instead of trusting how it looked on my screen.',
    ],
    result:
      'Pixel-close at the widths I tested. More usefully, I stopped guessing which of Grid or Flexbox a layout wants.',
    link: { label: 'Code on GitHub', href: 'https://github.com/sakshi-sonwane' },
  },
  {
    slug: 'four-theme-portfolio',
    title: 'Four-Theme Portfolio System',
    category: 'creative',
    summary: 'This site: one token set driving four visual systems, shaders included.',
    outcome:
      'Switching themes re-skins the CSS tokens and the WebGL shader uniforms in the same half-second, so the 3D background never looks borrowed from another site.',
    tools: ['Next.js', 'TypeScript', 'Three.js', 'WebGL', 'GSAP', 'Framer Motion', 'Anime.js'],
    year: '2026',
    role: 'Design and build',
    context:
      'I could not pick one aesthetic, so I built the site to hold four and made the theme a first-class piece of state rather than a stylesheet swap.',
    contribution: [
      'Defined every theme as a set of CSS custom properties, so components read tokens and never hard-code a colour.',
      'Wrote a GLSL particle field whose colour, drift speed and shape mode are uniforms fed from the active theme.',
      'Animated the theme change as a clip-path wipe in GSAP, with the token swap timed to happen while the wipe covers the viewport.',
      'Kept the whole thing behind prefers-reduced-motion, including the render loop.',
    ],
    result:
      'Four themes, one component tree, no per-theme forks. The hardest part was contrast: every accent had to clear WCAG AA on its own background, which killed a few colours I liked.',
  },
  {
    slug: 'type-and-motion-studies',
    title: 'Type & Motion Studies',
    category: 'creative',
    summary: 'Short SVG and typography experiments I use to test an idea before it reaches a project.',
    outcome:
      'The staggered skill reveal and the counter animations on this page both started as sketches in this folder.',
    tools: ['Anime.js', 'SVG', 'Adobe Illustrator'],
    year: '2025',
    role: 'Ongoing sketchbook',
    context:
      'Small files, one idea each. Cheaper to throw away a sketch than to argue about a motion decision inside a real build.',
    contribution: [
      'Drew paths in Illustrator and animated stroke-dash reveals with Anime.js.',
      'Tested stagger timing on lists until the delay stopped reading as lag.',
      'Kept the ones that survived a second look and deleted the rest.',
    ],
    result:
      'Two of them are running on this page. The rest taught me what a hundred milliseconds too slow feels like.',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function categoryLabel(id: ProjectCategory): string {
  return categories.find((category) => category.id === id)?.label ?? 'Work';
}
