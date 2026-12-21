# STARDUST. | Portafolio de Diego Garcia

Portafolio personal bilingüe de **Diego Alexander Garcia Espinoza**, estudiante de Ingeniería de Sistemas e Informática en UTP Piura y desarrollador Backend & Full Stack. Estética oscura, minimalista y monocromática.

- **Producción:** [Español](https://stardust25.vercel.app/) · [English](https://stardust25.vercel.app/en/)
- **Contacto:** [Correo](mailto:stardust.alx25@gmail.com) · [LinkedIn](https://www.linkedin.com/in/diego-alexander-garcia-espinoza/) · [GitHub](https://github.com/Star-dust25)

## Stack y decisiones técnicas

- **Astro 7** con generación estática, sin frameworks de UI cliente.
- **TypeScript estricto** con `astro/tsconfigs/strict` y validación de Astro.
- **CSS modular** en componentes Astro, tokens propios y sin frameworks CSS/UI externos.
- **i18n ES/EN** con rutas `/` y `/en/`; el cambio de idioma preserva la posición de scroll.
- **Imágenes:** `astro:assets` y `sharp` generan variantes WebP responsive para capturas de proyectos.
- **JavaScript mínimo y vanilla:** menú móvil, conservación de scroll, controlador compartido de diálogos nativos y revelado de métricas mediante `IntersectionObserver`; no hay filtrado de proyectos ni hidratación de frameworks.
- **Accesibilidad:** enlaces externos seguros, controles con áreas táctiles adecuadas, foco visible, soporte de movimiento reducido y diálogos nativos con bloqueo de scroll.
- **SEO técnico:** metadatos localizados, canonical, `hreflang`, Open Graph, Twitter Cards, JSON-LD `Person`, `robots.txt` y `sitemap.xml`.

## Arquitectura

```text
public/
  about/                 evidencia de Datathon
  certificate/           9 constancias y certificados PDF
  cv/                    CV descargable
  itaca/                 logos de instituciones
src/
  assets/
    icons/               21 SVGs registrados en el mapa tipado
    projects/            6 capturas fuente optimizadas por Astro/sharp
  components/
    sections/            Hero, About, Experience, Projects, Stack,
                         Certifications, Contact y Footer
    ui/                  tarjetas, enlaces, encabezados y diálogos reutilizables
    Header.astro         navegación, idioma y menú móvil
    HomePage.astro       composición de secciones por locale
  data/                  perfil, proyectos, experiencia, stack, métricas e hitos
  i18n/                  diccionarios es.ts/en.ts y configuración de navegación
  layouts/               BaseLayout.astro, SEO y tokens globales
  pages/                  rutas ES/EN y sitemap.xml.ts
  types/                  modelos TypeScript estrictos
```

Las imágenes del directorio `src/assets/projects/` se procesan con `astro:assets`; los archivos de `public/` se sirven sin transformación para mantener rutas directas a documentos y logos.

## Proyectos

| Proyecto | Descripción | Tecnologías principales | Enlaces |
| --- | --- | --- | --- |
| **PULSO** | Alertas climáticas tempranas con datos satelitales | Python, FastAPI, SvelteKit, Docker, Google Earth Engine | [Demo](https://pulso-self-tau.vercel.app/) · [GitHub](https://github.com/Star-dust25/pulso) |
| **BloodLink** | Red interinstitucional de bancos de sangre | Go (Gin), Angular 22, PostgreSQL, Docker | [Demo](https://bloodlink-pe.vercel.app/) · [GitHub](https://github.com/Star-dust25/bloodlink) |
| **AypateCond.** | Gestión integral de condominios | Java 21, Spring Boot, PostgreSQL, Angular 20, WebSockets | [Backend](https://github.com/Star-dust25/condominio-backend-api) · [Frontend](https://github.com/Star-dust25/condominio-frontend-app) |
| **FluidLog** | API multi-tenant para distribuidoras | Java 21, Spring Boot 4, PostgreSQL 17, JWT, Docker | [GitHub](https://github.com/Star-dust25/fluidlog-api) |
| **Artesano** | E-commerce y gestión comercial | Java 21, Spring Boot, MySQL, React 19 | [GitHub](https://github.com/Star-dust25/bakery-api) |
| **Barrio** | Aplicación comunitaria offline-first, MVP de hackathon | React Native (Expo), TypeScript, SQLite, Express, Supabase | [GitHub](https://github.com/Projects-XD/barrio-front) |

Cada proyecto tiene una captura accesible desde su botón de vista previa y una ficha con enlaces; las imágenes de las tarjetas se abren en diálogos accesibles con su versión WebP completa.

> **Experiencia en ItacaHackTeam:** participación como parte del Equipo ClauCode, en el Módulo de Iluminación. El proyecto es confidencial; no se publican repositorios, capturas ni datos internos del cliente.

## CV y certificados

El sitio sirve un único currículum descargable: [`public/cv/CV_Diego_Garcia.pdf`](public/cv/CV_Diego_Garcia.pdf). La sección Logros contiene seis tarjetas: reconocimiento de Datathon, constancia de Hackathon, verificación EF SET, cuatro certificados de Cisco Networking Academy/UTP, tres certificaciones progresivas UTP y certificado del taller de Python. Los nueve PDFs están en `public/certificate/`; los documentos agrupados se muestran en diálogos nativos.

## Desarrollo local y validación

Requiere Node.js `>= 22.12.0` y [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
pnpm exec astro check
pnpm build
pnpm preview
```

`pnpm build` genera el sitio estático en `dist/`. Para desactivar la telemetría durante el build en PowerShell:

```powershell
$env:ASTRO_TELEMETRY_DISABLED='1'; pnpm exec astro build
```

## Despliegue

El sitio se despliega en [Vercel](https://vercel.com/) desde la rama principal. Astro genera `dist/`; `site` en `astro.config.mjs` y el sitemap de `public/robots.txt` usan `https://stardust25.vercel.app/`. Mantén Node.js `>= 22.12.0` en el entorno de compilación.
