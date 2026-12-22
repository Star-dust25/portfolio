import artesanoImage from '../assets/projects/bakery.png';
import aypatecondImage from '../assets/projects/aypatecond.png';
import barrioImage from '../assets/projects/barrio.png';
import bloodlinkImage from '../assets/projects/bloodlink.png';
import fluidlogImage from '../assets/projects/fluidlog.png';
import pulsoImage from '../assets/projects/pulso.png';
import type { Project } from '../types/portfolio';

const gh = 'https://github.com/Star-dust25';

export const projects: Project[] = [
  {
    id: 'pulso',
    name: 'PULSO',
    image: pulsoImage,
    imageAlt: {
      es: 'Panel de PULSO con el monitor de alerta climática, el precursor oceánico y la confirmación territorial.',
      en: 'PULSO dashboard showing the climate alert monitor, oceanic precursor and territorial confirmation.',
    },
    label: { es: '2do puesto MINAM', en: '2nd place MINAM' },
    summary: {
      es: 'Alerta climática temprana con datos satelitales y avisos por correo.',
      en: 'Early climate warnings from satellite data, with email alerts.',
    },
    highlights: {
      es: [
        'Precisión de 21.9% a 100%, con 0 falsas alarmas en 44 años.',
        'Análisis de 4 satélites Landsat en 8 provincias de Piura.',
        'Entre 26 y 28 días de anticipación (1998 y 2017), con r = 0.973 frente al ICEN.',
      ],
      en: [
        'Accuracy from 21.9% to 100%, with 0 false alarms in 44 years.',
        'Analysis of 4 Landsat satellites across 8 provinces of Piura.',
        '26 to 28 days of lead time (1998 and 2017), with r = 0.973 against ICEN.',
      ],
    },
    tags: ['Python', 'FastAPI', 'SvelteKit', 'Docker'],
    links: [
      { kind: 'demo', url: 'https://pulso-self-tau.vercel.app/' },
      { kind: 'repo', url: `${gh}/pulso` },
    ],
  },
  {
    id: 'bloodlink',
    name: 'BloodLink',
    image: bloodlinkImage,
    imageAlt: {
      es: 'Página principal de BloodLink, red regional de bancos de sangre de Piura.',
      en: 'BloodLink homepage for Piura’s regional blood bank network.',
    },
    label: { es: 'En producción', en: 'In production' },
    summary: {
      es: 'Conecta bancos de sangre para gestionar inventarios y reportes.',
      en: 'Connects blood banks for inventory management and reporting.',
    },
    highlights: {
      es: [
        'Arquitectura hexagonal con 7 módulos y 25 endpoints.',
        'Bloqueo concurrente con FOR UPDATE SKIP LOCKED y FEFO de 42 días.',
        'Cifrado AES-256-GCM, 13 suites de pruebas y prueba de carga con 100 usuarios.',
      ],
      en: [
        'Hexagonal architecture with 7 modules and 25 endpoints.',
        'Concurrent locking with FOR UPDATE SKIP LOCKED and 42-day FEFO.',
        'AES-256-GCM encryption, 13 test suites and a 100-user load test.',
      ],
    },
    tags: ['Go', 'Angular', 'PostgreSQL', 'Docker'],
    links: [
      { kind: 'demo', url: 'https://bloodlink-pe.vercel.app/' },
      { kind: 'repo', url: `${gh}/bloodlink` },
    ],
  },
  {
    id: 'aypatecond',
    name: 'AypateCond.',
    image: aypatecondImage,
    imageAlt: {
      es: 'Pantalla de inicio de sesión de AypateCond. junto a la fotografía de un edificio residencial.',
      en: 'AypateCond. sign-in screen beside a photograph of a residential building.',
    },
    label: { es: 'Gestión inmobiliaria', en: 'Multi-condo SaaS' },
    summary: {
      es: 'Gestiona condominios con comunicación en tiempo real y asistente IA.',
      en: 'Condominium management with real-time messaging and an AI assistant.',
    },
    highlights: {
      es: [
        '14 módulos, 88 endpoints REST y 43 tablas.',
        '90 métodos @Transactional y permisos granulares por rol y verbo HTTP.',
        '49 vistas y 12 componentes UI reutilizables.',
      ],
      en: [
        '14 modules, 88 REST endpoints and 43 tables.',
        '90 @Transactional methods and granular permissions by role and HTTP verb.',
        '49 views and 12 reusable UI components.',
      ],
    },
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Angular'],
    links: [
      { kind: 'backend', url: `${gh}/condominio-backend-api` },
      { kind: 'frontend', url: `${gh}/condominio-frontend-app` },
    ],
  },
  {
    id: 'fluidlog',
    name: 'FluidLog',
    image: fluidlogImage,
    imageAlt: {
      es: 'Pantalla de inicio de sesión de FluidLog con formulario de usuario y contraseña sobre fondo violeta.',
      en: 'FluidLog sign-in screen with username and password fields on a violet background.',
    },
    label: { es: 'API multiempresa', en: 'Multi-tenant API' },
    summary: {
      es: 'Gestiona inventario retornable y canjes multimarca en distribuidoras.',
      en: 'Manages returnable inventory and multi-brand exchanges for distributors.',
    },
    highlights: {
      es: [
        '75 endpoints y 16 entidades JPA.',
        'Aislamiento por empresa_id y control dual de carga y vacío.',
        '27 @EntityGraph para evitar consultas N+1.',
      ],
      en: [
        '75 endpoints and 16 JPA entities.',
        'Isolation by empresa_id and dual tracking of full and empty inventory.',
        '27 @EntityGraph annotations to prevent N+1 queries.',
      ],
    },
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
    links: [{ kind: 'repo', url: `${gh}/fluidlog-api` }],
  },
  {
    id: 'artesano',
    name: 'Artesano',
    image: artesanoImage,
    imageAlt: {
      es: 'Tienda Artesano con su catálogo visual de tortas y postres.',
      en: 'Artesano storefront showing its visual catalog of cakes and desserts.',
    },
    label: { es: 'E-commerce', en: 'E-commerce' },
    summary: {
      es: 'Tienda de postres con gestión comercial y cálculo de tarifa de reparto.',
      en: 'Dessert storefront with business management and delivery fee calculation.',
    },
    highlights: {
      es: [
        '87 endpoints y 18 tablas.',
        'Checkout atómico con @Transactional y BigDecimal, y cálculo de reparto mediante Haversine.',
        'Seguridad por roles, protección anti-IDOR y Google OAuth2.',
      ],
      en: [
        '87 endpoints and 18 tables.',
        'Atomic @Transactional checkout with BigDecimal and delivery fees using Haversine.',
        'Role-based security, anti-IDOR protection and Google OAuth2.',
      ],
    },
    tags: ['Java 21', 'Spring Boot', 'MySQL', 'React'],
    links: [{ kind: 'repo', url: `${gh}/bakery-api` }],
  },
  {
    id: 'barrio',
    name: 'Barrio',
    image: barrioImage,
    imageAlt: {
      es: 'Pantalla de inicio de la aplicación comunitaria Barrio con servicios y ayudas vecinales.',
      en: 'Barrio community app home screen with neighborhood services and requests.',
    },
    label: { es: 'Hackathon UTP', en: 'UTP Hackathon' },
    summary: {
      es: 'MVP de ayuda vecinal desarrollado en 48 horas y utilizable sin conexión.',
      en: 'A 48-hour MVP for neighborhood assistance that works offline.',
    },
    highlights: {
      es: [
        'Cola outbox persistente para sincronización diferida.',
        '18 pantallas y mapas interactivos multicapa.',
        'Modo de emergencia comunitario.',
      ],
      en: [
        'Persistent outbox queue for deferred synchronization.',
        '18 screens and interactive multi-layer maps.',
        'Community emergency mode.',
      ],
    },
    tags: ['React Native', 'TypeScript', 'SQLite', 'Supabase'],
    links: [{ kind: 'repo', url: 'https://github.com/Projects-XD/barrio-front' }],
  },
];
