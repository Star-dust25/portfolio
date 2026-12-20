## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Architecture & Clean Code (obligatorio en todas las fases)

- `HomePage.astro` solo orquesta (< 60 líneas). Cada sección es un componente en `src/components/sections/`: `Hero`, `About`, `Experience`, `Projects`, `Stack`, `Certifications`, `Contact`, `Footer`.
- Los elementos repetibles viven en `src/components/ui/`: `ProjectCard`, `SkillCard`, `SectionHeader`, `Badge`.
- Interfaces estrictas en `src/types/portfolio.ts` (`Project`, `ExperienceItem`, `SkillCategory`, `Certification`, `Locale`). Prohibido `any`.
- Prohibido hardcodear strings en componentes y mezclar datos con markup: textos en diccionarios i18n (`src/i18n/`), datos en `src/data/`.
- Cero lógica duplicada, cero archivos o estilos muertos.
- Todo `target="_blank"` lleva `rel="noopener noreferrer"`.
- Los íconos se importan solo mediante el mapa tipado `src/data/icons.ts` (nunca rutas literales `./src/...`).

## UI/UX, Diseño y Accesibilidad

- Estética minimalista oscura monocromática "STARDUST." sin color de acento.
- Tokens formales en `:root` (`BaseLayout.astro`): colores con contraste WCAG AA/AAA mínimo (`--text-muted` #A3A3A3, `--text-normal` #D4D4D4 sobre #000000 y #171717), espaciados `--space-*`, bordes y capas `--z-*`. No usar valores sueltos si existe token.
- Texto corrido con `max-width: 65ch`.
- Áreas clicables mínimas de 44px en móvil.
- En tarjetas, botones/enlaces alineados abajo: `display: flex; flex-direction: column` + `margin-top: auto`.
- Sin overflow horizontal desde 320px hasta 1440px+.
- `:focus-visible` visible, skip-link, `prefers-reduced-motion` respetado.

## Rendimiento (Zero-JS por defecto)

- Generación 100 % estática, sin hidratar frameworks cliente.
- Solo `<script>` vanilla mínimo y accesible: menú hamburguesa móvil y filtrado de proyectos por categoría (con `aria-pressed`).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
