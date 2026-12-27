/* ============================================================
   Demo admin panel (frontend only)
   ------------------------------------------------------------
   Login is a VISUAL DEMO only — it is not real authentication
   and provides no security. Anyone with the files can open
   these pages. Content edits are saved to localStorage in
   this browser and reflected on the public pages.
   Image uploads are read as data URLs and stored in
   localStorage (small images only); permanent image hosting
   would require a backend or external service.
   Every destructive action asks for an explicit "Yes".
   ============================================================ */
(function () {
  "use strict";
  var DEMO_EMAIL = "demo@hossainimam.example";
  var DEMO_PASSWORD = "demo1234";
  var esc = function (s) { return window.AM.esc(s); };

  /* ---------- toast + confirm dialog ---------- */
  function toast(message) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = message;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 3200);
  }
  function confirmYes(title, message, onYes) {
    var backdrop = document.querySelector(".confirm-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "confirm-backdrop";
      backdrop.innerHTML = '<div class="confirm-box" role="alertdialog" aria-modal="true">' +
        "<h2></h2><p></p>" +
        '<div class="form-actions confirm-actions">' +
        '<button type="button" class="btn btn-outline" data-confirm-no>No, keep it</button>' +
        '<button type="button" class="btn btn-danger" data-confirm-yes>Yes, delete</button></div></div>';
      document.body.appendChild(backdrop);
    }
    backdrop.querySelector("h2").textContent = title;
    backdrop.querySelector("p").textContent = message;
    backdrop.classList.add("open");
    var yes = backdrop.querySelector("[data-confirm-yes]");
    var no = backdrop.querySelector("[data-confirm-no]");
    function cleanup() {
      backdrop.classList.remove("open");
      yes.onclick = no.onclick = backdrop.onclick = null;
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape") cleanup(); }
    yes.onclick = function () { cleanup(); onYes(); };
    no.onclick = cleanup;
    backdrop.onclick = function (e) { if (e.target === backdrop) cleanup(); };
    document.addEventListener("keydown", onKey);
    no.focus();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-admin-page") || "";

    /* ---------- login ---------- */
    if (page === "login") {
      var form = document.querySelector("[data-login-form]");
      var feedback = document.querySelector(".form-feedback");
      function enter() {
        sessionStorage.setItem("am-admin-demo", "1");
        location.href = "dashboard.html";
      }
      if (form) form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = form.querySelector("[name='email']").value.trim();
        var pass = form.querySelector("[name='password']").value;
        if (email === DEMO_EMAIL && pass === DEMO_PASSWORD) { enter(); return; }
        feedback.className = "form-feedback error";
        feedback.textContent = "Those demo credentials don't match. Use the demo login shown above.";
      });
      var demoBtn = document.querySelector("[data-enter-demo]");
      if (demoBtn) demoBtn.addEventListener("click", enter);
      return;
    }

    /* Demo gate: bounce to login if the demo session flag is absent.
       (Visual only — not security.) */
    if (!sessionStorage.getItem("am-admin-demo")) { location.href = "index.html"; return; }
    var logout = document.querySelector("[data-logout]");
    if (logout) logout.addEventListener("click", function () {
      sessionStorage.removeItem("am-admin-demo");
      location.href = "index.html";
    });

    var data = window.AMStore.getAll();
    function persist(message) {
      window.AMStore.save(data);
      toast(message || "Saved. The public site now shows your changes in this browser.");
    }

    /* ---------- dashboard ---------- */
    if (page === "dashboard") {
      var set = function (key, value) {
        var el = document.querySelector("[data-stat='" + key + "']");
        if (el) el.textContent = value;
      };
      set("projects", data.projects.length);
      set("services", data.services.length);
      set("blog", data.blog.length);
      set("testimonials", data.testimonials.length);
      var recent = document.querySelector("[data-recent-projects]");
      if (recent) recent.innerHTML = data.projects.slice(0, 4).map(function (p) {
        return "<tr><td>" + esc(p.title) + "</td><td>" + esc(p.category) + "</td><td>" + esc(p.year) + "</td></tr>";
      }).join("");
      var recentBlog = document.querySelector("[data-recent-blog]");
      if (recentBlog) recentBlog.innerHTML = data.blog.slice(0, 4).map(function (p) {
        return "<tr><td>" + esc(p.title) + "</td><td>" + esc(p.category) + "</td><td>" + esc(p.date) + "</td></tr>";
      }).join("");
      return;
    }

    /* ---------- generic CRUD pages ---------- */
    var CONFIG = {
      projects: {
        key: "projects", label: "Project",
        columns: ["Image", "Title", "Category", "Year", "Actions"],
        row: function (p) {
          return '<td><img src="' + esc(window.AM.asset(p.image)) + '" alt=""></td><td><strong>' +
            esc(p.title) + "</strong></td><td>" + esc(p.category) + "</td><td>" + esc(p.year) + "</td>";
        },
        fields: [
          { name: "title", label: "Project title", required: true },
          { name: "category", label: "Category", type: "select",
            options: ["Web Design", "UI/UX Design", "Branding", "Development"] },
          { name: "year", label: "Year" },
          { name: "image", label: "Image path or uploaded image", upload: true },
          { name: "description", label: "Short description", type: "textarea", required: true },
          { name: "details", label: "Full details (modal)", type: "textarea" },
          { name: "features", label: "Features (one per line)", type: "textarea", lines: true }
        ]
      },
      services: {
        key: "services", label: "Service",
        columns: ["Service", "Description", "Actions"],
        row: function (s) {
          return "<td><strong>" + esc(s.name) + "</strong></td><td>" + esc(s.description) + "</td>";
        },
        fields: [
          { name: "name", label: "Service name", required: true },
          { name: "icon", label: "Icon", type: "select", options: ["layers", "code", "pen", "spark"] },
          { name: "description", label: "Description", type: "textarea", required: true },
          { name: "features", label: "Features (one per line)", type: "textarea", lines: true }
        ]
      },
      pricing: {
        key: "pricing", label: "Pricing plan",
        columns: ["Plan", "Price", "Featured", "Actions"],
        row: function (p) {
          return "<td><strong>" + esc(p.name) + "</strong></td><td>$" + Number(p.price).toLocaleString() +
            "</td><td>" + (p.featured ? "Yes" : "No") + "</td>";
        },
        fields: [
          { name: "name", label: "Plan name", required: true },
          { name: "price", label: "Price (USD)", type: "number", required: true },
          { name: "period", label: "Period (e.g. per project)" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "features", label: "Features (one per line)", type: "textarea", lines: true },
          { name: "featured", label: "Highlight as featured (deep green)", type: "checkbox" }
        ]
      },
      testimonials: {
        key: "testimonials", label: "Testimonial",
        columns: ["Client", "Company", "Rating", "Actions"],
        row: function (t) {
          return "<td><strong>" + esc(t.name) + "</strong><br><small>" + esc(t.position) +
            "</small></td><td>" + esc(t.company) + "</td><td>" + window.AM.stars(t.rating) + "</td>";
        },
        fields: [
          { name: "name", label: "Client name", required: true },
          { name: "position", label: "Position" },
          { name: "company", label: "Company" },
          { name: "rating", label: "Rating (1–5)", type: "number" },
          { name: "avatar", label: "Avatar path or uploaded image", upload: true },
          { name: "review", label: "Review", type: "textarea", required: true }
        ]
      },
      blog: {
        key: "blog", label: "Blog post",
        columns: ["Image", "Title", "Category", "Date", "Actions"],
        row: function (p) {
          return '<td><img src="' + esc(window.AM.asset(p.image)) + '" alt=""></td><td><strong>' +
            esc(p.title) + "</strong></td><td>" + esc(p.category) + "</td><td>" + esc(p.date) + "</td>";
        },
        fields: [
          { name: "title", label: "Article title", required: true },
          { name: "category", label: "Category" },
          { name: "author", label: "Author" },
          { name: "date", label: "Publication date", type: "date" },
          { name: "readingTime", label: "Reading time (e.g. 5 min read)" },
          { name: "image", label: "Image path or uploaded image", upload: true },
          { name: "excerpt", label: "Excerpt", type: "textarea", required: true },
          { name: "bodyText", label: "Article body (blank line = new paragraph)", type: "textarea" }
        ]
      }
    };

    if (CONFIG[page]) {
      var cfg = CONFIG[page];
      var tbody = document.querySelector("[data-admin-rows]");
      var formWrap = document.querySelector("[data-admin-form-wrap]");
      var form = document.querySelector("[data-admin-form]");
      var formTitle = document.querySelector("[data-admin-form-title]");
      var editingId = null;

      /* Build the form fields from config */
      form.innerHTML = cfg.fields.map(function (f) {
        var id = "field-" + f.name;
        var control;
        if (f.type === "textarea") {
          control = '<textarea id="' + id + '" name="' + f.name + '"' + (f.required ? " required" : "") + "></textarea>";
        } else if (f.type === "select") {
          control = '<select id="' + id + '" name="' + f.name + '">' + f.options.map(function (o) {
            return '<option value="' + esc(o) + '">' + esc(o) + "</option>";
          }).join("") + "</select>";
        } else if (f.type === "checkbox") {
          control = '<input id="' + id + '" name="' + f.name + '" type="checkbox">';
        } else {
          control = '<input id="' + id + '" name="' + f.name + '" type="' + (f.type || "text") + '"' +
            (f.required ? " required" : "") + ">";
        }
        var upload = f.upload ?
          '<input type="file" accept="image/*" data-upload-for="' + f.name + '" aria-label="Upload image for ' + esc(f.label) + '">' +
          '<img class="upload-preview" data-preview-for="' + f.name + '" alt="Upload preview">' +
          '<small class="form-note">Uploads are previewed and stored as data in this browser only (localStorage). ' +
          "Permanent image hosting requires a backend or external service.</small>" : "";
        return '<div class="field full"><label for="' + id + '">' + esc(f.label) + "</label>" + control + upload + "</div>";
      }).join("") +
        '<div class="field full form-actions"><button type="submit" class="btn btn-primary">Save ' +
        esc(cfg.label) + '</button><button type="button" class="btn btn-outline" data-cancel-edit>Cancel</button></div>';

      /* Image upload -> data URL preview + value */
      form.querySelectorAll("[data-upload-for]").forEach(function (input) {
        input.addEventListener("change", function () {
          var file = input.files && input.files[0];
          if (!file) return;
          if (file.size > 700 * 1024) {
            toast("That image is large for localStorage (keep under ~700 KB). It may not save.");
          }
          var reader = new FileReader();
          reader.onload = function () {
            var name = input.getAttribute("data-upload-for");
            form.querySelector("[name='" + name + "']").value = reader.result;
            var preview = form.querySelector("[data-preview-for='" + name + "']");
            preview.src = reader.result;
            preview.classList.add("show");
          };
          reader.readAsDataURL(file);
        });
      });

      function renderRows() {
        tbody.innerHTML = data[cfg.key].map(function (item) {
          return "<tr>" + cfg.row(item) + '<td><div class="row-actions">' +
            '<button type="button" class="btn-mini" data-edit="' + esc(item.id) + '">Edit</button>' +
            '<button type="button" class="btn-mini danger" data-delete="' + esc(item.id) + '">Delete</button>' +
            "</div></td></tr>";
        }).join("") || '<tr><td colspan="' + cfg.columns.length + '">Nothing here yet. Add your first ' +
          esc(cfg.label.toLowerCase()) + " below.</td></tr>";
      }
      function resetForm() {
        editingId = null;
        form.reset();
        form.querySelectorAll(".upload-preview").forEach(function (p) { p.classList.remove("show"); p.removeAttribute("src"); });
        formTitle.textContent = "Add " + cfg.label;
      }
      tbody.addEventListener("click", function (e) {
        var editBtn = e.target.closest("[data-edit]");
        var delBtn = e.target.closest("[data-delete]");
        if (editBtn) {
          var item = data[cfg.key].filter(function (i) { return i.id === editBtn.getAttribute("data-edit"); })[0];
          if (!item) return;
          editingId = item.id;
          cfg.fields.forEach(function (f) {
            var field = form.querySelector("[name='" + f.name + "']");
            if (!field) return;
            if (f.type === "checkbox") field.checked = !!item[f.name];
            else if (f.lines) field.value = (item[f.name] || []).join("\n");
            else if (f.name === "bodyText") {
              field.value = (item.sections || []).map(function (s) {
                return (s.paragraphs || []).join("\n\n");
              }).join("\n\n");
            } else field.value = item[f.name] == null ? "" : item[f.name];
            if (f.upload && item[f.name]) {
              var preview = form.querySelector("[data-preview-for='" + f.name + "']");
              preview.src = window.AM.asset(item[f.name]);
              preview.classList.add("show");
            }
          });
          formTitle.textContent = "Edit " + cfg.label;
          formWrap.scrollIntoView({ behavior: "smooth" });
        }
        if (delBtn) {
          var target = data[cfg.key].filter(function (i) { return i.id === delBtn.getAttribute("data-delete"); })[0];
          var name = target ? (target.title || target.name || cfg.label) : cfg.label;
          confirmYes("Delete this " + cfg.label.toLowerCase() + "?",
            '“' + name + '” will be removed from the demo data in this browser. This cannot be undone.',
            function () {
              data[cfg.key] = data[cfg.key].filter(function (i) { return i.id !== delBtn.getAttribute("data-delete"); });
              persist(cfg.label + " deleted.");
              renderRows(); resetForm();
            });
        }
      });
      form.querySelector("[data-cancel-edit]").addEventListener("click", resetForm);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var item = editingId ?
          data[cfg.key].filter(function (i) { return i.id === editingId; })[0] :
          { id: window.AMStore.newId(cfg.key) };
        cfg.fields.forEach(function (f) {
          var field = form.querySelector("[name='" + f.name + "']");
          if (f.type === "checkbox") item[f.name] = field.checked;
          else if (f.lines) item[f.name] = field.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
          else if (f.type === "number") item[f.name] = Number(field.value) || 0;
          else if (f.name === "bodyText") {
            var paras = field.value.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
            item.sections = [{ heading: "Introduction", paragraphs: paras.length ? paras : [item.excerpt || ""] }];
          } else item[f.name] = field.value.trim();
        });
        if (cfg.key === "pricing" && item.featured) {
          data.pricing.forEach(function (p) { if (p !== item) p.featured = false; });
        }
        if (cfg.key === "testimonials") item.rating = Math.min(5, Math.max(1, item.rating || 5));
        if (!editingId) data[cfg.key].push(item);
        try { persist(cfg.label + (editingId ? " updated." : " added.")); }
        catch (err) { toast("Could not save — localStorage may be full (large image?)."); return; }
        renderRows(); resetForm();
      });
      renderRows(); resetForm();
      return;
    }

    /* ---------- settings ---------- */
    if (page === "settings") {
      var sForm = document.querySelector("[data-settings-form]");
      if (sForm) {
        Object.keys(data.settings).forEach(function (key) {
          var field = sForm.querySelector("[name='" + key + "']");
          if (field) field.value = data.settings[key];
        });
        sForm.addEventListener("submit", function (e) {
          e.preventDefault();
          Object.keys(data.settings).forEach(function (key) {
            var field = sForm.querySelector("[name='" + key + "']");
            if (field) data.settings[key] = field.value.trim();
          });
          persist("Website settings saved — public pages updated in this browser.");
        });
      }
      var resetBtn = document.querySelector("[data-reset-data]");
      if (resetBtn) resetBtn.addEventListener("click", function () {
        confirmYes("Reset all demo data?",
          "All admin edits stored in this browser will be removed and the original demo content restored.",
          function () {
            window.AMStore.reset();
            toast("Demo data reset to defaults.");
            setTimeout(function () { location.reload(); }, 700);
          });
      });
    }
  });
})();
