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
    close: 'Close',
  },
  hero: {
    subtitle: 'Backend & Full Stack Developer',
    description: 'I build reliable APIs, databases and web applications.',
    viewProjects: 'View projects',
    phone: 'Phone',
    whatsappLabel: 'Phone: message on WhatsApp ({number})',
    profileCard: {
      location: 'Piura, Peru (Remote)',
      fields: { university: 'Education', stack: 'Core stack' },
      values: {
        university: 'UTP Piura, 8th Cycle',
      },
      links: 'Profiles',
      avatarAlt: 'Profile avatar for Diego Garcia',
      flip: 'Flip',
      flipLabel: 'Flip the profile card to view more information',
      back: {
        title: 'Quick info',
        return: 'Back',
        returnLabel: 'Back to the front of the profile card',
        availability: 'Availability',
        availabilityValue: 'Remote, internship or junior',
        language: 'Language',
        languageValue: 'English B2 (EF SET)',
        orcid: 'ORCID',
        email: 'Email',
        copy: 'Copy',
        copied: 'Copied',
        copyAnnouncement: 'Email copied',
        copyManual: 'Manual',
        copyFailed: 'Copy the selected email.',
        contact: 'Go to contact',
      },
    },
  },
  about: {
    title: 'About me',
    lead: 'I study Systems and Informatics Engineering, rank in the top 10% of my class, and have earned an academic excellence scholarship.',
    paragraphs: [
      'I take projects from start to finish, from 48-hour hackathons to production, with clean architecture, security, performance, and automated testing.',
    ],
    pillars: [
      { label: 'APIs and Databases', icon: 'pillar-database' },
      { label: 'Security and Concurrency', icon: 'pillar-security' },
      { label: 'End-to-End Delivery', icon: 'pillar-layers' },
    ],
    evidence: {
      openLabel: 'View evidence',
      closeLabel: 'Close award details',
      badge: '2ND PLACE, MINAM 2026',
      title: '2026 University Environmental Datathon',
      description: 'Recognition promoted by the Ministry of Environment (MINAM), the Piura Regional Government (GORE Piura), the Piura Departmental Council of the College of Engineers of Peru (CIP Piura), and the Dry Forest Project, for Project PULSO.',
      imageAlt: 'Certificate recognizing the UTP Piura team’s second place in the 2026 Environmental Datathon.',
      cta: 'View the MINAM call on SINIA',
      url: 'https://sinia.minam.gob.pe/portal/datathon-ambiental-2026/',
    },
  },
  experience: {
    title: 'Experience',
    dates: 'Period',
    location: 'Location',
    institutions: 'Partner organizations',
    technologies: 'Tech stack',
  },
  projects: {
    title: 'Projects',
    technologies: 'Tech stack',
    preview: {
      label: 'Preview',
      openLabel: 'Preview {name}',
      closeLabel: 'Close project screenshot',
    },
    links: {
      demo: 'View demo',
      repo: 'GitHub',
      backend: 'Backend',
      frontend: 'Frontend',
    },
  },
  stack: {
    title: 'Stack',
    groups: {
      core: 'Core stack',
      applied: 'Applied in projects',
      infra: 'Infrastructure and data',
    },
  },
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
