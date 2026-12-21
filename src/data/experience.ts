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
      es: 'Equipo ClauCode (Módulo de iluminación, reto "Sube las voces")',
      en: 'ClauCode Team (Lighting module, "Sube las voces" challenge)',
    },
    location: { es: 'Piura, Perú', en: 'Piura, Peru' },
    period: { es: 'Nov. 2026 - Presente', en: 'Nov 2026 - Present' },
    highlights: {
      es: [
        'Desarrollo iterativo de 12 semanas por hitos, validando requerimientos directamente con usuarios no técnicos.',
        'Aplicación de escritorio offline con control escénico por texto y voz local sobre TCP/Telnet.',
        'Seguridad en capas (aislamiento IPC, validación anti-inyección y confirmaciones de dos pasos), respaldada por 7 suites automatizadas (+470 aserciones, latencia p95 < 1 ms).',
      ],
      en: [
        '12-week iterative development through milestones, validating requirements directly with non-technical users.',
        'Offline desktop application for stage control via text and local voice recognition over TCP/Telnet.',
        'Layered security (IPC isolation, anti-injection validation, and two-step confirmations), backed by 7 automated suites (470+ assertions, p95 latency < 1 ms).',
      ],
    },
    tags: ['TypeScript', 'React', 'Node.js', 'Electron', 'Whisper', 'ONNX Runtime'],
    note: {
      es: 'Proyecto confidencial: código y capturas privados.',
      en: 'Confidential project: private repository and screenshots.',
    },
  },
];
