# Leandro Saita Propiedades — Web Full (diseño)

## Intención
Demo para **vender** a la inmobiliaria Leandro Saita Propiedades (Zavalla, Santa Fe) una web en tres niveles: Simple, Media y Full. Se construye primero la Full; las otras dos salen recortando funciones y efectos. Todo vive en un repo de GitHub Pages con una portada de propuesta igual en formato a `propuesta-web-silloneria`.

## Metas
- Que el cliente vea una inmobiliaria "de verdad", al nivel de Zonaprop / Argenprop / Remax, pero con identidad propia.
- Menú simple: Propiedades · Tasaciones · Zonas · Simulador · Nosotros · Contacto (+ Favoritos).
- Buen SEO local (Zavalla, Pérez, Roldán, Funes, Rosario, Piñero, Ibarlucea).
- Pensada para migrar a WordPress (cada propiedad = un registro con campos fijos).

## No-metas
- Sin backend real: formularios terminan en WhatsApp / mailto.
- Sin panel de carga en esta etapa.

## Anti-metas
- Que se vea como plantilla genérica o que copie la marca de un portal.
- Datos de ejemplo que parezcan reales de otra inmobiliaria (todo es ficticio y se marca como demo).

## Enfoques considerados
1. **HTML/CSS/JS estático + archivo de datos (elegido).** Se publica en GitHub Pages, cero dependencias de build, fácil de pasar a un tema WP.
2. Tema de WordPress directo: no se puede mostrar en GitHub Pages.
3. Framework (Astro/Next): agrega build y aleja la migración a WP.

## Diseño (Full)
- **Datos:** `full/js/data.js` con ~18 propiedades de ejemplo (venta, alquiler, alquiler temporario, terrenos/loteos, campos, locales), precio en ARS o USD, ambientes, dormitorios, baños, m² cubiertos/totales, coordenadas, fotos de Unsplash, características.
- **Páginas:** `index.html` (inicio), `propiedades.html` (filtros + grilla/mapa), `propiedad.html?id=` (ficha), `favoritos.html` (favoritos + comparador hasta 3), `tasaciones.html` (formulario por pasos), `simulador.html` (crédito hipotecario), `zonas.html` (guías por localidad y loteos), `nosotros.html` (equipo + contacto).
- **Funciones:** buscador en el hero, filtros por operación/tipo/zona/precio/ambientes/m², orden, vista mapa (Leaflet + OSM), favoritos en localStorage, comparador, WhatsApp con mensaje armado, compartir, propiedades similares, contadores, animaciones al hacer scroll, transiciones suaves.
- **SEO:** meta y Open Graph por página, JSON-LD `RealEstateAgent` + `RealEstateListing`, `sitemap.xml`, `robots.txt`, HTML semántico.
- **Estética:** verde oscuro de campo, arena y acento cálido terracota; tipografía con personalidad (serif para títulos + sans legible). Logo tipográfico "LS".
- **Portada de propuesta:** `/index.html` con los 3 planes, precios estimativos ($400.000 / $680.000 / $1.150.000) que se recalculan más adelante.

## Decisiones del builder
Paleta exacta, tipografías, textos de ejemplo, nombres de loteos ficticios, datos de contacto ficticios (WhatsApp de ejemplo).
