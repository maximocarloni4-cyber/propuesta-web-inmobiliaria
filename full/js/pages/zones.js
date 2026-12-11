(function () {
  var D = LS_DATA, ui = LS.ui;
  function count(z) { return D.properties.filter(function (p) { return p.zone === z.name; }).length; }

  document.getElementById('zone-links').innerHTML = D.zones.map(function (z) {
    return '<a href="#' + z.slug + '"><b>' + z.name + '</b><span>' + count(z) + ' propiedades</span></a>';
  }).join('');

  document.getElementById('zone-list').innerHTML = D.zones.map(function (z, i) {
    var n = count(z);
    return '<section class="section zone-sec' + (i % 2 ? ' section--white' : '') + '" id="' + z.slug + '" aria-labelledby="z-' + z.slug + '">' +
      '<div class="wrap split' + (i % 2 ? ' split--rev' : '') + '"><img src="' + z.image + '" alt="Propiedad en ' + z.name + '" loading="lazy" width="900" height="675">' +
      '<div><h2 id="z-' + z.slug + '">' + z.name + '</h2><p class="lead">' + z.intro + '</p>' +
      '<ul class="checks" style="margin-bottom:24px">' + z.highlights.map(function (h) { return '<li>' + ui.icon('check') + h + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn--primary" href="propiedades.html?zone=' + encodeURIComponent(z.name) + '">Ver ' + n + (n === 1 ? ' propiedad' : ' propiedades') + ' en ' + z.name + '</a></div></div></section>';
  }).join('');

  document.getElementById('lot-wa').href = LS.whatsappLink(D.agency.phone, 'Hola Leandro, quiero que me avisen cuando salga el loteo de Piñero.');

  ui.lazyMap(document.getElementById('zmap'), function (L) {
    var m = L.map('zmap', { scrollWheelZoom: false }).setView([-32.98, -60.8], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(m);
    var b = [];
    D.zones.forEach(function (z) {
      var icon = L.divIcon({ className: 'pin-price', html: '<span class="op--venta">' + z.name + '</span>', iconSize: null });
      L.marker([z.lat, z.lng], { icon: icon, title: z.name }).addTo(m).on('click', function () { location.hash = z.slug; });
      b.push([z.lat, z.lng]);
    });
    m.fitBounds(b, { padding: [40, 40] });
  });
})();
