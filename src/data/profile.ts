export const profile = {
  name: 'Sneha Jangra',
  photoUrl: '/images/sneha.jpg',
  photoAlt: 'Portrait of Sneha Jangra',
  intro:
    "Second-year Computer Science student at BML Munjal University and Full Stack Developer Intern at InternMo. I'm interested in software engineering, web application development, and building practical projects.",
  location: 'Gurugram, Haryana',
  email: 'sneha.jangra.25cse@bmu.edu.in',
  languagesSpoken: 'English, Hindi',
  education: {
    university: 'BML Munjal University',
    location: 'Gurugram, Haryana',
    degree: 'B.Tech in Computer Science & Engineering',
    span: '2025 – 2029',
    status: 'Second-year student',
    cgpa: '8.75',
    note: 'Building strong fundamentals across programming, data structures, OOP, and web engineering alongside campus leadership.',
  },
  social: {
    github: 'https://github.com/jangrasneha5-maker',
    githubHandle: 'jangrasneha5-maker',
    linkedin: 'https://linkedin.com/in/sneha-jangra',
    linkedinHandle: 'in/sneha-jangra',
    leetcode: 'https://www.leetcode.com/jangra_sneha_09',
    leetcodeHandle: 'jangra_sneha_09',
  },
  resume: {
    // Flip to `true` after copying your PDF file into public/resume/Sneha-Jangra-Resume.pdf
    hasResumePdf: true,
    pdfPath: '/resume/Sneha-Jangra-Resume.pdf',
    fileName: 'Sneha-Jangra-Resume.pdf',
  },
  about: [
    "Second-year B.Tech Computer Science student at BML Munjal University and Full Stack Developer Intern at InternMo. Most of what I know came from building projects across frontend, backend, databases, and Python/C programming — and fixing what broke along the way.",
    "I started with console programs to get comfortable with logic, input validation, and debugging. As coursework progressed, I moved into web and backend development — evolving a static artist site into an Express and MongoDB application, and building a full-stack MERN blogging platform with auth, drafts, and Markdown publishing.",
    "Alongside coding, I'm active in student life at BMU — leading marketing for Hacked 5.0 and PromptWars × OUTLIER'26, serving as a Peer Wellbeing Mentor, and contributing to SATA Club.",
  ],
  quickFacts: [
    { label: 'Internship', value: 'InternMo (Dec 2026)' },
    { label: 'Campus', value: 'Hacked 5.0 · Mentor' },
    { label: 'Languages', value: 'English, Hindi' },
  ],
} as const;
