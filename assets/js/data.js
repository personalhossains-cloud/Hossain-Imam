/* ============================================================
   Hossain Imam — website content + localStorage store
   ------------------------------------------------------------
   The public site renders from this data. Hossain Imam's admin panel
   saves edits to localStorage (key below); when saved data
   exists it overrides these defaults, so admin changes show
   on the public pages in the same browser.
   There is NO backend or database: data lives only in this
   browser and can be reset from Admin > Settings.
   ============================================================ */
(function () {
  "use strict";
  var STORAGE_KEY = "hossain-imam-data-v3";
  var DEFAULTS = {
  "settings": {
    "siteName": "Hossain Imam",
    "ownerName": "Hossain Imam",
    "title": "Creative Designer & Web Developer",
    "tagline": "Designing Digital Experiences That Make Brands Stand Out.",
    "heroHeading": "Crafting Digital Experiences That Make Brands Stand Out.",
    "heroText": "I'm Hossain Imam, a creative designer and web developer helping ambitious brands build beautiful, functional, and meaningful digital experiences.",
    "email": "personalhossains@gmail.com",
    "whatsapp": "8801709038457",
    "location": "Remote — working worldwide",
    "footerText": "Hossain Imam is a creative designer and web developer crafting fresh, human-centred digital experiences."
  },
  "services": [
    {
      "id": "ui-ux",
      "icon": "layers",
      "name": "UI/UX Design",
      "description": "Research-led interfaces that feel effortless — clear flows, thoughtful hierarchy, and details users notice for the right reasons.",
      "features": [
        "User research & flows",
        "Wireframes & prototypes",
        "Design systems"
      ]
    },
    {
      "id": "web",
      "icon": "code",
      "name": "Web Design & Development",
      "description": "Fast, responsive websites built with clean semantic code, from landing pages to complete marketing sites.",
      "features": [
        "Responsive layouts",
        "HTML5, CSS3 & JavaScript",
        "Performance & SEO basics"
      ]
    },
    {
      "id": "brand",
      "icon": "pen",
      "name": "Brand Identity",
      "description": "Distinctive visual identities — logo, colour, and typography systems that make your brand instantly recognisable.",
      "features": [
        "Logo & visual identity",
        "Colour & type systems",
        "Brand guidelines"
      ]
    },
    {
      "id": "motion",
      "icon": "spark",
      "name": "Motion & Interaction",
      "description": "Subtle animation and micro-interactions that guide attention, explain change, and make products feel alive.",
      "features": [
        "Micro-interactions",
        "Scroll & page animation",
        "Interactive prototypes"
      ]
    }
  ],
  "projects": [
    {
      "id": "greenleaf",
      "title": "GreenLeaf E-Commerce",
      "category": "Web Design",
      "year": "2025",
      "image": "assets/images/projects/project-1.svg",
      "description": "A fresh online store for an organic food brand, with a calm green palette and a checkout flow that lifted conversions.",
      "details": "GreenLeaf needed an online shop that felt as natural as its products. We redesigned the catalogue, simplified checkout to three steps, and built a lightweight static frontend that loads in under a second.",
      "features": [
        "Product catalogue & filtering",
        "Three-step checkout",
        "Mobile-first responsive design"
      ]
    },
    {
      "id": "finova",
      "title": "Finova Dashboard",
      "category": "UI/UX Design",
      "year": "2025",
      "image": "assets/images/projects/project-2.svg",
      "description": "A finance analytics dashboard that turns dense data into clear, glanceable insight for busy teams.",
      "details": "Finova's users were drowning in tables. We rebuilt the dashboard around the five numbers that matter most, with drill-down charts and a design system the in-house team still uses today.",
      "features": [
        "Data visualisation",
        "Component design system",
        "Accessibility audit"
      ]
    },
    {
      "id": "bloom",
      "title": "Bloom Creative",
      "category": "Branding",
      "year": "2024",
      "image": "assets/images/projects/project-3.svg",
      "description": "A complete identity for a boutique creative agency — logo, palette, typography, and stationery.",
      "details": "Bloom Creative wanted to look established without looking corporate. The identity pairs a soft botanical mark with confident type, rolled out across print, social, and web.",
      "features": [
        "Logo & identity system",
        "Brand guidelines",
        "Social media templates"
      ]
    },
    {
      "id": "travelmate",
      "title": "TravelMate",
      "category": "Web Design",
      "year": "2024",
      "image": "assets/images/projects/project-4.svg",
      "description": "A travel planning site with destination guides, itinerary building, and booking-ready landing pages.",
      "details": "TravelMate combines editorial destination guides with a simple itinerary builder. Large photography, clear pricing, and fast pages keep travellers planning instead of waiting.",
      "features": [
        "Destination guide templates",
        "Itinerary builder UI",
        "SEO landing pages"
      ]
    },
    {
      "id": "taskflow",
      "title": "TaskFlow App",
      "category": "UI/UX Design",
      "year": "2024",
      "image": "assets/images/projects/project-5.svg",
      "description": "A task management app designed around focus: one list, one priority, zero clutter.",
      "details": "TaskFlow strips project management back to essentials. We prototyped and tested three navigation models before landing on a single-focus home screen users loved in testing.",
      "features": [
        "UX research & testing",
        "Interactive prototype",
        "iOS & Android UI kit"
      ]
    },
    {
      "id": "studionova",
      "title": "Studio Nova",
      "category": "Development",
      "year": "2023",
      "image": "assets/images/projects/project-6.svg",
      "description": "A portfolio site for a photography studio with gallery filtering and a booking enquiry flow.",
      "details": "Studio Nova needed galleries that load fast despite huge images. We built a static site with responsive images, category filtering, and a simple enquiry form that feeds straight to email.",
      "features": [
        "Gallery filtering",
        "Responsive image delivery",
        "Booking enquiry form"
      ]
    }
  ],
  "pricing": [
    {
      "id": "starter",
      "name": "Starter",
      "price": 299,
      "period": "per project",
      "description": "Perfect for a small site that needs to look professional, fast.",
      "featured": false,
      "features": [
        "Up to 3 Pages",
        "Responsive Design",
        "Basic SEO",
        "Contact Form Design",
        "2 Revisions"
      ]
    },
    {
      "id": "professional",
      "name": "Professional",
      "price": 699,
      "period": "per project",
      "description": "Our most popular package for growing brands that want more.",
      "featured": true,
      "features": [
        "Up to 8 Pages",
        "Premium UI/UX",
        "Responsive Development",
        "SEO Setup",
        "Speed Optimization",
        "5 Revisions"
      ]
    },
    {
      "id": "premium",
      "name": "Premium",
      "price": 1299,
      "period": "per project",
      "description": "A complete, custom experience with room to grow.",
      "featured": false,
      "features": [
        "Up to 15 Pages",
        "Custom Design",
        "Advanced Animations",
        "Premium SEO",
        "Performance Optimization",
        "Extended Support"
      ]
    }
  ],
  "testimonials": [
    {
      "id": "sarah",
      "name": "Sarah Johnson",
      "position": "Marketing Director",
      "company": "GreenLeaf Organics",
      "avatar": "assets/images/clients/client-1.svg",
      "rating": 5,
      "review": "Hossain rebuilt our online store and it finally feels like our brand — fresh, calm, and easy to buy from. Sales from mobile doubled within two months."
    },
    {
      "id": "daniel",
      "name": "Daniel Wilson",
      "position": "Product Manager",
      "company": "Finova",
      "avatar": "assets/images/clients/client-2.svg",
      "rating": 5,
      "review": "The dashboard redesign was the smoothest project we've run. Clear communication, thoughtful design decisions, and a system our team still builds on."
    },
    {
      "id": "emily",
      "name": "Emily Carter",
      "position": "Founder",
      "company": "Bloom Creative",
      "avatar": "assets/images/clients/client-3.svg",
      "rating": 5,
      "review": "From logo to launch, everything felt considered. Clients now mention our branding unprompted — that never happened before working with Hossain Imam."
    }
  ],
  "blog": [
    {
        "id": "three-years-freelance-lessons",
        "title": "What Three Years of Freelance Design and Video Editing Taught Me",
        "category": "UI/UX Design",
        "author": "Hossain Imam",
        "date": "2026-12-29",
        "readingTime": "5 min read",
        "image": "assets/images/blog/blog-2.svg",
        "excerpt": "Three years of freelancing from Natore taught me that good design is not decoration — it is clarity, honesty, and work a client can actually use.",
        "sections": [
            {
                "heading": "Clarity beats decoration",
                "paragraphs": [
                    "When I started freelancing in 2023, I thought a beautiful screen was the whole job. Three years of UI/UX design and video editing taught me something simpler: if a visitor cannot tell what to do next within a few seconds, the design is not finished, no matter how good it looks.",
                    "Now I start every project by asking what the page, app, or video must help someone do. The colours, layout, and animation come after that answer, not before it."
                ]
            },
            {
                "heading": "Real content makes real design",
                "paragraphs": [
                    "Placeholder text and stock images can make any layout look clean. Real names, real photos, real prices, and real contact details are harder — they are uneven, sometimes long, and always honest. That is exactly why they work.",
                    "Building my own portfolio taught me this again. Replacing demo content with my real photo, my real email, and my true three years of experience made the site smaller in claims and stronger in trust."
                ]
            },
            {
                "heading": "Video taught me pacing",
                "paragraphs": [
                    "Video editing changed how I design interfaces. A cut that arrives half a second late feels wrong; so does a button that responds slowly, a form that stays silent, or a page that loads without feedback.",
                    "Good pacing is respect for the other person's time. In design and in video, I now check every transition and ask: does this help the story move, or is it only showing off?"
                ]
            },
            {
                "heading": "Small, honest, finished",
                "paragraphs": [
                    "The biggest lesson is to finish small and honest rather than promise big and vague. A fast static website, a clear CV, a blog post that says something true — these compound.",
                    "If you are building your first portfolio or business website, start with what is real about your work today. You can grow the claims as the work grows. That is the standard I am holding my own site to, and it is the standard I bring to client work."
                ]
            }
        ]
    },
    {
      "id": "ui-ux-principles",
      "title": "10 UI/UX Design Principles Every Designer Should Know",
      "category": "UI/UX Design",
      "author": "Hossain Imam",
      "date": "2025-11-18",
      "readingTime": "6 min read",
      "image": "assets/images/blog/blog-1.svg",
      "excerpt": "Good interfaces are not accidents. These ten principles — from hierarchy to feedback — are the ones I return to on every project.",
      "sections": [
        {
          "heading": "Start with hierarchy",
          "paragraphs": [
            "Every screen answers one question first: what matters most here? Size, weight, colour, and spacing should make that answer obvious within a second. If everything is bold, nothing is.",
            "A practical test: squint at your design. The most important element should still be the first thing you see."
          ]
        },
        {
          "heading": "Give feedback for every action",
          "paragraphs": [
            "Buttons should respond, forms should explain, and loading states should reassure. Silence after a click is the fastest way to make users click twice — or leave.",
            "Feedback does not need to be fancy. A colour change, a spinner, or a short message is usually enough."
          ]
        },
        {
          "heading": "Design for real content",
          "paragraphs": [
            "Lorem ipsum hides problems. Real names are long, real prices have decimals, and real users write paragraphs in comment boxes. Design with realistic content from day one and your layouts will survive launch."
          ]
        }
      ]
    },
    {
      "id": "professional-website",
      "title": "How to Build a Professional Business Website",
      "category": "Web Design",
      "author": "Hossain Imam",
      "date": "2025-10-27",
      "readingTime": "7 min read",
      "image": "assets/images/blog/blog-2.svg",
      "excerpt": "A professional website is part strategy, part design, part engineering. Here is the order I tackle them in — and why it matters.",
      "sections": [
        {
          "heading": "Decide the one job of the site",
          "paragraphs": [
            "Before colours or layouts, write down the single action the site exists to drive: enquiries, bookings, or sales. Every page should make that action easier.",
            "Sites that try to do everything usually do nothing well. Focus is a feature."
          ]
        },
        {
          "heading": "Structure before styling",
          "paragraphs": [
            "Sitemap first, wireframes second, visuals third. When the structure is right, design decisions get easier and development gets faster."
          ]
        },
        {
          "heading": "Launch is the starting line",
          "paragraphs": [
            "Measure enquiries, watch where visitors drop off, and improve one page at a time. A website is a product, not a poster."
          ]
        }
      ]
    },
    {
      "id": "responsive-design",
      "title": "Why Responsive Design Matters",
      "category": "Development",
      "author": "Hossain Imam",
      "date": "2025-10-06",
      "readingTime": "5 min read",
      "image": "assets/images/blog/blog-3.svg",
      "excerpt": "Most of your visitors are on a phone. Responsive design is not a nice-to-have — it is the difference between a customer and a bounce.",
      "sections": [
        {
          "heading": "Mobile is the majority",
          "paragraphs": [
            "For most local and consumer businesses, well over half of visits now come from phones. If your site is awkward on mobile, it is awkward for most of your audience."
          ]
        },
        {
          "heading": "One site, every screen",
          "paragraphs": [
            "Responsive design serves one codebase that adapts from a 320px phone to a widescreen monitor. That means one set of content to maintain and no separate mobile site drifting out of date."
          ]
        },
        {
          "heading": "Search engines notice",
          "paragraphs": [
            "Google indexes the mobile version of your site first. Fast, readable, tap-friendly pages are rewarded; pinch-and-zoom pages are not."
          ]
        }
      ]
    },
    {
      "id": "future-web-design",
      "title": "The Future of Creative Web Design",
      "category": "Trends",
      "author": "Hossain Imam",
      "date": "2025-09-15",
      "readingTime": "6 min read",
      "image": "assets/images/blog/blog-4.svg",
      "excerpt": "Bold type, expressive motion, and AI-assisted workflows — a look at where creative web design is heading next.",
      "sections": [
        {
          "heading": "Typography takes the lead",
          "paragraphs": [
            "Variable fonts and huge, confident headlines are replacing stock-photo heroes. Type is becoming the imagery."
          ]
        },
        {
          "heading": "Motion with meaning",
          "paragraphs": [
            "Animation is moving from decoration to explanation: transitions that show where things came from and where they went. The best motion is barely noticed — it just feels clear."
          ]
        },
        {
          "heading": "AI as a sketching partner",
          "paragraphs": [
            "AI tools are great at first drafts and variations. The designer's job is shifting toward taste, strategy, and the final 20 percent that makes work feel human."
          ]
        }
      ]
    },
    {
      "id": "brand-colors",
      "title": "Choosing the Right Colors for Your Brand",
      "category": "Branding",
      "author": "Hossain Imam",
      "date": "2025-08-25",
      "readingTime": "5 min read",
      "image": "assets/images/blog/blog-5.svg",
      "excerpt": "Colour is the fastest signal your brand sends. How to pick a palette that is distinctive, accessible, and easy to live with.",
      "sections": [
        {
          "heading": "Start with one hero colour",
          "paragraphs": [
            "Pick a single primary colour that carries your personality, then build tints and shades around it. One strong colour beats five competing ones."
          ]
        },
        {
          "heading": "Check contrast early",
          "paragraphs": [
            "Beautiful palettes fail when text becomes unreadable. Test foreground/background pairs against WCAG contrast ratios before you fall in love with a combination."
          ]
        },
        {
          "heading": "Test in the real world",
          "paragraphs": [
            "Print it, shrink it to a favicon, put it on a phone in sunlight. A palette that survives those tests will survive your customers."
          ]
        }
      ]
    }
  ]
};

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULTS);
      var saved = JSON.parse(raw);
      var merged = clone(DEFAULTS);
      ["services", "projects", "pricing", "testimonials", "blog"].forEach(function (k) {
        if (Array.isArray(saved[k])) merged[k] = saved[k];
      });
      if (saved.settings) merged.settings = Object.assign(merged.settings, saved.settings);
      if (/\.example$/i.test(merged.settings.email || "")) merged.settings.email = DEFAULTS.settings.email;
      return merged;
    } catch (e) { return clone(DEFAULTS); }
  }

  window.AMStore = {
    defaults: DEFAULTS,
    getAll: load,
    get: function (key) { return load()[key]; },
    save: function (data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); },
    saveKey: function (key, value) { var d = load(); d[key] = value; this.save(d); },
    reset: function () { localStorage.removeItem(STORAGE_KEY); },
    newId: function (prefix) { return prefix + "-" + Date.now().toString(36); }
  };

  /* Small shared helpers used by the other scripts */
  window.AM = {
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    stars: function (n) {
      var out = "";
      for (var i = 0; i < 5; i++) out += i < (n || 5) ? "★" : "☆";
      return out;
    },
    /* Prefix paths stored relative to site root when on admin pages */
    asset: function (path) {
      if (!path) return "";
      if (/^(https?:|data:|\/)/.test(path)) return path;
      var base = /\/admin\//.test(location.pathname) ? "../" : "";
      return base + path;
    },
    icons: {
      layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
      code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
      pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
      spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
      briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>'
    }
  };
})();
