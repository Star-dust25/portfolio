import type { ImageMetadata } from 'astro';

export type Locale = 'es' | 'en';

/** Valor traducible por idioma. */
export type Localized<T> = Record<Locale, T>;

export type IconName =
  | 'angular'
  | 'astro'
  | 'docker'
  | 'electron'
  | 'fastapi'
  | 'git'
  | 'github'
  | 'githubActions'
  | 'golang'
  | 'java'
  | 'linux'
  | 'mysql'
  | 'nodejs'
  | 'postgresql'
  | 'powerbi'
  | 'python'
  | 'react'
  | 'springboot'
  | 'svelte'
  | 'tailwindcss'
  | 'typescript';

export type UiIconName =
  | 'pillar-database'
  | 'pillar-security'
  | 'pillar-layers'
  | 'metric-cert'
  | 'metric-trophy'
  | 'metric-graduation'
  | 'metric-globe'
  | 'hero-projects'
  | 'hero-whatsapp'
  | 'contact-mail'
  | 'contact-linkedin'
  | 'contact-github'
  | 'contact-cv';

export interface AboutPillar {
  label: string;
  icon: UiIconName;
}

export type ProjectLinkKind = 'demo' | 'repo' | 'backend' | 'frontend';

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  label: Localized<string>;
  summary: Localized<string>;
  image?: ImageMetadata;
  imageAlt?: Localized<string>;
  highlights: Localized<string[]>;
  tags: string[];
  links: ProjectLink[];
}

export type ProjectWithImage = Project & { image: ImageMetadata };

export interface Institution {
  name: string;
  logo: string;
  url: string;
  alt: Localized<string>;
}

export interface ExperienceItem {
  id: string;
  role: Localized<string>;
  organization: string;
  institutions: Institution[];
  team: Localized<string>;
  location: Localized<string>;
  period: Localized<string>;
  highlights: Localized<string[]>;
  tags: string[];
  note: Localized<string>;
}

export interface Skill {
  name: string | Localized<string>;
  icon: IconName;
}

export interface SkillCategory {
  id: 'core' | 'applied' | 'infra';
  skills: Skill[];
}

export type IssuerId = 'minam' | 'utp-comercio' | 'efset' | 'cisco' | 'utp';

export interface Certification {
  id: string;
  issuerId: IssuerId;
  title: Localized<string>;
  date: Localized<string>;
  detail?: Localized<string>;
  action?: CertificationAction;
}

export interface CertificateDocument {
  title: Localized<string>;
  date: Localized<string>;
  code?: string;
  url: string;
}

export type CertificationAction =
  | { kind: 'dialog'; dialogId: string; label: Localized<string> }
  | { kind: 'url'; url: string; label: Localized<string> }
  | {
      kind: 'documents';
      dialogId: string;
      label: Localized<string>;
      documents: CertificateDocument[];
    };

export interface StatMetric {
  id: string;
  icon: UiIconName;
  tag: Localized<string>;
  value: Localized<string>;
  label: Localized<string>;
}

export interface Dictionary {
  meta: { title: string; description: string };
  common: {
    opensInNewTab: string;
    cv: string;
    close: string;
    emailCopy: {
      copied: string;
      manual: string;
      announcement: string;
      failure: string;
    };
  };
  hero: {
    subtitle: string;
    description: string;
    viewProjects: string;
    phone: string;
    whatsappLabel: string;
    profileCard: {
      fields: Record<'university' | 'stack', string>;
      values: Record<'university', string>;
      links: string;
      avatarAlt: string;
      flip: string;
      flipLabel: string;
      back: {
        title: string;
        return: string;
        returnLabel: string;
        availability: string;
        availabilityValue: string;
        language: string;
        languageValue: string;
        email: string;
        copy: string;
        contact: string;
      };
    };
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    pillars: AboutPillar[];
    evidence: {
      openLabel: string;
      closeLabel: string;
      badge: string;
      title: string;
      description: string;
      imageAlt: string;
      cta: string;
      url: string;
    };
  };
  experience: {
    title: string;
    dates: string;
    location: string;
    institutions: string;
    technologies: string;
  };
  projects: {
    title: string;
    technologies: string;
    preview: { label: string; openLabel: string; closeLabel: string };
    links: Record<ProjectLinkKind, string>;
  };
  stack: {
    title: string;
    groups: Record<SkillCategory['id'], string>;
  };
  certifications: {
    title: string;
    closeDialog: string;
    openPdf: string;
    issuers: Record<IssuerId, string>;
  };
  contact: {
    title: string;
    heading: string;
    text: string;
    email: string;
    copy: string;
    channels: string;
    whatsapp: string;
    orcid: string;
    linkedin: string;
    github: string;
  };
  footer: { backToTop: string };
}
