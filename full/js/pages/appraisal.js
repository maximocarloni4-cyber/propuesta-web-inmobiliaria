(function () {
  var D = LS_DATA, ui = LS.ui, esc = ui.esc;
  var form = document.getElementById('wizard');
  var steps = form.querySelectorAll('.wz-step'), labels = form.querySelectorAll('.steps li');
  var back = document.getElementById('wz-back'), next = document.getElementById('wz-next'), send = document.getElementById('wz-send');
  var bar = document.getElementById('progress-bar');
  var cur = 0;

  var zone = document.getElementById('t-zone');
  D.zones.forEach(function (z) { zone.insertAdjacentHTML('beforeend', '<option>' + z.name + '</option>'); });
  zone.insertAdjacentHTML('beforeend', '<option>Otra localidad</option>');

  function validate(i) {
    var ok = true, first = null, step = steps[i];
    var group = step.querySelector('[data-required]');
    if (group) {
      var name = group.dataset.required, has = !!form.querySelector('[name=' + name + ']:checked');
      step.querySelector('[data-err=' + name + ']').hidden = has;
      if (!has) { ok = false; first = first || group.querySelector('input'); }
    }
    step.querySelectorAll('[required]').forEach(function (el) {
      var valid = el.value.trim() !== '' && el.checkValidity();
      var field = el.closest('.field'), err = field.querySelector('.field__err');
      field.classList.toggle('field--error', !valid);
      el.setAttribute('aria-invalid', !valid);
      if (err) { err.hidden = valid; err.id = err.id || el.id + '-err'; el.setAttribute('aria-describedby', err.id); }
      if (!valid) { ok = false; first = first || el; }
    });
    if (first) first.focus();
    return ok;
  }

  function summary() {
    var f = form.elements;
    var rows = [['Tipo', f.kind.value], ['Para', f.goal.value], ['Localidad', f.zone.value], ['Dirección', f.addr.value],
      ['Sup. cubierta', f.cov.value ? f.cov.value + ' m²' : ''], ['Sup. total', f.tot.value + ' m²'], ['Ambientes', f.rooms.value],
      ['Antigüedad', f.age.value], ['Estado', f.state.value], ['Extras', f.extra.value]].filter(function (r) { return r[1]; });
    return rows;
  }

  function show(i, noFocus) {
    cur = i;
    steps.forEach(function (s, k) { s.hidden = k !== i; });
    labels.forEach(function (l, k) {
      l.classList.toggle('is-current', k === i); l.classList.toggle('is-done', k < i);
      if (k === i) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current');
    });
    bar.style.width = ((i + 1) / steps.length * 100) + '%';
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    send.hidden = i !== steps.length - 1;
    if (i === steps.length - 1) {
      document.getElementById('summary').innerHTML = '<h3>Resumen</h3><dl>' + summary().map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>';
    }
    if (noFocus) return;
    steps[i].querySelector('legend').setAttribute('tabindex', '-1');
    steps[i].querySelector('legend').focus({ preventScroll: true });
  }

  next.addEventListener('click', function () { if (validate(cur)) show(cur + 1); });
  back.addEventListener('click', function () { show(cur - 1); });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'kind') form.querySelector('[data-err=kind]').hidden = true;
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (cur < steps.length - 1) { if (validate(cur)) show(cur + 1); return; }
    if (!validate(cur)) return;
    var f = form.elements;
    var text = 'Hola Leandro, quiero pedir una tasación.\n' + summary().map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') +
      '\nNombre: ' + f.name.value.trim() + '\nTeléfono: ' + f.tel.value.trim() + '\nHorario: ' + f.when.value;
    window.open(LS.whatsappLink(D.agency.phone, text), '_blank', 'noopener');
    ui.toast('Abrimos WhatsApp con tu pedido');
  });
  show(0, true);
})();
