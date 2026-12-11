const test = require('node:test');
const assert = require('node:assert/strict');
const LS = require('../full/js/core.js');
const DATA = require('../full/js/data.js');
const props = DATA.properties;

test('formatPrice usa separador de miles argentino', () => {
  assert.equal(LS.formatPrice(85000, 'USD'), 'USD 85.000');
  assert.equal(LS.formatPrice(450000, 'ARS'), '$ 450.000');
});

test('filterProperties filtra por operación y zona', () => {
  const r = LS.filterProperties(props, { operation: 'venta', zone: 'Zavalla' });
  assert.ok(r.length > 0);
  assert.ok(r.every(p => p.operation === 'venta' && p.zone === 'Zavalla'));
});

test('filterProperties devuelve vacío con un tipo inexistente', () => {
  assert.equal(LS.filterProperties(props, { type: 'castillo' }).length, 0);
});

test('filterProperties con precio sólo compara la moneda pedida', () => {
  const r = LS.filterProperties(props, { currency: 'USD', minPrice: 100000 });
  assert.ok(r.length > 0);
  assert.ok(r.every(p => p.currency === 'USD' && p.price >= 100000));
});

test('filterProperties con ambientes mínimos y m² mínimos', () => {
  const r = LS.filterProperties(props, { minRooms: 4, minM2: 150 });
  assert.ok(r.every(p => p.rooms >= 4 && p.totalM2 >= 150));
});

test('filterProperties busca texto libre en título y dirección', () => {
  const p = props[0];
  const word = p.title.split(' ')[0];
  const r = LS.filterProperties(props, { q: word.toLowerCase() });
  assert.ok(r.some(x => x.id === p.id));
});

test('sortProperties price-asc no decrece', () => {
  const usd = props.filter(p => p.currency === 'USD');
  const r = LS.sortProperties(usd, 'price-asc');
  for (let i = 1; i < r.length; i++) assert.ok(r[i].price >= r[i - 1].price);
});

test('sortProperties no muta la lista original', () => {
  const copy = props.map(p => p.id);
  LS.sortProperties(props, 'price-desc');
  assert.deepEqual(props.map(p => p.id), copy);
});

test('similar excluye la propia y devuelve hasta 3', () => {
  const p = props[0];
  const r = LS.similar(props, p);
  assert.ok(r.length <= 3 && r.length > 0);
  assert.ok(r.every(x => x.id !== p.id));
});

test('mortgagePayment sistema francés y casos borde', () => {
  assert.equal(Math.round(LS.mortgagePayment(100000, 0, 10)), 833);
  assert.equal(LS.mortgagePayment(100000, 5, 0), 0);
  assert.equal(Math.round(LS.mortgagePayment(100000, 12, 1)), 8885);
  assert.equal(LS.mortgagePayment(0, 5, 20), 0);
  assert.ok(Number.isFinite(LS.mortgagePayment(NaN, NaN, NaN)));
});

test('whatsappLink codifica el texto', () => {
  assert.ok(LS.whatsappLink('549341', 'Hola Leandro').includes('wa.me/549341?text=Hola%20Leandro'));
});

test('favorites funciona sin localStorage y con ids viejos', () => {
  const store = {};
  const fav = LS.createFavorites({
    getItem: k => store[k] ?? null,
    setItem: (k, v) => { store[k] = v; }
  });
  assert.equal(fav.toggle('a1'), true);
  assert.equal(fav.has('a1'), true);
  assert.equal(fav.toggle('a1'), false);
  const broken = LS.createFavorites({ getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } });
  assert.deepEqual(broken.get(), []);
  assert.equal(broken.toggle('x'), true);
  store['ls-favs'] = '{roto';
  assert.deepEqual(LS.createFavorites({ getItem: k => store[k], setItem() {} }).get(), []);
});

test('favoritos: si se puede leer pero no guardar (modo privado, cuota llena), siguen funcionando en memoria', () => {
  const store = { 'ls-favs': '["viejo"]' };
  const fav = LS.createFavorites({ getItem: k => store[k] ?? null, setItem() { throw new Error('QuotaExceeded'); } });
  assert.deepEqual(fav.get(), ['viejo']);
  assert.equal(fav.toggle('nuevo'), true);
  assert.equal(fav.has('nuevo'), true, 'el favorito nuevo tiene que quedar');
  assert.equal(fav.toggle('viejo'), false);
  assert.equal(fav.has('viejo'), false, 'quitar uno tiene que funcionar');
});

test('datos: cantidad, ids únicos, zonas e imágenes', () => {
  assert.ok(props.length >= 18);
  assert.equal(new Set(props.map(p => p.id)).size, props.length);
  const zones = ['Zavalla', 'Pérez', 'Roldán', 'Funes', 'Rosario', 'Piñero', 'Ibarlucea'];
  for (const z of zones) {
    assert.ok(DATA.zones.some(x => x.name === z), 'falta zona ' + z);
    assert.ok(props.some(p => p.zone === z), 'sin propiedades en ' + z);
  }
  assert.ok(props.every(p => p.images.length >= 3));
  assert.ok(props.every(p => ['venta', 'alquiler', 'temporario'].includes(p.operation)));
  assert.ok(props.every(p => ['USD', 'ARS'].includes(p.currency)));
});

test('sortProperties por precio no mezcla monedas (USD primero)', () => {
  for (const key of ['price-asc', 'price-desc']) {
    const r = LS.sortProperties(props, key);
    const firstArs = r.findIndex(p => p.currency === 'ARS');
    assert.ok(r.slice(firstArs).every(p => p.currency === 'ARS'), key + ' mezcla monedas');
  }
  const d = LS.sortProperties(props, 'price-desc').filter(p => p.currency === 'USD');
  for (let i = 1; i < d.length; i++) assert.ok(d[i].price <= d[i - 1].price);
});

test('filterProperties busca también en características', () => {
  const r = LS.filterProperties(props, { q: 'quincho' });
  assert.ok(r.length > 0 && r.every(p => p.features.join(' ').toLowerCase().includes('quincho') || p.title.toLowerCase().includes('quincho')));
});

test('el teléfono de ejemplo no es un número asignable (abonado empieza con 0)', () => {
  assert.equal(DATA.agency.phone, '5493410000000');
});
