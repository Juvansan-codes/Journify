import type { Job } from '../types';

/**
 * Job listings.
 *
 * Held here rather than inline in the Jobs section so that the presentation
 * layer never owns the data. When the listings API lands, this module is the
 * only thing that changes — the section, the filters and the types stay put.
 */
export const jobs: Job[] = [
  {
    id: 'swe-fresher',
    title: 'Software Engineer (Fresher)',
    company: 'Leading Tech MNC',
    department: 'Engineering',
    location: 'Bengaluru / Remote',
    experience: '0-1 Yrs Exp',
    type: 'Full-time',
    description:
      'Develop modern web applications, write backend REST APIs, and work with React, Node.js and PostgreSQL.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Associate',
    company: 'Analytics Firm',
    department: 'Data Science',
    location: 'Chennai / Hybrid',
    experience: 'Fresh Graduates',
    type: 'Full-time',
    description:
      'Analyze business datasets, build interactive dashboards with PowerBI/Tableau, and execute SQL queries.',
  },
  {
    id: 'python-trainee',
    title: 'Python Developer Trainee',
    company: 'AI Product Startup',
    department: 'Backend',
    location: 'Remote',
    experience: '2024 / 2025 Passouts',
    type: 'Full-time',
    description:
      'Build scalable Python web services using Django/FastAPI and integrate machine learning API endpoints.',
  },
  {
    id: 'uiux-junior',
    title: 'UI/UX Design Intern / Junior',
    company: 'Digital Agency',
    department: 'Product Design',
    location: 'Coimbatore / Remote',
    experience: 'Fresher',
    type: 'Internship',
    description:
      'Design intuitive interfaces, create Figma visual prototypes, and collaborate with engineering teams.',
  },
  {
    id: 'qa-engineer',
    title: 'QA Automation Engineer',
    company: 'Product SaaS Company',
    department: 'Engineering',
    location: 'Hyderabad / Hybrid',
    experience: '0-2 Yrs Exp',
    type: 'Full-time',
    description:
      'Write end-to-end test suites with Playwright, own regression coverage, and integrate checks into CI pipelines.',
  },
  {
    id: 'cloud-intern',
    title: 'Cloud Support Intern',
    company: 'Managed Services Provider',
    department: 'Cloud & DevOps',
    location: 'Chennai / Remote',
    experience: 'Fresher',
    type: 'Internship',
    description:
      'Assist with AWS deployments, monitor infrastructure health, and script routine operations in Bash and Python.',
  },
];
