/* Projects: render from store, category filtering, details modal */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.querySelector("[data-render='projects']");
    if (!grid) return;
    var projects = window.AMStore.get("projects");
    var esc = window.AM.esc;

    grid.innerHTML = projects.map(function (p) {
      return '<article class="project-card reveal" data-category="' + esc(p.category) + '">' +
        '<div class="project-media"><img src="' + esc(window.AM.asset(p.image)) + '" alt="' +
        esc(p.title) + ' project preview" loading="lazy" width="800" height="560"></div>' +
        '<div class="project-body"><div class="project-meta"><span class="chip">' + esc(p.category) +
        '</span><span class="project-year">' + esc(p.year) + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.description) + "</p>" +
        '<button type="button" class="btn btn-outline btn-small" data-view-project="' + esc(p.id) +
        '">View Project</button></div></article>';
    }).join("") || '<p class="empty-note">No projects yet — add some in the demo admin.</p>';
    if (window.AMAnimations) window.AMAnimations.observe(grid);

    /* Filtering (no page reload) */
    var filterBar = document.querySelector(".filter-bar[data-project-filters]");
    if (filterBar) {
      filterBar.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterBar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var wanted = btn.getAttribute("data-filter");
        var visible = 0;
        grid.querySelectorAll(".project-card").forEach(function (card) {
          var show = wanted === "All" || card.getAttribute("data-category") === wanted;
          card.classList.toggle("hide", !show);
          if (show) { visible++; card.classList.add("visible"); }
        });
        var note = grid.querySelector(".filter-empty");
        if (!visible && !note) {
          note = document.createElement("p");
          note.className = "empty-note filter-empty";
          note.textContent = "No projects in this category yet.";
          grid.appendChild(note);
        } else if (visible && note) { note.remove(); }
      });
    }

    /* Details modal */
    var backdrop = document.querySelector(".modal-backdrop");
    if (!backdrop) return;
    var lastFocus = null;
    function closeModal() {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    function openModal(project) {
      backdrop.querySelector(".modal-content").innerHTML =
        '<img class="hero-img" src="' + esc(window.AM.asset(project.image)) + '" alt="' +
        esc(project.title) + ' project preview" width="800" height="460">' +
        '<div class="modal-body"><div class="project-meta"><span class="chip">' + esc(project.category) +
        '</span><span class="project-year">' + esc(project.year) + "</span></div>" +
        "<h3>" + esc(project.title) + "</h3><p>" + esc(project.details || project.description) + "</p>" +
        '<ul class="tick-list">' + (project.features || []).map(function (f) {
          return "<li>" + esc(f) + "</li>";
        }).join("") + "</ul>" +
        '<div class="modal-actions"><a class="btn btn-primary" href="contact.html?service=' +
        encodeURIComponent(project.category) + '">Start a similar project</a>' +
        '<button type="button" class="btn btn-outline" data-close-modal>Close</button></div></div>';
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      var closeBtn = backdrop.querySelector(".modal-close");
      if (closeBtn) closeBtn.focus();
    }
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-view-project]");
      if (!btn) return;
      lastFocus = btn;
      var project = projects.filter(function (p) { return p.id === btn.getAttribute("data-view-project"); })[0];
      if (project) openModal(project);
    });
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop || e.target.closest("[data-close-modal]") || e.target.closest(".modal-close")) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });
  });
})();
