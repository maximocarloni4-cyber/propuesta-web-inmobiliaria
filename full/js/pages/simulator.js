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

  function calc() {
    var price = val('price'), downPct = Math.min(val('down'), 100), years = val('years'), rate = val('rate'), fx = val('fx') || 1;
    var down = price * downPct / 100, loan = Math.max(price - down, 0);
    var fee = LS.mortgagePayment(loan, rate, years);
    var months = Math.round(years * 12), total = fee * months, interest = Math.max(total - loan, 0);

    $('o-fee').textContent = fee ? LS.formatPrice(fee * fx, 'ARS') : '$ 0';
    $('o-fee-usd').textContent = fee ? '≈ ' + LS.formatPrice(fee, 'USD') + ' por mes, durante ' + months + ' cuotas' : 'Completá el plazo y el monto para calcular la cuota.';
    $('o-loan').textContent = LS.formatPrice(loan, 'USD');
    $('o-down').textContent = LS.formatPrice(down, 'USD');
    $('o-total').textContent = LS.formatPrice(total, 'USD');
    $('o-income').textContent = fee ? LS.formatPrice(fee * fx / 0.25, 'ARS') + ' por mes' : '—';
    var capPct = total ? loan / total * 100 : 100;
    $('o-bar-cap').style.width = capPct + '%';
    $('o-bar-int').style.width = (100 - capPct) + '%';
  }
  calc();
})();
