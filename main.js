/* ==========================================================================
   Velnix Digital Solution — main.js
   Header behaviour · mobile navigation · reveal · lightbox
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    document.body.classList.remove('nav-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'باز کردن منو');
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- Active navigation state (in-page sections) ---------- */
  var page = document.body.getAttribute('data-page');
  var navLinks = document.querySelectorAll('.site-nav a[data-section]');

  function setActiveNav(hash) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === hash;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (page === 'home' && navLinks.length) {
    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (id && id.charAt(0) === '#') {
        var section = document.querySelector(id);
        if (section) sections.push({ el: section, hash: id });
      }
    });

    if ('IntersectionObserver' in window && sections.length) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav('#' + entry.target.id);
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach(function (item) {
        navObserver.observe(item.el);
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    }
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.querySelector('[data-lightbox-root]');
  if (lightbox) {
    var lightboxImg = lightbox.querySelector('.lightbox__img');
    var lightboxCaption = lightbox.querySelector('.lightbox__caption');
    var prevBtn = lightbox.querySelector('.lightbox__nav--prev');
    var nextBtn = lightbox.querySelector('.lightbox__nav--next');
    var closeBtn = lightbox.querySelector('.lightbox__close');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    var current = -1;
    var lastFocus = null;

    function show(index) {
      if (!triggers.length) return;
      current = (index + triggers.length) % triggers.length;
      var trigger = triggers[current];
      var src = trigger.getAttribute('data-lightbox');
      var caption = trigger.getAttribute('data-caption') || '';
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      var showNav = triggers.length > 1;
      if (prevBtn) prevBtn.style.display = showNav ? 'grid' : 'none';
      if (nextBtn) nextBtn.style.display = showNav ? 'grid' : 'none';
    }

    function open(trigger) {
      lastFocus = trigger;
      show(triggers.indexOf(trigger));
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        open(trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn)
      prevBtn.addEventListener('click', function () {
        show(current - 1);
      });
    if (nextBtn)
      nextBtn.addEventListener('click', function () {
        show(current + 1);
      });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    document.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') show(current - 1);
      if (event.key === 'ArrowLeft') show(current + 1);
    });
  }

  /* ---------- Lazy video: load only when opened ---------- */
  document.querySelectorAll('video[data-lazy-video]').forEach(function (video) {
    video.addEventListener('play', function () {
      if (!video.dataset.started) {
        video.dataset.started = 'true';
        video.setAttribute('controls', 'controls');
      }
    });
  });
})();
