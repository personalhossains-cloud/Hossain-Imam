/* Main: loader, settings text, services/pricing rendering,
   FAQ accordion, back-to-top, WhatsApp float, custom cursor. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var settings = window.AMStore.get("settings");

    /* Loading animation (never blocks longer than ~1.4s) */
    var loader = document.querySelector(".loader");
    if (loader) {
      var hide = function () { loader.classList.add("done"); };
      window.addEventListener("load", function () { setTimeout(hide, 350); });
      setTimeout(hide, 1400);
    }

    /* Apply editable website text from settings */
    document.querySelectorAll("[data-setting]").forEach(function (el) {
      var key = el.getAttribute("data-setting");
      if (settings[key]) el.textContent = settings[key];
    });
    document.querySelectorAll("[data-setting-email]").forEach(function (el) {
      el.textContent = settings.email;
      if (el.tagName === "A") el.href = "mailto:" + settings.email;
    });
    var waNumber = String(settings.whatsapp || "").replace(/[^0-9]/g, "");
    document.querySelectorAll("[data-whatsapp-link]").forEach(function (el) {
      var msg = el.getAttribute("data-whatsapp-link") || "Hi Hossain, I'd like to talk about a project.";
      el.href = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg);
    });
    document.querySelectorAll(".js-year").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    /* Services (rendered from store so admin edits appear) */
    document.querySelectorAll("[data-render='services']").forEach(function (wrap) {
      var services = window.AMStore.get("services");
      wrap.innerHTML = services.map(function (s, i) {
        return '<article class="service-card reveal reveal-delay-' + (i % 3) + '">' +
          '<div class="service-icon">' + (window.AM.icons[s.icon] || window.AM.icons.spark) + "</div>" +
          "<h3>" + window.AM.esc(s.name) + "</h3><p>" + window.AM.esc(s.description) + "</p>" +
          '<ul class="tick-list">' + (s.features || []).map(function (f) {
            return "<li>" + window.AM.esc(f) + "</li>";
          }).join("") + "</ul>" +
          '<a class="card-link" href="contact.html?service=' + encodeURIComponent(s.name) + '">Explore Service →</a></article>';
      }).join("") || '<p class="empty-note">No services yet — add some in the demo admin.</p>';
    });

    /* Pricing */
    document.querySelectorAll("[data-render='pricing']").forEach(function (wrap) {
      var plans = window.AMStore.get("pricing");
      wrap.innerHTML = plans.map(function (p) {
        return '<article class="price-card reveal' + (p.featured ? " featured" : "") + '">' +
          (p.featured ? '<span class="popular-tag">MOST POPULAR</span>' : "") +
          "<h3>" + window.AM.esc(p.name) + "</h3><p>" + window.AM.esc(p.description) + "</p>" +
          '<div class="price">$' + Number(p.price).toLocaleString() + '</div>' +
          '<div class="price-period">' + window.AM.esc(p.period || "per project") + "</div>" +
          '<ul class="tick-list">' + (p.features || []).map(function (f) {
            return "<li>" + window.AM.esc(f) + "</li>";
          }).join("") + "</ul>" +
          '<a class="btn ' + (p.featured ? "btn-light" : "btn-primary") + '" href="contact.html?plan=' +
          encodeURIComponent(p.name) + '">Choose ' + window.AM.esc(p.name) + "</a></article>";
      }).join("") || '<p class="empty-note">No pricing plans yet.</p>';
    });
    if (window.AMAnimations) window.AMAnimations.observe(document);

    /* FAQ accordion */
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach(function (other) {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = "0px";
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          panel.style.maxHeight = panel.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    /* Back to top */
    var topBtn = document.querySelector(".back-to-top");
    if (topBtn) {
      window.addEventListener("scroll", function () {
        topBtn.classList.toggle("show", window.scrollY > 600);
      }, { passive: true });
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* Custom cursor — desktop pointers only, off for reduced motion */
    var fine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduced) {
      var dot = document.createElement("div"); dot.className = "cursor-dot";
      var ring = document.createElement("div"); ring.className = "cursor-ring";
      document.body.appendChild(dot); document.body.appendChild(ring);
      document.body.classList.add("custom-cursor");
      var x = -100, y = -100, rx = -100, ry = -100;
      document.addEventListener("mousemove", function (e) {
        x = e.clientX; y = e.clientY;
        dot.style.left = x + "px"; dot.style.top = y + "px";
      });
      (function loop() {
        rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
        ring.style.left = rx + "px"; ring.style.top = ry + "px";
        requestAnimationFrame(loop);
      })();
      document.addEventListener("mouseover", function (e) {
        var hot = e.target.closest("a, button, input, select, textarea, .filter-btn");
        ring.style.width = hot ? "54px" : "36px";
        ring.style.height = hot ? "54px" : "36px";
      });
    }
  });
})();
