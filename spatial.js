/* ==========================================================================
   LOOMWELL OPS — GENTLE GSAP FADE, CUSTOM CURSOR & LIGHTBOX
   ========================================================================== */
(function () {
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Single gentle fade via GSAP
  if (!reduced && window.gsap) {
    var targets = document.querySelectorAll(".fade");
    if (targets.length) {
      gsap.fromTo(targets, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.08 });
    }
  }

  // 2. Custom cursor on fine-pointer desktops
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

  // 3. Shared lightbox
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
