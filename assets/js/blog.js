/* Blog: listing (featured, search, category filters, pagination)
   and article page, both rendered from the store in data.js. */
(function () {
  "use strict";
  var esc = function (s) { return window.AM.esc(s); };
  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function card(post) {
    return '<article class="project-card reveal visible">' +
      '<div class="project-media"><img src="' + esc(window.AM.asset(post.image)) + '" alt="' +
      esc(post.title) + '" loading="lazy" width="800" height="560"></div>' +
      '<div class="project-body"><div class="project-meta"><span class="chip">' + esc(post.category) +
      '</span><span class="project-year">' + esc(fmtDate(post.date)) + "</span></div>" +
      "<h3>" + esc(post.title) + "</h3><p>" + esc(post.excerpt) + "</p>" +
      '<div class="post-meta"><span>By ' + esc(post.author) + "</span><span>" + esc(post.readingTime) +
      '</span></div><a class="btn btn-outline btn-small" href="blog-details.html?id=' +
      encodeURIComponent(post.id) + '">Read Article</a></div></article>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var posts = window.AMStore.get("blog").slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });

    /* ---------- Listing page ---------- */
    var grid = document.querySelector("[data-render='blog-grid']");
    if (grid) {
      var featuredWrap = document.querySelector("[data-render='blog-featured']");
      var filterBar = document.querySelector("[data-blog-filters]");
      var search = document.querySelector("[data-blog-search]");
      var pager = document.querySelector("[data-blog-pagination]");
      var PER_PAGE = 2, page = 1, category = "All", query = "";

      /* Build category filter buttons from the data */
      var cats = ["All"];
      posts.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
      if (filterBar) {
        filterBar.innerHTML = cats.map(function (c) {
          return '<button type="button" class="filter-btn' + (c === "All" ? " active" : "") +
            '" data-category="' + esc(c) + '">' + (c === "All" ? "All Articles" : esc(c)) + "</button>";
        }).join("");
        filterBar.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-category]");
          if (!btn) return;
          category = btn.getAttribute("data-category"); page = 1;
          filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
            b.classList.toggle("active", b === btn);
          });
          render();
        });
      }
      if (search) search.addEventListener("input", function () {
        query = search.value.trim().toLowerCase(); page = 1; render();
      });

      function render() {
        var plain = category === "All" && !query;
        var featured = plain && posts.length ? posts[0] : null;
        if (featuredWrap) {
          featuredWrap.innerHTML = featured ?
            '<article class="featured-post"><img src="' + esc(window.AM.asset(featured.image)) +
            '" alt="' + esc(featured.title) + '" width="800" height="560"><div class="featured-body">' +
            '<div class="post-meta"><span class="chip">Featured</span><span class="chip">' +
            esc(featured.category) + "</span></div><h2>" + esc(featured.title) + "</h2><p>" +
            esc(featured.excerpt) + '</p><div class="post-meta"><span>By ' + esc(featured.author) +
            "</span><span>" + esc(fmtDate(featured.date)) + "</span><span>" + esc(featured.readingTime) +
            '</span></div><div><a class="btn btn-primary" href="blog-details.html?id=' +
            encodeURIComponent(featured.id) + '">Read Featured Article</a></div></div></article>' : "";
        }
        var list = posts.filter(function (p) {
          if (featured && p.id === featured.id) return false;
          if (category !== "All" && p.category !== category) return false;
          if (query && (p.title + " " + p.excerpt + " " + p.category).toLowerCase().indexOf(query) === -1) return false;
          return true;
        });
        var pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
        if (page > pages) page = pages;
        var slice = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
        grid.innerHTML = slice.map(card).join("") ||
          '<p class="empty-note">No articles match your search. Try another keyword or category.</p>';
        if (pager) {
          var html = '<button type="button" class="page-btn" data-page="prev"' +
            (page === 1 ? " disabled" : "") + ">← Prev</button>";
          for (var i = 1; i <= pages; i++) {
            html += '<button type="button" class="page-btn' + (i === page ? " active" : "") +
              '" data-page="' + i + '">' + i + "</button>";
          }
          html += '<button type="button" class="page-btn" data-page="next"' +
            (page === pages ? " disabled" : "") + ">Next →</button>";
          pager.innerHTML = list.length ? html : "";
        }
      }
      if (pager) pager.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-page]");
        if (!btn || btn.disabled) return;
        var v = btn.getAttribute("data-page");
        page = v === "prev" ? page - 1 : v === "next" ? page + 1 : parseInt(v, 10);
        render();
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      render();
    }

    /* ---------- Article page ---------- */
    var article = document.querySelector("[data-render='blog-article']");
    if (article) {
      var id = new URLSearchParams(location.search).get("id");
      var post = posts.filter(function (p) { return p.id === id; })[0] || posts[0];
      if (!post) { article.innerHTML = '<p class="empty-note">Article not found.</p>'; return; }
      document.title = post.title + " — Hossain Imam Blog";
      var sections = post.sections && post.sections.length ? post.sections :
        [{ heading: "Introduction", paragraphs: [post.excerpt] }];
      var toc = sections.map(function (s, i) {
        return '<li><a href="#section-' + (i + 1) + '">' + esc(s.heading) + "</a></li>";
      }).join("");
      var body = sections.map(function (s, i) {
        return '<h2 id="section-' + (i + 1) + '">' + esc(s.heading) + "</h2>" +
          (s.paragraphs || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
      }).join("");
      var shareUrl = encodeURIComponent(location.href);
      var shareText = encodeURIComponent(post.title);
      article.innerHTML =
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / ' +
        '<a href="blog.html">Blog</a> / <span>' + esc(post.category) + "</span></nav>" +
        '<span class="chip">' + esc(post.category) + "</span><h1>" + esc(post.title) + "</h1>" +
        '<div class="author-row"><img src="assets/images/profile/avatar-1.svg" alt="Avatar of ' +
        esc(post.author) + '" width="52" height="52"><div><strong>' + esc(post.author) +
        "</strong><small>" + esc(fmtDate(post.date)) + " · " + esc(post.readingTime) + "</small></div></div>" +
        '<img class="article-hero-img" src="' + esc(window.AM.asset(post.image)) + '" alt="' +
        esc(post.title) + '" width="800" height="470">' +
        '<nav class="toc" aria-label="Table of contents"><h2>Table of Contents</h2><ol>' + toc + "</ol></nav>" +
        '<div class="article-body"><p>' + esc(post.excerpt) + "</p>" + body + "</div>" +
        '<div class="share-row"><strong>Share this article:</strong>' +
        '<a class="btn btn-outline btn-small" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' +
        shareText + "&url=" + shareUrl + '">Share on X</a>' +
        '<a class="btn btn-outline btn-small" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' +
        shareUrl + '">Share on LinkedIn</a>' +
        '<a class="btn btn-outline btn-small" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' +
        shareUrl + '">Share on Facebook</a>' +
        '<button type="button" class="btn btn-primary btn-small" data-copy-link>Copy Link</button></div>';
      var copyBtn = article.querySelector("[data-copy-link]");
      if (copyBtn) copyBtn.addEventListener("click", function () {
        var done = function () { copyBtn.textContent = "Link Copied ✓"; };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(location.href).then(done, done);
        } else { done(); }
      });
      var related = document.querySelector("[data-render='blog-related']");
      if (related) {
        var rel = posts.filter(function (p) { return p.id !== post.id; })
          .sort(function (a, b) {
            return (b.category === post.category) - (a.category === post.category);
          }).slice(0, 3);
        related.innerHTML = rel.map(card).join("");
      }
    }
  });
})();
