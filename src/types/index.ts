export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Job {
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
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
