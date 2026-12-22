import type { Dictionary } from '../types/portfolio';

export const es: Dictionary = {
  meta: {
    title: 'Diego Garcia | Desarrollador Backend & Full Stack',
    description:
      'Portafolio de Diego Alexander Garcia Espinoza: proyectos backend y full stack, experiencia, stack tecnológico y certificaciones.',
  },
  common: {
    opensInNewTab: 'se abre en una pestaña nueva',
    cv: 'CV',
    close: 'Cerrar',
  },
  hero: {
    subtitle: 'Desarrollador Backend y Full Stack',
    description: 'Diseño APIs, bases de datos y aplicaciones web robustas.',
    viewProjects: 'Ver proyectos',
    phone: 'Número',
    whatsappLabel: 'Número de WhatsApp: escribir al {number}',
    profileCard: {
      location: 'Piura, Perú (Remoto)',
      fields: { university: 'Formación', stack: 'Stack principal' },
      values: {
        university: 'UTP Piura, 8vo Ciclo',
      },
      links: 'Perfiles',
      avatarAlt: 'Avatar de perfil de Diego Garcia',
      flip: 'Voltear',
      flipLabel: 'Voltear el fotocheck para ver más información',
      back: {
        title: 'Perfil rápido',
        return: 'Volver',
        returnLabel: 'Volver al frente del fotocheck',
        availability: 'Modalidad',
        availabilityValue: 'Remoto, prácticas o junior',
        language: 'Idioma',
        languageValue: 'Inglés B2 (EF SET)',
        orcid: 'ORCID',
        email: 'Correo',
        copy: 'Copiar',
        copied: 'Copiado',
        copyAnnouncement: 'Correo copiado',
        copyManual: 'Manual',
        copyFailed: 'Copia el correo seleccionado.',
        contact: 'Ir a contacto',
      },
    },
  },
  about: {
    title: 'Sobre mí',
    lead: 'Estudio Ingeniería de Sistemas e Informática, pertenezco al décimo superior y recibí una beca por excelencia académica.',
    paragraphs: [
      'Llevo proyectos de punta a punta, desde hackathons de 48 horas hasta producción, con arquitectura limpia, seguridad, rendimiento y pruebas automatizadas.',
    ],
    pillars: [
      { label: 'APIs y Bases de Datos', icon: 'pillar-database' },
      { label: 'Seguridad y Concurrencia', icon: 'pillar-security' },
      { label: 'Entrega End-to-End', icon: 'pillar-layers' },
    ],
    evidence: {
      openLabel: 'Ver evidencia',
      closeLabel: 'Cerrar reconocimiento',
      badge: '2DO PUESTO, MINAM 2026',
      title: 'Datathon Ambiental Universitaria 2026',
      description: 'Reconocimiento impulsado por el Ministerio del Ambiente (MINAM), el Gobierno Regional de Piura (GORE Piura), el Colegio de Ingenieros del Perú (Consejo Departamental de Piura, CIP Piura) y el Proyecto Bosque Seco, por el Proyecto PULSO.',
      imageAlt: 'Constancia del segundo puesto del equipo UTP Piura en la Datathon Ambiental 2026.',
      cta: 'Ver convocatoria de MINAM en SINIA',
      url: 'https://sinia.minam.gob.pe/portal/datathon-ambiental-2026/',
    },
  },
  experience: {
    title: 'Experiencia',
    dates: 'Periodo',
    location: 'Ubicación',
    institutions: 'Instituciones',
    technologies: 'Tecnologías',
  },
  projects: {
    title: 'Proyectos',
    technologies: 'Tecnologías',
    preview: {
      label: 'Vista previa',
      openLabel: 'Vista previa de {name}',
      closeLabel: 'Cerrar captura del proyecto',
    },
    links: {
      demo: 'Ver demo',
      repo: 'GitHub',
      backend: 'Backend',
      frontend: 'Frontend',
    },
  },
  stack: {
    title: 'Stack',
    groups: {
      core: 'Núcleo principal',
      applied: 'Aplicado en proyectos',
      infra: 'Infraestructura y datos',
    },
  },
  certifications: {
    title: 'Logros y certificaciones',
    closeDialog: 'Cerrar certificados',
    openPdf: 'Abrir PDF',
    issuerBadges: {
      minam: 'Emblema de MINAM',
      'utp-comercio': 'Emblema de UTP y El Comercio',
      efset: 'Emblema de EF SET',
      cisco: 'Emblema de Cisco Networking Academy',
      utp: 'Emblema de UTP',
    },
  },
  contact: {
    title: 'Conectemos',
    availability: 'Disponible · Piura / Remoto',
    text: '¿Tienes una oportunidad, un proyecto o quieres conversar sobre desarrollo backend? Mi bandeja está abierta.',
    email: 'Enviar correo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: { credits: 'Diseñado y desarrollado por Diego Garcia' },
};
