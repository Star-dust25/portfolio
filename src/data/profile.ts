import type { Localized } from '../types/portfolio';

export const profile = {
  name: 'Diego Alexander Garcia Espinoza',
  email: 'stardust.alx25@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/diego-alexander-garcia-espinoza/',
  githubUrl: 'https://github.com/Star-dust25',
  cvTechnicalUrl: '/cv/CV_Diego_Garcia_Tecnico.pdf',
  cvGeneralUrl: '/cv/CV_Diego_Garcia_General.pdf',
  year: 2026,
  siteName: 'STARDUST.',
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
