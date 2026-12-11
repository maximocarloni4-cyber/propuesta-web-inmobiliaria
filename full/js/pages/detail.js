(function () {
  var D = LS_DATA, ui = LS.ui, A = D.agency, icon = ui.icon, esc = ui.esc;
  var root = document.getElementById('detail');
  var id = ui.params().id;
  var p = D.properties.find(function (x) { return x.id === id; });

  if (!p) {
    document.title = 'Propiedad no encontrada | Leandro Saita Propiedades';
    root.innerHTML = '<div class="wrap section"><div class="empty">' + icon('search') +
      '<h1 style="font-size:1.8rem">Propiedad no encontrada</h1><p>Puede que ya se haya vendido o alquilado, o que el enlace esté incompleto.</p>' +
      '<a class="btn btn--primary" href="propiedades.html">Ver todas las propiedades</a></div></div>';
    return;
  }

  var url = location.href;
  var waText = 'Hola Leandro, me interesa "' + p.title + '" (ref. ' + p.id + '). ¿Me pasás más información?';
  var isLand = p.type === 'terreno' || p.type === 'campo';
  var facts = isLand
    ? [['area', ui.area(p.totalM2), 'Superficie total']]
    : [['area', ui.area(p.coveredM2), 'Cubiertos'], ['area', ui.area(p.totalM2), 'Totales'], ['door', p.rooms, 'Ambientes'], ['bed', p.bedrooms, 'Dormitorios'], ['bath', p.baths, 'Baños'], ['car', p.garages, 'Cocheras']];

  // SEO dinámico
  document.title = p.title + ' | ' + ui.OP_NAME[p.operation] + ' en ' + p.zone + ' | Leandro Saita';
  var desc = ui.OP_NAME[p.operation] + ' · ' + LS.formatPrice(p.price, p.currency) + ' · ' + p.address + '. ' + p.description;
  document.querySelector('meta[name=description]').setAttribute('content', desc.slice(0, 158));
  document.querySelector('link[rel=canonical]').setAttribute('href', 'https://maximocarloni4-cyber.github.io/propuesta-web-inmobiliaria/full/propiedad.html?id=' + p.id);
  document.querySelector('meta[property="og:title"]').setAttribute('content', p.title);
  document.querySelector('meta[property="og:image"]').setAttribute('content', p.images[0]);
  var ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'RealEstateListing', name: p.title, description: p.description,
    url: 'https://maximocarloni4-cyber.github.io/propuesta-web-inmobiliaria/full/propiedad.html?id=' + p.id,
    image: p.images, datePosted: '2026-12-01',
    offers: { '@type': 'Offer', price: p.price, priceCurrency: p.currency, businessFunction: p.operation === 'venta' ? 'http://purl.org/goodrelations/v1#Sell' : 'http://purl.org/goodrelations/v1#LeaseOut' },
    about: { '@type': isLand ? 'Place' : (p.type === 'departamento' || p.type === 'ph') ? 'Apartment' : p.type === 'local' ? 'Place' : 'SingleFamilyResidence', address: { '@type': 'PostalAddress', streetAddress: p.address, addressLocality: p.zone, addressRegion: 'Santa Fe', addressCountry: 'AR' },
      geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng } },
    provider: { '@type': 'RealEstateAgent', name: A.name, telephone: A.phoneDisplay }
  });
  document.head.appendChild(ld);

  var fav = LS.favorites.has(p.id);
  root.innerHTML =
    '<div class="wrap detail">' +
    '<nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a><span aria-hidden="true">/</span><a href="propiedades.html">Propiedades</a><span aria-hidden="true">/</span><a href="propiedades.html?zone=' + encodeURIComponent(p.zone) + '">' + p.zone + '</a><span aria-hidden="true">/</span><span>Ref. ' + p.id + '</span></nav>' +
    '<div class="gallery">' + p.images.slice(0, 3).map(function (src, i) {
      return '<button type="button" class="gallery__item" data-open="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + p.images.length + '"><img src="' + src + '" srcset="' + src.replace('w=1200', 'w=640') + ' 640w, ' + src + ' 1200w" sizes="(max-width: 700px) 100vw, ' + (i ? '33vw' : '66vw') + '" width="1200" height="800" alt="' + esc(p.title) + ', foto ' + (i + 1) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></button>';
    }).join('') +
    '<button type="button" class="gallery__all btn btn--sm" data-open="0">' + icon('expand') + 'Ver las ' + p.images.length + ' fotos</button>' +
    '</div>' +
    '<div class="detail__grid"><div class="detail__main">' +
    '<div class="detail__head"><div class="card__badges" style="position:static"><span class="op op--' + p.operation + '">' + ui.OP[p.operation] + '</span>' + (p.isNew ? '<span class="op tag-new" style="border:1px solid var(--linea)">Nuevo</span>' : '') + '<span class="op tag-new" style="border:1px solid var(--linea)">' + ui.TYPE[p.type] + '</span></div>' +
    '<h1>' + esc(p.title) + '</h1><p class="detail__addr">' + icon('pin') + esc(p.address) + '</p></div>' +
    '<ul class="facts">' + facts.filter(function (f) { return f[1]; }).map(function (f) { return '<li>' + icon(f[0]) + '<b>' + f[1] + '</b><span>' + f[2] + '</span></li>'; }).join('') + '</ul>' +
    '<section class="detail__sec"><h2>Descripción</h2><p>' + esc(p.description) + '</p></section>' +
    '<section class="detail__sec"><h2>Características</h2><ul class="checks">' + p.features.map(function (f) { return '<li>' + icon('check') + esc(f) + '</li>'; }).join('') + '</ul></section>' +
    '<section class="detail__sec"><h2>Ubicación</h2><p class="detail__addr">' + icon('pin') + esc(p.address) + '</p><div class="map map--sm" id="pmap"></div></section>' +
    '</div>' +
    '<aside class="contact-card" aria-label="Consultar por esta propiedad">' +
    '<div class="price price--lg">' + ui.priceHTML(p) + '</div><p class="ref">Referencia ' + p.id + '</p>' +
    '<a class="btn btn--wa btn--block" href="' + LS.whatsappLink(A.phone, waText) + '" target="_blank" rel="noopener">' + icon('wa') + 'Consultar por WhatsApp</a>' +
    '<a class="btn btn--ghost btn--block" href="tel:+' + A.phone + '">' + icon('phone') + 'Llamar</a>' +
    '<div class="contact-card__row"><button type="button" class="btn btn--sm btn--ghost" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de favoritos' : 'Guardar en favoritos') + '">' + icon('heart') + 'Guardar</button>' +
    '<button type="button" class="btn btn--sm btn--ghost" id="share">' + icon('share') + 'Compartir</button></div>' +
    '<form class="contact-form" id="ask" novalidate><h2>Dejanos tu consulta</h2>' +
    '<div class="field"><label for="c-name">Nombre</label><input class="input" id="c-name" name="name" autocomplete="name" required></div>' +
    '<div class="field"><label for="c-tel">Teléfono</label><input class="input" id="c-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel"></div>' +
    '<div class="field"><label for="c-msg">Mensaje</label><textarea class="textarea" id="c-msg" name="msg">Hola, me interesa esta propiedad. ¿Puedo coordinar una visita?</textarea></div>' +
    '<button class="btn btn--primary btn--block" type="submit">Enviar consulta por WhatsApp</button></form>' +
    '</aside></div>' +
    '<section class="section" aria-labelledby="sim-title" style="padding-bottom:0"><div class="section-head"><h2 id="sim-title">Propiedades similares</h2></div><div class="grid grid--3">' + LS.similar(D.properties, p).map(ui.card).join('') + '</div></section>' +
    '</div>';

  // Mapa
  ui.lazyMap(document.getElementById('pmap'), function (L) {
    var m = L.map('pmap', { scrollWheelZoom: false }).setView([p.lat, p.lng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(m);
    L.circle([p.lat, p.lng], { radius: 120, color: '#161719', fillColor: '#161719', fillOpacity: .2, weight: 2 }).addTo(m);
  });

  // Compartir
  document.getElementById('share').addEventListener('click', function () {
    if (navigator.share) { navigator.share({ title: p.title, url: url }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { ui.toast('Enlace copiado'); }, function () { ui.toast('No se pudo copiar el enlace'); });
  });

  // Formulario de consulta -> WhatsApp
  document.getElementById('ask').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, name = f.name.value.trim(), field = f.name.closest('.field');
    field.classList.toggle('field--error', !name);
    var err = field.querySelector('.field__err');
    if (!name) {
      if (!err) field.insertAdjacentHTML('beforeend', '<span class="field__err" id="c-name-err">Escribí tu nombre para que sepamos a quién responder.</span>');
      f.name.setAttribute('aria-describedby', 'c-name-err'); f.name.setAttribute('aria-invalid', 'true'); f.name.focus();
      return;
    }
    if (err) err.remove();
    f.name.removeAttribute('aria-invalid');
    var text = 'Hola, soy ' + name + (f.tel.value.trim() ? ' (tel. ' + f.tel.value.trim() + ')' : '') + '. Consulto por "' + p.title + '" (ref. ' + p.id + '). ' + f.msg.value.trim();
    window.open(LS.whatsappLink(A.phone, text), '_blank', 'noopener');
  });

  // Lightbox
  var lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption'), cur = 0, lastFocus;
  function show(i) {
    cur = (i + p.images.length) % p.images.length;
    lbImg.src = p.images[cur].replace('w=1200', 'w=1800');
    lbImg.alt = p.title + ', foto ' + (cur + 1);
    lbCap.textContent = (cur + 1) + ' de ' + p.images.length;
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.classList.add('no-scroll'); lb.querySelector('.lightbox__close').focus(); }
  function close() { lb.hidden = true; document.body.classList.remove('no-scroll'); if (lastFocus) lastFocus.focus(); }
  root.addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (b) open(+b.dataset.open); });
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  lb.querySelector('.lightbox__prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lightbox__next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); tx = null; });

  ui.bindFavButtons(document);
})();
