import type { Certification } from '../types/portfolio';

export const certifications: Certification[] = [
  {
    id: 'datathon',
    title: {
      es: '2do Puesto — Datathon Ambiental Universitaria 2026',
      en: '2nd Place — University Environmental Datathon 2026',
    },
    issuer: {
      es: 'MINAM, GORE Piura, CIP Piura y Proyecto Bosque Seco',
      en: 'MINAM, GORE Piura, CIP Piura and Proyecto Bosque Seco',
    },
    date: { es: 'Ago. 2026', en: 'Aug. 2026' },
  },
  {
    id: 'hackathon',
    title: {
      es: 'Participación — VIII Hackathon UTP – El Comercio',
      en: 'Participation — VIII UTP – El Comercio Hackathon',
    },
    issuer: { es: 'UTP · El Comercio', en: 'UTP · El Comercio' },
    date: { es: 'Nov. 2026', en: 'Nov. 2026' },
  },
  {
    id: 'efset',
    title: {
      es: 'Inglés B2 Intermedio Alto — EF SET',
      en: 'English B2 Upper Intermediate — EF SET',
    },
    issuer: { es: 'EF SET', en: 'EF SET' },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: { es: 'Puntaje: 56/100', en: 'Score: 56/100' },
    url: 'https://cert.efset.org/es/EKRDeA',
  },
  {
    id: 'cybersecurity',
    title: {
      es: 'Ruta de Ciberseguridad (4 certificaciones)',
      en: 'Cybersecurity Path (4 certifications)',
    },
    issuer: { es: 'Cisco Networking Academy / UTP', en: 'Cisco Networking Academy / UTP' },
    date: { es: 'Abr. – Jul. 2026', en: 'Apr. – Jul. 2026' },
    detail: {
      es: 'Introducción · Seguridad de Terminales · Defensa de la Red · Administración de Amenazas Cibernéticas',
      en: 'Introduction · Endpoint Security · Network Defense · Cyber Threat Management',
    },
  },
  {
    id: 'utp-progressive',
    title: {
      es: 'Certificaciones Progresivas UTP',
      en: 'UTP Progressive Certifications',
    },
    issuer: { es: 'UTP', en: 'UTP' },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: {
      es: 'Asesor en Excel Intermedio · Asistente de Docencia en Algorítmica y Física',
      en: 'Intermediate Excel Advisor · Teaching Assistant in Algorithmics and Physics',
    },
  },
  {
    id: 'python-workshop',
    title: {
      es: 'Taller «Domina Python y Conquista el Mundo de los Datos»',
      en: 'Workshop “Master Python and Conquer the World of Data”',
    },
    issuer: { es: 'UTP', en: 'UTP' },
    date: { es: 'Oct. 2025', en: 'Oct. 2025' },
  },
];
