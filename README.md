# Propuesta web — Leandro Saita Propiedades

Demo de tres niveles de sitio web para una inmobiliaria de Zavalla (Santa Fe). Todos los datos son de ejemplo.

- `index.html`: portada con los tres planes.
- `full/`: versión Full (8 páginas).
- `media/`: versión Media (inicio de una página + catálogo y ficha).
- `simple/`: versión Simple (una sola página, sin JavaScript).

## Versión Simple

Una página estática: inicio, 12 propiedades con botón de WhatsApp que lleva la referencia, servicios y contacto con mapa embebido de OpenStreetMap. Sin JavaScript. Detalle en `docs/superpowers/specs/2026-12-11-leandro-saita-simple-design.md`.

## Versión Media

Copia autocontenida de la Full sin favoritos, comparador, simulador, mapa en el listado, tasación por pasos, loteos, cartel animado, JSON-LD ni sitemap. El inicio reúne tasación, zonas, nosotros y contacto; aparte quedan el catálogo (filtros por operación, tipo, zona y precio) y la ficha de cada propiedad. Detalle en `docs/superpowers/specs/2026-12-11-leandro-saita-media-design.md`.

## Versión Full

HTML, CSS y JavaScript sin frameworks ni build. Mapas con Leaflet y OpenStreetMap; fotos de Unsplash.

- `full/js/data.js`: propiedades, zonas y datos de la inmobiliaria. En WordPress cada propiedad pasa a ser una entrada del tipo "propiedad".
- `full/js/core.js`: filtros, orden, favoritos, cálculo de cuota y enlaces de WhatsApp.
- `full/js/ui.js`: header, footer, tarjetas e íconos.
- `full/js/pages/*.js`: lógica de cada página.

## Pruebas

```
node --test tests/*.test.js
```

## Ver en local

```
python -m http.server 8080
```

y abrir http://localhost:8080
