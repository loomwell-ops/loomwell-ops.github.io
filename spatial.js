/* ==========================================================================
   LOOMWELL OPS — 3-THEME ENGINE, GSAP CHOREOGRAPHY, MAGNETIC CTA & LIGHTBOX
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var VALID = ["kinetic", "swiss", "liquid"];
  var THEME_COLORS = { kinetic: "#0c0e12", swiss: "#f2efe7", liquid: "#080718" };

  // 1. 3-Theme Switcher & Persistence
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
      btns[i].setAttribute("aria-pressed", String(btns[i].getAttribute("data-set-theme") === t));
    }
    try { localStorage.setItem("loomwell-theme", t); } catch (e) {}
  }

  applyTheme(getSavedTheme());

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".theme-switch button[data-set-theme]");
    if (b) applyTheme(b.getAttribute("data-set-theme"));
  });

  // 2. GSAP Masked Line Reveals & Gentle Section Fade
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && window.gsap) {
    var lines = document.querySelectorAll(".reveal-line");
    if (lines.length) {
      gsap.fromTo(lines, { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.72, ease: "power3.out", stagger: 0.08 });
    }
    var fades = document.querySelectorAll(".fade");
    if (fades.length) {
      gsap.fromTo(fades, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.08, delay: 0.1 });
    }
  }

  // 3. Subtle Magnetic Pull on Primary CTA Buttons (Desktop Pointer Only)
  if (!reduced && window.gsap && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var mags = document.querySelectorAll(".magnetic");
    for (var m = 0; m < mags.length; m++) {
      (function (el) {
        el.addEventListener("mousemove", function (e) {
          var r = el.getBoundingClientRect();
          var x = (e.clientX - r.left - r.width / 2) * 0.22;
          var y = (e.clientY - r.top - r.height / 2) * 0.22;
          gsap.to(el, { x: x, y: y, duration: 0.28, ease: "power2.out" });
        });
        el.addEventListener("mouseleave", function () {
          gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
        });
      })(mags[m]);
    }
  }

  // 4. Custom Cursor (Desktop Pointer Only)
  var cursor = document.getElementById("cursor");
  if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", function (e) {
      cursor.classList.add("on");
      if (window.gsap) {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.16, ease: "power2.out" });
      } else {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
      var target = e.target.closest("[data-cursor]");
      if (target) {
        cursor.classList.add("big");
        cursor.textContent = target.getAttribute("data-cursor");
      } else {
        cursor.classList.remove("big");
        cursor.textContent = "";
      }
    });
    document.addEventListener("mouseleave", function () { cursor.classList.remove("on"); });
  }

  // 5. Shared Lightbox
  var lb = document.getElementById("lb");
  if (!lb) return;
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector(".lb-cap");
  var lbClose = lb.querySelector(".lb-close");

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lightbox]");
    if (!btn) return;
    e.preventDefault();
    var src = btn.getAttribute("data-lightbox");
    var fb = btn.getAttribute("data-fallback") || "";
    var alt = btn.getAttribute("data-caption") || "";
    lbImg.onerror = fb ? function () { this.onerror = null; this.src = fb; } : null;
    lbImg.src = src;
    lbImg.alt = alt;
    if (lbCap) lbCap.textContent = alt;
    lb.showModal();
  });

  if (lbClose) lbClose.addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", function () { lbImg.removeAttribute("src"); });
})();
