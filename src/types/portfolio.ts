export type Locale = 'es' | 'en';

/** Valor traducible por idioma. */
export type Localized<T> = Record<Locale, T>;

export type IconName =
  | 'angular'
  | 'astro'
  | 'docker'
  | 'git'
  | 'github'
  | 'golang'
  | 'java'
  | 'linux'
  | 'nodejs'
  | 'postgresql'
  | 'python'
  | 'react'
  | 'springboot'
  | 'tailwindcss'
  | 'typescript';

export type ProjectCategory = 'backend-fullstack' | 'data-ai';
export type ProjectLinkKind = 'demo' | 'repo' | 'backend' | 'frontend';

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  subtitle: Localized<string>;
  badges: Localized<string[]>;
  category: ProjectCategory;
  description: Localized<string>;
  metrics: Localized<string[]>;
  tags: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: Localized<string>;
  organization: string;
  affiliation: string;
  team: Localized<string>;
  location: Localized<string>;
  period: Localized<string>;
  highlights: Localized<string[]>;
  tags: string[];
  note: Localized<string>;
}

export interface Skill {
  name: string;
  icon?: IconName;
}

export interface SkillCategory {
  id: string;
  label: Localized<string>;
  skills: Skill[];
}

export interface Certification {
  id: string;
  title: Localized<string>;
  issuer: Localized<string>;
  date: Localized<string>;
  detail?: Localized<string>;
  url?: string;
}

export interface StatMetric {
  id: string;
  value: Localized<string>;
  label: Localized<string>;
}

export interface Dictionary {
  meta: { title: string; description: string };
  common: {
    opensInNewTab: string;
    cvTechnical: string;
    cvGeneral: string;
    cvGroupLabel: string;
  };
  hero: {
    greeting: string;
    subtitle: string;
    description: string;
    viewProjects: string;
    getInTouch: string;
  };
  about: { title: string; paragraphs: string[] };
  experience: { title: string };
  projects: {
    title: string;
    filterLabel: string;
    filters: Record<'all' | ProjectCategory, string>;
    links: Record<ProjectLinkKind, string>;
  };
  stack: { title: string };
  certifications: { title: string; verify: string };
  contact: {
    title: string;
    text: string;
    email: string;
    linkedin: string;
    github: string;
  };
  footer: { credits: string };
}
