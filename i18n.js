/* Bascule FR / EN : le français est la langue d'origine du HTML, l'anglais est appliqué à l'ouverture de la page. */
(function () {
  'use strict';
  var L = window.__L === 'en' ? 'en' : 'fr';
  var D = window.__I18N_EN;
  var root = document.documentElement;

  function setLang(l) {
    try { localStorage.setItem('lang', l); } catch (e) {}
    location.reload();
  }

  function hasText(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true;
    return false;
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, SVG: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  function collect(rootEl) {
    var out = [];
    (function walk(el) {
      if (SKIP[el.tagName.toUpperCase()] || el.hasAttribute('data-no-i18n')) return;
      if (el !== rootEl && hasText(el)) { out.push(el); return; }
      for (var c = el.firstElementChild; c; c = c.nextElementSibling) walk(c);
    })(rootEl);
    return out;
  }
  function keyOf(el) {
    var svgs = [], clone = el.cloneNode(true), nodes = clone.querySelectorAll('svg');
    for (var i = 0; i < nodes.length; i++) { svgs.push(nodes[i].outerHTML); nodes[i].outerHTML = '<svg/>'; }
    return { key: clone.innerHTML.replace(/\s+/g, ' ').trim(), svgs: svgs };
  }

  function apply() {
    var els = collect(document.body);
    for (var i = 0; i < els.length; i++) {
      var k = keyOf(els[i]), t = D.u[k.key];
      if (t == null) continue;
      var n = 0;
      els[i].innerHTML = t.replace(/<svg><\/svg>/g, function () { return k.svgs[n++] || ''; });
    }
    var attrs = ['alt', 'aria-label', 'title'];
    attrs.forEach(function (a) {
      var list = document.querySelectorAll('[' + a + ']');
      for (var j = 0; j < list.length; j++) {
        if (list[j].closest('.lang')) continue;
        var v = list[j].getAttribute(a), t = D.a[v];
        if (t != null) list[j].setAttribute(a, t);
      }
    });
    var tt = D.a[document.title]; if (tt) document.title = tt;
    var m = document.querySelector('meta[name="description"]');
    if (m && D.a[m.content]) m.content = D.a[m.content];
  }

  if (L === 'en' && D) {
    try { apply(); } catch (e) { if (window.console) console.error(e); }
  }
  root.classList.remove('i18n-wait');

  var btns = document.querySelectorAll('.lang button');
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      var l = b.getAttribute('lang');
      b.setAttribute('aria-pressed', l === L ? 'true' : 'false');
      b.addEventListener('click', function () { if (l !== L) setLang(l); });
    })(btns[i]);
  }
})();
