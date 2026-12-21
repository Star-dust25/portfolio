import type { Dictionary, Locale, Localized } from '../types/portfolio';
import { en } from './en';
import { es } from './es';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

export const defaultLocale: Locale = 'es';
export const locales: Locale[] = ['es', 'en'];

export const navItems = [
  { id: 'hero', label: { es: 'Inicio', en: 'Home' } },
  { id: 'about', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'experience', label: { es: 'Experiencia', en: 'Experience' } },
  { id: 'projects', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'stack', label: { es: 'Stack', en: 'Stack' } },
  { id: 'certifications', label: { es: 'Logros', en: 'Awards' } },
  { id: 'contact', label: { es: 'Contacto', en: 'Contact' } },
] satisfies { id: string; label: Localized<string> }[];

export const ui = {
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
  mainNavLabel: { es: 'Navegación principal', en: 'Main navigation' },
  languageLabel: { es: 'Idioma', en: 'Language' },
  openMenu: { es: 'Abrir menú', en: 'Open menu' },
  closeMenu: { es: 'Cerrar menú', en: 'Close menu' },
  homeLabel: { es: 'STARDUST. - Inicio', en: 'STARDUST. - Home' },
  defaultDescription: {
    es: 'Portafolio de Diego Garcia, desarrollador Full Stack e ingeniero de sistemas.',
    en: 'Portfolio of Diego Garcia, Full Stack developer and systems engineer.',
  },
} satisfies Record<string, Localized<string>>;

export const localeNames: Record<Locale, string> = { es: 'ES', en: 'EN' };
export const localeLabels: Record<Locale, string> = { es: 'Español', en: 'English' };
export const ogLocales: Record<Locale, string> = { es: 'es_PE', en: 'en_US' };
