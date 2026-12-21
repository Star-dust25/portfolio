import type { Localized } from '../types/portfolio';

const orcidId = '0009-0001-7497-7178';

export const profile = {
  name: 'Diego Alexander Garcia Espinoza',
  email: 'stardust.alx25@gmail.com',
  whatsappUrl: 'https://wa.me/51970790102',
  whatsappNumber: '+51 970 790 102',
  linkedinUrl: 'https://www.linkedin.com/in/diego-alexander-garcia-espinoza/',
  githubUrl: 'https://github.com/Star-dust25',
  orcidId,
  orcidUrl: `https://orcid.org/${orcidId}`,
  cvUrl: '/cv/CV_Diego_Garcia.pdf',
  cvFileName: 'CV_Diego_Garcia.pdf',
  badgeId: 'STARDUST-25',
  shortName: 'Diego Garcia',
  handle: '@Star-dust25',
  year: 2026,
  siteName: 'STARDUST',
  institution: 'Universidad Tecnológica del Perú (UTP)',
  locality: 'Piura',
  country: 'PE',
  jobTitle: {
    es: 'Desarrollador Backend & Full Stack',
    en: 'Backend & Full Stack Developer',
  } satisfies Localized<string>,
  location: {
    es: 'Piura, Perú · Disponibilidad remota',
    en: 'Piura, Peru · Available remotely',
  } satisfies Localized<string>,
};
