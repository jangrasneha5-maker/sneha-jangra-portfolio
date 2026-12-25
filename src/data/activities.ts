export interface ActivityItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export const activities: ActivityItem[] = [
  {
    id: 'genai-workshop',
    tag: 'Workshop · 2026',
    title: 'Generative AI & Prompt Engineering',
    description: 'Completed the Generative AI & Prompt Engineering Workshop at BML Munjal University.',
  },
  {
    id: 'arduino-workshop',
    tag: 'Workshop · Nov 2025',
    title: 'One-Day Arduino Workshop',
    description: 'Participated in the hands-on One-Day Arduino Workshop organized by BMU Tech Club.',
  },
  {
    id: 'public-code',
    tag: 'Ongoing',
    title: 'GitHub & LeetCode Practice',
    description:
      'Maintaining public repositories across C, Python, Java, and MERN alongside ongoing Data Structures & Algorithms practice.',
  },
];
