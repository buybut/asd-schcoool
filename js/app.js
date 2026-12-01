// DUNK — shared interactions across pages
(function () {
  'use strict';

  /* ---------- nav: scrolled state + mobile toggle ---------- */
  var nav = document.querySelector('.nav');
  function onScrollNav() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  var burger = document.querySelector('.nav__burger');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
  }

  /* ---------- active nav link (by current page) ---------- */
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === here || (here === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ---------- reveal on scroll ---------- */
  var targets = document.querySelectorAll(
    '.prod, .tip, .review, .info-card, .step, .idea__grid, .features, .gallery figure, .section__title, .section__lead, .hero__facts'
  );
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- shop filter chips ---------- */
  var chips = document.querySelectorAll('.chip');
  var prods = document.querySelectorAll('.prod');
  if (chips.length && prods.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var f = chip.getAttribute('data-filter');
        prods.forEach(function (p) {
          var show = (f === 'all') || (p.getAttribute('data-cat') === f);
          p.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- fake order form ---------- */
  var form = document.getElementById('order-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = document.querySelector('.form__ok');
      if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      form.reset();
    });
  }

  /* ---------- scroll-dunk scene (index only) ---------- */
  var scene = document.querySelector('.dunk-scene');
  if (scene) {
    var root = document.documentElement;
    function updateDunk() {
      var max = root.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      root.style.setProperty('--p', p.toFixed(4));
      scene.classList.toggle('dunked', p > 0.88);
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { updateDunk(); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', updateDunk);
    updateDunk();
  }
})();
