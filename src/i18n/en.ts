import type { Dictionary } from '../types/portfolio';

export const en: Dictionary = {
  meta: {
    title: 'Diego Garcia | Backend & Full Stack Developer',
    description:
      'Portfolio of Diego Alexander Garcia Espinoza: backend and full stack projects, experience, tech stack and certifications.',
  },
  common: {
    opensInNewTab: 'opens in a new tab',
    cv: 'CV',
  },
  hero: {
    greeting: "Hi, I'm",
    subtitle:
      'Systems & Informatics Engineering Student (UTP Piura) | Backend & Full Stack Developer',
    description:
      'I build APIs and web applications end to end: relational databases, business logic with Java/Spring Boot and Go, and interfaces with Angular and React.',
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    whatsappMessage: 'Hi Diego, I saw your portfolio and would like to get in touch.',
    profileCard: {
      availability: 'Available · Remote',
      fields: { university: 'University', stack: 'Core stack' },
      values: {
        role: 'Backend & Full Stack',
        university: 'UTP Piura · 8th Cycle',
        stack: 'Java · Spring Boot · Go · Angular',
      },
      links: 'Profiles',
      avatarAlt: 'Profile avatar for Diego Garcia',
    },
  },
  about: {
    title: 'About me',
    lead: 'I study Systems & Informatics Engineering at UTP Piura and focus on backend and full stack development: REST APIs with Java/Spring Boot and Go, relational databases, and web applications with Angular and React.',
    paragraphs: [
      'I have taken projects end to end, from 48-hour hackathons to production systems, with particular attention to security, performance and automated testing.',
    ],
    pillars: [
      { label: 'APIs & Databases', icon: 'pillar-database' },
      { label: 'Security & Concurrency', icon: 'pillar-security' },
      { label: 'End-to-End Delivery', icon: 'pillar-layers' },
    ],
    evidence: {
      openLabel: 'View award',
      closeLabel: 'Close award details',
      badge: '2ND PLACE · MINAM 2026',
      title: '2026 University Environmental Datathon',
      description: 'Recognition promoted by the Ministry of Environment (MINAM), the Piura Regional Government (GORE Piura), the Piura Departmental Council of the College of Engineers of Peru (CIP Piura), and the Dry Forest Project, for Project PULSO.',
      imageAlt: 'Certificate recognizing the UTP Piura team’s second place in the 2026 Environmental Datathon.',
      cta: 'View the call on SINIA · MINAM',
      url: 'https://sinia.minam.gob.pe/portal/datathon-ambiental-2026/',
    },
  },
  experience: {
    title: 'Experience',
    dates: 'Period',
    location: 'Location',
    institutions: 'Institutions',
  },
  projects: {
    title: 'Projects',
    preview: {
      openLabel: 'View {name} screenshot',
      closeLabel: 'Close project screenshot',
    },
    links: {
      demo: 'View demo',
      repo: 'GitHub',
      backend: 'GitHub Backend',
      frontend: 'GitHub Frontend',
    },
  },
  stack: { title: 'Stack' },
  certifications: {
    title: 'Achievements & certifications',
    closeDialog: 'Close certificates',
    openPdf: 'Open PDF',
    issuerBadges: {
      minam: 'MINAM emblem',
      'utp-comercio': 'UTP and El Comercio emblem',
      efset: 'EF SET emblem',
      cisco: 'Cisco Networking Academy emblem',
      utp: 'UTP emblem',
    },
  },
  contact: {
    title: "Let's connect",
    availability: 'Available · Piura / Remote',
    text: 'Have an opportunity, a project, or want to talk about backend development? My inbox is open.',
    email: 'Send email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: { credits: 'Designed and developed by Diego Garcia' },
};
