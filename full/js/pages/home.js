(function () {
  var D = LS_DATA, ui = LS.ui, props = D.properties;

  // Buscador
  var form = document.getElementById('search');
  var opInput = form.querySelector('[name=op]');
  form.querySelectorAll('.search__tab').forEach(function (b) {
    b.addEventListener('click', function () {
      form.querySelectorAll('.search__tab').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      opInput.value = b.dataset.op;
    });
  });
  var zoneSel = document.getElementById('s-zone');
  D.zones.forEach(function (z) { zoneSel.insertAdjacentHTML('beforeend', '<option>' + z.name + '</option>'); });
  form.addEventListener('submit', function () {
    // No mandar parámetros vacíos para que la URL quede limpia.
    form.querySelectorAll('select, input').forEach(function (el) { if (!el.value) el.disabled = true; });
    setTimeout(function () { form.querySelectorAll('[disabled]').forEach(function (el) { el.disabled = false; }); }, 0);
  });

  // Destacadas
  document.getElementById('featured').innerHTML = props.filter(function (p) { return p.featured; }).slice(0, 6).map(ui.card).join('');

  // Tipos con cantidad
  var types = [['casa', 'home'], ['departamento', 'building'], ['terreno', 'sprout'], ['campo', 'wheat'], ['local', 'store']];
  document.getElementById('types').innerHTML = types.map(function (t) {
    var n = props.filter(function (p) { return p.type === t[0] || (t[0] === 'departamento' && p.type === 'ph'); }).length;
    return '<a class="type" href="propiedades.html?type=' + t[0] + '">' + ui.icon(t[1]) + '<b>' + ui.TYPE_PL[t[0]] + '</b><span>' + n + (n === 1 ? ' propiedad' : ' propiedades') + '</span></a>';
  }).join('');

  // Zonas
  var order = ['Zavalla', 'Pérez', 'Roldán', 'Funes', 'Rosario'];
  document.getElementById('zones').innerHTML = order.map(function (name) {
    var z = D.zones.find(function (x) { return x.name === name; });
    var n = props.filter(function (p) { return p.zone === name; }).length;
    return '<a class="zone" href="propiedades.html?zone=' + encodeURIComponent(name) + '"><img src="' + z.image + '" alt="" loading="lazy"><div><b>' + name + '</b><span>' + n + ' propiedades</span></div></a>';
  }).join('');

  ui.bindFavButtons(document);
})();
