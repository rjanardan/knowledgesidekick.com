/* Knowledge Sidekick — theme, navigation and video behaviour.
   No analytics, no cookies, no third-party requests except a YouTube
   privacy-mode iframe created only when a visitor clicks play. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* Theme: light is the default; the choice is remembered locally. */
  function setTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }
  var current = 'light';
  try { current = localStorage.getItem('ks-theme') === 'dark' ? 'dark' : 'light'; } catch (e) {}
  setTheme(current);

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('#theme-toggle');
    if (toggle) {
      current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(current);
      try { localStorage.setItem('ks-theme', current); } catch (e) {}
      return;
    }

    var menu = event.target.closest('#menu-btn');
    if (menu) {
      var nav = document.getElementById('nav');
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }

    var drop = event.target.closest('.nav-drop');
    if (drop) {
      var item = drop.closest('.nav-item');
      var isOpen = item.classList.toggle('open');
      drop.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      return;
    }

    /* Close menus when clicking elsewhere or on a link. */
    if (!event.target.closest('.nav')) {
      var openItems = document.querySelectorAll('.nav-item.open');
      for (var i = 0; i < openItems.length; i++) openItems[i].classList.remove('open');
    }
    if (event.target.closest('.nav a')) {
      var navEl = document.getElementById('nav');
      if (navEl) navEl.classList.remove('open');
      var mb = document.getElementById('menu-btn');
      if (mb) mb.setAttribute('aria-expanded', 'false');
    }

    var play = event.target.closest('[data-video]');
    if (play) {
      var id = play.getAttribute('data-video');
      var title = play.getAttribute('data-video-title') || 'Video';
      var frame = play.closest('.video-frame') || play.parentNode;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      frame.innerHTML = '';
      frame.appendChild(iframe);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      var openItems = document.querySelectorAll('.nav-item.open');
      for (var i = 0; i < openItems.length; i++) openItems[i].classList.remove('open');
      var nav = document.getElementById('nav');
      if (nav) nav.classList.remove('open');
    }
  });
})();
