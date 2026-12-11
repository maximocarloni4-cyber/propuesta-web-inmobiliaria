(function () {
  var D = LS_DATA, ui = LS.ui, props = D.properties;
  var form = document.getElementById('filter-form');
  var results = document.getElementById('results');
  var sortSel = document.getElementById('sort'), countEl = document.getElementById('count');
  var chipsEl = document.getElementById('chips'), filtersEl = document.getElementById('filters');

  var zoneSel = document.getElementById('f-zone');
  D.zones.forEach(function (z) { zoneSel.insertAdjacentHTML('beforeend', '<option>' + z.name + '</option>'); });

  // URL -> formulario
  var KEYS = ['op', 'type', 'zone', 'cur', 'min', 'max'];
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

  function state() {
    var fd = new FormData(form), s = {};
    KEYS.forEach(function (k) { var v = (fd.get(k) || '').trim(); if (v) s[k] = v; });
    if (!s.min && !s.max) delete s.cur;
    return s;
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
    min: function (v, s) { return 'Desde ' + LS.formatPrice(+v, s.cur || 'USD'); }, max: function (v, s) { return 'Hasta ' + LS.formatPrice(+v, s.cur || 'USD'); }
  };

  function render() {
    var s = state();
    var list = LS.sortProperties(LS.filterProperties(props, {
      operation: s.op, type: s.type, zone: s.zone,
      currency: (s.min || s.max) ? (s.cur || 'USD') : undefined, minPrice: s.min, maxPrice: s.max
    }), sortSel.value);
    document.getElementById('list-title').textContent = title(s);
    document.title = title(s) + ' | Leandro Saita Propiedades';
    countEl.textContent = list.length === 1 ? '1 propiedad encontrada' : list.length + ' propiedades encontradas';

    chipsEl.innerHTML = Object.keys(LABEL).filter(function (k) { return s[k]; }).map(function (k) {
      return '<button type="button" class="chip" data-clear="' + k + '">' + ui.esc(LABEL[k](s[k], s)) + ui.icon('x') + '<span class="sr-only">Quitar filtro</span></button>';
    }).join('');

    results.innerHTML = list.length ? list.map(ui.card).join('') :
      '<div class="empty" style="grid-column:1/-1">' + ui.icon('search') + '<h2>No hay propiedades con esos filtros</h2><p>Probá con menos filtros o escribinos: muchas propiedades las ofrecemos antes de publicarlas.</p><button class="btn btn--primary" type="button" data-reset>Limpiar filtros</button></div>';

    var q = new URLSearchParams(s);
    if (sortSel.value !== 'recent') q.set('sort', sortSel.value);
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }

  form.addEventListener('input', debounce(render, 150));
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function () { setTimeout(render, 0); });
  sortSel.addEventListener('change', render);
  chipsEl.addEventListener('click', function (e) {
    var c = e.target.closest('[data-clear]'); if (!c) return;
    setField(c.dataset.clear, '');
    render();
    (chipsEl.querySelector('.chip') || countEl).focus();
  });
  results.addEventListener('click', function (e) { if (e.target.closest('[data-reset]')) { form.reset(); countEl.focus(); } });
  countEl.tabIndex = -1;

  // Filtros en móvil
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

  render();
})();
