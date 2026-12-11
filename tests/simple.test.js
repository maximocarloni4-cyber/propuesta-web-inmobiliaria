const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'simple');
const html = () => fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

test('la Simple es una sola página', () => {
  assert.deepEqual(fs.readdirSync(dir).filter(f => f.endsWith('.html')), ['index.html']);
});

test('SEO básico', () => {
  const h = html();
  assert.match(h, /<html lang="es-AR">/);
  assert.match(h, /<title>[^<]{15,70}<\/title>/);
  const d = h.match(/<meta name="description" content="([^"]+)">/);
  assert.ok(d && d[1].length >= 60 && d[1].length <= 165);
  assert.match(h, /<link rel="canonical" href="https:\/\/maximocarloni4-cyber\.github\.io\/propuesta-web-inmobiliaria\/simple\/">/);
  assert.match(h, /<meta property="og:image"/);
  assert.match(h, /<meta name="robots" content="noindex/);
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
});

test('secciones de la tarjeta: inicio, propiedades, servicios y contacto', () => {
  const h = html();
  for (const id of ['propiedades', 'servicios', 'contacto']) assert.match(h, new RegExp('id="' + id + '"'));
  assert.match(h, /<iframe[^>]+openstreetmap\.org\/export\/embed\.html[^>]+title="/, 'mapa de la oficina');
  assert.match(h, /Lunes a viernes/, 'horarios');
  assert.match(h, /class="wa-float"/, 'WhatsApp siempre visible');
});

test('12 propiedades, cada una con foto con alt, precio y WhatsApp con la referencia', () => {
  const cards = html().match(/<article class="card">[\s\S]*?<\/article>/g) || [];
  assert.equal(cards.length, 12);
  for (const c of cards) {
    assert.match(c, /<img [^>]*alt="[^"]+"/);
    assert.match(c, /class="price">(USD|\$) [\d.]+/);
    const ref = c.match(/Ref\. (LS-\d{3})/);
    assert.ok(ref, 'falta referencia');
    const wa = c.match(/href="https:\/\/wa\.me\/\d+\?text=([^"]+)"/);
    assert.ok(wa && decodeURIComponent(wa[1]).includes(ref[1]), 'el WhatsApp no lleva ' + ref[1]);
  }
});

test('sin JavaScript', () => {
  assert.doesNotMatch(html(), /<script(?![^>]*application\/ld\+json)/);
});
