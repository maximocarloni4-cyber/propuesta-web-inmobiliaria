(function () {
  var D = LS_DATA, A = D.agency;
  var form = document.getElementById('appraisal');
  var zone = document.getElementById('t-zone');
  D.zones.forEach(function (z) { zone.insertAdjacentHTML('beforeend', '<option>' + z.name + '</option>'); });
  zone.insertAdjacentHTML('beforeend', '<option>Otra localidad</option>');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    form.querySelectorAll('[required]').forEach(function (el) {
      var ok = el.value.trim() !== '' && el.checkValidity();
      var field = el.closest('.field'), err = field.querySelector('.field__err');
      field.classList.toggle('field--error', !ok);
      err.hidden = ok; err.id = el.id + '-err';
      el.setAttribute('aria-invalid', !ok); el.setAttribute('aria-describedby', err.id);
      if (!ok && !first) first = el;
    });
    if (first) { first.focus(); return; }
    var f = form.elements, v = function (n) { return f[n].value.trim(); };
    var text = 'Hola, soy ' + v('name') + ' (tel. ' + v('tel') + '). Quiero tasar: ' + v('kind') + ' en ' + v('zone') +
      (v('addr') ? ', ' + v('addr') : '') + (v('tot') ? ', ' + v('tot') + ' m² totales' : '') + '. ' + v('goal') + '.' +
      (v('extra') ? ' ' + v('extra') : '');
    window.open(LS.whatsappLink(A.phone, text), '_blank', 'noopener');
    LS.ui.toast('Abrimos WhatsApp con tu pedido');
  });
})();
