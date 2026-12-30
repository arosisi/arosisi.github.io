# arosisi.github.io

Static portfolio built with [The Monospace Web](https://owickstrom.github.io/the-monospace-web/) CSS (`reset.css`, `index.css`). No build step or dependencies.

JetBrains Mono is self-hosted in `fonts/` (variable woff2, SIL Open Font License 1.1; see `fonts/OFL.txt`).

`favicon.ico` stays at the root for the browser tab icon (browsers request `/favicon.ico` automatically).

## Preview locally

```sh
npm start
```

Then open <http://localhost:8000>. (Equivalent to `python3 -m http.server 8000`.)

Pages: `/`, `/about/`, `/projects/`, `/blog/`, `/blog/two-interesting-constraints/`, `/contact/`.

`sitemap.xml` lists the public pages for search engines, and `robots.txt` points to it. When adding or changing a page, update `sitemap.xml` (and its `<lastmod>` date).

## Contact form

Set `FORM_ENDPOINT` at the top of `script.js` to your Formspree URL to enable submissions. Until then the form displays a "not configured" message.

## Deploy

Push to `master` — GitHub Pages serves the repository root.
