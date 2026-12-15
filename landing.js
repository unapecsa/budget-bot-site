/* Budget Master · landing v2 — motion vanilla. Sin dependencias. */
(function () {
  'use strict';
  window.__bmReady = true;

  var reduce  = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var layers  = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));

  function showAll() {
    for (var i = 0; i < reveals.length; i++) reveals[i].classList.add('is-in');
  }

  /* 1 · Reveals (un solo IntersectionObserver) */
  if (!('IntersectionObserver' in window) || (reduce && reduce.matches)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* 2 · Parallax (un scroll listener pasivo + rAF) */
  if (!layers.length || (reduce && reduce.matches) || !window.requestAnimationFrame) return;

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var scale = Math.min(1, window.innerWidth / 1200);
    for (var i = 0; i < layers.length; i++) {
      var el = layers[i];
      var scope = el.closest('[data-parallax-scope]');
      if (!scope) continue;
      var r = scope.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      var p = (vh - r.top) / (vh + r.height);
      if (p < 0) p = 0; else if (p > 1) p = 1;
      var travel = parseFloat(el.getAttribute('data-parallax')) || 0;
      el.style.setProperty('--py', ((p - 0.5) * travel * scale).toFixed(1) + 'px');
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
