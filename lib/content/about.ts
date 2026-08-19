export const aboutParagraphs: string[] = [
  "I started in design. My first job was drawing screens at Makerspace Technologies in Indore while I was finishing a UI/UX certification there, and for about a year I thought that was the whole job — hand over the file, watch what comes back.",
  "What came back was rarely what I drew. Not because anyone was careless, but because I had not told them what happens when a list is empty, or which of my two spacings was the real one. So I started writing the boring parts down, and then I started building the screens myself.",
  "Right now I am finishing an MCA at Devi Ahilya Vishwavidyalaya and interning on the MERN stack at NovaEdge Digital Labs, on a legal-tech platform I designed a month before I started building it. I write React components against REST APIs in the morning and open the Figma file in the afternoon to fix what I got wrong.",
];

export const philosophyParagraphs: string[] = [
  "Doing both jobs is not about being twice as useful. It changes what I put in the file. I space things on an eight-point scale because that is what I want to type later. I name components the way I want to import them. I ask what the API returns before I decide what the card shows, because a card designed around data that does not exist is just a nice picture.",
  "The other direction matters more. Knowing how a screen was drawn makes me slower to break it while building — when a layout is fighting me, my first question is whether the design was wrong rather than whether CSS is annoying. Usually it is the design. That is a much cheaper thing to fix at 2pm in Figma than at midnight in a stylesheet.",
];

export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  note: string;
  kind: 'work' | 'study';
};

export const timeline: TimelineEntry[] = [
  {
    period: '2021 — 2024',
    title: 'Bachelor of Computer Applications',
    org: 'Devi Ahilya Vishwavidyalaya, Indore',
    note: 'Information technology. The years where C and C++ taught me to read an error message properly.',
    kind: 'study',
  },
  {
    period: '2023 — 2024',
    title: 'UI/UX Design Certification',
    org: 'Makerspace Technologies, Indore',
    note: 'Wireframes, prototypes, and the first time someone told me my spacing was inconsistent.',
    kind: 'study',
  },
  {
    period: 'May — Oct 2024',
    title: 'UI Designer',
    org: 'Makerspace Technologies, Indore',
    note: 'Six months of real screens for real deadlines. Learned what a developer does with an ambiguous file.',
    kind: 'work',
  },
  {
    period: '2024 — 2026',
    title: 'Master of Computer Applications',
    org: 'DAVV, School of Computer Science & IT, Indore',
    note: 'Studying while working. Most of what I know about databases came from needing it that week.',
    kind: 'study',
  },
  {
    period: 'Jan — Mar 2025',
    title: 'UI Designer, freelance',
    org: 'Vyan Webs Technology, Indore',
    note: 'Wireframes and interactive prototypes in Figma, sitting with developers to check the build matched.',
    kind: 'work',
  },
  {
    period: 'Jan — Feb 2026',
    title: 'UI/UX Designer',
    org: 'NovaEdge Digital Labs, Indore',
    note: 'End-to-end design for a legal-tech platform, including the handoff documentation.',
    kind: 'work',
  },
  {
    period: 'Feb 2026 — now',
    title: 'MERN Stack Intern',
    org: 'NovaEdge Digital Labs, Indore',
    note: 'Building the platform I designed. React and Tailwind on the front, Express and Mongoose behind it.',
    kind: 'work',
  },
];
