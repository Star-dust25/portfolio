import type { Project } from '../types/portfolio';

const gh = 'https://github.com/Star-dust25';

export const projects: Project[] = [
  {
    id: 'pulso',
    name: 'PULSO',
    subtitle: { es: 'Alerta Temprana Climática', en: 'Climate Early Warning' },
    badges: {
      es: ['2do Puesto MINAM 2026', 'En producción'],
      en: ['2nd Place MINAM 2026', 'In production'],
    },
    category: 'data-ai',
    description: {
      es: 'Sistema de alerta temprana climática basado en imágenes satelitales Landsat de 8 provincias de Piura, con alertas automáticas por correo.',
      en: 'Climate early-warning system based on Landsat satellite imagery of 8 provinces of Piura, with automatic email alerts.',
    },
    metrics: {
      es: [
        'Precisión de 21.9% a 100%, con 0 falsas alarmas en 44 años',
        '4 satélites Landsat en 8 provincias de Piura',
        '+26 a +28 días de anticipación (1998 y 2017)',
        'r = 0.973 frente al ICEN',
        'Despliegue autónomo en Render/Vercel y alertas firmadas con HMAC-SHA256',
      ],
      en: [
        'Accuracy from 21.9% to 100%, with 0 false alarms in 44 years',
        '4 Landsat satellites across 8 provinces of Piura',
        '+26 to +28 days of lead time (1998 and 2017)',
        'r = 0.973 against ICEN',
        'Autonomous deployment on Render/Vercel and HMAC-SHA256 signed alerts',
      ],
    },
    tags: ['Python', 'FastAPI', 'SvelteKit', 'Docker', 'Google Earth Engine', 'GitHub Actions'],
    links: [
      { kind: 'demo', url: 'https://pulso-self-tau.vercel.app/' },
      { kind: 'repo', url: `${gh}/pulso` },
    ],
  },
  {
    id: 'bloodlink',
    name: 'BloodLink',
    subtitle: {
      es: 'Red Interinstitucional de Bancos de Sangre',
      en: 'Inter-institutional Blood Bank Network',
    },
    badges: { es: ['Salud', 'En producción'], en: ['Health', 'In production'] },
    category: 'backend-fullstack',
    description: {
      es: 'Red que conecta bancos de sangre de distintas instituciones mediante servicios SOAP/REST, con reportes y control de inventario.',
      en: 'Network connecting blood banks from different institutions through SOAP/REST services, with reporting and inventory control.',
    },
    metrics: {
      es: [
        'Arquitectura hexagonal: 7 módulos y 25 endpoints',
        'Bloqueo concurrente con FOR UPDATE SKIP LOCKED y FEFO de 42 días',
        'Cifrado AES-256-GCM (Ley 29733)',
        'Reportes PDF/CSV',
        '13 suites en Go y prueba de carga con 100 usuarios',
      ],
      en: [
        'Hexagonal architecture: 7 modules and 25 endpoints',
        'Concurrent locking with FOR UPDATE SKIP LOCKED and 42-day FEFO',
        'AES-256-GCM encryption (Law 29733)',
        'PDF/CSV reports',
        '13 Go test suites and a 100-user load test',
      ],
    },
    tags: ['Go (Gin)', 'Angular 22', 'PostgreSQL', 'Docker', 'SOAP/REST'],
    links: [
      { kind: 'demo', url: 'https://bloodlink-one-rouge.vercel.app/' },
      { kind: 'repo', url: `${gh}/bloodlink` },
    ],
  },
  {
    id: 'aypatecond',
    name: 'AypateCond.',
    subtitle: {
      es: 'Gestión Integral de Condominios',
      en: 'Comprehensive Condominium Management',
    },
    badges: { es: ['Full Stack'], en: ['Full Stack'] },
    category: 'backend-fullstack',
    description: {
      es: 'Sistema multi-condominio con dashboard ejecutivo, comunicación en tiempo real y asistente con IA.',
      en: 'Multi-condominium system with an executive dashboard, real-time communication and an AI assistant.',
    },
    metrics: {
      es: [
        '14 módulos, 88 endpoints REST y 43 tablas',
        '90 métodos @Transactional',
        '49 vistas y 12 componentes UI reutilizables',
        'Seguridad granular JWT/RBAC por rol y verbo HTTP',
      ],
      en: [
        '14 modules, 88 REST endpoints and 43 tables',
        '90 @Transactional methods',
        '49 views and 12 reusable UI components',
        'Granular JWT/RBAC security by role and HTTP verb',
      ],
    },
    tags: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Angular 20',
      'WebSockets (STOMP)',
      'Spring AI (Gemini)',
      'Chart.js',
    ],
    links: [
      { kind: 'backend', url: `${gh}/condominio-backend-api` },
      { kind: 'frontend', url: `${gh}/condominio-frontend-app` },
    ],
  },
  {
    id: 'fluidlog',
    name: 'FluidLog',
    subtitle: {
      es: 'API Multi-Tenant para Distribuidoras',
      en: 'Multi-Tenant API for Distributors',
    },
    badges: { es: ['Backend'], en: ['Backend'] },
    category: 'backend-fullstack',
    description: {
      es: 'API REST multiempresa para distribuidoras, con control de inventario retornable y canjes multimarca.',
      en: 'Multi-company REST API for distributors, with returnable inventory control and multi-brand exchanges.',
    },
    metrics: {
      es: [
        '75 endpoints y 16 entidades JPA',
        'Inventario dual retornable (CARGA/VACIO)',
        'Aislamiento multiempresa por empresa_id',
        '27 @EntityGraph anti-N+1',
      ],
      en: [
        '75 endpoints and 16 JPA entities',
        'Dual returnable inventory (CARGA/VACIO)',
        'Multi-company isolation by empresa_id',
        '27 @EntityGraph annotations against N+1',
      ],
    },
    tags: ['Java 21', 'Spring Boot 4', 'PostgreSQL 17', 'JWT', 'Docker'],
    links: [{ kind: 'repo', url: `${gh}/fluidlog-api` }],
  },
  {
    id: 'artesano',
    name: 'Artesano',
    subtitle: {
      es: 'E-Commerce y Gestión Comercial',
      en: 'E-Commerce & Business Management',
    },
    badges: { es: ['Full Stack'], en: ['Full Stack'] },
    category: 'backend-fullstack',
    description: {
      es: 'Plataforma de e-commerce y gestión comercial con checkout atómico y cálculo de tarifa de delivery.',
      en: 'E-commerce and business management platform with atomic checkout and delivery fee calculation.',
    },
    metrics: {
      es: [
        '87 endpoints y 18 tablas en MySQL',
        'Checkout atómico @Transactional con BigDecimal',
        'Tarifa de delivery con fórmula Haversine',
        'JWT/RBAC (@EnableMethodSecurity), anti-IDOR y Google OAuth2',
        '2 tareas @Scheduled',
      ],
      en: [
        '87 endpoints and 18 MySQL tables',
        'Atomic @Transactional checkout with BigDecimal',
        'Delivery fee using the Haversine formula',
        'JWT/RBAC (@EnableMethodSecurity), anti-IDOR and Google OAuth2',
        '2 @Scheduled tasks',
      ],
    },
    tags: ['Java 21', 'Spring Boot', 'MySQL', 'React 19', 'Tailwind CSS'],
    links: [{ kind: 'repo', url: `${gh}/bakery-api` }],
  },
  {
    id: 'barrio',
    name: 'Barrio',
    subtitle: {
      es: 'App Comunitaria Offline-First',
      en: 'Offline-First Community App',
    },
    badges: {
      es: ['VIII Hackathon UTP – El Comercio 2026'],
      en: ['VIII UTP – El Comercio Hackathon 2026'],
    },
    category: 'backend-fullstack',
    description: {
      es: 'MVP de 48 horas de una aplicación comunitaria que funciona sin conexión.',
      en: '48-hour MVP of a community app that works offline.',
    },
    metrics: {
      es: [
        'Cola persistente outbox en SQLite',
        '18 pantallas',
        'Mapas interactivos multi-capa',
        'Modo emergencia comunitario',
      ],
      en: [
        'Persistent outbox queue in SQLite',
        '18 screens',
        'Multi-layer interactive maps',
        'Community emergency mode',
      ],
    },
    tags: ['React Native (Expo)', 'TypeScript', 'SQLite', 'Express', 'Supabase', 'Leaflet'],
    links: [],
  },
];
