# Leandro Saita Propiedades — Full Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio demo "Full" de una inmobiliaria (8 páginas) + portada de propuesta con 3 planes, publicado en GitHub Pages.

**Architecture:** HTML estático por página (header/footer escritos en cada HTML para SEO), un CSS global, `data.js` con propiedades de ejemplo, `core.js` con lógica pura (filtros, formato, favoritos, hipoteca, WhatsApp) testeable en Node, y un JS por página que renderiza.

**Tech Stack:** HTML/CSS/JS vanilla, Leaflet 1.9 + OpenStreetMap (CDN), Google Fonts, fotos Unsplash, `node:test` para lógica.

**Spec:** `docs/superpowers/specs/2026-12-11-leandro-saita-full-design.md`

## Global Constraints
- Todo el texto en español rioplatense; datos ficticios, con aviso "Demo · datos de ejemplo" en el footer.
- Sin build ni npm: abre directo en GitHub Pages bajo `/propuesta-web-inmobiliaria/full/`. Rutas relativas.
- Menú: Propiedades · Tasaciones · Zonas · Simulador · Nosotros · Contacto + ícono Favoritos.
- Zonas: Zavalla, Pérez, Roldán, Funes, Rosario, Piñero, Ibarlucea.
- WhatsApp de ejemplo: `5493415000000`.
- Precios de planes (estimativos): $400.000 / $680.000 / $1.150.000.
- Responsive desde 360px; `prefers-reduced-motion` respetado.

## Review Focus
1. Filtros que no devuelven nada → estado vacío con botón "Limpiar filtros", nunca grilla en blanco.
2. `propiedad.html` con `id` inexistente o sin `id` → mensaje "Propiedad no encontrada" + link al listado.
3. Comparar propiedades de distinta moneda/operación → la tabla muestra cada precio en su moneda, sin convertir.
4. localStorage no disponible / favoritos con ids viejos → se ignoran ids inexistentes sin romper.
5. Simulador con montos 0, plazo 0 o tasa 0 → cuota calculada sin NaN/Infinity.

---

### Task 1: Repo, datos y lógica central

**Files:**
- Create: `full/js/data.js`, `full/js/core.js`, `tests/core.test.js`, `.gitignore`

**Interfaces:**
- Produces: `window.LS_DATA = { properties: Property[], zones: Zone[], agency }`; en Node `module.exports` igual.
  - `Property = { id:string, title, operation:'venta'|'alquiler'|'temporario', type:'casa'|'departamento'|'terreno'|'campo'|'local'|'ph', zone, address, lat, lng, currency:'USD'|'ARS', price:number, rooms, bedrooms, baths, garages, coveredM2, totalM2, features:string[], description, images:string[], featured:boolean, isNew:boolean }`
  - `Zone = { slug, name, lat, lng, intro, highlights:string[], image }`
- Produces (`core.js`, global `LS` y `module.exports`):
  - `formatPrice(price:number, currency:string): string` → `"USD 85.000"`, `"$ 450.000"`
  - `filterProperties(list, f): Property[]` con `f = {operation?, type?, zone?, minPrice?, maxPrice?, currency?, minRooms?, minM2?, q?}`
  - `sortProperties(list, key:'recent'|'price-asc'|'price-desc'|'m2-desc'): Property[]`
  - `similar(list, prop, n=3): Property[]` (misma zona u operación, excluye la propia)
  - `mortgagePayment(amount, annualRatePct, years): number` (sistema francés; tasa 0 → amount/meses; años 0 → 0)
  - `whatsappLink(phone, text): string`
  - `favorites = { get():string[], toggle(id):boolean, has(id):boolean }` (try/catch sobre localStorage)

- [ ] **Step 1:** `git init`, `.gitignore` (node_modules, .DS_Store).
- [ ] **Step 2: Tests** en `tests/core.test.js` (node:test):
  - `formatPrice(85000,'USD') === 'USD 85.000'`; `formatPrice(450000,'ARS') === '$ 450.000'`
  - `filterProperties(props,{operation:'venta', zone:'Zavalla'})` todos venta y Zavalla
  - `filterProperties(props,{type:'castillo'}).length === 0`
  - `filterProperties` con `minPrice` sólo compara propiedades de la `currency` pedida
  - `sortProperties(..,'price-asc')` precios no decrecientes
  - `similar(props, p).every(x=>x.id!==p.id)` y length ≤ 3
  - `Math.round(mortgagePayment(100000,0,10)) === 833`; `mortgagePayment(100000,5,0) === 0`; `Math.round(mortgagePayment(100000,12,1)) === 8885`
  - `whatsappLink('549341','Hola Leandro')` contiene `wa.me/549341?text=Hola%20Leandro`
  - datos: ≥18 propiedades, ids únicos, todas las zonas de Global Constraints presentes, cada propiedad con ≥3 imágenes
- [ ] **Step 3:** `node --test tests/` → FAIL.
- [ ] **Step 4:** Implementar `data.js` (18–20 propiedades variadas, 7 zonas) y `core.js`.
- [ ] **Step 5:** `node --test tests/` → PASS. Commit.

### Task 2: Estilos y layout compartido + Inicio

**Files:** Create `full/css/styles.css`, `full/js/ui.js`, `full/index.html`, `full/js/pages/home.js`, `full/img/favicon.svg`

**Interfaces:**
- Produces (`ui.js`): `LS.ui.card(prop): string` (HTML de tarjeta con foto, badge operación, precio, datos, botón favorito `data-fav=id`), `LS.ui.bindFavButtons(root)`, `LS.ui.updateFavCount()`, `LS.ui.reveal()` (IntersectionObserver para `.reveal`), menú móvil, header sticky que se compacta al scrollear.
- Inicio: hero con buscador (operación/tipo/zona → `propiedades.html?op=&type=&zone=`), destacadas (`featured`), tipos de propiedad con contadores, zonas, servicios, CTA tasación, contadores animados, testimonios, nosotros breve, CTA WhatsApp flotante.
- [ ] **Step 1:** Implementar. Paleta: verde `#1F3B2D`, arena `#F3EDE2`, terracota `#C8693F`, tinta `#1A1A1A`. Fuentes: "Fraunces" títulos, "Inter" texto.
- [ ] **Step 2:** Abrir en navegador: sin errores de consola; buscador lleva a URL con params correctos. Commit.

### Task 3: Listado con filtros y mapa
**Files:** Create `full/propiedades.html`, `full/js/pages/listing.js`
- Lee params de URL → filtros; sidebar (desktop) / drawer (móvil); orden; toggle Grilla/Mapa (Leaflet con marcadores-precio y popup con tarjeta); contador de resultados; estado vacío con "Limpiar filtros" (Review Focus 1); filtros reflejados en la URL (`history.replaceState`).
- [ ] **Step 1:** Implementar. **Step 2:** Verificar: `?op=alquiler` muestra sólo alquileres; filtro imposible muestra estado vacío; mapa muestra marcadores. Commit.

### Task 4: Ficha de propiedad
**Files:** Create `full/propiedad.html`, `full/js/pages/detail.js`
- Galería con lightbox (teclado ←/→/Esc), precio, datos clave con íconos, descripción, características, mapa, formulario de consulta → WhatsApp con texto "Hola, me interesa {title} (ref {id})", compartir (Web Share API, fallback copiar link), favorito, similares, JSON-LD `RealEstateListing` inyectado, `document.title` y meta description actualizados.
- [ ] **Step 1:** Implementar. **Step 2:** Verificar id válido, id inválido y sin id (Review Focus 2). Commit.

### Task 5: Favoritos y comparador
**Files:** Create `full/favoritos.html`, `full/js/pages/favorites.js`
- Grilla de favoritos (ignora ids inexistentes, Review Focus 4), checkbox "Comparar" hasta 3, tabla comparativa (precio en su moneda, Review Focus 3), enviar selección por WhatsApp, estado vacío.
- [ ] **Step 1:** Implementar. **Step 2:** Verificar con 0, 2 y 4 favoritos (el 4.º no se puede tildar para comparar). Commit.

### Task 6: Tasaciones, simulador, zonas, nosotros
**Files:** Create `full/tasaciones.html`, `full/simulador.html`, `full/zonas.html`, `full/nosotros.html`, `full/js/pages/appraisal.js`, `full/js/pages/simulator.js`, `full/js/pages/zones.js`
- Tasaciones: 4 pasos (tipo → ubicación → características → contacto) con barra de progreso, validación por paso, resumen y envío a WhatsApp.
- Simulador: monto, entrada %, plazo (5–30 años), tasa anual; sliders + inputs; cuota, total, ingreso sugerido (cuota ≤ 25% ingreso); usa `mortgagePayment`; nunca NaN (Review Focus 5). Aviso "valores orientativos".
- Zonas: tarjeta por zona con intro, puntos destacados, cantidad de propiedades y link a `propiedades.html?zone=`; anclas `#zavalla` etc.; mapa general.
- Nosotros: historia, equipo (3 ficticios), valores, timeline animado, contacto (form → WhatsApp, mapa de la oficina en Zavalla, horarios).
- [ ] **Step 1:** Implementar. **Step 2:** Verificar simulador con 0s y valores normales; tasación no avanza sin campos obligatorios. Commit.

### Task 7: SEO
**Files:** Create `full/sitemap.xml`, `full/robots.txt`; Modify todas las páginas `full/*.html`
- `<title>` y meta description únicos con localidad, canonical, Open Graph + Twitter card, JSON-LD `RealEstateAgent` (areaServed = zonas) en index y nosotros, `lang="es-AR"`, un `<h1>` por página, `alt` en imágenes, `loading="lazy"`.
- [ ] **Step 1:** Implementar. **Step 2:** Verificar con script que cada HTML tenga title, description, canonical, og:title y un solo h1. Commit.

### Task 8: Portada de propuesta + publicación
**Files:** Create `index.html`, `propuesta.css`, `README.md`
- Mismo formato que propuesta-web-silloneria: título, intro, 3 tarjetas (Simple / Media "Recomendada" / Full) con lista de funciones, precio en ARS y USD aprox., "Ver propuesta" → `full/index.html` (Simple y Media "Próximamente" hasta que existan).
- [ ] **Step 1:** Implementar. **Step 2:** `gh repo create propuesta-web-inmobiliaria --public --source . --push`, habilitar Pages (rama main, raíz) vía `gh api`. **Step 3:** Verificar que la URL pública responde 200 y la demo carga. Commit.
