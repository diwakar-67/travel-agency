/* Travel Agency — theme switch and mobile menu.
   No dependencies. Everything degrades to a readable page without it. */
(function () {
  'use strict';

  var root = document.documentElement;
  var header = document.querySelector('[data-header]');
  var themeButton = document.querySelector('[data-theme-toggle]');
  var menuButton = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  var THEME_COLOURS = { light: '#ffffff', dark: '#0b0b0b' };
  var STORAGE_KEY = 'theme';

  /* ---------- theme ---------- */

  function paint(theme) {
    root.setAttribute('data-theme', theme);

    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_COLOURS[theme]);
    }

    if (themeButton) {
      var isDark = theme === 'dark';
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  function store(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* private mode: the choice simply will not survive a reload */
    }
  }

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  if (themeButton) {
    paint(currentTheme());
    themeButton.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      paint(next);
      store(next);
    });
  }

  /* Follow the system only while the visitor has not chosen a theme. */
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (event) {
    var chosen;
    try {
      chosen = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      chosen = null;
    }
    if (!chosen) {
      paint(event.matches ? 'dark' : 'light');
    }
  };
  if (typeof systemDark.addEventListener === 'function') {
    systemDark.addEventListener('change', onSystemChange);
  } else if (typeof systemDark.addListener === 'function') {
    systemDark.addListener(onSystemChange);
  }

  /* ---------- mobile menu ---------- */

  function setMenu(open) {
    if (!header || !menuButton) return;
    header.setAttribute('data-nav-open', open ? 'true' : 'false');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuButton && header) {
    setMenu(false);

    menuButton.addEventListener('click', function () {
      setMenu(header.getAttribute('data-nav-open') !== 'true');
    });

    if (nav) {
      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenu(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.getAttribute('data-nav-open') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 900px)');
    var onDesktop = function (event) {
      if (event.matches) setMenu(false);
    };
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', onDesktop);
    } else if (typeof desktop.addListener === 'function') {
      desktop.addListener(onDesktop);
    }
  }
})();
