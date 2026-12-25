/* Scroll-reveal (IntersectionObserver), animated counters, skill bars.
   Everything degrades gracefully and respects prefers-reduced-motion. */
(function () {
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduced) { el.textContent = target + suffix; return; }
    var start = null, dur = 1500;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  window.AMAnimations = {
    /* Call after dynamically rendering content so new .reveal items animate */
    observe: function (root) {
      var items = (root || document).querySelectorAll(".reveal:not(.visible)");
      if (reduced || !("IntersectionObserver" in window)) {
        items.forEach(function (el) { el.classList.add("visible"); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    window.AMAnimations.observe(document);
    var counters = document.querySelectorAll("[data-count]");
    var bars = document.querySelectorAll(".skill-bar i");
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      bars.forEach(function (b) { b.style.width = getComputedStyle(b).getPropertyValue("--w") || "80%"; });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (entry.target.hasAttribute("data-count")) animateCounter(entry.target);
        if (entry.target.classList.contains("skill-bar")) {
          var bar = entry.target.querySelector("i");
          if (bar) bar.style.width = getComputedStyle(bar).getPropertyValue("--w").trim() || "80%";
        }
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
    document.querySelectorAll(".skill-bar").forEach(function (el) { io.observe(el); });
  });
})();
