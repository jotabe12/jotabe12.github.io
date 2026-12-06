# AGENTS.md — jotabe12.github.io

Guía técnica para agentes de IA (Claude Code, Codex, Copilot, Gemini, Antigravity) y para quien colabore con el repo.

## Qué es
Portafolio profesional bilingüe: español en `/` e inglés en `/en/`. Se publica en https://jotabe12.github.io con GitHub Actions.

## Cómo correrlo
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ y valida el esquema de proyectos
```
- Requiere Node ≥ 22.
- **Deploy:** cada push a `main` dispara `.github/workflows/deploy.yml` (`withastro/action` + `deploy-pages`).
- Corre `npm run build` antes de cada push, porque el push a `main` publica el sitio.

## Estructura
| Ruta | Qué contiene |
|---|---|
| `src/content/projects.json` | Proyectos (bilingües) |
| `src/content.config.ts` | Esquema Zod de los proyectos |
| `src/data/profile.ts` | Perfil, experiencia, formación, certificaciones y habilidades |
| `src/i18n/ui.ts` | Textos de la interfaz ES/EN y helpers de rutas |
| `src/views/Home.astro`, `src/views/Project.astro` | Vistas compartidas por los dos idiomas |
| `src/pages/**` | Rutas finas por idioma: `/proyectos/<slug>/` y `/en/projects/<slug>/` |
| `src/layouts/Base.astro` | Head, SEO y hreflang; header con selector de idioma y tema claro/oscuro; footer |
| `src/styles/global.css` | Tokens de diseño (Tailwind v4) y animaciones |
| `src/components/PipelineFig.astro` | Figura animada del hero |
| `scripts/og.mjs` | Regenera `public/og.png` con `node scripts/og.mjs` |

**Reglas del esquema de proyectos** (`src/content.config.ts`):
- `live` exige un enlace `demo`.
- `in-progress` exige `roadmap`.
- `evidence` 3–4 prohíbe enlazar el `repo`.
- Toda métrica exige `source`.
- `term` es el periodo académico (p. ej. `2026-2`).

**Animaciones:** respetan `prefers-reduced-motion` y el sitio funciona sin JavaScript.

## Reglas de contenido
- Solo cifras verificadas, cada una con su fuente.
- No publicar datos personales sensibles: documento de identidad, teléfono ni datos académicos privados.
- En proyectos de equipo, distinguir el trabajo del equipo de los aportes propios y dar crédito al repositorio original.

## Git
- Firmar los commits con la identidad configurada localmente en el repo.
- No agregar coautorías de herramientas de IA en commits ni PR.
- Pedir OK al dueño del repo antes de hacer push o cambiar la configuración.
