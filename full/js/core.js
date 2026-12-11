/* Lógica pura del sitio: filtros, formato, favoritos, hipoteca, WhatsApp. */
(function (root) {
  function thousands(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatPrice(price, currency) {
    return (currency === 'USD' ? 'USD ' : '$ ') + thousands(price);
  }

  function num(v) {
    var n = Number(v);
    return v === '' || v === null || v === undefined || isNaN(n) ? null : n;
  }

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function filterProperties(list, f) {
    f = f || {};
    var minP = num(f.minPrice), maxP = num(f.maxPrice), minR = num(f.minRooms), minM = num(f.minM2);
    var q = norm(f.q).trim();
    var priced = minP !== null || maxP !== null;
    return list.filter(function (p) {
      if (f.operation && p.operation !== f.operation) return false;
      if (f.type && p.type !== f.type) return false;
      if (f.zone && p.zone !== f.zone) return false;
      if ((f.currency || priced) && p.currency !== (f.currency || 'USD')) return false;
      if (minP !== null && p.price < minP) return false;
      if (maxP !== null && p.price > maxP) return false;
      if (minR !== null && p.rooms < minR) return false;
      if (minM !== null && p.totalM2 < minM) return false;
      if (q && norm(p.title + ' ' + p.address + ' ' + p.zone + ' ' + (p.features || []).join(' ')).indexOf(q) === -1) return false;
      return true;
    });
  }

  // USD primero, pesos después: nunca se comparan montos de monedas distintas.
  function cur(p) { return p.currency === 'USD' ? 0 : 1; }

  function sortProperties(list, key) {
    var copy = list.slice();
    var cmp = {
      'price-asc': function (a, b) { return cur(a) - cur(b) || a.price - b.price; },
      'price-desc': function (a, b) { return cur(a) - cur(b) || b.price - a.price; },
      'm2-desc': function (a, b) { return b.totalM2 - a.totalM2; },
      recent: function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id.localeCompare(a.id); }
    }[key] || function () { return 0; };
    return copy.sort(cmp);
  }

  function similar(list, prop, n) {
    n = n || 3;
    return list
      .filter(function (p) { return p.id !== prop.id && (p.zone === prop.zone || p.operation === prop.operation); })
      .sort(function (a, b) {
        var sa = (a.zone === prop.zone) + (a.operation === prop.operation) + (a.type === prop.type);
        var sb = (b.zone === prop.zone) + (b.operation === prop.operation) + (b.type === prop.type);
        return sb - sa;
      })
      .slice(0, n);
  }

  function mortgagePayment(amount, annualRatePct, years) {
    var P = Number(amount) || 0, r = (Number(annualRatePct) || 0) / 100 / 12, n = Math.round((Number(years) || 0) * 12);
    if (P <= 0 || n <= 0) return 0;
    if (r === 0) return P / n;
    return P * r / (1 - Math.pow(1 + r, -n));
  }

  function whatsappLink(phone, text) {
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
  }

  function createFavorites(storage) {
    var KEY = 'ls-favs', mem = [], memOnly = false;
    function get() {
      if (memOnly) return mem.slice();
      try {
        var v = JSON.parse(storage.getItem(KEY) || '[]');
        return Array.isArray(v) ? v : [];
      } catch (e) { return mem.slice(); }
    }
    function save(list) {
      mem = list.slice();
      try { storage.setItem(KEY, JSON.stringify(list)); } catch (e) { memOnly = true; /* no se puede guardar: desde acá se usa la memoria */ }
    }
    return {
      get: get,
      has: function (id) { return get().indexOf(id) !== -1; },
      toggle: function (id) {
        var list = get(), i = list.indexOf(id);
        if (i === -1) list.push(id); else list.splice(i, 1);
        save(list);
        return i === -1;
      }
    };
  }

  var safeStorage = (function () {
    try { return root.localStorage; } catch (e) { return { getItem: function () { throw e; }, setItem: function () { throw e; } }; }
  })() || { getItem: function () { return null; }, setItem: function () {} };

  var LS = {
    formatPrice: formatPrice, thousands: thousands, filterProperties: filterProperties,
    sortProperties: sortProperties, similar: similar, mortgagePayment: mortgagePayment,
    whatsappLink: whatsappLink, createFavorites: createFavorites,
    favorites: createFavorites(safeStorage)
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LS;
  else root.LS = LS;
})(this);
