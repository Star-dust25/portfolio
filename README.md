# STARDUST. | Portafolio de Diego Garcia

Portafolio personal de **Diego Alexander Garcia Espinoza**, estudiante de Ingeniería de Sistemas e Informática (UTP Piura) y desarrollador Backend & Full Stack. Estética oscura, minimalista y monocromática, con soporte bilingüe: español en `/` e inglés en `/en/`.

**Demo:** _por definir tras el despliegue en Vercel_ (URL configurada por defecto: https://stardust-portfolio.vercel.app)

## Stack

- [Astro 7](https://astro.build/): generación 100 % estática.
- TypeScript en modo `strict` (`astro/tsconfigs/strict`) y validación con `astro check`.
- CSS Custom Properties y `<style>` con scope: sin frameworks CSS externos.
- [`sharp`](https://sharp.pixelplumbing.com/) para la optimización de imágenes de Astro.
- i18n nativo de Astro (`es` por defecto, `en` con prefijo `/en/`).
- Zero-JS por defecto: solo dos scripts vanilla mínimos (menú móvil y filtro de proyectos con `aria-pressed`).
- Tipografías: Oswald (títulos) e Inter (texto), cargadas desde Google Fonts.
- SEO: metadatos localizados, `canonical`, `hreflang`, Open Graph, Twitter Cards, JSON-LD (`Person`), `robots.txt` y `sitemap.xml`.

## Arquitectura

```text
public/            favicon, robots.txt y cv/ (PDFs descargables)
src/
  components/
    sections/      Hero, About, Experience, Projects, Stack, Certifications, Contact, Footer
    ui/            ProjectCard, SkillCard, SectionHeader, Badge, ExternalLink, CvLinks
    Header.astro   navegación, selector ES/EN y menú móvil
    HomePage.astro orquestador de secciones (recibe el idioma)
  data/            datos tipados: perfil, proyectos, experiencia, stack, certificaciones, métricas, íconos
  i18n/            diccionarios es.ts / en.ts y textos de interfaz (ui.ts)
  layouts/         BaseLayout.astro: head, SEO, tokens de diseño y estilos globales
  pages/           index.astro (ES), en/index.astro (EN) y sitemap.xml.ts
  types/           interfaces estrictas en portfolio.ts
```

Reglas de contribución: [AGENTS.md](AGENTS.md).

## Proyectos destacados

| Proyecto | Categoría | Tecnologías principales | Enlaces |
| --- | --- | --- | --- |
| PULSO — Alerta Temprana Climática | Datos & IA | Python, FastAPI, SvelteKit, Docker, Google Earth Engine | [Demo](https://pulso-self-tau.vercel.app/) · [GitHub](https://github.com/Star-dust25/pulso) |
| BloodLink — Red Interinstitucional de Bancos de Sangre | Backend & Full Stack | Go (Gin), Angular 22, PostgreSQL, Docker | [Demo](https://bloodlink-one-rouge.vercel.app/) · [GitHub](https://github.com/Star-dust25/bloodlink) |
| AypateCond. — Gestión Integral de Condominios | Backend & Full Stack | Java 21, Spring Boot, PostgreSQL, Angular 20 | [Backend](https://github.com/Star-dust25/condominio-backend-api) · [Frontend](https://github.com/Star-dust25/condominio-frontend-app) |
| FluidLog — API Multi-Tenant para Distribuidoras | Backend & Full Stack | Java 21, Spring Boot 4, PostgreSQL 17, JWT, Docker | [GitHub](https://github.com/Star-dust25/fluidlog-api) |
| Artesano — E-Commerce y Gestión Comercial | Backend & Full Stack | Java 21, Spring Boot, MySQL, React 19 | [GitHub](https://github.com/Star-dust25/bakery-api) |
| Barrio — App Comunitaria Offline-First | Backend & Full Stack | React Native (Expo), TypeScript, SQLite, Supabase | Sin repositorio público por ahora |

> **Experiencia en ItacaHackTeam:** proyecto confidencial (Equipo ClauCode, Módulo de Iluminación). No se publican repositorio, capturas ni datos internos del cliente.

## Desarrollo local

Requiere Node.js `>= 22.12.0` y [pnpm](https://pnpm.io/).

```bash
pnpm install   # instalar dependencias
pnpm dev       # servidor de desarrollo en http://localhost:4321
pnpm check     # validación de tipos y de archivos Astro
pnpm build     # build estático en dist/
pnpm preview   # previsualizar el build
```

### CVs descargables

Copia tus archivos PDF en `public/cv/` con estos nombres exactos:

- `CV_Diego_Garcia_Tecnico.pdf`
- `CV_Diego_Garcia_General.pdf`

Mientras no existan, los botones de descarga devolverán un 404.

## Despliegue en Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/new). Se detecta Astro automáticamente (build: `pnpm build`, salida: `dist`).
2. Ajusta `site` en `astro.config.mjs` y la línea `Sitemap:` de `public/robots.txt` si cambia el dominio.
3. URL final: _por definir_.

## Contacto

- Correo: [stardust.alx25@gmail.com](mailto:stardust.alx25@gmail.com)
- LinkedIn: [Diego Alexander Garcia Espinoza](https://www.linkedin.com/in/diego-alexander-garcia-espinoza/)
- GitHub: [Star-dust25](https://github.com/Star-dust25)
