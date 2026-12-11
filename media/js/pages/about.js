(function () {
  var D = LS_DATA, ui = LS.ui, A = D.agency, icon = ui.icon;

  document.getElementById('contact-list').innerHTML =
    '<li>' + icon('pin') + '<div><b>Oficina</b><span>' + A.address + '</span></div></li>' +
    '<li>' + icon('wa') + '<div><b>WhatsApp</b><a href="' + LS.whatsappLink(A.phone, 'Hola Leandro, te escribo desde la web.') + '" target="_blank" rel="noopener">' + A.phoneDisplay + '</a></div></li>' +
    '<li>' + icon('mail') + '<div><b>Correo</b><a href="mailto:' + A.email + '">' + A.email + '</a></div></li>' +
    '<li>' + icon('clock') + '<div><b>Horarios</b><span>' + A.hours + '</span></div></li>';

  ui.lazyMap(document.getElementById('omap'), function (L) {
    var m = L.map('omap', { scrollWheelZoom: false }).setView([A.lat, A.lng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(m);
    L.marker([A.lat, A.lng], { icon: L.divIcon({ className: 'pin-price', html: '<span class="op--venta">Leandro Saita Propiedades</span>', iconSize: null }) }).addTo(m);
  });

  document.getElementById('contact').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, first = null;
    [f.name, f.msg].forEach(function (el) {
      var ok = el.value.trim() !== '', field = el.closest('.field'), err = field.querySelector('.field__err');
      field.classList.toggle('field--error', !ok); err.hidden = ok; err.id = el.id + '-err';
      el.setAttribute('aria-invalid', !ok); el.setAttribute('aria-describedby', err.id);
      if (!ok && !first) first = el;
    });
    if (first) { first.focus(); return; }
    var text = 'Hola, soy ' + f.name.value.trim() + (f.tel.value.trim() ? ' (tel. ' + f.tel.value.trim() + ')' : '') + '. ' + f.topic.value + '. ' + f.msg.value.trim();
    window.open(LS.whatsappLink(A.phone, text), '_blank', 'noopener');
    ui.toast('Abrimos WhatsApp con tu mensaje');
  });
})();
window.addEventListener('load', function () {
  var t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (t) t.scrollIntoView();
});
