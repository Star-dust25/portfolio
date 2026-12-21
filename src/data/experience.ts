import type { ExperienceItem } from '../types/portfolio';

export const experience: ExperienceItem[] = [
  {
    id: 'itacahackteam',
    role: {
      es: 'Desarrollador de Software Voluntario',
      en: 'Volunteer Software Developer',
    },
    organization: 'ItacaHackTeam',
    institutions: [
      {
        name: 'Ítaca Hub Empresarial',
        logo: '/itaca/itaca-hub.png',
        url: 'https://www.hackteam.itaca.com.pe/',
        alt: { es: 'Logo de Ítaca Hub Empresarial', en: 'Ítaca Hub Empresarial logo' },
      },
      {
        name: 'Google Developer Group Piura',
        logo: '/itaca/gdg-piura.png',
        url: 'https://gdg.community.dev/gdg-piura/',
        alt: { es: 'Logo de Google Developer Group Piura', en: 'Google Developer Group Piura logo' },
      },
      {
        name: 'Club Arte & Cultura',
        logo: '/itaca/club-arte-cultura.png',
        url: 'https://www.facebook.com/Clubdearteycultura/?locale=es_LA',
        alt: { es: 'Logo del Club Arte & Cultura', en: 'Club Arte & Cultura logo' },
      },
    ],
    team: {
      es: 'Equipo ClauCode · Módulo de Iluminación, Reto «Sube las voces»',
      en: 'ClauCode Team · Lighting Module, “Sube las voces” Challenge',
    },
    location: { es: 'Piura, Perú', en: 'Piura, Peru' },
    period: { es: 'Nov. 2026 – Presente', en: 'Nov. 2026 – Present' },
    highlights: {
      es: [
        'Ciclo de 12 semanas por hitos, con levantamiento de requerimientos ante usuarios no técnicos.',
        'Aplicación de escritorio offline en TypeScript estricto, React, Node.js y Electron, con reconocimiento de voz local (Whisper / ONNX Runtime) y control por TCP/Telnet.',
        'Seguridad en capas: aislamiento IPC, anti-inyección y confirmaciones de dos pasos.',
        '7 suites automatizadas con más de 470 aserciones (p95 < 1 ms).',
      ],
      en: [
        '12-week milestone-based cycle, gathering requirements from non-technical users.',
        'Offline desktop application in strict TypeScript, React, Node.js and Electron, with local speech recognition (Whisper / ONNX Runtime) and TCP/Telnet control.',
        'Layered security: IPC isolation, injection protection and two-step confirmations.',
        '7 automated suites with 470+ assertions (p95 < 1 ms).',
      ],
    },
    tags: ['TypeScript', 'React', 'Node.js', 'Electron', 'Whisper', 'ONNX Runtime'],
    note: {
      es: 'Proyecto confidencial: no se publican repositorio, capturas ni datos internos del cliente.',
      en: 'Confidential project: repository, screenshots and internal client data are not published.',
    },
  },
];
