(function () {
  var D = LS_DATA, ui = LS.ui, props = D.properties;
  var form = document.getElementById('filter-form');
  var results = document.getElementById('results'), mapEl = document.getElementById('map');
  var sortSel = document.getElementById('sort'), countEl = document.getElementById('count');
  var chipsEl = document.getElementById('chips'), filtersEl = document.getElementById('filters');
  var view = 'grid', map, layer;

  var zoneSel = document.getElementById('f-zone');
  D.zones.forEach(function (z) { zoneSel.insertAdjacentHTML('beforeend', '<option>' + z.name + '</option>'); });

  // URL -> formulario
  var KEYS = ['op', 'type', 'zone', 'cur', 'min', 'max', 'rooms', 'm2', 'q'];
  function setField(name, value) {
    var els = form.elements[name];
    if (!els) return;
    if (els instanceof RadioNodeList && els[0] && els[0].type === 'radio') {
      Array.prototype.forEach.call(els, function (r) { r.checked = r.value === value; });
    } else { els.value = value; }
  }
  var p = ui.params();
  KEYS.forEach(function (k) { if (p[k] !== undefined) setField(k, p[k]); });
  if (p.sort && sortSel.querySelector('option[value="' + p.sort + '"]')) sortSel.value = p.sort;
  if (p.view === 'map') view = 'map';

  function state() {
    var fd = new FormData(form), s = {};
    KEYS.forEach(function (k) { var v = (fd.get(k) || '').trim(); if (v) s[k] = v; });
    if (!s.min && !s.max) delete s.cur;
    return s;
  }

  function filters(s) {
    return {
      operation: s.op, type: s.type, zone: s.zone, q: s.q,
      currency: (s.min || s.max) ? (s.cur || 'USD') : undefined,
      minPrice: s.min, maxPrice: s.max, minRooms: s.rooms, minM2: s.m2
    };
  }

  function title(s) {
    var t = s.type ? ui.TYPE_PL[s.type] || ui.TYPE[s.type] : 'Propiedades';
    if (s.op === 'venta') t += ' en venta';
    else if (s.op === 'alquiler') t += ' en alquiler';
    else if (s.op === 'temporario') t += ' en alquiler temporario';
    if (s.zone) t += ' en ' + s.zone;
    return t;
  }

  var LABEL = {
    op: function (v) { return ui.OP_NAME[v]; }, type: function (v) { return ui.TYPE[v]; }, zone: function (v) { return v; },
    min: function (v, s) { return 'Desde ' + LS.formatPrice(+v, s.cur || 'USD'); }, max: function (v, s) { return 'Hasta ' + LS.formatPrice(+v, s.cur || 'USD'); },
    rooms: function (v) { return v + '+ ambientes'; }, m2: function (v) { return 'Desde ' + v + ' m²'; }, q: function (v) { return '“' + v + '”'; }
  };

  function render() {
    var s = state();
    var list = LS.sortProperties(LS.filterProperties(props, filters(s)), sortSel.value);
    document.getElementById('list-title').textContent = title(s);
    document.title = title(s) + ' | Leandro Saita Propiedades';
    countEl.textContent = list.length === 1 ? '1 propiedad encontrada' : list.length + ' propiedades encontradas';

    chipsEl.innerHTML = Object.keys(LABEL).filter(function (k) { return s[k]; }).map(function (k) {
      return '<button type="button" class="chip" data-clear="' + k + '">' + ui.esc(LABEL[k](s[k], s)) + ui.icon('x') + '<span class="sr-only">Quitar filtro</span></button>';
    }).join('');

    if (!list.length) {
      results.innerHTML = '<div class="empty" style="grid-column:1/-1">' + ui.icon('search') + '<h2>No hay propiedades con esos filtros</h2><p>Probá con menos filtros o escribinos: muchas propiedades las ofrecemos antes de publicarlas.</p><button class="btn btn--primary" type="button" data-reset>Limpiar filtros</button></div>';
    } else {
      results.innerHTML = list.map(ui.card).join('');
    }
    results.hidden = view === 'map' && list.length > 0;
    mapEl.hidden = view !== 'map' || !list.length;
    if (view === 'map' && list.length) drawMap(list);

    var q = new URLSearchParams(s);
    if (sortSel.value !== 'recent') q.set('sort', sortSel.value);
    if (view === 'map') q.set('view', 'map');
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }

  function shortPrice(p) {
    if (p.currency === 'USD') return 'USD ' + (p.price >= 1000 ? Math.round(p.price / 1000) + 'k' : p.price);
    return '$ ' + (p.price >= 1000 ? Math.round(p.price / 1000) + 'k' : p.price);
  }
  function drawMap(list) {
    ui.loadLeaflet().then(function (L) { paintMap(L, list); }, function () { ui.mapError(mapEl); map = null; });
  }
  function paintMap(L, list) {
    if (!map) {
      map = L.map(mapEl, { scrollWheelZoom: false }).setView([-32.98, -60.8], 10);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(map);
      layer = L.layerGroup().addTo(map);
    }
    layer.clearLayers();
    var bounds = [];
    list.forEach(function (p) {
      var icon = L.divIcon({ className: 'pin-price', html: '<span class="op--' + p.operation + '">' + shortPrice(p) + '</span>', iconSize: null });
      L.marker([p.lat, p.lng], { icon: icon, title: p.title }).addTo(layer)
        .bindPopup('<a class="map-pop" href="propiedad.html?id=' + p.id + '"><img src="' + p.images[0].replace('w=1200', 'w=400') + '" alt=""><b>' + ui.priceHTML(p) + '</b><span>' + ui.esc(p.title) + '</span></a>', { maxWidth: 240 });
      bounds.push([p.lat, p.lng]);
    });
    setTimeout(function () {
      map.invalidateSize();
      if (bounds.length) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }, 50);
  }

  function setView(v) {
    view = v;
    document.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.view === v); });
    results.hidden = v === 'map';
    mapEl.hidden = v !== 'map';
    render();
  }

  form.addEventListener('input', debounce(render, 150));
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function () { setTimeout(render, 0); });
  sortSel.addEventListener('change', render);
  document.querySelectorAll('[data-view]').forEach(function (b) { b.addEventListener('click', function () { setView(b.dataset.view); }); });
  chipsEl.addEventListener('click', function (e) {
    var c = e.target.closest('[data-clear]'); if (!c) return;
    var k = c.dataset.clear;
    setField(k, k === 'cur' ? 'USD' : '');
    render();
    (chipsEl.querySelector('.chip') || countEl).focus();
  });
  results.addEventListener('click', function (e) { if (e.target.closest('[data-reset]')) { form.reset(); countEl.focus(); } });
  countEl.tabIndex = -1;

  // Drawer de filtros en móvil
  var openBtn = document.querySelector('.filters-open');
  function drawer(open) {
    filtersEl.classList.toggle('is-open', open);
    if (open) { filtersEl.setAttribute('role', 'dialog'); filtersEl.setAttribute('aria-modal', 'true'); }
    else { filtersEl.removeAttribute('role'); filtersEl.removeAttribute('aria-modal'); }
    document.body.classList.toggle('no-scroll', open);
    openBtn.setAttribute('aria-expanded', open);
    if (open) filtersEl.querySelector('input, select, button').focus(); else openBtn.focus();
  }
  openBtn.addEventListener('click', function () { drawer(true); });
  filtersEl.querySelector('.filters__close').addEventListener('click', function () { drawer(false); });
  filtersEl.querySelector('.filters__apply').addEventListener('click', function () { drawer(false); });
  document.addEventListener('keydown', function (e) {
    if (!filtersEl.classList.contains('is-open')) return;
    if (e.key === 'Escape') { drawer(false); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(filtersEl.querySelectorAll('button, input, select'), function (el) { return el.offsetParent !== null && !el.disabled; });
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  ui.bindFavButtons(document);
  setView(view);
})();
