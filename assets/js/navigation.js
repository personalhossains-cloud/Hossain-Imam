/* Mobile navigation + active-link detection */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var burger = document.querySelector(".hamburger");
    var nav = document.querySelector(".main-nav");
    if (burger && nav) {
      function close() {
        nav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
      burger.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = nav.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) close();
      });
      document.addEventListener("click", function (e) {
        if (nav.classList.contains("open") && !nav.contains(e.target)) close();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") close();
      });
    }

    /* Active link: by page filename, then by section on the homepage */
    var page = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-list a");
    links.forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var target = href.split("#")[0] || "index.html";
      if (target === page && href.indexOf("#") === -1) a.classList.add("active");
    });
    if (page === "index.html" || page === "") {
      var sections = ["home", "services", "portfolio", "about", "pricing", "testimonials", "faq", "contact"];
      var byHash = {};
      links.forEach(function (a) {
        var h = (a.getAttribute("href") || "").split("#")[1];
        if (h) byHash[h] = a;
      });
      if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && byHash[entry.target.id]) {
              links.forEach(function (a) { a.classList.remove("active"); });
              byHash[entry.target.id].classList.add("active");
            }
          });
        }, { rootMargin: "-40% 0px -55% 0px" });
        sections.forEach(function (id) {
          var el = document.getElementById(id);
          if (el) observer.observe(el);
        });
      }
    }
  });
})();
