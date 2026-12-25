export type SkillLevel = 'Comfortable' | 'Working knowledge' | 'Learning';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  note: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Used across coursework, problem solving, and projects.',
    items: [
      { name: 'Java', level: 'Working knowledge', note: 'Core syntax & OOP' },
      { name: 'Python', level: 'Working knowledge', note: 'Utilities & scripts' },
      { name: 'C', level: 'Working knowledge', note: 'Input validation & logic' },
      { name: 'JavaScript', level: 'Working knowledge', note: 'Browser & Node.js' },
    ],
  },
  {
    id: 'web',
    title: 'Web & Backend',
    description: 'Frontend interfaces, REST APIs, and server-side logic.',
    items: [
      { name: 'HTML & CSS', level: 'Comfortable', note: 'Semantic, responsive layouts' },
      { name: 'React', level: 'Learning', note: 'Used with Vite & Router' },
      { name: 'Node.js & Express.js', level: 'Working knowledge', note: 'REST APIs & middleware' },
      { name: 'MongoDB & Mongoose', level: 'Working knowledge', note: 'Schemas, CRUD & Atlas' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    description: 'Software engineering fundamentals I practice regularly.',
    items: [
      { name: 'OOP', level: 'Working knowledge', note: 'Coursework & Java projects' },
      { name: 'DSA fundamentals', level: 'Learning', note: 'Ongoing & LeetCode' },
      { name: 'REST APIs', level: 'Working knowledge', note: 'Auth, CRUD & validation' },
      { name: 'Debugging & validation', level: 'Working knowledge', note: 'Error handling & edge cases' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Day-to-day development and version control workflow.',
    items: [
      { name: 'Git & GitHub', level: 'Working knowledge', note: 'Version control & repos' },
      { name: 'VS Code', level: 'Comfortable', note: 'Primary editor' },
      { name: 'Postman', level: 'Working knowledge', note: 'API testing' },
      { name: 'Vite', level: 'Learning', note: 'Dev server & builds' },
    ],
  },
];

export const currentlyExploring = [
  'Data Structures & Algorithms',
  'Backend architecture & API security',
  'Testing with Vitest & Supertest',
  'Generative AI & Arduino tinkering',
];
