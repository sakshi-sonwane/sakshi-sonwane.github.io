/** No percentages anywhere — a number on a skill bar is a guess with a decimal point. */
export type Proficiency = 'daily use' | 'project experience' | 'learning actively';

export type Skill = { name: string; level: Proficiency };

export type SkillGroup = {
  id: string;
  title: string;
  icon: string;
  intro: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'design',
    title: 'Design Tools & Methods',
    icon: 'pen-ruler',
    intro: 'Where a project starts, and where I go back when the build starts fighting me.',
    skills: [
      { name: 'Figma', level: 'daily use' },
      { name: 'Wireframing & prototyping', level: 'daily use' },
      { name: 'Design systems & tokens', level: 'daily use' },
      { name: 'Developer handoff docs', level: 'daily use' },
      { name: 'Information architecture', level: 'project experience' },
      { name: 'User research & interviews', level: 'project experience' },
      { name: 'Adobe Illustrator', level: 'project experience' },
      { name: 'Adobe Photoshop', level: 'project experience' },
      { name: 'Canva', level: 'project experience' },
      { name: 'Motion & interaction design', level: 'learning actively' },
    ],
  },
  {
    id: 'development',
    title: 'Development Stack',
    icon: 'code',
    intro: 'MERN, mostly. Front-end first, but I write the routes and schemas behind my own screens.',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'daily use' },
      { name: 'React.js & hooks', level: 'daily use' },
      { name: 'HTML5 & CSS3', level: 'daily use' },
      { name: 'Tailwind CSS', level: 'daily use' },
      { name: 'REST APIs', level: 'daily use' },
      { name: 'Git & GitHub', level: 'daily use' },
      { name: 'Postman & Thunder Client', level: 'daily use' },
      { name: 'Node.js & Express.js', level: 'project experience' },
      { name: 'MongoDB & Mongoose', level: 'project experience' },
      { name: 'TypeScript', level: 'project experience' },
      { name: 'C & C++', level: 'project experience' },
      { name: 'Vercel & Render deploys', level: 'project experience' },
      { name: 'Next.js App Router', level: 'learning actively' },
      { name: 'Three.js & WebGL shaders', level: 'learning actively' },
    ],
  },
  {
    id: 'ways',
    title: 'Ways of Working',
    icon: 'people-group',
    intro: 'The habits that decide whether the first two columns are worth anything on a team.',
    skills: [
      { name: 'Writing the handoff before it is asked for', level: 'daily use' },
      { name: 'Reading the API before designing the screen', level: 'daily use' },
      { name: 'Reviewing my own work at 375px first', level: 'daily use' },
      { name: 'Written async updates', level: 'daily use' },
      { name: 'Asking for the constraint early', level: 'daily use' },
      { name: 'Sitting with developers during the build', level: 'project experience' },
      { name: 'Hindi and English, both fluent', level: 'daily use' },
      { name: 'Saying which of two options I would pick', level: 'project experience' },
    ],
  },
];

export const proficiencyOrder: Proficiency[] = ['daily use', 'project experience', 'learning actively'];
