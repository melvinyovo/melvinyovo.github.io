/* Liens courbes pour userflows et arborescences (style Figma / Miro).
   Markup : <div class="fx" data-fx='[{"f":"a","t":"b"}]' data-mq="(max-width:700px)"> … éléments [data-n="a"] …
   Lien : f (départ) t (arrivée) s ("d" pointillé par défaut | "s" plein) a ("end" par défaut | "both" | "start" | "none")
          p ("auto" | "b-t" | "r-l" | "b@22-l" | "r-r" …) pm (variante quand data-mq est vrai) o (marge depuis le bord droit pour une boucle) g (écart de boucle) via (id à contourner) */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', COL = '#8a8ea8', ACC = '#4f46e5', R = 14, uid = 0;

  function parse(s) { try { return JSON.parse(s) || []; } catch (e) { return []; } }
  function side(sp) { var m = /^([trbl])(?:@(-?\d+))?$/.exec(sp || ''); return m ? { s: m[1], o: m[2] === undefined ? null : +m[2] } : null; }
  function anchor(r, a) {
    var x, y;
    if (a.s === 't' || a.s === 'b') { x = a.o === null ? r.l + r.w / 2 : r.l + a.o; y = a.s === 't' ? r.t : r.t + r.h; }
    else { y = a.o === null ? r.t + r.h / 2 : r.t + a.o; x = a.s === 'l' ? r.l : r.l + r.w; }
    return [x, y];
  }
  function auto(A, B) {
    if (B.t >= A.t + A.h - 2) return 'b-t';
    if (B.t + B.h <= A.t + 2) return 't-b';
    if (B.l >= A.l + A.w - 2) return 'r-l';
    if (B.l + B.w <= A.l + 2) return 'l-r';
    return 'r-l';
  }
  function isV(s) { return s === 't' || s === 'b'; }
  function route(P0, P1, a0, a1, A, B, e, cw, ch, via, narrow) {
    var x0 = P0[0], y0 = P0[1], x1 = P1[0], y1 = P1[1], g = e.g || 30, out;
    if (a0.s === a1.s) {
      if (a0.s === 'r') { out = (narrow && e.om != null) ? cw - e.om : Math.max(x0, x1, via ? via.l + via.w : 0) + g; return [P0, [out, y0], [out, y1], P1]; }
      if (a0.s === 'l') { out = (narrow && e.om != null) ? e.om : Math.min(x0, x1, via ? via.l : 1e9) - g; return [P0, [out, y0], [out, y1], P1]; }
      if (a0.s === 'b') { out = Math.max(y0, y1, via ? via.t + via.h : 0) + g; return [P0, [x0, out], [x1, out], P1]; }
      out = Math.min(y0, y1, via ? via.t : 1e9) - g; return [P0, [x0, out], [x1, out], P1];
    }
    if (a0.s === 'l' && a1.s === 't') {
      out = (narrow && e.om != null) ? e.om : Math.min(x0, via ? via.l : 1e9) - g;
      var yy = y1 - 18; return [P0, [out, y0], [out, yy], [x1, yy], P1];
    }
    if (isV(a0.s) && isV(a1.s)) {
      if (Math.abs(x0 - x1) < 2) return [P0, P1];
      var my = (y0 + y1) / 2; return [P0, [x0, my], [x1, my], P1];
    }
    if (!isV(a0.s) && !isV(a1.s)) {
      if (Math.abs(y0 - y1) < 2) return [P0, P1];
      var mx = (x0 + x1) / 2; return [P0, [mx, y0], [mx, y1], P1];
    }
    return isV(a0.s) ? [P0, [x0, y1], P1] : [P0, [x1, y0], P1];
  }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function rounded(pts) {
    var q = [pts[0]], i;
    for (i = 1; i < pts.length; i++) if (dist(pts[i], q[q.length - 1]) > 0.5) q.push(pts[i]);
    if (q.length < 2) return '';
    var d = 'M' + q[0][0] + ' ' + q[0][1];
    for (i = 1; i < q.length - 1; i++) {
      var a = q[i - 1], b = q[i], c = q[i + 1], l1 = dist(a, b), l2 = dist(b, c), r = Math.min(R, l1 / 2, l2 / 2);
      d += ' L' + (b[0] + (a[0] - b[0]) / l1 * r) + ' ' + (b[1] + (a[1] - b[1]) / l1 * r) +
        ' Q' + b[0] + ' ' + b[1] + ' ' + (b[0] + (c[0] - b[0]) / l2 * r) + ' ' + (b[1] + (c[1] - b[1]) / l2 * r);
    }
    return d + ' L' + q[q.length - 1][0] + ' ' + q[q.length - 1][1];
  }
  function el(n, at) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function marker(id, col) {
    var m = el('marker', { id: id, viewBox: '0 0 10 10', refX: '8.6', refY: '5', markerWidth: '9', markerHeight: '9', markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' });
    m.appendChild(el('path', { d: 'M1.6 1.6 L8.4 5 L1.6 8.4', fill: 'none', stroke: col, 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    return m;
  }

  function init(box) {
    var edges = parse(box.getAttribute('data-fx')), mq = box.getAttribute('data-mq'), id = 'fx' + (++uid), raf = 0;
    var svg = el('svg', { 'class': 'fx-svg', 'aria-hidden': 'true', focusable: 'false' });
    box.insertBefore(svg, box.firstChild);
    var paths = [];

    /* positions en coordonnées de mise en page (offsetLeft/Top) : insensibles aux transformations (animation d'apparition, survol) */
    function rect(n) { var l = 0, t = 0, e = n; while (e && e !== box) { l += e.offsetLeft; t += e.offsetTop; e = e.offsetParent; } return { l: l, t: t, w: n.offsetWidth, h: n.offsetHeight }; }
    function draw() {
      raf = 0;
      var narrow = mq ? window.matchMedia(mq).matches : false;
      box.classList.toggle('fx-narrow', narrow);
      var cr = null, cw = box.offsetWidth, ch = box.offsetHeight;
      svg.setAttribute('width', cw); svg.setAttribute('height', ch);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var defs = el('defs', {}); defs.appendChild(marker(id + 'g', COL)); defs.appendChild(marker(id + 'i', ACC)); svg.appendChild(defs);
      paths = [];
      edges.forEach(function (e) {
        var nf = box.querySelector('[data-n="' + e.f + '"]'), nt = box.querySelector('[data-n="' + e.t + '"]');
        if (!nf || !nt) return;
        var A = rect(nf, cr), B = rect(nt, cr), spec = (narrow && e.pm) ? e.pm : (e.p || 'auto');
        if (spec === 'auto') spec = auto(A, B);
        var parts = spec.split('-'), a0 = side(parts[0]), a1 = side(parts[1]);
        if (!a0 || !a1) return;
        var vn = e.via ? box.querySelector('[data-n="' + e.via + '"]') : null;
        var pts = route(anchor(A, a0), anchor(B, a1), a0, a1, A, B, e, cw, ch, vn ? rect(vn, cr) : null, narrow);
        var d = rounded(pts); if (!d) return;
        var p = el('path', { d: d, 'class': 'e' + (e.s === 's' ? '' : ' d'), 'marker-end': 'url(#' + id + 'g)' });
        if (e.a === 'none') p.removeAttribute('marker-end');
        else if (e.a === 'both') p.setAttribute('marker-start', 'url(#' + id + 'g)');
        else if (e.a === 'start') { p.removeAttribute('marker-end'); p.setAttribute('marker-start', 'url(#' + id + 'g)'); }
        svg.appendChild(p); paths.push({ p: p, e: e });
      });
      box.classList.add('fx-on');
    }
    function later() { if (!raf) raf = requestAnimationFrame(draw); }
    function hi(n, on) {
      paths.forEach(function (o) {
        if (o.e.f !== n && o.e.t !== n) return;
        o.p.classList.toggle('on', on);
        var c = on ? 'i' : 'g';
        if (o.p.hasAttribute('marker-end')) o.p.setAttribute('marker-end', 'url(#' + id + c + ')');
        if (o.p.hasAttribute('marker-start')) o.p.setAttribute('marker-start', 'url(#' + id + c + ')');
      });
    }
    box.addEventListener('pointerover', function (ev) { var n = ev.target.closest && ev.target.closest('[data-n]'); if (n && box.contains(n)) hi(n.getAttribute('data-n'), true); });
    box.addEventListener('pointerout', function (ev) { var n = ev.target.closest && ev.target.closest('[data-n]'); if (n && box.contains(n)) hi(n.getAttribute('data-n'), false); });
    if (window.ResizeObserver) { var ro = new ResizeObserver(later); ro.observe(box); [].forEach.call(box.querySelectorAll('[data-n]'), function (n) { ro.observe(n); }); }
    [250, 900, 2200, 4500].forEach(function (t) { setTimeout(later, t); });
    window.addEventListener('resize', later);
    window.addEventListener('load', later);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    if (window.MutationObserver) new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) if (m[i].target !== svg && !svg.contains(m[i].target)) { later(); return; }
    }).observe(box, { childList: true, characterData: true, subtree: true });
    draw();
  }

  function boot() { var all = document.querySelectorAll('.fx[data-fx]'); for (var i = 0; i < all.length; i++) init(all[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
