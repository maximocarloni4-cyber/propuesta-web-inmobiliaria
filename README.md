# Propuesta web — Leandro Saita Propiedades

Demo de tres niveles de sitio web para una inmobiliaria de Zavalla (Santa Fe). Todos los datos son de ejemplo.

- `index.html`: portada con los tres planes.
- `full/`: versión Full (8 páginas).
- `simple/` y `media/`: próximamente.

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
