(function () {
  var D = LS_DATA, ui = LS.ui, A = D.agency, esc = ui.esc;
  var grid = document.getElementById('fav-grid'), toolbar = document.getElementById('fav-toolbar');
  var cmpBtn = document.getElementById('compare-btn'), cmpSec = document.getElementById('compare'), table = document.getElementById('compare-table');
  var selected = [];
  var MAX = 3;

  function favs() {
    var ids = LS.favorites.get();
    return ids.map(function (id) { return D.properties.find(function (p) { return p.id === id; }); }).filter(Boolean);
  }

  function render() {
    var list = favs();
    selected = selected.filter(function (id) { return list.some(function (p) { return p.id === id; }); });
    toolbar.hidden = !list.length;
    if (!list.length) {
      cmpSec.hidden = true;
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' + ui.icon('heart') + '<h2>Todavía no guardaste propiedades</h2><p>Tocá el corazón en cualquier propiedad y la vas a encontrar acá para compararla.</p><a class="btn btn--primary" href="propiedades.html">Ver propiedades</a></div>';
      return;
    }
    document.getElementById('fav-count').textContent = list.length === 1 ? '1 propiedad guardada' : list.length + ' propiedades guardadas';
    grid.innerHTML = list.map(function (p) {
      var on = selected.indexOf(p.id) !== -1, full = !on && selected.length >= MAX;
      return '<div class="fav-item">' + ui.card(p) +
        '<label class="cmp-check' + (full ? ' is-disabled' : '') + '"><input type="checkbox" data-cmp="' + p.id + '"' + (on ? ' checked' : '') + (full ? ' disabled' : '') + '> Comparar' + (full ? ' <small>(máximo 3)</small>' : '') + '</label></div>';
    }).join('');
    cmpBtn.textContent = 'Comparar (' + selected.length + ')';
    cmpBtn.disabled = selected.length < 2;
    var text = 'Hola Leandro, me interesan estas propiedades:\n' + list.map(function (p) { return '• ' + p.title + ' (ref. ' + p.id + ') – ' + LS.formatPrice(p.price, p.currency); }).join('\n');
    document.getElementById('send-all').href = LS.whatsappLink(A.phone, text);
    if (!cmpSec.hidden) renderTable();
  }

  function renderTable() {
    var list = selected.map(function (id) { return D.properties.find(function (p) { return p.id === id; }); });
    if (list.length < 2) { cmpSec.hidden = true; return; }
    var rows = [
      ['Precio', function (p) { return '<b>' + ui.priceHTML(p) + '</b>'; }],
      ['Operación', function (p) { return ui.OP_NAME[p.operation]; }],
      ['Tipo', function (p) { return ui.TYPE[p.type]; }],
      ['Zona', function (p) { return p.zone; }],
      ['Sup. cubierta', function (p) { return p.coveredM2 ? ui.area(p.coveredM2) : '—'; }],
      ['Sup. total', function (p) { return ui.area(p.totalM2); }],
      ['Ambientes', function (p) { return p.rooms || '—'; }],
      ['Dormitorios', function (p) { return p.bedrooms || '—'; }],
      ['Baños', function (p) { return p.baths || '—'; }],
      ['Cocheras', function (p) { return p.garages || '—'; }],
      ['Características', function (p) { return p.features.map(esc).join('<br>'); }]
    ];
    table.innerHTML = '<thead><tr><td></td>' + list.map(function (p) {
      return '<th scope="col"><img src="' + p.images[0].replace('w=1200', 'w=400') + '" alt=""><a href="propiedad.html?id=' + p.id + '">' + esc(p.title) + '</a></th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr><th scope="row">' + r[0] + '</th>' + list.map(function (p) { return '<td>' + r[1](p) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody>';
  }

  grid.addEventListener('change', function (e) {
    var c = e.target.closest('[data-cmp]'); if (!c) return;
    var id = c.dataset.cmp;
    if (c.checked && selected.length < MAX) selected.push(id);
    else selected = selected.filter(function (x) { return x !== id; });
    render();
    var again = grid.querySelector('[data-cmp="' + id + '"]'); if (again) again.focus();
  });
  cmpBtn.addEventListener('click', function () { cmpSec.hidden = false; renderTable(); cmpSec.scrollIntoView({ behavior: ui.reduced ? 'auto' : 'smooth' }); });
  document.getElementById('compare-close').addEventListener('click', function () { cmpSec.hidden = true; cmpBtn.focus(); });

  ui.bindFavButtons(document, function () { render(); });
  render();
})();
