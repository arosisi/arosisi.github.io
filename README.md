# arosisi.github.io

Static portfolio built with [The Monospace Web](https://owickstrom.github.io/the-monospace-web/) CSS (`reset.css`, `index.css`). No build step or dependencies.

JetBrains Mono is self-hosted in `fonts/` (variable woff2, SIL Open Font License 1.1; see `fonts/OFL.txt`).

`favicon.ico` stays at the root for the browser tab icon (browsers request `/favicon.ico` automatically).

## SEO constraints (Bing Webmaster Tools)

Bing Webmaster Tools' SEO report checks each public page against these rules. Keep them in mind whenever adding or editing a page:

- **`<title>`**: 15–69 characters (Bing flags fewer than 15 or 70+).
- **`<meta name="description">`**: 25–160 characters (Bing flags anything outside that range).
- **`<h1>`**: exactly one per page, directly in the main page content inside `<body>` and **outside** the layout `<table class="header">`. Use `<h1 class="page-title">` for the main section/article heading; Bing did not detect an `<h1>` nested inside the header table, so do not put the page's only `<h1>` there.
- **Header branding**: keep `<div class="title">Tom Nguyen</div>` in the header table (not `<h1>`), styled prominently at 2rem uppercase by `.header .title` in `index.css`. Keep `.header .title`, `h1.page-title`, and `article h2` CSS rules intact — they preserve the visual hierarchy (site name 2rem > page heading 1.5rem > section headings 1rem) while satisfying the heading rules.
- **Heading hierarchy**: page content uses `<h1 class="page-title">`, then `<h2>`, `<h3>`, etc. In `article`, `<h2>` has `text-transform: none` so section headings still look like the original `<h3>`s.
- After changing any page, update `sitemap.xml` `<lastmod>` and request a re-index in Bing Webmaster Tools to clear reported issues.

## Preview locally

```sh
npm start
```

Then open <http://localhost:8000>. (Equivalent to `python3 -m http.server 8000`.)

Pages: `/`, `/about/`, `/projects/`, `/blog/`, `/blog/two-interesting-constraints/`, `/contact/`.

`sitemap.xml` lists the public pages for search engines, and `robots.txt` points to it. When adding or changing a page, update `sitemap.xml` (and its `<lastmod>` date).

## Contact form

Set `FORM_ENDPOINT` at the top of `script.js` to your Formspree URL to enable submissions. Until then the form displays a "not configured" message.

Submissions use the reCAPTCHA v2 checkbox: the public site key is in the `data-sitekey` attribute of `.g-recaptcha` on `contact/index.html`, and the matching **secret key** must be entered in the Formspree form's Settings under Spam protection → Custom reCAPTCHA. `arosisi.github.io` needs to be allowlisted in the Google reCAPTCHA admin console.

## Deploy

Push to `master` — GitHub Pages serves the repository root.
