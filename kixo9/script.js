/* ============================================================
   Guide — Script (Intro · Scroll · Animations · Menu · FAQ)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Intro ---------- */
  var intro = document.getElementById('intro');
  setTimeout(function () {
    intro.classList.add('done');
    document.body.classList.remove('locked');
    document.body.classList.add('ready');
  }, 2300);

  /* ---------- Mobile burger menu ---------- */
  var burger = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');

  function closeMenu() {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('click', function (e) {
    if (!navLinks.contains(e.target) && !burger.contains(e.target)) closeMenu();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeMenu();
  });

  /* ---------- Scroll: progress, header, hero parallax, top btn ---------- */
  var progress = document.getElementById('progress');
  var header = document.getElementById('header');
  var heroInner = document.getElementById('heroInner');
  var topBtn = document.getElementById('topBtn');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    header.classList.toggle('scrolled', y > 20);
    topBtn.classList.toggle('show', y > 500);

    /* hero parallax + fade (cool scroll animation) */
    if (y < window.innerHeight) {
      heroInner.style.transform = 'translateY(' + y * 0.22 + 'px)';
      heroInner.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85));
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Section dots + nav active state ---------- */
  var sections = ['home', 'deposit', 'withdrawal', 'account', 'bonus', 'faq'];
  var dots = Array.prototype.slice.call(document.querySelectorAll('#dots button'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('#navLinks a'));

  dots.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.dataset.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  });

  function setActive(id) {
    dots.forEach(function (b) { b.classList.toggle('active', b.dataset.target === id); });
    navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
  }
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sio.observe(el);
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) { o.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- Copy bonus code + toast ---------- */
  var toast = document.getElementById('toast');
  var toastMsg = document.getElementById('toastMsg');
  var toastTimer;
  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }

  document.getElementById('copyBtn').addEventListener('click', function () {
    var code = document.getElementById('bonusCode').textContent.trim();
    function done() { showToast('Code copied: ' + code); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = code; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Code: ' + code); }
      document.body.removeChild(ta);
    }
  });
})();
