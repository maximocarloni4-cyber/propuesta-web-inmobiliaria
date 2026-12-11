/* Piezas de interfaz compartidas: íconos, header, footer, tarjetas, favoritos, animaciones. */
(function () {
  var D = window.LS_DATA, A = D.agency;

  var ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7M2 12h20M7 19v2M17 19v2"/>',
    area: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h4M3 15h4M9 3v4M15 3v4"/>',
    door: '<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01"/><path d="M13 4.56v16.16a1 1 0 0 1-1.24.97L5 20V5.56a2 2 0 0 1 1.52-1.94l4-1A2 2 0 0 1 13 4.56Z"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    map: '<path d="M14.1 5.55a2 2 0 0 0 1.8 0l3.65-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.65 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9L8.1 3.45a2 2 0 0 1 1.8 0z"/><path d="M15 5.76v15M9 3.24v15"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    sprout: '<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    wheat: '<path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94ZM7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94ZM11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94ZM20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4M2 7h20M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-2 1 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-2 1 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-2 1 2.7 2.7 0 0 1-2-1 2.7 2.7 0 0 1-2 1 2 2 0 0 1-2-2V7"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M9 15l2 2 4-4"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    columns: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    wa: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.02-17.45A11.26 11.26 0 0 0 12.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.65l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02z"/>'
  };

  function icon(name, cls) {
    var fill = name === 'wa' ? ' style="fill:currentColor;stroke:none"' : '';
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"' + fill + '>' + ICONS[name] + '</svg>';
  }

  var OP = { venta: 'Vende', alquiler: 'Alquila', temporario: 'Temporario' };
  var OP_NAME = { venta: 'Venta', alquiler: 'Alquiler', temporario: 'Alquiler temporario' };
  var TYPE = { casa: 'Casa', departamento: 'Departamento', terreno: 'Terreno', campo: 'Campo', local: 'Local', ph: 'PH' };
  var TYPE_PL = { casa: 'Casas', departamento: 'Departamentos', terreno: 'Terrenos y lotes', campo: 'Campos', local: 'Locales', ph: 'PH' };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function area(m2) { return m2 >= 10000 ? LS.thousands(m2 / 10000) + ' ha' : LS.thousands(m2) + ' m²'; }
  function priceHTML(p) {
    var per = p.period ? ' <small>/ ' + p.period + '</small>' : '';
    return LS.formatPrice(p.price, p.currency) + per;
  }
  function specs(p) {
    var s = [];
    if (p.type === 'terreno' || p.type === 'campo') {
      s.push('<span>' + icon('area') + area(p.totalM2) + ' totales</span>');
    } else {
      s.push('<span>' + icon('area') + area(p.coveredM2) + '</span>');
      if (p.rooms) s.push('<span>' + icon('door') + p.rooms + ' amb.</span>');
      if (p.bedrooms) s.push('<span>' + icon('bed') + p.bedrooms + ' dorm.</span>');
      if (p.baths) s.push('<span>' + icon('bath') + p.baths + (p.baths > 1 ? ' baños' : ' baño') + '</span>');
    }
    return s.join('');
  }

  function card(p) {
    var fav = LS.favorites.has(p.id);
    return '<article class="card">' +
      '<div class="card__media"><img src="' + p.images[0].replace('w=1200', 'w=640') + '" alt="' + esc(p.title) + '" loading="lazy" width="640" height="480">' +
      '<div class="card__badges"><span class="op op--' + p.operation + '">' + OP[p.operation] + '</span>' + (p.isNew ? '<span class="op tag-new">Nuevo</span>' : '') + '</div>' +
      '<button class="fav-btn" type="button" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de favoritos' : 'Guardar en favoritos') + '">' + icon('heart') + '</button></div>' +
      '<div class="card__body"><div class="price">' + priceHTML(p) + '</div>' +
      '<h3 class="card__title"><a href="propiedad.html?id=' + p.id + '">' + esc(p.title) + '</a></h3>' +
      '<div class="card__addr">' + icon('pin') + esc(p.address) + '</div>' +
      '<div class="specs">' + specs(p) + '</div></div></article>';
  }

  function updateFavCount() {
    var n = LS.favorites.get().filter(function (id) { return D.properties.some(function (p) { return p.id === id; }); }).length;
    document.querySelectorAll('.fav-count').forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
  }

  function bindFavButtons(root, onChange) {
    (root || document).addEventListener('click', function (e) {
      var b = e.target.closest('[data-fav]');
      if (!b) return;
      e.preventDefault();
      var on = LS.favorites.toggle(b.dataset.fav);
      document.querySelectorAll('[data-fav="' + b.dataset.fav + '"]').forEach(function (x) {
        x.setAttribute('aria-pressed', on);
        x.setAttribute('aria-label', on ? 'Quitar de favoritos' : 'Guardar en favoritos');
      });
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      updateFavCount();
      toast(on ? 'Guardada en favoritos' : 'Quitada de favoritos');
      if (onChange) onChange(b.dataset.fav, on);
    });
  }

  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function reveal() {
    var els = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  }
  function countUp() {
    var els = document.querySelectorAll('[data-count]');
    function run(el) {
      var end = +el.dataset.count, pre = el.dataset.prefix || '', t0 = null;
      if (reduced) { el.textContent = pre + LS.thousands(end); return; }
      function step(t) { if (!t0) t0 = t; var k = Math.min((t - t0) / 1400, 1); el.textContent = pre + LS.thousands(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: .5 });
    els.forEach(function (el) { io.observe(el); });
  }

  var NAV = [
    ['propiedades', 'propiedades.html', 'Propiedades'], ['tasaciones', 'tasaciones.html', 'Tasaciones'],
    ['zonas', 'zonas.html', 'Zonas'], ['simulador', 'simulador.html', 'Simulador'],
    ['nosotros', 'nosotros.html', 'Nosotros'], ['contacto', 'nosotros.html#contacto', 'Contacto']
  ];
  // Siluetas de la vidriera del local: edificios, luna y estrellas.
  var SKYLINE = '<svg viewBox="0 0 1200 96" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><path class="sk-line" d="M0 96 V56 H50 V68 H108 V62 H150 V44 H192 V68 H258 V20 H316 V44 H366 V44 H424 V68 H482 V50 H540 V68 H590 V62 H632 V50 H698 V50 H732 V50 H766 V44 H832 V50 H882 V44 H940 V56 H974 V50 H1000 V68 H1066 V32 H1108 V56 H1174 V56 H1200 V96"/><path class="sk-win" d="M7 64h4v5h-4zM18 64h4v5h-4zM40 64h4v5h-4zM29 76h4v5h-4zM40 76h4v5h-4zM57 76h4v5h-4zM79 76h4v5h-4zM115 82h4v5h-4zM137 82h4v5h-4zM157 52h4v5h-4zM168 52h4v5h-4zM179 64h4v5h-4zM168 76h4v5h-4zM179 76h4v5h-4zM221 76h4v5h-4zM232 76h4v5h-4zM276 28h4v5h-4zM287 28h4v5h-4zM298 28h4v5h-4zM276 40h4v5h-4zM287 40h4v5h-4zM298 40h4v5h-4zM265 52h4v5h-4zM276 52h4v5h-4zM298 52h4v5h-4zM265 64h4v5h-4zM276 64h4v5h-4zM287 64h4v5h-4zM265 76h4v5h-4zM287 76h4v5h-4zM356 52h4v5h-4zM345 64h4v5h-4zM323 76h4v5h-4zM395 52h4v5h-4zM373 64h4v5h-4zM395 64h4v5h-4zM406 64h4v5h-4zM373 76h4v5h-4zM395 76h4v5h-4zM431 76h4v5h-4zM442 76h4v5h-4zM453 76h4v5h-4zM464 76h4v5h-4zM489 70h4v5h-4zM500 70h4v5h-4zM511 70h4v5h-4zM522 70h4v5h-4zM500 82h4v5h-4zM522 82h4v5h-4zM547 76h4v5h-4zM558 76h4v5h-4zM580 76h4v5h-4zM608 82h4v5h-4zM650 58h4v5h-4zM661 58h4v5h-4zM672 58h4v5h-4zM683 58h4v5h-4zM639 70h4v5h-4zM661 70h4v5h-4zM672 70h4v5h-4zM639 82h4v5h-4zM661 82h4v5h-4zM705 58h4v5h-4zM716 58h4v5h-4zM716 82h4v5h-4zM739 58h4v5h-4zM739 70h4v5h-4zM750 70h4v5h-4zM739 82h4v5h-4zM773 52h4v5h-4zM795 52h4v5h-4zM806 52h4v5h-4zM773 64h4v5h-4zM817 64h4v5h-4zM784 76h4v5h-4zM806 76h4v5h-4zM839 58h4v5h-4zM850 58h4v5h-4zM861 58h4v5h-4zM872 70h4v5h-4zM839 82h4v5h-4zM850 82h4v5h-4zM872 82h4v5h-4zM922 52h4v5h-4zM889 64h4v5h-4zM911 64h4v5h-4zM900 76h4v5h-4zM922 76h4v5h-4zM947 64h4v5h-4zM958 64h4v5h-4zM947 76h4v5h-4zM981 58h4v5h-4zM981 82h4v5h-4zM1018 76h4v5h-4zM1029 76h4v5h-4zM1051 76h4v5h-4zM1084 40h4v5h-4zM1084 52h4v5h-4zM1095 52h4v5h-4zM1095 64h4v5h-4zM1073 76h4v5h-4zM1084 76h4v5h-4zM1137 64h4v5h-4zM1159 64h4v5h-4zM1115 76h4v5h-4zM1126 76h4v5h-4zM1159 76h4v5h-4zM1181 64h4v5h-4zM1214 64h4v5h-4zM1225 64h4v5h-4zM1181 76h4v5h-4zM1192 76h4v5h-4zM1214 76h4v5h-4zM1225 76h4v5h-4z"/><path class="sk-moon" d="M66 8a12 12 0 1 0 12 18 10 10 0 1 1-12-18z"/><g class="sk-star"><circle cx="140" cy="14" r="1.4"/><circle cx="310" cy="6" r="1.4"/><circle cx="520" cy="18" r="1.4"/><circle cx="690" cy="8" r="1.4"/><circle cx="880" cy="16" r="1.4"/><circle cx="1010" cy="5" r="1.4"/><circle cx="1130" cy="20" r="1.4"/><circle cx="420" cy="30" r="1.4"/><circle cx="780" cy="30" r="1.4"/></g></svg>';
  var ROOF = '<svg class="logo__roof" viewBox="0 0 100 34" aria-hidden="true"><path d="M4 31 L33 5 L54 24 L70 10 L96 31 M63 16 V7 M31 17 h5 v9 h-5 z"/></svg>';
  var brand = '<span class="logo">' + ROOF + '<span class="logo__name"><span>LEANDRO</span><span class="logo__saita">SAITA</span></span><span class="logo__band">INMOBILIARIA</span></span>';

  function renderHeader() {
    var el = document.getElementById('site-header');
    if (!el) return;
    var page = document.body.dataset.page;
    el.outerHTML = '<a class="skip" href="#main">Saltar al contenido</a><header class="header"><div class="wrap header__in">' +
      '<a class="brand" href="index.html" aria-label="Leandro Saita Propiedades, inicio">' + brand + '</a>' +
      '<nav class="nav" id="nav" aria-label="Principal">' + NAV.map(function (n) {
        return '<a href="' + n[1] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[2] + '</a>';
      }).join('') + '</nav>' +
      '<div class="header__actions"><a class="fav-link" href="favoritos.html" aria-label="Favoritos">' + icon('heart') + '<span class="fav-count" hidden>0</span></a>' +
      '<a class="btn btn--wa btn--sm" href="' + LS.whatsappLink(A.phone, 'Hola Leandro, te escribo desde la web.') + '" target="_blank" rel="noopener">' + icon('wa') + '<span>WhatsApp</span></a>' +
      '<button class="menu-btn" type="button" aria-controls="nav" aria-expanded="false" aria-label="Abrir menú">' + icon('menu') + '</button></div>' +
      '</div></header>';
    var header = document.querySelector('.header'), btn = header.querySelector('.menu-btn'), nav = header.querySelector('.nav');
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      btn.innerHTML = icon(open ? 'x' : 'menu');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) btn.click(); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('is-open')) btn.click(); });
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  function renderFooter() {
    var el = document.getElementById('site-footer');
    if (!el) return;
    el.outerHTML = '<footer class="footer"><div class="skyline">' + SKYLINE + '</div><div class="wrap"><div class="footer__grid">' +
      '<div><a class="brand" href="index.html">' + brand + '</a><p style="margin-top:16px">Compra, venta, alquiler y tasaciones en Zavalla, Pérez, Roldán, Funes, Rosario y la región.</p>' +
      '<div class="social"><a href="' + A.instagram + '" aria-label="Instagram" target="_blank" rel="noopener">' + icon('instagram') + '</a><a href="' + A.facebook + '" aria-label="Facebook" target="_blank" rel="noopener">' + icon('facebook') + '</a></div></div>' +
      '<div><h3>Propiedades</h3><ul><li><a href="propiedades.html?op=venta">En venta</a></li><li><a href="propiedades.html?op=alquiler">En alquiler</a></li><li><a href="propiedades.html?op=temporario">Temporarios</a></li><li><a href="propiedades.html?type=terreno">Terrenos y lotes</a></li><li><a href="propiedades.html?type=campo">Campos</a></li></ul></div>' +
      '<div><h3>Zonas</h3><ul>' + D.zones.map(function (z) { return '<li><a href="zonas.html#' + z.slug + '">' + z.name + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h3>Contacto</h3><ul class="footer__contact"><li>' + icon('pin') + '<span>' + A.address + '</span></li><li>' + icon('phone') + '<a href="tel:+' + A.phone + '">' + A.phoneDisplay + '</a></li><li>' + icon('mail') + '<a href="mailto:' + A.email + '">' + A.email + '</a></li><li>' + icon('clock') + '<span>' + A.hours + '</span></li></ul></div>' +
      '</div><div class="footer__bottom"><span>© ' + new Date().getFullYear() + ' ' + A.name + ' · ' + A.matricula + '</span><span>Demo con datos de ejemplo</span></div></div></footer>' +
      '<a class="wa-float" href="' + LS.whatsappLink(A.phone, 'Hola Leandro, te escribo desde la web.') + '" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">' + icon('wa') + '</a>';
  }

  // Leaflet se descarga recién cuando un mapa está por aparecer en pantalla.
  var leafletP;
  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (!leafletP) leafletP = new Promise(function (res, rej) {
      var css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);
      var js = document.createElement('script');
      js.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      js.onload = function () { res(window.L); };
      js.onerror = function () { leafletP = null; rej(new Error('leaflet')); };
      document.head.appendChild(js);
    });
    return leafletP;
  }
  function mapError(el) { el.innerHTML = '<div class="empty">No se pudo cargar el mapa. Revisá tu conexión.</div>'; }
  function lazyMap(el, init) {
    if (!el) return;
    var go = function () { loadLeaflet().then(function (L) { init(L); }, function () { mapError(el); }); };
    if (!('IntersectionObserver' in window)) { go(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: '400px' });
    io.observe(el);
  }

  function params() { return Object.fromEntries(new URLSearchParams(location.search)); }

  window.LS.ui = {
    icon: icon, ROOF: ROOF, card: card, esc: esc, area: area, priceHTML: priceHTML, specs: specs,
    OP: OP, OP_NAME: OP_NAME, TYPE: TYPE, TYPE_PL: TYPE_PL,
    bindFavButtons: bindFavButtons, updateFavCount: updateFavCount, toast: toast,
    reveal: reveal, countUp: countUp, params: params, loadLeaflet: loadLeaflet, lazyMap: lazyMap, mapError: mapError, reduced: reduced
  };

  renderHeader();
  renderFooter();
  updateFavCount();
  document.addEventListener('DOMContentLoaded', function () { reveal(); countUp(); });
})();
