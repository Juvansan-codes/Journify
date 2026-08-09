export interface Service {
  icon: string;
  title: string;
  description: string;
}

export const JOB_TYPES = ['Full-time', 'Internship', 'Contract'] as const;
export type JobType = (typeof JOB_TYPES)[number];

/**
 * A job listing.
 *
 * This interface previously existed but was never imported, and its fields did
 * not match the objects actually rendered by the Jobs section (`department` vs
 * `dept`, no `company`, no description). It is now the single source of truth,
 * and is shaped to match what a listings endpoint would realistically return so
 * the swap from local data to the API is a change of source, not of shape.
 */
export interface Job {
  id: string;
  title: string;
  company: string;
  department: string;
  /** Free-form, may combine a city and a work mode: "Chennai / Hybrid". */
  location: string;
  experience: string;
  type: JobType;
  description: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  gradient: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}
