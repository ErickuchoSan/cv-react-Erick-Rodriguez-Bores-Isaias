# Hero animado y tres momentos: plan

> Ejecución: en esta sesión (superpowers:executing-plans) y revisión final con un agente `code-reviewer` limpio.

**Goal:** que eboresi.com sorprenda con un hero animado y tres momentos visuales, sin cargar más lento ni esconder nada.

**Architecture:** la matemática del scroll vive en funciones puras (`heroMotion.ts`); `LegacyStack.tsx` las aplica con
`onScrollFrame` y pone `transform` directo en cada capa. Los datos salen de `cv.ts` por `buildCV`. Sin dependencias nuevas.

**Tech Stack:** React 19, Vite 7, TypeScript 5.9, CSS 3D, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-20-hero-animado-design.md`

## Global Constraints

- Cifras y textos en `src/data/` o `translations.ts`, con `es` y `en` juntos. Ninguna cifra nueva.
- SAST 71 → 13 nunca junto al portal: es del sistema legado.
- Texto de acento con `--accent-ink`; solo se animan `transform` y `opacity`.
- `prefers-reduced-motion`: estado final, sin scroll extra.
- Los PDFs no cambian.

## Review Focus

1. Celular acostado o ventana baja (< 500 px de alto; eran 560 hasta la Task 6): el hero no se fija; muestra el estado final.
2. Entrar por un enlace o recargar a mitad de página: las capas aparecen en el estado de ese punto, no en el inicial.
3. Scroll hacia arriba: la animación se deshace igual que se hizo.
4. Empleo sin responsabilidades (Rizosu): sin título vacío ni desplegable vacío.
5. Captura que no carga: el marco no queda roto y el texto del proyecto se lee igual.

### Task 1: Hero

**Files:** Create `src/v3/heroMotion.ts`, `src/v3/LegacyStack.tsx`, `tests/heroMotion.test.ts`; Modify `src/v3/Hero.tsx`,
`src/data/cv.ts`, `src/data/model.ts`, `src/i18n/translations.ts`, `src/index.css`, `package.json` (`"test": "node --test"`).

**Interfaces (produce):**
- `trackProgress(top: number, height: number, viewport: number): number` → 0..1
- `heroFrame(p: number): { gap: number; lit: number; proofs: number; step: number }`: `gap` 0..1; `lit` 0..4; `proofs` 0..3; `step` 0..3
- `CV.modernization: { layers: { before: string; after: string }[]; proofs: { label: string; before: string; after: string }[] }`, de abajo hacia arriba

- [x] Test: `heroFrame(0)` = `{gap:0, lit:0, proofs:0, step:0}`; `heroFrame(1)` = `{gap:1, lit:4, proofs:3, step:3}`; `lit` y
  `proofs` nunca bajan al crecer `p`; ninguna prueba sale antes de `lit === 4`; `trackProgress` se queda en 0..1 y da 1 si
  `height <= viewport`. Correr `pnpm test`: falla porque no existe el módulo.
- [x] Implementar `heroMotion.ts`. `pnpm test` pasa.
- [x] Datos `HERO_LAYERS` y `HERO_PROOFS` con los valores de la spec; textos de los 4 pasos en `translations.hero.steps`.
- [x] `LegacyStack`: pista de 220svh en escritorio y 180svh en celular; en celular el texto va antes, sin fijarse.
  Estático con `(prefers-reduced-motion: reduce), (max-height: 559px)`. Dibujo `aria-hidden` y lista `sr-only`.
- [x] `pnpm test && pnpm run lint && pnpm run build`; capturas. Commit.

### Task 2: Gráfica en IA

**Files:** Create `src/v3/DomainChart.tsx` (sale de `Hero.tsx`); Modify `src/v3/sections/ClaudeEngineering.tsx`, `translations.ts`.

- [x] `DomainChart({ domains, lang })`: barras con `scaleX` al entrar (`useReveal`). Reemplaza el párrafo de dominios; se borran
  `hero.chart.total`, `hero.chart.title` y `frameworkDomains` si nadie los usa.
- [x] Lint y build. Commit.

### Task 3: Experiencia

**Files:** Create `src/v3/sections/BeforeAfter.tsx`; Modify `src/v3/sections.tsx`, `cv.ts`, `model.ts`, `translations.ts`.

**Interfaces (produce):** `CV.beforeAfter: { label: string; before: { text: string; value: number }; after: { text: string; value: number } }[]`;
`Job.rest: { functions: string[]; achievements: string[] }` = lo que no está en `featured`.

- [x] `BeforeAfter`: la barra de «después» arranca al tamaño de «antes» y llega al suyo.
- [x] Cada empleo muestra `featured`; `rest` en un `<details>` nativo. Títulos solo si hay elementos.
- [x] Quitar la tira de cifras de Perfil y lo que quede sin uso (`STATS`, `CV.stats`, `about.yearsStat`).
- [x] Comprobar que `featured` + `rest` suman todos los textos del empleo. Lint y build. Commit.

### Task 4: Proyectos

**Files:** Create `public/assets/projects/{align-designs,ginx-estudio,sos-sistemas}.webp`; Modify `projects.ts`, `model.ts`, `sections.tsx`.

- [x] Capturas de 1200 px de ancho con la analítica bloqueada; revisarlas a ojo: sin precios, direcciones, teléfonos ni caras.
- [x] `ProjectFacts.image?: string`; con imagen, marco 16:10 que se desliza al pasar el cursor; sin imagen, `Figures` con `metrics`.
- [x] Lint y build. Commit.

### Task 5: Compartir el enlace y documentación

**Files:** Create `public/og.png` (1200 × 630); Modify `index.html`, `CLAUDE.md`.

- [x] `og:image` absoluto con ancho, alto y texto alternativo, y `twitter:card=summary_large_image`. Commit.

### Task 6: Verificar

- [x] 375, 768 y 1440 px, claro y oscuro, es y en, movimiento reducido, celular acostado, teclado y consola limpia.
- [x] Lighthouse móvil de `master` contra la rama. Los 4 PDFs: visual de 1 página y ATS de 3.
- [x] Agente `code-reviewer` y juez «¿se lee mejor, igual o peor?».

## Decisiones de construcción (Claude, se pueden revisar)

- **Pistas del hero:** rejilla de dos columnas en la que cada una es una pista alta con su contenido `sticky`. En celular
  hay una columna: el texto va en flujo normal, completo y con los botones, y solo el dibujo se fija. El progreso se mide
  en la pista del dibujo. Contenido fijo con margen para la barra superior (60 px).
- **Medidas en `em`:** el contenedor del dibujo usa `container-type: size` y la fuente se calcula con `cqi` y `cqb`
  (aprox. `min(3.8cqi, 2.9cqb)`), así todo escala sin JS. Caja de 16em, capa de 2.5em, separación máxima de 4em;
  `rotateX(58deg) rotateZ(45deg)` como la maqueta. Al separarse, la pila se centra con la altura proyectada × 0.848.
- **`transform` directo** en cada capa por `ref`, nunca con una variable CSS en el padre. Estado de React solo para `lit`,
  `proofs` y `step`.
- **Etiquetas** en la cara izquierda, letra de ~1em con `font-stretch` 85%. Verdes oscuros: el blanco sobre la cara
  necesita 4.5:1 (la capa clara de la maqueta no llega).
- **Cifras** en una lista junto a la pila si el contenedor es ancho, o en una fila debajo si no. Nunca encima del dibujo
  (en la maqueta se enciman).
- **Barras** con `scaleX` y origen a la izquierda, no con `width`.
- **Captura que se desliza:** marco con `container-type: size` e imagen con `translateY(calc(-100% + 100cqh))`, solo con
  `(hover: hover) and (pointer: fine)`.
- **`og.png`:** captura de 1200 × 630 del hero en su estado final, sin barra ni botones.
