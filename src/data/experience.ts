export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context: string;
  period: string;
  status: 'Current' | 'Ongoing' | 'Campus Role';
  tone: 'sage' | 'slate' | 'clay';
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'internmo',
    role: 'Full Stack Developer Intern',
    organization: 'InternMo',
    context: 'Software Development Internship',
    period: 'Dec 2026 – Present',
    status: 'Current',
    tone: 'sage',
    summary:
      'Contributing to full-stack development tasks in a practical project environment.',
    highlights: [
      'Working on full-stack development tasks in a practical project environment.',
      'Building and improving application features while developing skills across frontend, backend, and database technologies.',
    ],
  },
  {
    id: 'hacked-5',
    role: 'Marketing Lead',
    organization: 'Hacked 5.0',
    context: 'Flagship Event · BML Munjal University',
    period: 'Ongoing',
    status: 'Ongoing',
    tone: 'slate',
    summary:
      "Serving as Marketing Lead for Hacked 5.0, the flagship annual event of BML Munjal University, working with student teams on outreach and campus presence.",
    highlights: [],
  },
  {
    id: 'promptwars-outlier',
    role: 'Marketing Lead',
    organization: "PromptWars × OUTLIER'26",
    context: 'University Event · BML Munjal University',
    period: '2026',
    status: 'Campus Role',
    tone: 'clay',
    summary:
      "Worked as the Marketing Lead for the PromptWars × OUTLIER'26 event at BML Munjal University, contributing to event marketing and team leadership.",
    highlights: [],
  },
  {
    id: 'peer-wellbeing-mentor',
    role: 'Peer Wellbeing Mentor',
    organization: 'BML Munjal University',
    context: 'Student Mentorship & Support',
    period: 'Campus Role',
    status: 'Campus Role',
    tone: 'sage',
    summary:
      'Serving as a Peer Wellbeing Mentor at BML Munjal University, supporting fellow students alongside academic and technical commitments.',
    highlights: [],
  },
  {
    id: 'sata-club',
    role: 'Social Media & Coverage Member',
    organization: 'SATA Club',
    context: 'BML Munjal University',
    period: 'Active Member',
    status: 'Campus Role',
    tone: 'clay',
    summary:
      "Member of the SATA Club's social media and coverage team at BML Munjal University, supporting club communications and event documentation.",
    highlights: [],
  },
];
