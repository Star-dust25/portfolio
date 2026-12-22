import type { Certification } from '../types/portfolio';

const certificateUrl = (fileName: string): string => encodeURI(`/certificate/${fileName}`);

export const certifications: Certification[] = [
  {
    id: 'datathon',
    issuerId: 'minam',
    title: {
      es: '2do Puesto, Datathon Ambiental 2026',
      en: '2nd Place, Environmental Datathon 2026',
    },
    date: { es: 'Ago. 2026', en: 'Aug. 2026' },
    detail: {
      es: 'GORE Piura, CIP Piura y Proyecto Bosque Seco.',
      en: 'GORE Piura, CIP Piura and Proyecto Bosque Seco.',
    },
    action: {
      kind: 'dialog',
      dialogId: 'datathon-evidence',
      label: { es: 'Ver evidencia', en: 'View evidence' },
    },
  },
  {
    id: 'hackathon',
    issuerId: 'utp-comercio',
    title: {
      es: 'VIII Hackathon UTP y El Comercio',
      en: 'VIII UTP and El Comercio Hackathon',
    },
    date: { es: 'Nov. 2026', en: 'Nov. 2026' },
    detail: { es: 'Reconocimiento de participación.', en: 'Recognition of participation.' },
    action: {
      kind: 'url',
      url: certificateUrl('Constancia-Hackathon-UTP.pdf'),
      label: { es: 'Ver constancia', en: 'View certificate' },
    },
  },
  {
    id: 'efset',
    issuerId: 'efset',
    title: {
      es: 'Inglés B2 Intermedio Alto',
      en: 'English B2 Upper Intermediate',
    },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: { es: 'Puntaje obtenido: 56/100', en: 'Score obtained: 56/100' },
    action: {
      kind: 'url',
      url: 'https://cert.efset.org/es/EKRDeA',
      label: { es: 'Verificar certificado', en: 'Verify certificate' },
    },
  },
  {
    id: 'cybersecurity',
    issuerId: 'cisco',
    title: {
      es: 'Ruta de Ciberseguridad',
      en: 'Cybersecurity Path',
    },
    date: { es: 'Abr. - Jul. 2026', en: 'Apr. - Jul. 2026' },
    detail: {
      es: 'Introducción, Seguridad de Terminales, Defensa de la Red y Amenazas Cibernéticas (UTP).',
      en: 'Introduction, Endpoint Security, Network Defense and Cyber Threats (UTP).',
    },
    action: {
      kind: 'documents',
      dialogId: 'certificate-group-cybersecurity',
      label: { es: 'Ver certificados (4)', en: 'View certificates (4)' },
      documents: [
        {
          title: { es: 'Introducción a la Ciberseguridad', en: 'Introduction to Cybersecurity' },
          date: { es: 'Abr. 2026', en: 'Apr. 2026' },
          url: certificateUrl('Introduccion-ciberseguridad.pdf'),
        },
        {
          title: { es: 'Seguridad de Terminales', en: 'Endpoint Security' },
          date: { es: 'May. 2026', en: 'May. 2026' },
          url: certificateUrl('Seguridad-terminales.pdf'),
        },
        {
          title: { es: 'Defensa de la Red', en: 'Network Defense' },
          date: { es: 'Jun. 2026', en: 'Jun. 2026' },
          url: certificateUrl('Defensa-red.pdf'),
        },
        {
          title: { es: 'Administración de Amenazas Cibernéticas', en: 'Cyber Threat Management' },
          date: { es: 'Jul. 2026', en: 'Jul. 2026' },
          url: certificateUrl('Administracion-amenazas.pdf'),
        },
      ],
    },
  },
  {
    id: 'utp-progressive',
    issuerId: 'utp',
    title: {
      es: 'Certificaciones Progresivas',
      en: 'Progressive Certifications',
    },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: {
      es: 'Asesor en Excel Intermedio y Asistente de Docencia en Algorítmica y Física.',
      en: 'Intermediate Excel Advisor and Teaching Assistant in Algorithmics and Physics.',
    },
    action: {
      kind: 'documents',
      dialogId: 'certificate-group-utp-progressive',
      label: { es: 'Ver certificados (3)', en: 'View certificates (3)' },
      documents: [
        {
          title: { es: 'Asesor en Excel Intermedio', en: 'Intermediate Excel Advisor' },
          date: { es: 'Ene. 2026', en: 'Jan. 2026' },
          code: 'SIST004-0001-2026',
          url: certificateUrl('Asesor-Excel-Intermedio.pdf'),
        },
        {
          title: { es: 'Asistente de Docencia en Algorítmica', en: 'Algorithmics Teaching Assistant' },
          date: { es: 'Ene. 2026', en: 'Jan. 2026' },
          code: 'SIST003-0002-2026',
          url: certificateUrl('Asistente-Algorítmica.pdf'),
        },
        {
          title: { es: 'Asistente de Docencia en Física', en: 'Physics Teaching Assistant' },
          date: { es: 'Ene. 2026', en: 'Jan. 2026' },
          code: 'SIST001-0002-2026',
          url: certificateUrl('Asistente-Física.pdf'),
        },
      ],
    },
  },
  {
    id: 'python-workshop',
    issuerId: 'utp',
    title: {
      es: 'Taller "Domina Python y Conquista el Mundo de los Datos"',
      en: 'Workshop "Master Python and Conquer the World of Data"',
    },
    date: { es: 'Oct. 2025', en: 'Oct. 2025' },
    action: {
      kind: 'url',
      url: certificateUrl('Certificado-Python.pdf'),
      label: { es: 'Ver certificado', en: 'View certificate' },
    },
  },
];
