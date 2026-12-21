import type { Certification } from '../types/portfolio';

const certificateUrl = (fileName: string): string => encodeURI(`/certificate/${fileName}`);

export const certifications: Certification[] = [
  {
    id: 'datathon',
    issuerId: 'minam',
    title: {
      es: '2do Puesto — Datathon Ambiental Universitaria 2026',
      en: '2nd Place — University Environmental Datathon 2026',
    },
    issuer: {
      es: 'MINAM, GORE Piura, CIP Piura y Proyecto Bosque Seco',
      en: 'MINAM, GORE Piura, CIP Piura and Proyecto Bosque Seco',
    },
    date: { es: 'Ago. 2026', en: 'Aug. 2026' },
    action: {
      kind: 'dialog',
      dialogId: 'datathon-evidence',
      label: { es: 'Ver evidencia', en: 'View award' },
    },
  },
  {
    id: 'hackathon',
    issuerId: 'utp-comercio',
    title: {
      es: 'Participación — VIII Hackathon UTP – El Comercio',
      en: 'Participation — VIII UTP – El Comercio Hackathon',
    },
    issuer: { es: 'UTP · El Comercio', en: 'UTP · El Comercio' },
    date: { es: 'Nov. 2026', en: 'Nov. 2026' },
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
      es: 'Inglés B2 Intermedio Alto — EF SET',
      en: 'English B2 Upper Intermediate — EF SET',
    },
    issuer: { es: 'EF SET', en: 'EF SET' },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: { es: 'Puntaje: 56/100', en: 'Score: 56/100' },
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
      es: 'Ruta de Ciberseguridad (4 certificaciones)',
      en: 'Cybersecurity Path (4 certifications)',
    },
    issuer: { es: 'Cisco Networking Academy / UTP', en: 'Cisco Networking Academy / UTP' },
    date: { es: 'Abr. – Jul. 2026', en: 'Apr. – Jul. 2026' },
    detail: {
      es: 'Introducción · Seguridad de Terminales · Defensa de la Red · Administración de Amenazas Cibernéticas',
      en: 'Introduction · Endpoint Security · Network Defense · Cyber Threat Management',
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
      es: 'Certificaciones Progresivas UTP',
      en: 'UTP Progressive Certifications',
    },
    issuer: { es: 'UTP', en: 'UTP' },
    date: { es: 'Ene. 2026', en: 'Jan. 2026' },
    detail: {
      es: 'Asesor en Excel Intermedio · Asistente de Docencia en Algorítmica y Física',
      en: 'Intermediate Excel Advisor · Teaching Assistant in Algorithmics and Physics',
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
      es: 'Taller «Domina Python y Conquista el Mundo de los Datos»',
      en: 'Workshop “Master Python and Conquer the World of Data”',
    },
    issuer: { es: 'UTP', en: 'UTP' },
    date: { es: 'Oct. 2025', en: 'Oct. 2025' },
    action: {
      kind: 'url',
      url: certificateUrl('Certificado-Python.pdf'),
      label: { es: 'Ver certificado', en: 'View certificate' },
    },
  },
];
