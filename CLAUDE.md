# Instrucciones para Claude - CV Profesional Erick Rodriguez

## REGLA PRINCIPAL: Este es un CV profesional para desarrollo de software

**IMPORTANTE**: Este proyecto contiene el CV web y PDF de Erick Rodriguez Bores Isaias, un Desarrollador Full Stack especializado en .NET/C# y React.

### Salidas del CV

Las tres salidas se generan desde **el mismo modelo** (`buildCV(lang)` en `src/data/model.ts`), así que no pueden contradecirse.

Publicado en **<https://eboresi.com>** (dominio en Vercel; cada push a `master` despliega). `CONTACT.website` en `cv.ts` y el `og:url`/`canonical` de `index.html` deben coincidir.

| Salida | Idiomas | Componente |
| --- | --- | --- |
| **Web** | ES/EN (`?lang=en`) | `src/v3/` (React 19 + Vite) |
| **PDF visual (1 página)** | ES/EN | `src/components/PDF/CVDocumentLeaf.tsx` (`lang`) + `leafStyles.ts` |
| **PDF ATS** | ES/EN | `src/components/PDF/CVDocumentATS.tsx` (`lang`) |

## Skills del Proyecto CV

| Skill | Cuándo Usar |
| --- | --- |
| `/cv-update` | Actualizar experiencia, habilidades o proyectos |
| `/cv-pdf` | Modificar diseño de PDFs (visual o ATS) |
| `/cv-ats` | Optimizar para sistemas ATS |
| `/cv-web` | Cambios en la versión web |
| `/cv-translate` | Sincronizar ES/EN |
| `/cv-review` | Revisar consistencia y calidad |

## Dónde vive cada cosa (fuente de verdad)

| Qué | Archivo |
| --- | --- |
| Nombre, rol, taglines, contacto, LinkedIn/GitHub | `src/data/cv.ts` → `PERSON`, `CONTACT` |
| Resumen del perfil (PDFs) y disponibilidad | `src/data/cv.ts` → `PROFILE` |
| Trabajos: fechas, stack, rol, bullets, logros | `src/data/cv.ts` → `JOBS` |
| Educación, idiomas, competencias | `src/data/cv.ts` → `EDUCATION`, `LANGUAGES`, `COMPETENCIES` |
| Números destacados (pruebas, SAST, endpoints) | `src/data/cv.ts` → `METRICS` |
| Antes y después medidos (hero y Experiencia) | `src/data/cv.ts` → `COMPARISONS`, `HERO_PROOFS`, `BEFORE_AFTER` |
| Capas del portal en el hero (de abajo hacia arriba) | `src/data/cv.ts` → `HERO_LAYERS` |
| Recorrido de cada sitio | `src/data/projects.ts` → `tour` e `image`, su póster (archivos en `public/assets/projects/`) |
| Stack del hero y de la terminal | `src/data/cv.ts` → `HERO_STACK`, `TERMINAL_STACK` |
| Proyectos del showcase + case studies | `src/data/projects.ts` → `PROJECTS` |
| Skills (web, ATS con años, 12 del PDF visual) | `src/data/skills.ts` → `WEB_SKILLS`, `ATS_SKILLS`, `CORE_SKILLS` |
| Textos de interfaz (títulos, botones, etiquetas de PDF) | `src/i18n/translations.ts` |

Reglas del modelo:

- **Cada texto lleva `es` y `en` juntos** (`{ es, en }`): si falta una traducción, el build falla.
- **Nunca escribas duraciones ni años**: `period`, `duration` y los años totales se calculan de `start`/`end` (`'YYYY-MM'`, `end: null` = actual). Los años totales cuentan desde `CAREER_START` (diciembre 2023, entrada a Rizosu IT), así que quitar un empleo no los baja. En textos, usa `{years}`.
- **PDF de 1 página**: muestra las funciones y los logros marcados con `highlight: true` (3 funciones + 2 logros por trabajo, pensado para 2 trabajos) y los proyectos con `pdf: true` (los mismos que el ATS). El orden de los bullets ya no importa.
- **Texto que llega a los PDFs**: solo caracteres de cp1252 (Helvetica en el ATS; la Roboto local tampoco trae flechas). Usa `›` en vez de `→`.
- **Años por skill**: viven solo en `ATS_SKILLS` como `since: 'YYYY-MM'` y se calculan. Ninguno empieza antes de `CAREER_START` ni antes de que saliera esa versión (Tailwind v4: ene-2025).
- **`CORE_SKILLS` debe quedar en 12** o el PDF visual se pasa a 2 páginas.
- **Demo de un proyecto**: `demo: { status: 'live', url }` actualiza todos los badges y links; `{ status: 'private' }` es para lo que nunca se publica (infraestructura), sin promesa de demo.
- **Stack del case study**: cada proyecto lista solo los grupos que usa (`backend`, `frontend`, `infra`, `cicd`, `security`, `observability`, `testing`).

## Estructura del Proyecto

```
src/
├── App.tsx / main.tsx              # Monta AppV3 dentro de LanguageProvider
├── context/LanguageContext.tsx     # Idioma: ?lang=en en la URL, <html lang> y <title>
├── data/
│   ├── cv.ts                       # Hechos + textos es/en del CV (fuente de verdad)
│   ├── projects.ts                 # Showcase y case studies
│   ├── skills.ts                   # Skills por salida
│   └── model.ts                    # buildCV(lang): modelo resuelto para web y PDFs
├── i18n/
│   ├── lang.ts                     # Lang, Localized, pick()
│   └── translations.ts             # Textos de interfaz (en tipado contra es)
├── lib/
│   ├── format.ts                   # Períodos, duraciones, plurales, {placeholders}
│   ├── color.ts                    # Contraste WCAG: readableOn(), textOn()
│   └── richText.tsx                # Frases traducidas con partes resaltadas
├── components/PDF/
│   ├── CVDocumentLeaf.tsx          # PDF visual (hereda tema y acento de la web)
│   ├── CVDocumentATS.tsx           # PDF ATS (Helvetica, sin colores)
│   └── leafStyles.ts               # Estilos del PDF visual por tema
├── index.css                       # Tokens base, foco visible, cursor, reduced motion
└── v3/
    ├── AppV3.tsx                   # SECTION_ORDER, temas, scroll-spy
    ├── Hero.tsx                    # Nombre, frase y botones, junto a LegacyStack
    ├── LegacyStack.tsx             # Portal heredado en tres animaciones, una por gesto de scroll
    ├── heroMotion.ts               # Etapas del hero y qué hace cada gesto (funciones puras, con pruebas)
    ├── DomainChart.tsx             # Barras de los 196 principios (sección IA)
    ├── sections.tsx                # About, Experience, Skills, Projects, Contact
    ├── sections/ClaudeEngineering.tsx
    ├── sections/BeforeAfter.tsx    # Comparaciones con barras a escala (Experiencia)
    ├── chrome.tsx                  # Cursor, Nav, CornerTools, BottomHUD, Marquee
    ├── primitives.tsx              # Reveal, MaskReveal, TitleWords, Counter, Magnetic, Parallax, Tilt
    ├── hooks.ts                    # useInView, useMediaQuery, useReducedMotion, useScrollProgress
    ├── theme.ts                    # 7 temas + 6 acentos
    ├── Download.tsx + PdfMenu.tsx  # Menú de descarga (chunk lazy de ~1.6 MB)
    └── projects/                   # Modal del case study
```

`public/fonts/roboto/` tiene las fuentes del PDF visual (servidas localmente, Apache 2.0).

### Orden y numeración de secciones

`SECTION_ORDER` en `src/v3/AppV3.tsx` es la única fuente: de ahí salen el orden del DOM, el menú, el scroll-spy y los números `02 / …`. Para agregar una sección: sumarla a `SECTION_ORDER`, `NAV_KEY` y al mapa `sections`, y agregar su etiqueta en `translations.nav.sections`.

## Design System (v3 — editorial multi-tema)

- **Temas**: 7 paletas en `src/v3/theme.ts` (noir por defecto), cada una con su tipografía (display/sans/mono). **Acentos**: 6 opciones; sus nombres se traducen en `translations.accents`.
- **Logo**: cubo con E (arriba), B e I. En la barra lo dibuja `Logo` en `chrome.tsx` con `LOGO_COLORS` de `theme.ts`; va con «Erick Bores» y, a 640 px o menos, solo. En `public/`: `favicon.svg` (versión chica: solo la E, porque a 16 px tres letras se empastan; cambia sola con el modo del sistema), `favicon.ico` de respaldo y `apple-touch-icon.png`. Los tres salen del generador de los maestros, fuera del repo: no se editan a mano.
- **Tokens de color** (los calcula `AppV3` al cambiar tema o acento):
  - `--accent`: solo para bordes, puntos, barras y brillos (decoración).
  - `--accent-ink`: **para cualquier texto** en color de acento; garantiza 4.5:1 en `bg`, `bg-2` y `bg-3`.
  - `--on-accent`: texto sobre un fondo de acento.
  - `--ink-<project-id>` / `--on-<project-id>`: lo mismo para el color de cada proyecto.
  - Nunca uses `color: 'var(--accent)'`, ni hex o rgba del acento en los componentes; para tintes usa `color-mix(in oklab, var(--accent) N%, transparent)`.
- **Movimiento**: los efectos JS (parallax, tilt, magnetic, cursor, shader) leen `useMediaQuery` / `useReducedMotion`; respetan `prefers-reduced-motion` y solo corren con puntero fino. Los bucles de animación se detienen en reposo.
- **Orden de aparición**: `Reveal` sin `delay` entra en la cola de su sección (`useReveal` en `hooks.ts`): lo que aparece junto sale en orden de documento y lo que aparece solo sale ya. `delay` fijo solo para secuencias a mano (el hero). Los títulos van con `<TitleWords parts={…}>`: una sola animación por título, con la puntuación dentro del texto.
- **Sin `content-visibility` en las secciones**: con alturas estimadas, el menú aterrizaba cientos de px antes de la sección.
- **Accesibilidad**: controles con `<button>`, `aria-expanded`/`aria-pressed`, paneles ocultos con `inert`, nombres accesibles que contienen el texto visible (WCAG 2.5.3), foco visible global.

### Hero animado y recorridos

- **Un gesto, una animación completa** (Erick, 2026-12-22): se separa en gris › se pone verde › salen los datos › scroll normal. La posición solo elige la etapa y CSS la anima por tiempo; rueda, dedo y teclado saltan de parada en parada. Ninguna etapa dura más que `STAGE_MS`. Nada de `scroll-snap`: con un gesto corto dejaba al visitante atorado.
- **Solo se animan `transform` y `opacity`**; las barras van con `scaleX` (clase `.bar`), nunca con `width`.
- **Estado final sin scroll extra** con movimiento reducido o menos de 500 px de alto. La condición está dos veces, en `LegacyStack.tsx` (`STATIC_QUERY`) y en `index.css`: se cambian juntas. No subir de 500: en un iPhone SE, Safari pasa de 553 a 628 px al esconder su barra y el hero cambiaría de modo a mitad del scroll.
- **No medir el DOM al montar el hero**: la primera medición espera al primer `requestAnimationFrame`. En el efecto de montaje forzaba un layout y Lighthouse móvil bajaba de 100 a 97.
- **Barras**: cada fila usa `useGrow` y arranca cuando esa fila está en pantalla; con un solo disparo por lista crecían fuera de la vista. En celular los 196 principios son texto, sin barras.
- **Menú de descarga**: abre hacia arriba si abajo no cabe (`lib/menuPosition.ts`), porque con el hero fijo bajar la página ya no lo descubre.
- **SAST 71 › 13 es del sistema legado**: nunca en las capas ni en las cifras del portal (lo cuida `tests/cvData.test.ts`).
- **Recorridos de los sitios** (`tour` en `projects.ts`: Align, Ginx y SOS): video mudo en bucle del inicio, de arriba al pie, a 1200 px de ancho y con la analítica bloqueada. Va al final de la tarjeta: arriba empujaba la descripción y los botones. Con `image: null` la tarjeta muestra sus `metrics`. Los graba `py -3.12 scripts/record_site.py <id>` cuadro por cuadro con el reloj de la página detenido, y deja `.webm`, `.mp4` y el póster `.webp` (el primer cuadro, que es también su `image`): unos 2 MB el WebM y 3 el MP4 de respaldo. Difumina antes de grabar: teléfonos, correos, precios, nombres de dueños, reseñas, direcciones, clientes y caras. Una foto nueva del sitio detiene la grabación hasta que alguien la revise y la agregue a `photos`. Se reproduce solo a la vista, tiene botón de pausa y con movimiento reducido no arranca. Si el sitio cambia, se vuelve a grabar y se revisa a ojo. La película de la portada de Align arranca con un gesto de rueda, y los `<video>` del sitio se avanzan a mano, cuadro por cuadro.
- **`public/og.png`** (1200 × 630) es una captura del hero en su estado final, en oscuro y sin barra ni botones: se rehace si cambian el nombre, la frase, las capas o las cifras.
- **Experiencia**: a la vista van el resumen, las viñetas con `highlight` y el stack; el resto queda en «Ver el detalle completo».

## Reglas de contenido

- **Experiencia**: Grupo Salinas (Mayo 2024 – actual) y Rizosu IT (Dic 2023 – May 2024: apoyo a un sistema de gestión de empleados; me colocó en Grupo Salinas). Rizosu IT no lleva bullets ni `highlight`: en el PDF visual es una línea. Align Designs (freelance) ya no es empleo: vive solo en Proyectos (dic-2026). Digital Solutions ya no se lista ni cuenta. Las duraciones se calculan.
- **Posicionamiento (dic-2026)**: el CV se vende por el problema que resuelve: «Modernizo sistemas críticos de forma segura, con IA» (frase del hero; Erick lo aprobó). Orden de peso en resumen, destacadas y habilidades: 1) seguridad de aplicaciones (OAuth2, JWT, SAML 2.0, OWASP, SAST), 2) modernización de legados (Clean Architecture, CQRS, migración de datos), 3) rendimiento de SQL Server, 4) IA (Claude Code, MCP, agentes), 5) amplitud. Las pruebas son solo cifras ya verificadas en `cv.ts` (portal de .NET Framework 4.8 + WCF a .NET 10 + Angular 22, solo y en producción; ~2.8 M filas migradas de 4.9 M de origen; Checkmarx 71 › 13 con 0 altos; pruebas 34 › más de 1,000 (1,040 en la corrida del 13-dic-2026: 711 xUnit, 319 Vitest, 6 Playwright, 4 Testcontainers); 9.9 s › 1.95 s). Sin OIDC: no hay evidencia (solo aparece en la propuesta DevSecOps, no implementada). La IA es el método, respaldado por el kit y los 196 principios de código. Angular se queda en el título. Flutter solo como «apps propias», sin nombres ni enlaces. No volver a mostrar la medición «con y sin skill» (~100% vs ~50%).
- ⚠️ **Grupo Salinas: NO incluir Azure Functions, Azure Service Bus ni CI/CD** (apenas usados). Sí: .NET Core 6, C#, HTML/Bootstrap, SQL Server, OAuth2/JWT, Entity Framework.
- ⚠️ **Sistemas del empleador, siempre genéricos**: el CV y este repo son públicos. Nada de nombres internos de sistemas, APIs o bancos del grupo: "sistema de denuncias", "grupo financiero", "API gateway". Tampoco cifras que expongan debilidades o volúmenes internos de sus sistemas.
- **Portal de auditoría (Grupo Salinas, desde julio de 2026)**: la aplicación está terminada y la probaron los usuarios en desarrollo; en producción solo está la base de datos (confirmado por Erick el 2026-12-22). Nunca decir que el portal está en producción. Sin cifras de uso ni de usuarios, y nunca "en pausa".
- **Certificación de seguridad del sistema legado**: sigue en curso. Nunca "certifiqué" ni "certificado".
- **Nunca el estado explotable de un sistema que sigue en operación**: se publica el resultado cerrado (Checkmarx 71 › 13, 0 altos) y la habilidad («reforcé la autenticación SAML 2.0»), nunca qué control faltaba («la firma no se verificaba»).
- **Disponibilidad**: el empleador actual puede ver el CV. Nada de fechas de incorporación ni "disponibilidad inmediata": solo "Abierto a nuevos retos · Híbrido / Remoto".
- **Extensión de Jira + servidores MCP (Grupo Salinas)**: herramienta interna que se distribuye por zip; nunca decir que está en la Chrome Web Store. Sin claves de Jira ni números de ticket. Usuarios y tiempo ahorrado no están medidos: no inventarlos.
- **Taglines del hero**: `Full Stack Developer · .NET & React` / `Claude Code Power User` son marca: idénticas en ES y EN, no se traducen.
- **Showcase**: `align-designs`, `claude-code-kit`, `ginx-estudio`, `sos-sistemas` y `homelab-devsecops` (Comal POS y MDG se quitaron el 2026-09-23; Car Culture, el 2026-12-13, por decisión de Erick); cada card abre un modal con el case study completo. `align-designs` va primero: la terminal del hero usa `PROJECTS[0]`, y su enlace es el dominio de producción `aligndesignsllc.com` (el `-dev.org` es staging). En los PDFs van los cinco (`pdf: true`), pero Align, Ginx y SOS (`client: true`) salen como un solo proyecto, «Plataformas web para tres negocios», con una parte cada uno; en la web van separados (decisión de Erick, 2026-12-20). El visual queda en 1 página y el ATS en 3: medir antes de sumar otro. Ningún enlace dice «demo»: son sitios en producción.
- **GitHub**: el enlace se queda; el homelab aclara que el código propio y de clientes vive en Forgejo privado.
- **Video de un proyecto privado** (`video` en `projects.ts`: kit y homelab): dibujado, mudo, sin código, nombres, direcciones ni pantallas reales, y sin cifras que no estén en su ficha. Van `.webm`, `.mp4` y póster `.webp` por idioma en `public/assets/projects/`, de 3 MB o menos. No se descarga hasta darle reproducir. Si cambia una cifra de la ficha, revisar si sale en el video. Los proyectos editables están fuera del repo, en `productos/cvs/videos-cv/`.
- **Kit de Claude Code** (`claude-code-kit`): cifras contadas el 2026-12-12 (git log y archivos): ~980 commits en 7 semanas, 56 skills propias (recontadas el 2026-12-14: 48 de eb-skills + 8 del kit, sin contar los 17 enrutadores por área), 5 agentes, 17 áreas, 1,915 pruebas, falsas alarmas 237 › 31 en 8,567 prompts. Repos privados. Nunca costos (plan, créditos de API, tope semanal) ni las skills del empleador.
- **No publicar**: ningún cliente, proyecto o demo que no esté en `projects.ts` o en `JOBS` (la lista privada vive fuera del repo, en el plan del CV); de Ginx Estudio y SOS Sistemas solo lo técnico, sin dueños, socios, precios, dirección ni cifras de Search Console; del homelab, ni IPs, ni puertos, ni horarios de respaldo, ni topología.
- **Homelab DevSecOps**: 23 contenedores (2026-12-07), CVE críticos 34 › 23 (2026-12-08) y "más de 160" ejecuciones de CI (el 166 es de 2026-09-22; actualizar con la API de Forgejo). Se actualizan a mano. La propuesta DevSecOps es para un empleador: publicar solo el diseño genérico (herramientas y flujo), **nunca** nombres de empresa o personas, costos, topología interna ni nada de la carpeta "NO compartir". No presentarla como implementada.
- **Marco de buenas prácticas** (gráfica de la sección IA): se menciona el marco (196 principios de diseño, los IDs únicos del índice de `eb-code-principles` al 2026-12-12, + 40 de proceso) sin atribuir autoría. El conteo por dominio de `CLAUDE_ENGINEERING.framework.domains` debe sumar `principles`.

## Flujo de Trabajo

### Actualizar contenido
```
1. Editar el dato en src/data/ (cv.ts, projects.ts o skills.ts), con es y en juntos
2. Si es texto de interfaz, src/i18n/translations.ts
3. pnpm run build && pnpm run lint
4. Revisar los 4 PDFs desde el menú "Descargar CV" (el visual debe quedar en 1 página)
5. Commit con archivos explícitos (NO git add .)
```

### Cambiar diseño web
```
1. Colores: tokens de theme.ts / index.css; texto de acento siempre con --accent-ink
2. Movimiento nuevo: usar los hooks de v3/hooks.ts (reduced motion + puntero fino)
3. pnpm run build && pnpm run lint
```

## Buenas Prácticas para CV de Programador

### Contenido

- Usar verbos de acción: "Desarrollé", "Implementé", "Optimicé"
- Cuantificar logros: "40% reducción", "6 endpoints", "miles de registros"
- Mencionar tecnologías específicas con versiones
- Destacar arquitecturas y patrones (SOLID, DDD, Clean Architecture)

### Formato ATS

- Sin columnas, tablas complejas ni gráficos
- Fuentes estándar (Helvetica, Arial)
- Keywords del job description
- Secciones claramente etiquetadas y con acentos correctos ("HABILIDADES TÉCNICAS", "EDUCACIÓN")
- Fechas como `Mayo 2024 - Actual` / `May 2024 - Present` (las genera `formatPeriod`)
- Ocupa 3 páginas justas desde dic-2026: cualquier bullet nuevo lo pasa a 4 (revisá el conteo). Entró en 3 desde que entró el portal de auditoría (`/cv-ats` pide 2; volver a 2 exige recortar viñetas de experiencia). Un empleo puede seguir en la página siguiente, pero su encabezado y la etiqueta de logros van pegados a su primera viñeta, y ninguna viñeta se parte. En react-pdf, `minPresenceAhead` es prop (en un `StyleSheet` se ignora) y solo funciona en hijos directos de `Page`

## Comandos Útiles

```bash
pnpm install      # dependencias (npm está bloqueado en esta máquina)
pnpm run dev      # desarrollo
pnpm run build    # tsc + vite build (obligatorio antes de commit)
pnpm run lint     # debe quedar en 0 problemas
pnpm test         # node --test: línea de tiempo del hero, cifras y viñetas
pnpm run preview  # servir el build
```

## Git

```bash
git add src/data/cv.ts src/i18n/translations.ts   # especificar archivos
git commit -m "feat(cv): [descripción del cambio]"
```

## Notas Importantes

1. **Una sola fuente**: si un dato aparece en la web y en un PDF, se edita en un solo lugar (`src/data/`).
2. **Build y lint obligatorios** antes de commit: `pnpm run build && pnpm run lint`.
3. **NO usar `git add .`**: especificar archivos para no incluir archivos sensibles.
4. **Grupo Salinas**: no incluir Azure Functions/Service Bus/CI/CD en los bullets.
