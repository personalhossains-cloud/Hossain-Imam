/* Testimonials: render from store + slider (buttons, dots, swipe, autoplay) */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var track = document.querySelector("[data-render='testimonials']");
    if (!track) return;
    var items = window.AMStore.get("testimonials");
    var esc = window.AM.esc;
    track.innerHTML = items.map(function (t) {
      return '<div class="testimonial-slide"><article class="testimonial-card">' +
        '<img src="' + esc(window.AM.asset(t.avatar)) + '" alt="Avatar of ' + esc(t.name) +
        '" loading="lazy" width="84" height="84">' +
        '<div class="stars" aria-label="Rated ' + (t.rating || 5) + ' out of 5 stars">' +
        window.AM.stars(t.rating) + "</div>" +
        "<blockquote>“" + esc(t.review) + "”</blockquote>" +
        "<h3>" + esc(t.name) + "</h3><small>" + esc(t.position) + ", " + esc(t.company) +
        "</small></article></div>";
    }).join("");
    if (!items.length) { track.innerHTML = '<p class="empty-note">No testimonials yet.</p>'; return; }

    var dotsWrap = document.querySelector(".slider-dots");
    var index = 0, timer = null;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (dotsWrap) {
      dotsWrap.innerHTML = items.map(function (_, i) {
        return '<button type="button" class="slider-dot" data-slide="' + i +
          '" aria-label="Go to testimonial ' + (i + 1) + '"></button>';
      }).join("");
    }
    function go(i) {
      index = (i + items.length) % items.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      if (dotsWrap) dotsWrap.querySelectorAll(".slider-dot").forEach(function (d, di) {
        d.classList.toggle("active", di === index);
      });
    }
    function autoplay() {
      if (reduced || items.length < 2) return;
      clearInterval(timer);
      timer = setInterval(function () { go(index + 1); }, 5500);
    }
    var prev = document.querySelector("[data-slider-prev]");
    var next = document.querySelector("[data-slider-next]");
    if (prev) prev.addEventListener("click", function () { go(index - 1); autoplay(); });
    if (next) next.addEventListener("click", function () { go(index + 1); autoplay(); });
    if (dotsWrap) dotsWrap.addEventListener("click", function (e) {
      var dot = e.target.closest("[data-slide]");
      if (dot) { go(parseInt(dot.getAttribute("data-slide"), 10)); autoplay(); }
    });
    var slider = track.closest(".slider");
    if (slider) {
      slider.addEventListener("mouseenter", function () { clearInterval(timer); });
      slider.addEventListener("mouseleave", autoplay);
      var startX = null;
      slider.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
      slider.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
        startX = null; autoplay();
      }, { passive: true });
    }
    go(0); autoplay();
  });
})();
