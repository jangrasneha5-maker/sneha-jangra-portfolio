export type ProjectCategory = 'All' | 'Full-Stack' | 'Python';

export type PosterVariant = 'hashnode' | 'musician' | 'notifier' | 'timer';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  poster: PosterVariant;
  year: string;
  shortDescription: string;
  purpose: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  extraRepos?: { label: string; url: string }[];
  liveUrl?: string;
  howToRun?: string;
}

// Highlighting top 4 verified projects only.
// Earlier console exercises (Banking Simulator, Java Slot Machine, Number Guessing Game)
// remain linked quietly via the GitHub repositories line below the grid.
export const projects: ProjectItem[] = [
  {
    id: 'hashnode',
    index: '01',
    title: 'Hashnode',
    category: 'Full-Stack',
    poster: 'hashnode',
    year: '2026',
    shortDescription:
      'A MERN blogging platform where developers write Markdown posts with syntax-highlighted code, private drafts, tags, and author profiles.',
    purpose:
      'Built to tie authentication, strict draft privacy, REST APIs, MongoDB schemas, and a responsive reading experience together in one full-stack application.',
    technologies: ['React 18', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT & bcryptjs', 'Markdown'],
    features: [
      'JWT + bcryptjs authentication with protected routes and server-side ownership checks (403 on unauthorized edits/deletes)',
      'Full post CRUD with auto-generated unique slugs, excerpts, reading-time estimates, and draft isolation',
      'Live Markdown editor (Write / Split / Preview) with safe rendering and Prism syntax-highlighted code blocks',
      'Tag directory, filtered tag feeds, title search, pagination, public author profiles, and publishing dashboard',
      'Security middleware (Helmet, scoped CORS, rate limiting) and Vitest / Supertest test suites',
    ],
    githubUrl: 'https://github.com/jangrasneha5-maker/Hashnode',
    liveUrl: 'https://hashnode-teal.vercel.app',
    howToRun: 'Configure server/.env and client/.env, install dependencies in both folders, then run npm run dev.',
  },
  {
    id: 'modern-musician',
    index: '02',
    title: 'Modern Musician',
    category: 'Full-Stack',
    poster: 'musician',
    year: '2026',
    shortDescription:
      'A multi-page artist website evolved from static HTML/CSS into an Express and MongoDB Atlas app with an EJS admin dashboard.',
    purpose:
      'Built across three iterative versions during web development coursework — growing from page layout into database persistence, REST APIs, and content management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'EJS'],
    features: [
      'Serves seven frontend pages (Home, Music, Tour, Gallery, About, Contact, Thank You) through Express',
      'MongoDB Atlas + Mongoose REST CRUD APIs for releases, tour events, and contact messages',
      'Local JSON endpoint for lightweight homepage updates',
      'External iTunes Search API proxy route (/api/external/music?term=...)',
      'EJS admin dashboard at /admin to add, edit, and remove content',
    ],
    githubUrl: 'https://github.com/jangrasneha5-maker/FINAL-WEB-PROJECT',
    extraRepos: [
      { label: 'Multi-page upgrade (collab)', url: 'https://github.com/jangrasneha5-maker/Web-Dev-Project-Upgraded' },
      { label: 'Initial static prototype', url: 'https://github.com/jangrasneha5-maker/Web-Dev-Project' },
    ],
    liveUrl: 'https://modern-musician-five.vercel.app',
    howToRun: 'Run npm install, set PORT and MONGO_URI in .env, then run npm start (visit / and /admin).',
  },
  {
    id: 'desktop-deadline-notifier',
    index: '03',
    title: 'Desktop Deadline Notifier',
    category: 'Python',
    poster: 'notifier',
    year: '2026',
    shortDescription:
      'A lightweight Python desktop utility that schedules native OS notifications for upcoming tasks and deadlines.',
    purpose:
      'Created to turn everyday Python scripting into a practical tool for staying on top of assignments without leaving the desktop.',
    technologies: ['Python 3.8+', 'plyer', 'Pillow (PIL)', 'CLI'],
    features: [
      'Prompts for task name, task details, and delay in hours, minutes, or seconds',
      'Auto-generates a 64×64 notifier_icon.ico using Pillow if no icon is found',
      'Triggers native desktop notifications via plyer when the timer finishes',
      'Handles invalid numeric duration input cleanly with ValueError checks',
    ],
    githubUrl: 'https://github.com/jangrasneha5-maker/Desktop-Deadline-Notifier',
    howToRun: 'pip install plyer Pillow && python new_project.py',
  },
  {
    id: 'python-study-timer',
    index: '04',
    title: 'Python Study Timer',
    category: 'Python',
    poster: 'timer',
    year: '2026',
    shortDescription:
      'A distraction-free terminal Pomodoro focus timer built solely with Python’s standard library.',
    purpose:
      'Made to support focused coursework and AutoCAD study blocks right inside the terminal with zero external dependencies.',
    technologies: ['Python', 'Standard Library (time, os, sys)', 'CLI'],
    features: [
      'Accepts a custom study topic and session length in minutes',
      'Displays a live MM:SS terminal countdown with automatic screen clearing',
      'Rewards finished sessions with an ASCII coffee mug message',
      'Handles Ctrl+C (KeyboardInterrupt) gracefully',
    ],
    githubUrl: 'https://github.com/jangrasneha5-maker/python-study-timer',
    howToRun: 'python NEW_PROJECT.PY',
  },
];
