export interface Project {
  name: string;
  description: string;
  url: string;
  label: string;
  topics: string[];
}

// Add, remove or reorder projects here.
export const projects: Project[] = [
  {
    name: 'rhythmi.ai',
    description: 'Sound design and generative AI. Took the product from idea to 10,000 monthly visitors, owning roadmap, requirements and releases, and raised four-week user retention from 18% to 27% by using funnel analysis to redesign onboarding.',
    url: 'https://rhythmi.ai',
    label: 'May 2025 - May 2026',
    topics: ['product roadmap', 'requirements', 'funnel analysis', 'generative ai'],
  },
  {
    name: 'Hypocenter',
    description: 'A full-stack, live earthquake tracking application, starring an interactive, real-time 3D globe. Built on React, Express, Node.js and Postgres.',
    url: 'https://github.com/farouksamarraie/Hypocenter',
    label: 'JavaScript',
    topics: ['react', 'express', 'nodejs', 'postgres'],
  },
  {
    name: 'Rabbit',
    description: 'A full-stack project that mimics Reddit and is fully built with TypeScript.',
    url: 'https://github.com/farouksamarraie/Rabbit',
    label: 'TypeScript',
    topics: ['react', 'typescript', 'graphql', 'nodejs'],
  },
  {
    name: 'Interview Scheduler',
    description: 'A single page application for tracking student interviews, letting users add, edit and delete appointments in real time. Covered by component and end-to-end tests.',
    url: 'https://github.com/farouksamarraie/scheduler',
    label: 'JavaScript',
    topics: ['react', 'postgresql-database', 'spa', 'axios'],
  },
  {
    name: 'Canadian Cheese Database',
    description: 'An interface for exploring the cheeses available in Canada, using the Agriculture and Agri-Food Canada API.',
    url: 'https://github.com/farouksamarraie/Canadian-Cheese-Database',
    label: 'PHP',
    topics: ['php', 'javascript', 'datatables', 'expressjs'],
  },
];
