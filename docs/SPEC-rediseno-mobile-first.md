# SPEC-PNP-RD-1 · Rediseño mobile-first (v1.0 · CONGELADO)

Rama local: `gaboozc/rediseno-mobile-first` · sin push, PR, merge ni deploy.
Fuente visual aprobada por Gabe ("APRUEBO el diseño y el video"): mockups v4 en /workspace/pnp-web-mockups/
(home, blog, artículo, menú abierto, estados) y video de 2,5 s.

## 1. Contexto y responsabilidad única
Reconstruir la capa pública (layout, home, /blog, /blog/[slug], estados) mobile-first (375 → 768 → 1024 → 1152 → 1440 px)
con la marca pulida de Rams. NO cambia: /admin, API routes, login, SQL de Supabase, consultas existentes,
tienda (/merch), media, comunidad (solo heredan header/footer y assets optimizados).

## 2. Contratos
### 2.1 Datos de artículos (`src/lib/articles.js`)
- `listPublished(table, mapRow, { limit }) → Promise<Card[]>` — nunca lanza. Card = Post sin `content`, más `readingTime: number`.
- `getPublished(table, mapRow, slug) → Promise<Post | null>` — nunca lanza; `null` ⇒ la página responde 404.
- Error de Supabase (sin env, red caída, error de query): se registra con `console.error` (sin secretos) y se devuelve
  `fallbackList(table, env)` / `fallbackPost(table, slug, env)`.
- `devSamplesEnabled(env) → boolean`: true SOLO si `env.NODE_ENV === 'development'` y `env.PNP_DEV_SAMPLES !== 'off'`.
  En producción (`next build` / `next start`, NODE_ENV=production) siempre false ⇒ `[]` / `null` como antes.
- Datos de ejemplo (`src/lib/devSamples.js`): Desmond (intro), Altaïr (parte 1, borrador real), Ezio (2), Connor (3, abrebocas),
  saga `assassins-creed`. Solo tabla `posts`.
### 2.2 Lógica pura (sin imports de framework; probada con `node --test`)
- `src/lib/sagaOrder.js`: `orderSaga(list, sagaSlug) → Post[]` (intro primero, luego sagaOrder, luego fecha);
  `sagaNeighbors(list, slug) → { prev, next }`; `shortGameLabel(game) → string` ("Assassin's Creed II" → "AC II");
  `cardBadge(post) → string` ("AC I · ALTAÏR"); `sagaStepLabel(post) → string` ("Introducción" | "AC II").
- `src/lib/readingFormat.js`: `formatReadingTime(min, { short }) → string` ("9 min de lectura" | "9 min"; inválido ⇒ 1).
- `src/lib/blogFilters.js`: `BLOG_CHIPS`, `filterPosts(posts, { query, chip })` (sin acentos ni mayúsculas, busca en
  título, extracto, juego, categoría y tags), `resultsLabel(n)` ("1 análisis" / "4 análisis"), `chipFromTag(tag)`.
- `src/lib/newsletterForm.js`: `validateEmailInput(value) → { ok, email?, error? }` (mensajes en texto: vacío, falta @, formato);
  `statusFromResponse({ ok, status })` → 'success' | 'error'.
### 2.3 UI
- Header/footer en el mismo contenedor `.wrap` (max 1240 px). Nav de escritorio con botones pixel de Rams desde 1152 px;
  debajo, botón MENU (`aria-expanded`, `aria-controls`) que abre el mismo set de botones. `aria-label` en español, `alt=""`.
- Hero con `<h1>` real, `svh`, poster inmediato; video desktop/tablet (≥768 px) o móvil (<768 px) que entra con fundido;
  `prefers-reduced-motion: reduce` o Save-Data ⇒ solo poster.
- /blog: 1/2/3 columnas (≥640/≥1024), BUSCAR visible, chips con `aria-pressed`, contador `aria-live`, estado vacío.
  `/blog/tag/[tag]` muestra el listado prefiltrado (nunca 404 por tag desconocido: muestra estado vacío).
- Artículo: cuerpo 60ch (53ch ≥640), progreso de lectura (<1152), TOC `<details>` cerrado en móvil y sticky en desktop,
  `hanging-punctuation`, ANTERIOR/SIGUIENTE EN LA SAGA, relacionados y newsletter.
- Animación: GSAP + ScrollTrigger (revelados transform/opacity, `gsap.context()` revertido al desmontar), Lenis solo con
  `(min-width:1024px) and (pointer:fine)`; reduced motion ⇒ nada. Contenido visible sin JS.

## 3. Invariantes
1. 0 px de scroll horizontal (scrollWidth ≤ clientWidth) en 375, 768, 1024, 1147, 1152, 1440.
2. Todo control interactivo visible ≥ 44×44 px. Foco visible naranja (#EE924C) siempre.
3. Un solo `<h1>` por página. Press Start 2P ≥ 12 px. Texto AA.
4. Datos de ejemplo jamás en producción. Ningún secreto/.env en git.
5. Sin dependencias nuevas salvo gsap y lenis (OK de Gabe), versiones exactas.

## 4. Puertos
Supabase vía `getSupabase()` (sin cambios). `/api/newsletter` (sin cambios). `process.env` inyectado como parámetro `env` en la lógica pura.

## 5. Presupuesto de calidad
Lógica pura: 100 % ramas (`node --test --experimental-test-coverage`), complejidad ≤ 6, funciones < 20 líneas, sin console.log.
Build y lint en verde. Video desktop ≤ 1,5 MB, móvil ≤ 400 KB.

## 6. Criterios de aceptación (Gherkin)
- Dado Supabase caído y NODE_ENV=development, cuando abro /blog, entonces veo 4 análisis de ejemplo y el contador "4 análisis".
- Dado Supabase caído y NODE_ENV=production, cuando se lista, entonces la lista es [] y /blog muestra el estado "El héroe está forjando el contenido".
- Dado un slug inexistente, cuando abro /blog/<slug>, entonces recibo 404 con la página 404 de la marca.
- Dado el artículo de Altaïr, cuando miro la navegación de saga, entonces ANTERIOR = Desmond (Introducción) y SIGUIENTE = Ezio (AC II).
- Dado /blog, cuando busco "dark souls", entonces veo "0 análisis" y el estado "Sin resultados" con LIMPIAR BÚSQUEDA.
- Dado el formulario de newsletter, cuando envío "heroe.mazmorra.gg", entonces veo "Error: revisa el correo: falta el @." sin llamar a la API.
- Dado un correo válido y la API responde 200, entonces veo "Listo: te avisaremos con el próximo análisis." y el botón dice SUSCRITO.
- Dado la API responde 4xx/5xx o falla la red, entonces veo "Error: no pudimos suscribirte. Inténtalo de nuevo." (texto, no solo color).
- Dado un ancho de 375 px, cuando pulso MENU, entonces aria-expanded="true" y veo los 5 botones pixel.
- Dado prefers-reduced-motion: reduce, entonces no hay video, ni Lenis, ni revelados (todo visible).

## 7. Casos de error
404 (slug o ruta inexistente) · Supabase sin env / caído / error de query · newsletter: vacío, sin @, formato, 400, 500, red caída ·
video que no carga (queda el poster) · JS deshabilitado (contenido visible, menú no requerido para navegar: footer enlaza todo).

## 8. Invariantes de prueba y plan de QA
Unit: node --test (tests/*.test.mjs). QA: Chrome headless vía CDP (sin npx) en 6 anchos × 3 rutas midiendo overflow y
controles < 44 px; capturas en /workspace/psiquenpixelweb-rediseno-screens/; build + start responde 200.
