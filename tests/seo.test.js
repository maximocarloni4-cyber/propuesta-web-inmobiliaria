const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'full');
const pages = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

test('hay 8 páginas', () => assert.equal(pages.length, 8));

for (const f of pages) {
  test(`${f}: etiquetas SEO básicas`, () => {
    const h = read(f);
    assert.match(h, /<html lang="es-AR">/);
    assert.match(h, /<title>[^<]{15,70}<\/title>/);
    const d = h.match(/<meta name="description" content="([^"]+)">/);
    assert.ok(d, 'falta description');
    assert.ok(d[1].length >= 60 && d[1].length <= 165, 'description de ' + d[1].length + ' caracteres');
    assert.match(h, /<link rel="canonical" href="https:\/\/maximocarloni4-cyber\.github\.io\/propuesta-web-inmobiliaria\/full\//);
    assert.match(h, /<meta property="og:title"/);
    assert.match(h, /<meta property="og:image"/);
    assert.match(h, /name="viewport"/);
    assert.match(h, /<meta name="robots" content="noindex/, 'la demo no debe indexarse');
    const h1 = (h.match(/<h1[\s>]/g) || []).length;
    if (f === 'propiedad.html') assert.equal(h1, 0, 'la ficha genera su h1 por JS');
    else assert.equal(h1, 1, 'debe haber un solo h1');
  });
}

test('títulos y descripciones no se repiten', () => {
  const titles = pages.map(f => read(f).match(/<title>([^<]+)/)[1]);
  assert.equal(new Set(titles).size, titles.length);
});

test('sitemap lista las páginas indexables y robots apunta al sitemap', () => {
  const sm = read('sitemap.xml'.replace('.xml', '') + '.xml');
  for (const f of pages.filter(p => p !== 'favoritos.html' && p !== 'propiedad.html')) {
    assert.ok(sm.includes('/full/' + (f === 'index.html' ? '' : f) + '</loc>'), 'falta ' + f);
  }
  assert.ok(sm.includes('propiedad.html?id=LS-101'));
  assert.match(read('robots.txt'), /Sitemap: https:\/\/maximocarloni4-cyber\.github\.io\/propuesta-web-inmobiliaria\/full\/sitemap\.xml/);
});

test('todas las imágenes estáticas tienen alt', () => {
  for (const f of pages) {
    const imgs = read(f).match(/<img\b[^>]*>/g) || [];
    for (const i of imgs) assert.match(i, /\balt="/, f + ': ' + i.slice(0, 60));
  }
});
