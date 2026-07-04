export interface Profile {
  name: string;
  designation: string;
  tagline: string;
  phone: string;
  email: string;
  github: string;
  githubUrl: string;
  linkedInUrl: string;
  linkedInUrlNote?: string;
  location: string;
  photo: string;
  resume: string;
  resumeNote?: string;
  about: {
    intro: string;
    journey: string;
    work: string;
    hobbies: string;
  };
}

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  name: string;
  items: SkillItem[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number | null;
  status: string;
  statusNote: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: number;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  cover: string;
  timeline: string;
  stack: string[];
  description: string;
  features: string[];
  challenges: string[];
  future: string[];
  metrics: ProjectMetric[];
  metricsNote?: string;
  inProgress?: boolean;
  liveUrl: string | null;
  liveUrlNote?: string;
  githubClientUrl: string;
  githubClientUrlNote?: string;
}

export interface Contact {
  heading: string;
  email: string;
  phone: string;
  whatsapp: string;
  github: string;
  githubUrl: string;
  linkedInUrl: string;
  linkedInUrlNote?: string;
  formNote?: string;
}

export interface JourneyEvent {
  year: string;
  title: string;
  description: string;
}
