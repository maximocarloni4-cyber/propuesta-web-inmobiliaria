(function () {
  var pairs = ['price', 'down', 'years', 'rate'];
  function $(id) { return document.getElementById(id); }
  function val(name) { var n = parseFloat($('v-' + name).value); return isFinite(n) && n >= 0 ? n : 0; }

  pairs.forEach(function (name) {
    var box = $('v-' + name), range = $('r-' + name);
    range.addEventListener('input', function () { box.value = range.value; calc(); });
    box.addEventListener('input', function () { range.value = box.value; calc(); });
  });
  $('v-fx').addEventListener('input', calc);

  var liveT;
  function calc() {
    var price = val('price'), downPct = Math.min(val('down'), 100), years = val('years'), rate = val('rate'), fx = val('fx');
    var down = price * downPct / 100, loan = Math.max(price - down, 0);
    var fee = LS.mortgagePayment(loan, rate, years);
    var months = Math.round(years * 12), total = fee * months, interest = Math.max(total - loan, 0);

    var sub;
    if (fee) {
      $('o-fee').textContent = fx ? LS.formatPrice(Math.round(fee * fx), 'ARS') : LS.formatPrice(Math.round(fee), 'USD');
      sub = fx ? '≈ ' + LS.formatPrice(Math.round(fee), 'USD') + ' por mes, durante ' + months + ' cuotas'
               : 'Por mes, durante ' + months + ' cuotas. Cargá el valor del dólar para verla en pesos.';
    } else {
      $('o-fee').textContent = '$ 0';
      sub = price && downPct >= 100 ? 'Con el 100% de entrada no necesitás crédito.' : 'Completá el valor, el plazo y la tasa para calcular la cuota.';
    }
    $('o-fee-usd').textContent = sub;
    clearTimeout(liveT);
    liveT = setTimeout(function () { $('o-live').textContent = 'Cuota estimada: ' + $('o-fee').textContent + '. ' + sub; }, 700);
    $('o-loan').textContent = LS.formatPrice(loan, 'USD');
    $('o-down').textContent = LS.formatPrice(down, 'USD');
    $('o-total').textContent = LS.formatPrice(total, 'USD');
    $('o-income').textContent = fee && fx ? LS.formatPrice(Math.round(fee * fx / 0.25), 'ARS') + ' por mes' : fee ? LS.formatPrice(Math.round(fee / 0.25), 'USD') + ' por mes' : '—';
    var capPct = total ? loan / total * 100 : 100;
    $('o-bar-cap').style.width = capPct + '%';
    $('o-bar-int').style.width = (100 - capPct) + '%';
  }
  calc();
})();
