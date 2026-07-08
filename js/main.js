/* BRITO PLUMBING ROOTER SERVICES — main.js
   Progressive enhancement only: the site is fully usable without JS. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky header shadow on scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Scroll-triggered reveals */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* Animated stat counters. HTML ships the final value; JS only animates
     when motion is allowed, so no-JS and reduced-motion users always see
     the correct numbers. */
  var counters = document.querySelectorAll('[data-count-to]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };
    var animate = function (el) {
      var target = parseInt(el.getAttribute('data-count-to'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 1200;
      var start = null;
      var frame = function (ts) {
        if (start === null) { start = ts; }
        var t = Math.min((ts - start) / duration, 1);
        el.textContent = Math.round(easeOutCubic(t) * target);
        if (t < 1) {
          window.requestAnimationFrame(frame);
        } else {
          el.textContent = target;
        }
      };
      window.requestAnimationFrame(frame);
    };
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) {
      el.textContent = '0';
      counterObserver.observe(el);
    });
  }

  /* Photo fallback: if a stock/CDN photo fails to load, hide the broken
     image so the container's brand-navy background shows instead. */
  document.querySelectorAll('img[data-photo]').forEach(function (img) {
    var hide = function () { img.style.visibility = 'hidden'; };
    if (img.complete && img.naturalWidth === 0) {
      hide();
    } else {
      img.addEventListener('error', hide);
    }
  });

  /* Footer year */
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
