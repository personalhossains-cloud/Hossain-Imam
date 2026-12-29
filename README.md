# Hossain Imam — Hossain Imam Portfolio

A premium green & white personal portfolio website built with **HTML5, CSS3, and
vanilla JavaScript only**. No PHP, MySQL, Node.js, frameworks, or build tools.
All content is fictional demo content.

## How to run

**Option A — VS Code Live Server (recommended for editing)**

1. Open the `hossain-imam-portfolio` folder in VS Code.
2. Install the *Live Server* extension if you don't have it.
3. Right-click `index.html` → **Open with Live Server**.

**Option B — any static hosting**

Upload the whole `hossain-imam-portfolio` folder to Netlify, Vercel, GitHub Pages,
Cloudflare Pages, or any web host's public directory. No build step is needed.

**Option C — just open it**

Double-click `index.html`. Everything works from the filesystem too, although a
local server gives the most realistic behaviour.

The only external request is Google Fonts (Manrope + Inter), with system-font
fallbacks if you are offline. All images are local SVG placeholders.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, services, projects, about, pricing, testimonials, FAQ, CTA, contact |
| `about.html` / `services.html` / `portfolio.html` / `pricing.html` / `contact.html` | Full inner pages reusing the same design system |
| `blog.html` | Blog listing: featured article, search, category filters, pagination |
| `blog-details.html?id=<slug>` | Article page with table of contents, related posts, share links |
| `admin/index.html` | Hossain Imam admin login |

## Admin panel (Hossain Imam)

- URL: `admin/index.html`
- Admin email: `personalhossains@gmail.com`
- Admin password: the one set in `assets/js/admin.js` (change it there; it is visible in the source, so treat it as a simple gate, not security).

> **This login is a simple browser gate only.** It is not real authentication and
> provides no security — there is no backend, so anyone with these files can
> open the admin pages. Never put real private data in it.

The admin can add/edit/delete projects, services, pricing plans, testimonials,
and blog posts, and edit website text/settings. Every delete asks for an
explicit **Yes** confirmation first.

## How content storage works (localStorage)

- Default demo content lives in `assets/js/data.js`.
- Admin edits are saved to the browser's **localStorage** (key
  `hossain-imam-data-v3`) and immediately reflected on the public pages **in the
  same browser**.
- Edits do **not** sync to other browsers, devices, or visitors. Clearing site
  data, or **Admin → Settings → Reset All Website Data**, restores the defaults.
- Theme choice is stored separately (`hi-theme`).
- Image uploads in the admin are previewed and stored as data URLs in
  localStorage, so keep them small (under ~700 KB). Permanent image hosting
  requires a backend or an external image service.

To make content changes permanent for everyone, edit the defaults in
`assets/js/data.js` and re-upload the site.

## Contact form honesty note

There is no server, so the contact form does not pretend to deliver messages.
**Send via Email** opens the visitor's email app (`mailto:`) with the message
pre-filled; **Send via WhatsApp** opens WhatsApp the same way. The visitor
presses Send in their own app.

## Customising

1. **Contact details:** the real email `personalhossains@gmail.com` and
   WhatsApp number are already set. To change them, edit Admin → Settings
   (this browser only) or permanently in `assets/js/data.js` under
   `settings`.
2. **Content:** edit the arrays in `assets/js/data.js` (services, projects,
   pricing, testimonials, blog, settings).
3. **Colours:** CSS variables at the top of `assets/css/style.css`
   (`--green #16845B`, `--deep #103F32`, `--mint #DDF5E9`, `--light-mint
   #F0FAF4`, `--cream #FBFAF5`). Dark-mode overrides live in
   `assets/css/dark-mode.css`.
4. **Images:** replace the SVG placeholders in `assets/images/` with real
   photos (keep the same filenames, or update paths in `data.js` / HTML).
5. **CV:** replace `assets/files/Hossain-Imam-CV.pdf` with a real CV.
6. **Domain:** update the URLs in `sitemap.xml` and `robots.txt` to your real
   domain before deploying.

## Project structure

```
hossain-imam-portfolio/
├── index.html  about.html  services.html  portfolio.html
├── pricing.html  blog.html  blog-details.html  contact.html
├── admin/            Hossain Imam admin (login, dashboard, CRUD pages, settings)
├── assets/
│   ├── css/          style, responsive, dark-mode, animations, admin
│   ├── js/           data, main, navigation, theme, animations, projects,
│   │                 testimonials, contact, blog, admin
│   ├── images/       profile/ projects/ blog/ clients/ (SVG placeholders)
│   ├── icons/        favicon source
│   └── files/        downloadable CV (PDF)
├── favicon.svg
├── sitemap.xml
├── robots.txt
└── README.md
```

## Features

Sticky glass navigation with active-section indicator, mobile menu (outside
click + Escape to close), light/dark mode persisted in localStorage, project
filtering + details modal, testimonial slider (buttons/dots/swipe/autoplay),
FAQ accordion, animated counters, scroll-reveal via IntersectionObserver,
custom cursor on desktop pointers, loading animation, WhatsApp float button,
back-to-top, validated contact form with mailto/WhatsApp submission, static
blog with search/filters/pagination, and a localStorage admin panel.
`prefers-reduced-motion` is respected throughout.

## Limitations

- No backend, database, real authentication, or message delivery — by design.
- Admin changes are per-browser only (see localStorage notes above).
- Placeholder images and fictional content must be replaced before real use.
