export interface Project {
  name: string;
  description: string;
  url: string;
  language: string;
  topics: string[];
}

// Add, remove or reorder projects here.
export const projects: Project[] = [
  {
    name: 'Hypocenter',
    description: 'A full-stack, live earthquake tracking application, starring an interactive, real-time 3D globe. Built on React, Express, Node.js and Postgres.',
    url: 'https://github.com/faroukey/Hypocenter',
    language: 'JavaScript',
    topics: ['react', 'express', 'nodejs', 'postgres'],
  },
  {
    name: 'Rabbit',
    description: 'A full-stack project that mimics Reddit and is fully built with TypeScript.',
    url: 'https://github.com/faroukey/Rabbit',
    language: 'TypeScript',
    topics: ['react', 'typescript', 'graphql', 'nodejs'],
  },
  {
    name: 'Interview Scheduler',
    description: 'A single page application for tracking student interviews, letting users add, edit and delete appointments in real time. Covered by component and end-to-end tests.',
    url: 'https://github.com/faroukey/scheduler',
    language: 'JavaScript',
    topics: ['react', 'postgresql-database', 'spa', 'axios'],
  },
  {
    name: 'Canadian Cheese Database',
    description: 'An interface for exploring the cheeses available in Canada, using the Agriculture and Agri-Food Canada API.',
    url: 'https://github.com/faroukey/Canadian-Cheese-Database',
    language: 'PHP',
    topics: ['php', 'javascript', 'datatables', 'expressjs'],
  },
];
