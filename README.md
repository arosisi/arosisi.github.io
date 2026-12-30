# arosisi.github.io

Static portfolio built with [The Monospace Web](https://owickstrom.github.io/the-monospace-web/) CSS (`reset.css`, `index.css`). No build step or dependencies.

## Preview locally

```sh
npm start
```

Then open <http://localhost:8000>. (Equivalent to `python3 -m http.server 8000`.)

Pages: `/`, `/about/`, `/projects/`, `/blog/`, `/contact/`.

## Contact form

Set `FORM_ENDPOINT` at the top of `script.js` to your Formspree URL to enable submissions. Until then the form displays a "not configured" message.

## Deploy

Push to `master` — GitHub Pages serves the repository root.
