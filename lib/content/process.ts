export type ProcessStep = {
  index: number;
  title: string;
  icon: string;
  description: string;
  /** What the step produces, in design work and in build work. */
  design: string;
  build: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: 1,
    title: 'Ask what breaks today',
    icon: 'magnifying-glass',
    description:
      'I start with the thing going wrong — the screen people abandon, the form nobody finishes, the page that takes four seconds. If nobody can name it, we are decorating.',
    design: 'A one-page note: who is stuck, where, and how we will know it stopped.',
    build: 'A list of the constraints — data, deadline, browsers, who maintains it after me.',
  },
  {
    index: 2,
    title: 'Map the flow before the pixels',
    icon: 'diagram-project',
    description:
      'I write out every screen and every decision a person makes on it, then delete the screens that only exist because the last version had them.',
    design: 'Information architecture and a screen list with the decisions marked.',
    build: 'Route map, and the API shape each route needs to exist.',
  },
  {
    index: 3,
    title: 'Wireframe, then open it on a phone',
    icon: 'mobile-screen',
    description:
      'Low fidelity, fast, reviewed at 375px before anything gets a colour. Most layout arguments end early when the thing is in a hand.',
    design: 'Greyscale wireframes and a clickable prototype in Figma.',
    build: 'A rough HTML pass to check the layout survives real text lengths.',
  },
  {
    index: 4,
    title: 'Build the system, not the screens',
    icon: 'swatchbook',
    description:
      'Type scale, spacing scale, colour tokens, component states — including empty, loading and error, which is where most files go quiet.',
    design: 'A token set and component library the rest of the file consumes.',
    build: 'Shared components reading the same tokens, so a change lands in one place.',
  },
  {
    index: 5,
    title: 'Wire it to real data',
    icon: 'plug',
    description:
      'Real responses, real latency, real empty states. A screen only stops being a picture once it has shown me a Mongo document it did not expect.',
    design: 'Designs revised against what the API actually returns.',
    build: 'React components against REST endpoints, tested in Postman first.',
  },
  {
    index: 6,
    title: 'Hand it over in writing, then stay',
    icon: 'file-lines',
    description:
      'Spacing, grid, component behaviour and copy for every state, written down. Then I stay available for the questions, because the document never covers everything.',
    design: 'A handoff doc a developer can build from without messaging me.',
    build: 'Deployed on Vercel or Render, with the repo readable by whoever is next.',
  },
];

export const projectTypes = [
  'UI/UX design, from research to handoff',
  'Design and build together (MERN)',
  'Front-end build from an existing design',
  'A design system or handoff documentation',
  'Something experimental',
  'Not sure yet — happy to talk it through',
] as const;

export const contactIntro =
  "If you have a product that looks right in the deck and falls apart at 375px, that is the kind of thing I like being sent. Tell me what it does, who it is for, and what is currently annoying you about it. I read everything and reply within a day or two — and if it is not something I should take on, I will say so and point you somewhere better.";
