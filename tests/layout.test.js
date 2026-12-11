const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Si el header cambia de alto al bajar, la página se reacomoda, vuelve a cruzar el umbral y tiembla.
for (const tier of ['full', 'media', 'simple']) {
  const f = path.join(__dirname, '..', tier, 'css', 'styles.css');
  test(`${tier}: el header no cambia de alto al hacer scroll`, () => {
    const css = fs.readFileSync(f, 'utf8');
    const rules = css.match(/[^{}]*\.is-scrolled[^{]*\{[^}]*\}/g) || [];
    for (const r of rules) assert.doesNotMatch(r, /\b(height|padding|margin|font-size)\s*:/, r.trim());
  });
}
