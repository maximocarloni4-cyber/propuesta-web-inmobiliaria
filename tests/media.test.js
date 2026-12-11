const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'media');
const exists = fs.existsSync(dir);
const pages = exists ? fs.readdirSync(dir).filter(f => f.endsWith('.html')) : [];
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

test('la Media es un inicio de una página más el catálogo y la ficha', () => {
  assert.deepEqual(pages.sort(), ['index.html', 'propiedad.html', 'propiedades.html']);
});

for (const f of pages) {
  test(`media/${f}: SEO básico y nada exclusivo de la Full`, () => {
    const h = read(f);
    assert.match(h, /<html lang="es-AR">/);
    assert.match(h, /<title>[^<]{15,70}<\/title>/);
    const d = h.match(/<meta name="description" content="([^"]+)">/);
    assert.ok(d && d[1].length >= 60 && d[1].length <= 165, 'description');
    assert.match(h, /<link rel="canonical" href="https:\/\/maximocarloni4-cyber\.github\.io\/propuesta-web-inmobiliaria\/media\//);
    assert.match(h, /<meta property="og:title"/);
    assert.match(h, /<meta name="robots" content="noindex/);
    assert.equal((h.match(/<h1[\s>]/g) || []).length, f === 'propiedad.html' ? 0 : 1);
    assert.doesNotMatch(h, /application\/ld\+json/, 'el JSON-LD es de la Full');
    assert.doesNotMatch(h, /class="cartel"|id="wizard"|data-view="map"/, 'funciones de la Full');
    for (const m of h.matchAll(/href="([a-z]+\.html)/g)) assert.ok(pages.includes(m[1]), f + ' enlaza a ' + m[1]);
    for (const m of h.matchAll(/src="(js\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(dir, m[1])), f + ' carga ' + m[1]);
  });
}

test('el inicio de la Media tiene tasación, zonas, nosotros y contacto', () => {
  const h = read('index.html');
  for (const id of ['tasacion', 'zonas', 'nosotros', 'contacto']) assert.match(h, new RegExp('id="' + id + '"'), 'falta #' + id);
  for (const id of ['appraisal', 'contact', 'omap']) assert.match(h, new RegExp('id="' + id + '"'), 'falta #' + id);
  const ids = [...h.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'ids repetidos');
});

test('el JS de la Media no enlaza a páginas que no existen', () => {
  const js = fs.readdirSync(path.join(dir, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f)
    .concat(fs.readdirSync(path.join(dir, 'js/pages')).map(f => 'js/pages/' + f));
  for (const f of js) {
    const src = read(f);
    for (const m of src.matchAll(/['"]([a-z]+\.html)/g)) assert.ok(pages.includes(m[1]), f + ' enlaza a ' + m[1]);
    assert.doesNotMatch(src, /application\/ld\+json|data-fav=/, f);
  }
  assert.ok(!fs.existsSync(path.join(dir, 'sitemap.xml')), 'el sitemap es de la Full');
});
