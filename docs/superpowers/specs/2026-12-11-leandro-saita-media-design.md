# Leandro Saita Propiedades — versión Media

Plan recomendado de la propuesta ($ 680.000). Misma marca y mismos datos que la Full, con menos funciones.

## Qué incluye (según la tarjeta de la portada)

- Inicio: hero compacto en dos columnas (texto y buscador a la izquierda, foto enmarcada a la derecha). No lleva el cartel colgante ni la foto a pantalla completa, que son de la Full.
- Listado con filtros por operación, tipo, zona y precio (USD o pesos), orden y filtros removibles. No lleva mapa ni filtros avanzados (ambientes, m², palabra clave).
- Ficha con galería, visor de fotos, mapa, consulta por WhatsApp y propiedades similares. No lleva favoritos.
- Todo lo demás vive en el inicio, en una sola página: tasación (un formulario que llega por WhatsApp, dentro de la banda oscura), zonas, nosotros con el equipo y contacto con mapa de la oficina. El menú lleva a cada sección con anclas.
- Páginas: inicio, catálogo (`propiedades.html`) y ficha (`propiedad.html`). Pedido del cliente el 2026-12-11: rebajarla más que la primera versión de 6 páginas.
- Animaciones al recorrer la página (reveal y contadores).
- SEO básico: título, descripción, canonical y Open Graph. La Full suma datos estructurados y sitemap.

## Qué queda afuera (exclusivo de Full)

Favoritos y comparador, simulador hipotecario, tasación por pasos, mapa en el listado, guía de loteos, cartel animado, JSON-LD y sitemap.

## Estructura

`/media/` es una copia autocontenida (css, js, img), para que cada plan se pueda publicar por separado. Los datos usan el mismo formato que la Full, así se cargan igual desde WordPress.
