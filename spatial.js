/* ==========================================================================
   LOOMWELL OPS — NEON THEME & INTERACTION ENGINE (Zero Deps, Lightweight)
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme");

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "dark";
  }

  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    if (themeBtn) {
      var isDark = t === "dark";
      themeBtn.textContent = isDark ? "Light" : "Dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(getInitialTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Subtle section reveal (respects prefers-reduced-motion)
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "IntersectionObserver" in window) {
    var sections = [].slice.call(document.querySelectorAll("main section"));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    sections.forEach(function (sec) {
      sec.classList.add("rv");
      io.observe(sec);
    });
  }

  // Active nav highlight on scroll
  if ("IntersectionObserver" in window) {
    var navLinks = [].slice.call(document.querySelectorAll('nav.site-nav a[href^="#"]'));
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (id) map[id] = a;
    });
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.remove("on");
          a.removeAttribute("aria-current");
        });
        var active = map[entry.target.id];
        if (active) {
          active.classList.add("on");
          active.setAttribute("aria-current", "location");
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navIo.observe(el);
    });
  }
})();
