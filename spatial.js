/* ==========================================================================
   LOOMWELL OPS — 3-THEME ENGINE (Kinetic | Swiss | Liquid)
   Zero dependencies, persists theme across all portfolio pages.
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var VALID = ["kinetic", "swiss", "liquid"];
  var THEME_COLORS = { kinetic: "#0c0e12", swiss: "#f3f0e8", liquid: "#09071a" };

  function getSavedTheme() {
    try {
      var s = localStorage.getItem("loomwell-theme");
      if (VALID.indexOf(s) !== -1) return s;
    } catch (e) {}
    return "kinetic";
  }

  function applyTheme(t) {
    if (VALID.indexOf(t) === -1) t = "kinetic";
    root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[t]);
    var btns = document.querySelectorAll(".theme-switch button[data-set-theme]");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-set-theme") === t;
      btns[i].setAttribute("aria-pressed", String(active));
    }
    try { localStorage.setItem("loomwell-theme", t); } catch (e) {}
  }

  applyTheme(getSavedTheme());

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".theme-switch button[data-set-theme]");
    if (b) applyTheme(b.getAttribute("data-set-theme"));
  });

  // Subtle section reveal for subpages
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "IntersectionObserver" in window) {
    var sections = [].slice.call(document.querySelectorAll("main section:not(.chapter)"));
    if (sections.length) {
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
  }
})();
